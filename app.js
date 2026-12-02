const STORAGE_KEY = "au_rateguard_v4_state";
const PRESET_NICKNAMES = ["老板", "宝宝", "美女", "帅哥", "靓仔", "先生", "女士"];
const CDR_BRANDS_URL = "https://api.cdr.gov.au/cdr-register/v1/banking/data-holders/brands";

const DEFAULT_STATE = {
  nickname: "老板",
  funMode: true,
  streak: 1,
  lastCheckinDate: "",
  todayGainAud: 6.4,
  lastFeedSync: "尚未在线拉取（当前使用本地规则与账户快照）",
  accounts: [
    {
      id: "acc-1",
      holder: "本人",
      bankName: "ING Savings Maximiser",
      bankZh: "ING 储蓄最大化",
      balance: 48500,
      prevMonthBalance: 47200,
      maxRate: 5.5,
      cardTxCount: 3,
      cardTxTarget: 5,
      depositDone: 1000,
      depositTarget: 1000,
      customAmount: 500,
      lastActionNote: "本月刷卡还差 2 笔达标"
    },
    {
      id: "acc-2",
      holder: "家庭",
      bankName: "ANZ Plus Growth Saver",
      bankZh: "ANZ Plus 成长储蓄",
      balance: 62000,
      prevMonthBalance: 62400,
      maxRate: 4.9,
      cardTxCount: 0,
      cardTxTarget: 0,
      depositDone: 0,
      depositTarget: 1,
      customAmount: 1000,
      lastActionNote: "本月净增长略低于上月，注意补回"
    }
  ]
};

let rulesData = {
  cash_rate_reference: "3.60%",
  rba_next_meeting: "2026-12-08 14:30 AEDT",
  banks: [],
  reward_tiers: []
};

let appState = loadState();

function getTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      accounts: Array.isArray(parsed.accounts) && parsed.accounts.length ? parsed.accounts : structuredClone(DEFAULT_STATE.accounts)
    };
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    // 忽略存储限制
  }
}

function inferStyle(name) {
  const clean = (name || "").trim();
  if (["宝宝", "美女", "小仙女", "宝贝", "甜心"].some(k => clean.includes(k))) {
    return "pamper";
  }
  if (["先生", "女士", "教授", "博士", "经理", "总"].some(k => clean.endsWith(k))) {
    return "formal";
  }
  return "playful";
}

function getRewardTier(amount) {
  const tiers = rulesData.reward_tiers || [];
  for (const t of tiers) {
    if (amount >= t.min && amount < t.max) return t;
  }
  return { item_zh: "一个大鸡腿", item_en: "Drumstick", badge: "drumstick" };
}

function renderBadgeSvg(type) {
  const map = {
    sleep: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#9A3412" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M9 14h6"/><path d="M12 3v2"/><path d="M17 5l-1 1"/></svg>`,
    drumstick: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#C2410C" stroke-width="2" stroke-linecap="round"><path d="M15.5 3.5a4.5 4.5 0 0 1 3.18 7.68l-4.24 4.24-6.36-6.36 4.24-4.24A4.5 4.5 0 0 1 15.5 3.5Z"/><path d="M8.08 10.92 4.5 14.5a2.12 2.12 0 1 0 3 3l3.58-3.58"/></svg>`,
    feast: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#EA580C" stroke-width="2" stroke-linecap="round"><path d="M3 18h18"/><path d="M5 18a7 7 0 0 1 14 0"/><path d="M12 6v2"/></svg>`,
    gadget: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" stroke-width="2" stroke-linecap="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    tablet: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#0F766E" stroke-width="2" stroke-linecap="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    iphone: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#B45309" stroke-width="2" stroke-linecap="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4"/></svg>`
  };
  return map[type] || map.drumstick;
}

function getUnfinishedTasks() {
  const pending = [];
  for (const acc of appState.accounts) {
    const needTx = Math.max(0, (acc.cardTxTarget || 0) - (acc.cardTxCount || 0));
    const netGrowth = acc.balance - acc.prevMonthBalance;
    const needGrowth = acc.depositTarget > 0 && netGrowth < 0 ? Math.abs(netGrowth) : 0;
    if (needTx > 0 || needGrowth > 0) {
      pending.push({
        bankZh: acc.bankZh,
        needTx,
        needGrowth,
        atRiskAnnualAud: Math.round(acc.balance * (acc.maxRate / 100))
      });
    }
  }
  return pending;
}

