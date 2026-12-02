import json
import os
from datetime import datetime, timezone
from urllib.error import URLError, HTTPError
from urllib.request import Request, urlopen

REGISTER_URL = "https://api.cdr.gov.au/cdr-register/v1/all/data-holders/brands/summary"
OUTPUT_FILE = "banks_rules.json"
TIMEOUT_SEC = 12


def fetch_json(url: str, x_v: str = "1", x_min_v: str | None = None) -> dict | None:
    headers = {
        "x-v": x_v,
        "Accept": "application/json",
        "User-Agent": "AU-RateGuard-Updater/2.2",
    }
    if x_min_v:
        headers["x-min-v"] = x_min_v
    req = Request(url, headers=headers)
    try:
        with urlopen(req, timeout=TIMEOUT_SEC) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
            return json.loads(raw)
    except (HTTPError, URLError, TimeoutError, json.JSONDecodeError) as exc:
        print(f"[WARN] Failed to fetch {url}: {exc}")
        return None


def load_existing_rules(path: str) -> dict:
    if not os.path.exists(path):
        return {}
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {}


def extract_products_endpoint(brand: dict) -> str | None:
    for key in ("publicBaseUri", "endpointBaseUri", "baseUri"):
        base = brand.get(key)
        if isinstance(base, str) and base.startswith("http"):
            base = base.rstrip("/")
            if base.endswith("/cds-au/v1"):
                return f"{base}/banking/products"
            return f"{base}/cds-au/v1/banking/products"

    endpoints = brand.get("endpointDetail") or brand.get("endpoints") or {}
    if isinstance(endpoints, dict):
        for v in endpoints.values():
            if isinstance(v, str) and "banking/products" in v:
                return v
    return None


def is_savings_product(prod: dict) -> bool:
    category = str(prod.get("productCategory", "")).upper()
    name = f"{prod.get('name', '')} {prod.get('description', '')}".lower()
    if "SAVINGS" in category or "TERM_DEPOSITS" in category:
        return True
    return any(k in name for k in ("saver", "savings", "bonus", "goal", "cash management", "储蓄"))


def parse_rate_from_product(prod: dict) -> tuple[float, float, float | None, str]:
    rates = []
    raw_rates = prod.get("depositRates") or prod.get("rates") or []
    if isinstance(raw_rates, list):
        for r in raw_rates:
            if not isinstance(r, dict):
                continue
            val = r.get("rate")
            if val is not None:
                try:
                    fval = float(val)
                    pct = fval * 100.0 if fval <= 0.25 else fval
                    rates.append(round(pct, 2))
                except (ValueError, TypeError):
                    pass

    if not rates:
        return 0.0, 0.0, None, "详见银行官网最新产品条款 (CDR 公开披露)"

    bonus_rate = max(rates)
    base_rate = min(rates)
    cond_zh = str(prod.get("description") or prod.get("name") or "按银行 CDR 公开产品规则执行").strip()
    return bonus_rate, base_rate, None, cond_zh[:90]


