# AU RateGuard v2.0 — Dual-Account CDR Rules Engine

## 包含文件
- `index.html`：苹果极简风格（Apple iOS 分组画布 + Titanium 深绿主卡 + 3D 翻转双账户卡组），支持 EN/ZH 切换、本地隐私优先存储、10 秒算丢钱（含房贷 Offset 切换）与全澳银行规则引擎。
- `banks_rules.json`：标准化澳洲银行 CDR 利率与双账户规则配置（含 2026 年 11–12 月核验数据：`penaltyTiming`、Pending 截止日、`cap` 上限、新户消费奖励、迎新期自动切换、破功止损目标账户）。
- `.github/workflows/sync.yml`：GitHub Actions 每日定时任务配置（需配合 `sync_cdr_rates.py` 使用）。

## 上传到 GitHub 仓库步骤
1. 解压本压缩包。
2. 打开 `maruize518-hub/au-rateguard-wallet` 仓库，点击 **Add file → Upload files**，将 `index.html`、`banks_rules.json` 和 `.github/workflows/sync.yml` 上传覆盖即可。