function renderPersonaAndReport() {
  const nick = (appState.nickname || "老板").trim() || "老板";
  const style = inferStyle(nick);
  const styleLabelMap = {
    pamper: "夸夸宠溺风",
    formal: "严谨专业风",
    playful: "爽感调侃风"
  };

  document.getElementById("nicknameInput").value = nick;
  document.getElementById("toneBadge").textContent = `风格：${styleLabelMap[style]}`;

  const chipsEl = document.getElementById("presetChips");
  chipsEl.innerHTML = "";
  PRESET_NICKNAMES.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip-btn ${nick === item ? "selected" : ""}`;
    btn.textContent = item;
    btn.addEventListener("click", () => {
      appState.nickname = item;
      saveState();
      renderAll();
    });
    chipsEl.appendChild(btn);
  });

  const gain = Number(appState.todayGainAud || 0);
  const tier = getRewardTier(gain);
  document.getElementById("rewardBadgeBox").innerHTML = renderBadgeSvg(tier.badge);

  const headlineEl = document.getElementById("reportHeadline");
  const subEl = document.getElementById("reportSub");

  if (!appState.funMode) {
    headlineEl.textContent = `${nick} · 今日估算收益 $${gain.toFixed(2)} AUD`;
    subEl.textContent = `对应参考档位：${tier.item_zh} · 连续互动 ${appState.streak} 天`;
  } else if (gain <= 0) {
    if (style === "pamper") {
      headlineEl.textContent = `哇${nick}，今天账户在原地打盹，连个${tier.item_zh}都没捞着呢～`;
      subEl.textContent = `点一下下方卡片记一笔或完成打卡，给${nick}攒点小确幸呀！`;
    } else if (style === "formal") {
      headlineEl.textContent = `${nick}您好，今日暂无新增收益变动（当前测算 $0.00 AUD）。`;
      subEl.textContent = `建议核对本月各账户刷卡次数与净存款增长进度，确保奖励利率有效。`;
    } else {
      headlineEl.textContent = `哇${nick}，今天账户躺平摸鱼了，连个鸡腿都没捞着！`;
      subEl.textContent = `快翻开卡面点两下刷卡或存钱，别让银行把利息省下来～`;
    }
  } else {
    if (style === "pamper") {
      headlineEl.textContent = `太厉害啦${nick}！今日折算收益 $${gain.toFixed(2)}，够拿「${tier.item_zh}」啦～`;
      subEl.textContent = `${nick}这么会打理账户，每天看一眼都在悄悄变富呢！`;
    } else if (style === "formal") {
      headlineEl.textContent = `${nick}您好，今日估算收益 $${gain.toFixed(2)} AUD，约合「${tier.item_zh}」档位。`;
      subEl.textContent = `当前累计互动 ${appState.streak} 天，资金配置节奏保持稳定。`;
    } else {
      headlineEl.textContent = `${nick}牛啊！今日估算赚出 $${gain.toFixed(2)}，妥妥拿下「${tier.item_zh}」！`;
      subEl.textContent = `继续保持这个节奏，月底把高息奖励稳稳锁进兜里～`;
    }
  }

  const day = new Date().getDate();
  const pending = getUnfinishedTasks();
  const urgencyEl = document.getElementById("urgencyBanner");
  urgencyEl.className = "urgency-banner";
  urgencyEl.textContent = "";

  if (pending.length > 0 && day >= 15) {
    const isLate = day >= 22;
    urgencyEl.classList.add(isLate ? "late" : "mid");
    const first = pending[0];
    const riskTier = getRewardTier(first.atRiskAnnualAud);
    const parts = [];
    if (first.needTx > 0) parts.push(`还差 ${first.needTx} 笔刷卡`);
    if (first.needGrowth > 0) parts.push(`净增长差额 $${first.needGrowth.toLocaleString()}`);
    const stageWord = isLate ? "【下旬冲刺提醒】" : "【月中进度提醒】";
    urgencyEl.textContent = `${stageWord}${nick}，${first.bankZh}${parts.join("、")}；若未达标，年化约 $${first.atRiskAnnualAud.toLocaleString()}（约合「${riskTier.item_zh}」）高息可能受影响。`;
  }

  const today = getTodayStr();
  const checkedToday = appState.lastCheckinDate === today;
  document.getElementById("streakText").textContent = `连续互动：${appState.streak} 天`;
  const checkinBtn = document.getElementById("checkinBtn");
  checkinBtn.disabled = checkedToday;
  checkinBtn.textContent = checkedToday ? "今日已打卡 ✓" : "今日打卡 +1";
}

function renderCards() {
  const stack = document.getElementById("cardStack");
  stack.innerHTML = "";

  appState.accounts.forEach((acc, idx) => {
    const netGrowth = acc.balance - acc.prevMonthBalance;
    const growthSymbol = netGrowth >= 0 ? `+$${netGrowth.toLocaleString()}` : `-$${Math.abs(netGrowth).toLocaleString()}`;
    const txStatus = acc.cardTxTarget > 0 ? `刷卡 ${acc.cardTxCount}/${acc.cardTxTarget} 笔` : "无需刷卡笔数";

    const scene = document.createElement("div");
    scene.className = "flip-scene";

    const card = document.createElement("div");
    card.className = "flip-card";

    card.innerHTML = `
      <div class="flip-face face-front">
        <div class="card-top-meta">
          <span>${acc.holder} · ${acc.bankZh}</span>
          <span class="rate-pill">最高 ${acc.maxRate.toFixed(2)}%</span>
        </div>
        <div class="balance-big">$${Number(acc.balance).toLocaleString()}</div>
        <div class="task-pills">
          <span class="task-pill">${txStatus}</span>
          <span class="task-pill">较上月净增长：${growthSymbol}</span>
        </div>
        <div style="margin-top:12px;font-size:11px;opacity:0.78;">点击卡片任意处翻转记账 · 再次点卡背空白处翻回</div>
      </div>
      <div class="flip-face face-back">
        <div class="back-title">
          <span>${acc.bankZh} · 快捷记账</span>
          <span class="back-hint">点空白处翻回正面</span>
        </div>
        <div class="action-grid">
          <button type="button" class="op-btn op-tap" data-act="tap">+1 刷卡</button>
          <button type="button" class="op-btn op-save" data-act="save">+存钱</button>
          <button type="button" class="op-btn op-spend" data-act="spend">-花钱</button>
        </div>
        <div class="custom-tx-row">
          <input type="number" min="1" step="1" class="tx-input" value="${acc.customAmount || 500}" aria-label="输入存取金额" />
          <button type="button" class="ghost-btn" data-act="apply-custom">按输入存入</button>
        </div>
        <div class="back-status">${acc.lastActionNote || "就绪"}</div>
      </div>
    `;

    card.addEventListener("click", (e) => {
      const isBack = card.classList.contains("is-flipped");
      if (!isBack) {
        card.classList.add("is-flipped");
        return;
      }
      const interactive = e.target.closest("button, input, select, textarea, label, [data-no-flip]");
      if (interactive) {
        const act = interactive.dataset.act;
        if (!act) return;
        const inputEl = card.querySelector(".tx-input");
        const amt = Math.max(1, Number(inputEl?.value || acc.customAmount || 500));
        acc.customAmount = amt;

        if (act === "tap") {
          acc.cardTxCount = (acc.cardTxCount || 0) + 1;
          appState.todayGainAud = Number((Number(appState.todayGainAud || 0) + 1.5).toFixed(2));
          acc.lastActionNote = `已记录 +1 刷卡（当前 ${acc.cardTxCount}/${acc.cardTxTarget || "不限"} 笔）`;
        } else if (act === "save" || act === "apply-custom") {
          acc.balance = Number(acc.balance) + amt;
          acc.depositDone = Number(acc.depositDone || 0) + amt;
          appState.todayGainAud = Number((Number(appState.todayGainAud || 0) + amt * 0.004).toFixed(2));
          acc.lastActionNote = `已存入 $${amt.toLocaleString()} AUD，当前余额 $${acc.balance.toLocaleString()}`;
        } else if (act === "spend") {
          acc.balance = Math.max(0, Number(acc.balance) - amt);
          acc.lastActionNote = `已支出 $${amt.toLocaleString()} AUD，留意本月净增长是否受影响`;
        }

        saveState();
        renderPersonaAndReport();
        renderCards();
        const updatedCard = stack.children[idx]?.querySelector(".flip-card");
        if (updatedCard) updatedCard.classList.add("is-flipped");
        return;
      }

      card.classList.remove("is-flipped");
    });

    scene.appendChild(card);
    stack.appendChild(scene);
  });
}

function renderBanks() {
  document.getElementById("rbaInfo").textContent = `基准现金利率 ${rulesData.cash_rate_reference} · 下次议息 ${rulesData.rba_next_meeting}`;
  document.getElementById("feedStatusText").textContent = appState.lastFeedSync;
  const listEl = document.getElementById("bankList");
  listEl.innerHTML = "";

  (rulesData.banks || []).forEach(b => {
    const div = document.createElement("div");
    div.className = "bank-item";
    div.innerHTML = `
      <div class="bank-item-top">
        <div>
          <strong>${b.name_zh}</strong>
          <div style="font-size:11px;color:var(--ink-muted);">${b.name_en}</div>
        </div>
        <span class="bank-rate-num">${Number(b.max_rate).toFixed(2)}%</span>
      </div>
      <div class="bank-note">${b.notes_zh}（上限 $${Number(b.cap_amount).toLocaleString()}）</div>
    `;
    listEl.appendChild(div);
  });
}

function renderAll() {
  renderPersonaAndReport();
  renderCards();
  renderBanks();
}

async function probeCdrRegistry() {
  const statusEl = document.getElementById("feedStatusText");
  statusEl.textContent = "正在探测 CDR 公开注册端口...";
  try {
    const res = await fetch(CDR_BRANDS_URL, { headers: { "x-v": "1" } });
    if (res.ok) {
      const data = await res.json();
      const count = Array.isArray(data?.data) ? data.data.length : 0;
      appState.lastFeedSync = `CDR 公开目录已响应（机构数：${count}，${new Date().toLocaleTimeString()}）`;
    } else {
      appState.lastFeedSync = `CDR 端口返回状态 ${res.status}（已保留本地规则快照）`;
    }
  } catch (err) {
    appState.lastFeedSync = "浏览器跨域/网络限制，未能直连外部 CDR 端口（已自动保留本地规则）";
  }
  saveState();
  renderBanks();
}

function bindEvents() {
  document.getElementById("nicknameInput").addEventListener("change", (e) => {
    appState.nickname = e.target.value.trim() || "老板";
    saveState();
    renderAll();
  });

  document.getElementById("toggleFunModeBtn").addEventListener("click", (e) => {
    appState.funMode = !appState.funMode;
    e.target.textContent = appState.funMode ? "趣味战报：开" : "趣味战报：关";
    e.target.classList.toggle("active", appState.funMode);
    saveState();
    renderPersonaAndReport();
  });

  document.getElementById("checkinBtn").addEventListener("click", () => {
    const today = getTodayStr();
    if (appState.lastCheckinDate === today) return;
    appState.lastCheckinDate = today;
    appState.streak = Number(appState.streak || 0) + 1;
    appState.todayGainAud = Number((Number(appState.todayGainAud || 0) + 2.5).toFixed(2));
    saveState();
    renderPersonaAndReport();
  });

  document.getElementById("syncCdrBtn").addEventListener("click", probeCdrRegistry);

  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `au-rateguard-v4-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    appState = structuredClone(DEFAULT_STATE);
    saveState();
    renderAll();
  });
}

async function init() {
  bindEvents();
  try {
    const res = await fetch("./banks_rules.json");
    if (res.ok) {
      const json = await res.json();
      rulesData = { ...rulesData, ...json };
    }
  } catch (e) {
    // 保留默认规则
  }
  renderAll();
}

init();