def build_updated_rules(old_data: dict) -> dict:
    now_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    old_rate_cards = {item.get("id"): item for item in old_data.get("rateCards", []) if isinstance(item, dict)}
    old_by_bank = {str(item.get("bank", "")).lower(): item for item in old_data.get("rateCards", []) if isinstance(item, dict)}

    new_rate_cards = list(old_data.get("rateCards", []))
    policy_alerts = []

    reg_data = fetch_json(REGISTER_URL, x_v="1")
    brands = []
    if isinstance(reg_data, dict):
        data_field = reg_data.get("data", reg_data)
        if isinstance(data_field, list):
            brands = data_field
        elif isinstance(data_field, dict):
            brands = data_field.get("brands") or data_field.get("dataHolderBrands") or []

    print(f"[INFO] Fetched {len(brands)} CDR brands from register.")

    live_updated_map = {}
    for brand in brands[:25]:
        if not isinstance(brand, dict):
            continue
        brand_name = str(brand.get("brandName") or brand.get("name") or "").strip()
        if not brand_name:
            continue
        endpoint = extract_products_endpoint(brand)
        if not endpoint:
            continue

        prod_payload = fetch_json(endpoint, x_v="5", x_min_v="1")
        if not isinstance(prod_payload, dict):
            continue

        products = []
        p_data = prod_payload.get("data", prod_payload)
        if isinstance(p_data, dict):
            products = p_data.get("products") or []
        elif isinstance(p_data, list):
            products = p_data

        for prod in products:
            if not isinstance(prod, dict) or not is_savings_product(prod):
                continue
            bonus_rate, base_rate, _, cond_zh = parse_rate_from_product(prod)
            if bonus_rate <= 0:
                continue

            card_id = f"cdr-{brand_name.lower().replace(' ', '-')}-{str(prod.get('productId', 'p'))[:16]}"
            prev_card = old_rate_cards.get(card_id) or old_by_bank.get(brand_name.lower())
            prev_rate = prev_card.get("rate") if prev_card else None

            change_tag = ""
            if prev_rate is not None and abs(bonus_rate - float(prev_rate)) >= 0.01:
                direction = "上调" if bonus_rate > float(prev_rate) else "下调"
                change_tag = f"【最新{direction} {float(prev_rate):.2f}%→{bonus_rate:.2f}%】"
                policy_alerts.append({
                    "date": now_str,
                    "bank": brand_name,
                    "product": prod.get("name", ""),
                    "change": f"{float(prev_rate):.2f}% -> {bonus_rate:.2f}%",
                })

            live_updated_map[brand_name.lower()] = {
                "id": card_id,
                "bank": brand_name,
                "prodZh": f"{change_tag}{prod.get('name', '储蓄产品')}".strip(),
                "prodEn": str(prod.get("name", "Savings Product")),
                "rate": bonus_rate,
                "base": base_rate,
                "capNum": prev_card.get("capNum", 250000) if prev_card else 250000,
                "capText": prev_card.get("capText", "$250,000") if prev_card else "$250,000",
                "date": now_str,
                "tags": prev_card.get("tags", ["41plus"]) if prev_card else ["41plus"],
                "gradient": prev_card.get("gradient", "bg-gradient-to-br from-[#0F766E] via-[#115E59] to-[#064E3B]") if prev_card else "bg-gradient-to-br from-[#0F766E] via-[#115E59] to-[#064E3B]",
                "flipped": False,
                "cond": {
                    "zh": cond_zh,
                    "en": str(prod.get("description") or prod.get("name") or "See bank CDR product terms")[:90],
                },
                "pitfall": prev_card.get("pitfall") if prev_card else {
                    "zh": "由 CDR 公开接口同步，实际门槛请以银行官网条款为准。",
                    "en": "Synced via public CDR endpoint; verify exact eligibility on bank website.",
                },
            }
            break

    merged_cards = []
    for item in new_rate_cards:
        if not isinstance(item, dict):
            continue
        b_key = str(item.get("bank", "")).lower()
        if b_key in live_updated_map:
            updated_item = dict(item)
            live_item = live_updated_map.pop(b_key)
            updated_item["rate"] = live_item["rate"]
            updated_item["base"] = live_item["base"]
            updated_item["date"] = now_str
            if "【最新" in live_item["prodZh"]:
                updated_item["prodZh"] = live_item["prodZh"]
            merged_cards.append(updated_item)
        else:
            merged_cards.append(item)

    for extra_item in list(live_updated_map.values())[:10]:
        merged_cards.append(extra_item)

    rba_events = list(old_data.get("rbaEvents", []))
    if policy_alerts:
        summary_text = "；".join(
            f"{a['bank']} {a['product']} ({a['change']})" for a in policy_alerts[:5]
        )
        rba_events.insert(0, {
            "date": now_str,
            "tag": {"zh": "CDR 利率变动", "en": "CDR Rate Change"},
            "badgeClass": "bg-amber-100 text-amber-800",
            "title": {
                "zh": f"检测到 {len(policy_alerts)} 项公开储蓄利率变更",
                "en": f"Detected {len(policy_alerts)} public savings rate changes",
            },
            "desc": {
                "zh": summary_text,
                "en": summary_text,
            },
        })

    return {
        "version": old_data.get("version", "2.2.0"),
        "updatedAt": now_str,
        "source": "CDR Register & Bank Public Product Endpoints",
        "policyAlerts": policy_alerts,
        "initialWalletCards": old_data.get("initialWalletCards", []),
        "rateCards": merged_cards,
        "rbaEvents": rba_events,
    }


def main():
    old_data = load_existing_rules(OUTPUT_FILE)
    result = build_updated_rules(old_data)
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
    print(f"[DONE] Wrote {OUTPUT_FILE} with {len(result['rateCards'])} rate cards and {len(result['policyAlerts'])} rate changes.")


if __name__ == "__main__":
    main()
