let lang = 'zh';
let hiddenBal = false;
let breakdownExpanded = true;
let offsetEnabled = false;
let calcAgeGroup = 'youth';
let filterKey = 'all';
let holderFilter = 'all';
let syncMode = 'manual';
let debugMode = 'auto';
let focusedCardId = null;
let activeLedgerCardId = null;
let ledgerEntryType = 'in';
let shieldTapCount = 0;

const COPY = {
  zh: {
    headerMeta: 'CDR Rules 2.2.0 · 2026-12-02',
    tabWallet: '双账户卡包',
    tabCalc: '10秒算丢钱',
    tabRates: '全澳利率',
    tabRba: 'RBA日历',
    holderAll: '全部家庭',
    holderSelf: '本人',
    holderSpouse: '配偶',
    holderParents: '父母',
    syncManualBadge: '手工记账 · 免费',
    syncAutoBadge: 'Pro 自动同步中',
    totalSavings: '当前监控总存款',
    breakdown: '各卡明细',
    noLast4: '未设尾号',
    baseBar: '基础利率',
    maxBar: '满额高息',
    protectedMonth: '本月已保住利息',
    projectedAnnual: '预计全年多保住',
    pillBroken: '张卡本月已破功·建议止损搬家',
    pillCap: '张卡超出计息上限',
    simLabel: '规则引擎日期模拟（默认按系统日期自动运行）：',
    simAuto: '自动规则引擎（2026-12-02 真实日期）',
    simSafe: '安全期 / 月初周期重置',
    simPending: '每月 26 号 · Pending 延迟入账预警',
    simHighRisk: '每月 29 号 · 高危未入账截止预警',
    myCards: '我的双账户卡组',
    deckHint: '点卡面翻背记账·点卡背任意处翻回正面',
    addCard: '+ 添加银行卡组',
    fallBase: '跌回基础',
    bonusActive: '达标高息',
    badgeBroken: '已破功 · 止损',
    badgeHighRisk: '高危未入账',
    badgePending: 'Pending 预警',
    badgeSafe: '已达标 · 监控中',
    badgeInProgress: '打卡中 · 待达标',
    badgeIntroSoon: '迎新期即将到期',
    flipBtn: '点卡面翻背记账 ↻',
    backCap: '计息上限',
    backSpendTrack: '消费打卡',
    backDepositTrack: '每月转入',
    backGrowthCalc: '月末净增长',
    backNoHoopsTitle: '零条件高息账户',
    backNoHoopsDesc: '无需刷卡或强制增长，资金安心躺赚高息',
    backLedgerBtn: '+存钱 / -花钱',
    backQuickTapBtn: '+1 刷卡',
    backStopLossBtn: '一键止损测算 →',
    alertReset: '新周期开启，按当前规则正常计息中。',
    alertNeedSpend: '消费卡刷卡次数未满，刷满并入账即可锁定全额高息。',
    alertNeedDeposit: '本月外部转入金额未达标，转入后自动解锁高息。',
    alertBroken: '本月余额低于上月底（未满足净增长），已跌回基础利率！',
    alertHighRisk: '高危警告：临近月末！刷卡后等 2 天才入账，别卡点刷！',
    alertPending: '月底观察期：留意刷卡是否已从 Pending 变为 Settled 入账。',
    calcHeading: '10 秒算清丢了多少利息',
    calcDesc: '对比当前银行与全澳最高高息账户，支持房贷 Offset 税后等效换算。',
    calcAgeLabel: '存款人年龄段（影响青年高息资格）',
    calcAgeHint: '41岁+ 自动跳过 14–40 岁限龄利率',
    btnAgeYouth: '18–40岁',
    btnAgeSenior: '41岁+',
    useMonitored: '监控总额',
    lblBal: '存款金额 (AUD)',
    lblCurr: '当前实际利率 (%)',
    lblTarg: '目标高息利率 (%)',
    offsetTitle: '我有房贷 Offset 对冲账户',
    offsetSub: 'Offset 省下的房贷利息免税（按 32% 税率折算税前收益）',
    lostAnnual: '每年白白少赚',
    perYear: '/ 年',
    rateGap: '有效利率差',
    monthlyLoss: '每月约少赚',
    dailyLoss: '每天约少赚',
    splitHeading: '智能拆单防超限 (Smart Split)',
    splitSub: '按当前监控总额自动分配到各卡计息上限内，避免超额降息',
    splitOverflow: '超出所有高息上限，建议转入零条件大额账户',
    ratesHeading: '全澳 24 家高息储蓄卡 (中英对照)',
    effDates: '点击卡片任意处正反翻转 · 标注 HSBC 零售退出提示',
    capShort: '上限',
    est50k: '$50k 预估月息',
    flipCard: '点卡面看规则 ↻',
    backCond: '达标条件（人话版）',
    backPitfall: '最容易踩的坑',
    sendToCalc: '带入算丢钱',
    fltAll: '全部银行',
    flt41Plus: '41岁+ 可申请',
    fltNoHoops: '零条件省心',
    fltIntro: '高息迎新期',
    fltYouth: '14-40岁青年',
    rbaBadge: 'RBA 澳洲联储利率追踪',
    rbaCountdown: '距下次议息 7 天',
    rbaCashLabel: '当前官方现金利率 (Cash Rate)',
    rbaNextLabel: '下次议息日',
    rbaTime: '14:30 AEDT',
    rbaTip: '提示：银行通常在 RBA 议息后 3–10 个工作日调整储蓄利率，建议在降息生效前锁定高息或检查迎新期到期日。',
    rbaTimelineTitle: '近期调息生效与议息日程',
    rbaSource: '2026 Q4',
    privacy: '隐私承诺 (Local-First)',
    exportBtn: '备份与恢复数据',
    support: '联系支持',
    disclaimer: '免责声明：AU RateGuard 仅提供澳洲公开储蓄利率整理与个人记账规则辅助，不构成任何金融建议 (Not Financial Advice / Non-AFSL)。所有存款数字与交易记录均仅保存在您的设备本地，绝不收集真实卡号、BSB 或密码。',
    modalTitle: '添加银行卡组',
    modalHolder: '持卡人归属（家庭卡包）',
    holderOptSelf: '本人 (Self)',
    holderOptSpouse: '配偶 (Spouse)',
    holderOptParents: '父母 (Parents)',
    modalBank: '银行产品',
    customBankName: '银行名称',
    customBonus: '高息 (%)',
    customBase: '基础 (%)',
    customCap: '上限 ($k)',
    customRuleType: '达标规则类型',
    customSpendCount: '刷卡笔数 (0~50)',
    modalBal: '当前存款 (AUD)',
    modalLast4: '尾号 (选填)',
    modalNick: '备注名称',
    modalSave: '确认添加',
    ledgerTitle: '记录本月存钱 / 花钱',
    ledgerPrevLabel: '上月底基准余额',
    ledgerCurrLabel: '当前最新余额',
    ledgerTypeIn: '+ 存进一笔 (转入)',
    ledgerTypeOut: '- 花出/转出一笔',
    ledgerAmtLabel: '金额 (AUD)',
    ledgerCountSpend: '同时计为 1 笔借记卡消费打卡 (+1 笔)',
    ledgerOverwrite: '直接改总余额',
    ledgerApply: '确认记账',
    proTitle: '记账方式、会员定价与数据备份',
    taxYearLabel: '澳洲财年 (FY 2026–27) 预估年度利息',
    taxYearHint: '供 ATO 报税季核对银行预填利息 (Pre-fill) 参考',
    backupTitle: '本地数据备份与恢复 (JSON)',
    btnExportJson: '导出备份文件 (.json)',
    lblRestoreFile: '选择文件恢复',
    btnRestorePaste: '粘贴文本恢复数据',
    btnResetDemo: '恢复默认示例',
    toastPrivacy: '所有数据均仅保存在您的设备本地。',
    toastAdded: '已添加银行卡组',
    toastDebug: '已开启规则引擎日期模拟抽屉',
    toastCalcSent: '已填入目标利率并切换到「10秒算丢钱」',
    toastStopLoss: '已带入该卡余额与基础利率，立即测算止损搬家收益',
    toastSpendDone: '恭喜！本月刷卡次数已全部打卡达标',
    toastLedgerSaved: '已更新该卡存/花流水与净增长状态',
    toastBackup: '已导出 .json 备份文件并复制到剪贴板',
    toastRestored: '已成功从备份恢复您的家庭卡组数据！',
    toastRestoreErr: '备份格式有误，请检查 JSON 内容',
    toastReset: '已恢复默认家庭卡组示例',
    toastSyncManual: '已切换为「纯手动本地记账（永久免费）」',
    toastSyncAuto: '已切换为「Pro CDR Open Banking 自动同步模式（7天免费试用）」',
    promptNewBal: '输入该卡最新当前存款金额 (AUD)：'
  },
  en: {
    headerMeta: 'CDR Rules 2.2.0 · 2026-12-02',
    tabWallet: 'Wallet',
    tabCalc: 'Loss Calc',
    tabRates: 'AU Rates',
    tabRba: 'RBA Dates',
    holderAll: 'All Family',
    holderSelf: 'Self',
    holderSpouse: 'Spouse',
    holderParents: 'Parents',
    syncManualBadge: 'Manual · Free',
    syncAutoBadge: 'Pro Auto-Sync',
    totalSavings: 'Total Monitored Savings',
    breakdown: 'Breakdown',
    noLast4: 'No last4',
    baseBar: 'Base',
    maxBar: 'Max Bonus',
    protectedMonth: 'Protected This Month',
    projectedAnnual: 'Projected Annual Extra',
    pillBroken: 'Broken Rule · Stop-Loss',
    pillCap: 'Cap Overflow',
    simLabel: 'Rule-engine date simulator (runs automatically by default):',
    simAuto: 'Auto Rule Engine (2026-12-02 Live Date)',
    simSafe: 'Safe / Early-Month Cycle Window',
    simPending: 'Day 26 · Pending Cutoff Alert',
    simHighRisk: 'Day 29 · High-Risk Unsettled Alert',
    myCards: 'Linked Dual-Account Cards',
    deckHint: 'Tap front to log in/out · Tap card back to flip front',
    addCard: '+ Add Card Pair',
    fallBase: 'Base Rate',
    bonusActive: 'Bonus Active',
    badgeBroken: 'Broken · Stop-Loss',
    badgeHighRisk: 'High-Risk Cutoff',
    badgePending: 'Pending Alert',
    badgeSafe: 'Bonus Qualified',
    badgeInProgress: 'In Progress',
    badgeIntroSoon: 'Intro Expiring Soon',
    flipBtn: 'Tap to Log & Check-In ↻',
    backCap: 'Balance Cap',
    backSpendTrack: 'Card Spend',
    backDepositTrack: 'Monthly Deposit',
    backGrowthCalc: 'Net Growth',
    backNoHoopsTitle: 'No-Hoops High Interest',
    backNoHoopsDesc: 'No monthly card spend or growth requirement—earn bonus automatically.',
    backLedgerBtn: '+In / -Out',
    backQuickTapBtn: '+1 Tap',
    backStopLossBtn: 'Stop-Loss Calc →',
    alertReset: 'New cycle active; bonus rules currently on track.',
    alertNeedSpend: 'Complete remaining settled card purchases to unlock full bonus interest.',
    alertNeedDeposit: 'Complete required monthly deposit to unlock bonus rate.',
    alertBroken: 'Month-end balance is below last month (net growth missed); dropped to base rate!',
    alertHighRisk: 'High Risk: Near month-end! Card purchases take ~2 days to settle—do not wait.',
    alertPending: 'Late-month Pending watch: check that purchases have moved from Pending to Settled.',
    calcHeading: '10-Second Lost Interest Calculator',
    calcDesc: 'Compare your current rate with top Australian savings accounts, including Offset tax-equivalent mode.',
    calcAgeLabel: 'Saver Age Group (Youth Rate Eligibility)',
    calcAgeHint: '41+ skips 14–40 youth-restricted bonus tiers',
    btnAgeYouth: '18–40',
    btnAgeSenior: '41+',
    useMonitored: 'Monitored Total',
    lblBal: 'Savings Balance (AUD)',
    lblCurr: 'Current Rate (%)',
    lblTarg: 'Target High Rate (%)',
    offsetTitle: 'I have a Mortgage Offset account',
    offsetSub: 'Tax-free offset savings grossed up at a 32% marginal tax rate',
    lostAnnual: 'Annual Interest Left Behind',
    perYear: '/ yr',
    rateGap: 'Effective Spread',
    monthlyLoss: 'Est. monthly loss',
    dailyLoss: 'Est. daily loss',
    splitHeading: 'Smart Split Cap Optimizer',
    splitSub: 'Automatically allocates monitored savings across your cards within bonus caps',
    splitOverflow: 'Exceeds current caps—park in a high-cap No-Hoops account',
    ratesHeading: '24 AU High-Interest Cards (Bilingual)',
    effDates: 'Tap anywhere on card to flip · Includes HSBC retail exit alert',
    capShort: 'Cap',
    est50k: '$50k Est./mo',
    flipCard: 'Tap for Rules ↻',
    backCond: 'How to Qualify',
    backPitfall: 'Common Pitfalls',
    sendToCalc: 'Use in Calc',
    fltAll: 'All Banks',
    flt41Plus: '41+ Eligible',
    fltNoHoops: 'No Hoops',
    fltIntro: 'Intro Rate',
    fltYouth: '14–40 Youth',
    rbaBadge: 'RBA Cash Rate & Bank Tracker',
    rbaCountdown: 'Next RBA Meeting in 7d',
    rbaCashLabel: 'Current RBA Official Cash Rate',
    rbaNextLabel: 'Next Decision Date',
    rbaTime: '14:30 AEDT',
    rbaTip: 'Tip: Banks usually adjust savings rates 3–10 business days after an RBA decision. Lock in or switch before cuts take effect.',
    rbaTimelineTitle: 'Recent Rate Effective Dates & RBA Schedule',
    rbaSource: '2026 Q4',
    privacy: 'Privacy (Local-First)',
    exportBtn: 'Backup & Restore',
    support: 'Contact Support',
    disclaimer: 'Disclaimer: AU RateGuard provides public Australian savings rate tracking and personal rule reminders only. Not Financial Advice (Non-AFSL). All balances and records stay strictly on your local device.',
    modalTitle: 'Add Dual-Account Card Pair',
    modalHolder: 'Account Holder (Family Wallet)',
    holderOptSelf: 'Self',
    holderOptSpouse: 'Spouse',
    holderOptParents: 'Parents',
    modalBank: 'Bank Product',
    customBankName: 'Bank Name',
    customBonus: 'Bonus (%)',
    customBase: 'Base (%)',
    customCap: 'Cap ($k)',
    customRuleType: 'Rule Type',
    customSpendCount: 'Card Txns (0–50)',
    modalBal: 'Current Balance (AUD)',
    modalLast4: 'Last 4 (Optional)',
    modalNick: 'Nickname',
    modalSave: 'Add Card Pair',
    ledgerTitle: 'Log Deposit / Spend',
    ledgerPrevLabel: 'Last Month Closing Bal',
    ledgerCurrLabel: 'Current Balance',
    ledgerTypeIn: '+ Deposit In',
    ledgerTypeOut: '- Spend / Withdraw Out',
    ledgerAmtLabel: 'Amount (AUD)',
    ledgerCountSpend: 'Also count as 1 settled card purchase (+1 txn)',
    ledgerOverwrite: 'Set Total Bal',
    ledgerApply: 'Save Entry',
    proTitle: 'Sync Mode, Pricing & Backup',
    taxYearLabel: 'Australian Financial Year (FY 2026–27) Est. Interest',
    taxYearHint: 'Reference for ATO tax-time pre-fill verification',
    backupTitle: 'Local JSON Backup & Restore',
    btnExportJson: 'Export Backup (.json)',
    lblRestoreFile: 'Restore from File',
    btnRestorePaste: 'Restore Pasted JSON',
    btnResetDemo: 'Reset Demo Cards',
    toastPrivacy: 'All data stays strictly on your local device.',
    toastAdded: 'Card pair added',
    toastDebug: 'Rule-engine date simulator enabled',
    toastCalcSent: 'Target rate applied in Loss Calc',
    toastStopLoss: 'Loaded broken card balance & base rate for stop-loss calc',
    toastSpendDone: 'All required card purchases completed!',
    toastLedgerSaved: 'Updated card balance & net growth status',
    toastBackup: 'Exported .json backup file & copied to clipboard',
    toastRestored: 'Successfully restored your family wallet data!',
    toastRestoreErr: 'Invalid JSON backup format',
    toastReset: 'Restored default family card pairs',
    toastSyncManual: 'Switched to Manual Local Tracking ($0 Free)',
    toastSyncAuto: 'Switched to Pro CDR Open Banking Auto-Sync (7-day trial)',
    promptNewBal: 'Enter updated current savings balance (AUD):'
  }
};

let INITIAL_WALLET_CARDS = [];
let walletCards = [];
let rateCards = [];
let rbaEvents = [];

function getHolderLabel(holderKey) {
  const c = COPY[lang];
  if (holderKey === 'spouse') return c.holderSpouse;
  if (holderKey === 'parents') return c.holderParents;
  return c.holderSelf;
}

function getFilteredWalletCards() {
  if (holderFilter === 'all') return walletCards;
  return walletCards.filter(c => c.holder === holderFilter);
}

function getEffectiveDay() {
  const d = new Date().getDate();
  return (typeof d === 'number' && !isNaN(d)) ? d : 2;
}

function runAutoRuleEngine(card) {
  const c = COPY[lang];
  const day = getEffectiveDay();
  let phase = 'safe';

  if (debugMode === 'safe' || debugMode === 'pending' || debugMode === 'highrisk') {
    phase = debugMode;
  } else {
    if (day >= 28) phase = 'highrisk';
    else if (day >= 25) phase = 'pending';
    else phase = 'safe';
  }

  const prevBal = card.prevMonthBalance ?? card.balance;
  const netGrowth = card.balance - prevBal;
  const minGrowth = card.minGrowth ?? 0;

  let spendOk = true;
  if (card.ruleType === 'spend_and_growth' || card.ruleType === 'spend_only') {
    spendOk = (card.spendDone ?? 0) >= (card.spendTarget ?? 5);
  }

  let growthOk = true;
  if (card.ruleType === 'spend_and_growth' || card.ruleType === 'growth_only') {
    growthOk = netGrowth >= minGrowth;
  }

  let depositOk = true;
  if (card.ruleType === 'deposit_only') {
    depositOk = (card.depositDone ?? 0) >= (card.depositTarget ?? 500);
  }

  const qualified = card.ruleType === 'no_hoops' ? true : (spendOk && growthOk && depositOk);
  const activeRate = qualified ? card.bonusRate : card.baseRate;
  const eligibleBal = Math.min(card.balance, card.cap);
  const excessBal = Math.max(0, card.balance - card.cap);
  const estMonthly = qualified
    ? ((eligibleBal * (card.bonusRate / 100)) + (excessBal * (card.baseRate / 100))) / 12
    : (card.balance * (card.baseRate / 100)) / 12;

  if (!growthOk) {
    return { qualified: false, broken: true, netGrowth, activeRate, estMonthly, badgeText: c.badgeBroken, badgeClass: 'bg-red-500/35 text-red-100 border border-red-200/30', alertText: c.alertBroken };
  }
  if (!spendOk) {
    return { qualified: false, broken: false, netGrowth, activeRate, estMonthly, badgeText: `${c.badgeInProgress} (${card.spendDone}/${card.spendTarget})`, badgeClass: 'bg-amber-400/30 text-amber-100 border border-amber-200/30', alertText: c.alertNeedSpend };
  }
  if (!depositOk) {
    return { qualified: false, broken: false, netGrowth, activeRate, estMonthly, badgeText: `${c.badgeInProgress} ($${card.depositDone}/$${card.depositTarget})`, badgeClass: 'bg-amber-400/30 text-amber-100 border border-amber-200/30', alertText: c.alertNeedDeposit };
  }
  if (card.introDaysLeft && card.introDaysLeft <= 14) {
    return { qualified: true, broken: false, netGrowth, activeRate, estMonthly, badgeText: `${c.badgeIntroSoon} (${card.introDaysLeft}d)`, badgeClass: 'bg-amber-400/35 text-amber-100 border border-amber-200/35', alertText: card.pitfall[lang] };
  }
  if (phase === 'highrisk' && (card.ruleType === 'spend_and_growth' || card.ruleType === 'spend_only')) {
    return { qualified: true, broken: false, netGrowth, activeRate, estMonthly, badgeText: c.badgeHighRisk, badgeClass: 'bg-red-500/35 text-red-100 border border-red-200/30', alertText: c.alertHighRisk };
  }
  if (phase === 'pending' && (card.ruleType === 'spend_and_growth' || card.ruleType === 'spend_only')) {
    return { qualified: true, broken: false, netGrowth, activeRate, estMonthly, badgeText: c.badgePending, badgeClass: 'bg-amber-400/30 text-amber-100 border border-amber-200/30', alertText: c.alertPending };
  }
  return { qualified: true, broken: false, netGrowth, activeRate, estMonthly, badgeText: c.badgeSafe, badgeClass: 'bg-emerald-400/25 text-emerald-100 border border-emerald-200/25', alertText: c.alertReset };
}

function renderContactlessIcon() {
  return `
    <svg class="w-6 h-6 text-white/90 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
      <path d="M8.5 14.5a5 5 0 0 1 0-5" />
      <path d="M12 17a8.5 8.5 0 0 1 0-10" />
      <path d="M15.5 19.5a12 12 0 0 1 0-15" />
    </svg>
  `;
}

function renderBankBrandMark(bankName) {
  const emblems = {
    'AMP Bank': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[16px] font-black">A</span>',
    'ubank': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[17px] font-black">u</span>',
    'Suncorp': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-amber-300/25 text-amber-200 text-[16px] font-black">S</span>',
    'MyState': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-300/25 text-emerald-200 text-[16px] font-black">M</span>',
    'Westpac': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[17px] font-black">W</span>',
    'ING': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-amber-200/25 text-amber-100 text-[14px] font-black">ING</span>',
    'ANZ Plus': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-sky-300/25 text-sky-100 text-[13px] font-black">ANZ</span>',
    'CommBank': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-amber-400 text-gray-950 text-[13px] font-black">CBA</span>',
    'Bankwest': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[14px] font-black">BW</span>',
    'BOQ': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[13px] font-black">BOQ</span>',
    'St.George': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[14px] font-black">SG</span>',
    'Bank of Melbourne': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[13px] font-black">BoM</span>',
    'BankSA': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[13px] font-black">BSA</span>',
    'Bank Australia': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[14px] font-black">BA</span>',
    'Great Southern Bank': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[13px] font-black">GSB</span>',
    'ME Bank': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[14px] font-black">ME</span>',
    'Macquarie': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[14px] font-black">MQG</span>',
    'Up Bank': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[15px] font-black">Up</span>',
    'Bendigo Bank': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[14px] font-black">BB</span>',
    'NAB': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[13px] font-black">NAB</span>',
    'Rabobank': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[13px] font-black">RABO</span>',
    'Virgin Money': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[14px] font-black">VM</span>',
    'Bank of China AU': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-amber-300/25 text-amber-100 text-[13px] font-black">中行</span>',
    'HSBC': '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[12px] font-black">HSBC</span>'
  };
  const badge = emblems[bankName] || '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-[14px] font-black">AU</span>';
  return `
    <div class="inline-flex items-center gap-2.5 min-w-0">
      ${badge}
      <span class="text-[21px] font-black tracking-tight leading-none text-white truncate">${bankName}</span>
    </div>
  `;
}

function fmtMoney(n) {
  if (hiddenBal) return '$***,***';
  return '$' + Math.round(n).toLocaleString('en-AU');
}

function syncCopy() {
  const c = COPY[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('txtHeaderMeta').textContent = c.headerMeta;
  document.getElementById('nav-wallet').textContent = c.tabWallet;
  document.getElementById('nav-calc').textContent = c.tabCalc;
  document.getElementById('nav-rates').textContent = c.tabRates;
  document.getElementById('nav-rba').textContent = c.tabRba;

  document.getElementById('hflt-all').textContent = c.holderAll;
  document.getElementById('hflt-self').textContent = c.holderSelf;
  document.getElementById('hflt-spouse').textContent = c.holderSpouse;
  document.getElementById('hflt-parents').textContent = c.holderParents;
  document.getElementById('btnSyncMode').textContent = syncMode === 'manual' ? c.syncManualBadge : c.syncAutoBadge;

  document.getElementById('txtTotalSavings').textContent = c.totalSavings;
  document.getElementById('txtBreakdown').textContent = c.breakdown;
  document.getElementById('txtProtectedMonth').textContent = c.protectedMonth;
  document.getElementById('txtProjectedAnnual').textContent = c.projectedAnnual;

  document.getElementById('lblSimDate').textContent = c.simLabel;
  const sel = document.getElementById('selSimDate');
  sel.options[0].textContent = c.simAuto;
  sel.options[1].textContent = c.simSafe;
  sel.options[2].textContent = c.simPending;
  sel.options[3].textContent = c.simHighRisk;

  document.getElementById('txtMyCards').textContent = c.myCards;
  document.getElementById('txtDeckHint').textContent = c.deckHint;
  document.getElementById('txtAddCard').textContent = c.addCard;

  document.getElementById('txtCalcHeading').textContent = c.calcHeading;
  document.getElementById('txtCalcDesc').textContent = c.calcDesc;
  document.getElementById('txtCalcAgeLabel').textContent = c.calcAgeLabel;
  document.getElementById('txtCalcAgeHint').textContent = c.calcAgeHint;
  document.getElementById('btnAgeYouth').textContent = c.btnAgeYouth;
  document.getElementById('btnAgeSenior').textContent = c.btnAgeSenior;
  document.getElementById('btnUseMonitored').textContent = c.useMonitored;
  document.getElementById('lblCalcBal').textContent = c.lblBal;
  document.getElementById('lblCalcCurr').textContent = c.lblCurr;
  document.getElementById('lblCalcTarg').textContent = c.lblTarg;
  document.getElementById('txtOffsetTitle').textContent = c.offsetTitle;
  document.getElementById('txtOffsetSub').textContent = c.offsetSub;
  document.getElementById('txtCalcLostAnnual').textContent = c.lostAnnual;
  document.getElementById('txtSplitHeading').textContent = c.splitHeading;
  document.getElementById('txtSplitSub').textContent = c.splitSub;

  document.getElementById('txtRatesHeading').textContent = c.ratesHeading;
  document.getElementById('txtEffDates').textContent = c.effDates;
  document.getElementById('flt-all').textContent = `${c.fltAll} (${rateCards.length})`;
  document.getElementById('flt-41plus').textContent = c.flt41Plus;
  document.getElementById('flt-no_hoops').textContent = c.fltNoHoops;
  document.getElementById('flt-intro').textContent = c.fltIntro;
  document.getElementById('flt-youth').textContent = c.fltYouth;

  document.getElementById('txtRbaBadge').textContent = c.rbaBadge;
  document.getElementById('txtRbaCountdown').textContent = c.rbaCountdown;
  document.getElementById('txtRbaCashLabel').textContent = c.rbaCashLabel;
  document.getElementById('txtRbaNextLabel').textContent = c.rbaNextLabel;
  document.getElementById('txtRbaTime').textContent = c.rbaTime;
  document.getElementById('txtRbaTip').textContent = c.rbaTip;
  document.getElementById('txtRbaTimelineTitle').textContent = c.rbaTimelineTitle;
  document.getElementById('txtRbaSource').textContent = c.rbaSource;

  document.getElementById('lnkPrivacy').textContent = c.privacy;
  document.getElementById('lnkExport').textContent = c.exportBtn;
  document.getElementById('lnkSupport').textContent = c.support;
  document.getElementById('txtDisclaimer').textContent = c.disclaimer;

  document.getElementById('txtModalTitle').textContent = c.modalTitle;
  document.getElementById('lblModalHolder').textContent = c.modalHolder;
  const selH = document.getElementById('selModalHolder');
  selH.options[0].textContent = c.holderOptSelf;
  selH.options[1].textContent = c.holderOptSpouse;
  selH.options[2].textContent = c.holderOptParents;
  document.getElementById('lblModalBank').textContent = c.modalBank;
  document.getElementById('lblCustomBankName').textContent = c.customBankName;
  document.getElementById('lblCustomBonus').textContent = c.customBonus;
  document.getElementById('lblCustomBase').textContent = c.customBase;
  document.getElementById('lblCustomCap').textContent = c.customCap;
  document.getElementById('lblCustomRuleType').textContent = c.customRuleType;
  document.getElementById('lblCustomSpendCount').textContent = c.customSpendCount;
  document.getElementById('lblModalBal').textContent = c.modalBal;
  document.getElementById('lblModalLast4').textContent = c.modalLast4;
  document.getElementById('lblModalNick').textContent = c.modalNick;
  document.getElementById('btnSaveCard').textContent = c.modalSave;

  document.getElementById('txtLedgerTitle').textContent = c.ledgerTitle;
  document.getElementById('txtLedgerPrevLabel').textContent = c.ledgerPrevLabel;
  document.getElementById('txtLedgerCurrLabel').textContent = c.ledgerCurrLabel;
  document.getElementById('btnLedgerTypeIn').textContent = c.ledgerTypeIn;
  document.getElementById('btnLedgerTypeOut').textContent = c.ledgerTypeOut;
  document.getElementById('lblLedgerAmt').textContent = c.ledgerAmtLabel;
  document.getElementById('txtLedgerCountSpend').textContent = c.ledgerCountSpend;
  document.getElementById('btnLedgerOverwrite').textContent = c.ledgerOverwrite;
  document.getElementById('btnLedgerApply').textContent = c.ledgerApply;

  document.getElementById('txtProTitle').textContent = c.proTitle;
  document.getElementById('txtTaxYearLabel').textContent = c.taxYearLabel;
  document.getElementById('txtTaxYearHint').textContent = c.taxYearHint;
  document.getElementById('txtBackupTitle').textContent = c.backupTitle;
  document.getElementById('btnExportJson').textContent = c.btnExportJson;
  document.getElementById('lblRestoreFile').textContent = c.lblRestoreFile;
  document.getElementById('btnRestorePaste').textContent = c.btnRestorePaste;
  document.getElementById('btnResetDemo').textContent = c.btnResetDemo;
}

function renderWallet() {
  const c = COPY[lang];
  const visibleCards = getFilteredWalletCards();
  let total = 0;
  let baseMo = 0;
  let maxMo = 0;
  let currentMo = 0;
  let brokenCount = 0;
  let capCount = 0;

  visibleCards.forEach(card => {
    const rule = runAutoRuleEngine(card);
    total += card.balance;
    baseMo += (card.balance * (card.baseRate / 100)) / 12;
    const elig = Math.min(card.balance, card.cap);
    const ex = Math.max(0, card.balance - card.cap);
    maxMo += ((elig * (card.bonusRate / 100)) + (ex * (card.baseRate / 100))) / 12;
    currentMo += rule.estMonthly;
    if (rule.broken) brokenCount++;
    if (card.balance > card.cap) capCount++;
  });

  const protectedMo = Math.max(0, currentMo - baseMo);
  const projectedAnnual = protectedMo * 12;
  const barPct = maxMo > 0 ? Math.min(100, Math.max(6, Math.round((currentMo / maxMo) * 100))) : 6;

  document.getElementById('heroTotalBal').textContent = fmtMoney(total);
  document.getElementById('txtBaseBar').textContent = `${c.baseBar}: $${Math.round(baseMo)}/m`;
  document.getElementById('txtMaxBar').textContent = `${c.maxBar}: $${Math.round(maxMo)}/m`;
  document.getElementById('heroBarFill').style.width = `${barPct}%`;
  document.getElementById('valProtectedMonth').textContent = hiddenBal ? '$***' : `$${Math.round(protectedMo).toLocaleString('en-AU')}`;
  document.getElementById('valProjectedAnnual').textContent = hiddenBal ? '$***' : `$${Math.round(projectedAnnual).toLocaleString('en-AU')}`;
  document.getElementById('valTaxYearEst').textContent = hiddenBal ? '$***' : `$${Math.round(currentMo * 12).toLocaleString('en-AU')}`;

  const rowsEl = document.getElementById('breakdownRows');
  rowsEl.classList.toggle('hidden', !breakdownExpanded);
  document.getElementById('breakdownChevron').textContent = breakdownExpanded ? '⌄' : '›';
  rowsEl.innerHTML = visibleCards.map(card => {
    const last4Str = card.last4 ? `•••• ${card.last4}` : c.noLast4;
    const holderStr = getHolderLabel(card.holder);
    return `
      <div class="flex items-center justify-between text-emerald-50/95">
        <span class="truncate pr-2">[${holderStr}] ${card.bank} · ${card.nick[lang]} (${last4Str})</span>
        <span class="font-bold shrink-0">${fmtMoney(card.balance)}</span>
      </div>
    `;
  }).join('');

  document.getElementById('pillBroken').textContent =
    lang === 'zh' ? `${brokenCount} 张卡本月已破功·建议止损搬家` : `${brokenCount} ${c.pillBroken}`;
  document.getElementById('pillCap').textContent =
    lang === 'zh' ? `${capCount} 张卡超出计息上限` : `${capCount} ${c.pillCap}`;

  const deckEl = document.getElementById('walletCardsDeck');
  deckEl.innerHTML = visibleCards.map((card, idx) => {
    const rule = runAutoRuleEngine(card);
    const isPulled = focusedCardId === card.id;
    const zIdx = isPulled ? 25 : idx + 1;
    const last4Str = card.last4 ? `•••• ${card.last4}` : c.noLast4;
    const holderStr = getHolderLabel(card.holder);
    const rateSub = rule.qualified ? c.bonusActive : `${c.fallBase} ${card.baseRate.toFixed(2)}%`;
    const estMoStr = hiddenBal ? '$***' : `$${Math.round(rule.estMonthly).toLocaleString('en-AU')}/m`;
    const capFormatted = card.cap >= 1000000 ? `$${(card.cap / 1000000).toFixed(1)}M` : `$${Math.round(card.cap / 1000)}k`;

    let dynamicRuleBlock = '';
    if (card.ruleType === 'no_hoops') {
      dynamicRuleBlock = `
        <div onclick="event.stopPropagation()" class="flex items-center justify-between gap-2 bg-emerald-950/55 border border-emerald-400/30 rounded-2xl px-3.5 py-2.5">
          <div>
            <div class="text-[14px] font-black text-emerald-300">${c.backNoHoopsTitle}</div>
            <div class="text-[12.5px] font-bold text-white/90 mt-0.5">${c.backNoHoopsDesc}</div>
          </div>
          <button type="button" onclick="openLedgerModal('${card.id}')"
            class="px-3 py-1.5 rounded-full bg-white/15 text-[12.5px] font-extrabold text-white shrink-0">
            ${c.backLedgerBtn}
          </button>
        </div>
      `;
    } else {
      const leftSideControls = [];
      if (card.ruleType === 'spend_and_growth' || card.ruleType === 'spend_only') {
        const spendTarget = card.spendTarget || 5;
        const spendDone = card.spendDone || 0;
        const quickTapBtn = spendDone < spendTarget
          ? `<button type="button" onclick="event.stopPropagation(); adjustCardSpend('${card.id}', 1)" class="px-2.5 py-0.5 rounded-full bg-emerald-400 text-gray-950 text-[11.5px] font-black">${c.backQuickTapBtn}</button>`
          : '';
        if (spendTarget <= 8) {
          const dots = Array.from({ length: spendTarget }, (_, i) => {
            const filled = i < spendDone;
            return `
              <button type="button" onclick="event.stopPropagation(); setCardSpend('${card.id}', ${i + 1})"
                class="w-7 h-7 rounded-full text-[13px] font-black flex items-center justify-center transition active:scale-90 ${filled ? 'bg-emerald-400 text-gray-950' : 'bg-white/15 text-white/75 border border-white/25'}">
                ${i + 1}
              </button>
            `;
          }).join('');
          leftSideControls.push(`
            <div>
              <div class="flex items-center gap-1.5 mb-1">
                <span class="text-[12px] font-bold text-white/75">${c.backSpendTrack} (${spendDone}/${spendTarget})</span>
                ${quickTapBtn}
              </div>
              <div class="flex items-center gap-1 flex-wrap">${dots}</div>
            </div>
          `);
        } else {
        leftSideControls.push(`
          <div>
            <div class="text-[11px] font-bold text-white/75 mb-0.5">${c.backSpendTrack} (${spendDone}/${spendTarget})</div>
            <div class="flex items-center gap-1">
              <button type="button" onclick="event.stopPropagation(); adjustCardSpend('${card.id}', -1)"
                class="w-7 h-7 rounded-full bg-white/15 text-[14px] font-black text-white flex items-center justify-center shrink-0">−</button>
              <span class="px-2 py-0.5 rounded-lg bg-black/30 text-[12.5px] font-black whitespace-nowrap ${spendDone >= spendTarget ? 'text-emerald-300' : 'text-amber-200'}">${spendDone} / ${spendTarget}</span>
              <button type="button" onclick="event.stopPropagation(); adjustCardSpend('${card.id}', 1)"
                class="px-2.5 h-7 rounded-full bg-emerald-400 text-[12px] font-black text-gray-950 flex items-center justify-center shrink-0 whitespace-nowrap">+1 笔</button>
            </div>
          </div>
        `);
      }
    } else if (card.ruleType === 'deposit_only') {
      const depDone = card.depositDone || 0;
      const depTarget = card.depositTarget || 500;
      const depOk = depDone >= depTarget;
      leftSideControls.push(`
        <div>
          <div class="text-[11px] font-bold text-white/75 mb-0.5">${c.backDepositTrack} ($${depDone}/$${depTarget})</div>
          <button type="button" onclick="event.stopPropagation(); toggleCardDeposit('${card.id}')"
            class="px-2.5 py-1 rounded-full text-[11.5px] font-extrabold whitespace-nowrap ${depOk ? 'bg-emerald-400 text-gray-950' : 'bg-amber-400/30 text-amber-100 border border-amber-300/35'}">
            ${depOk ? (lang === 'zh' ? '✓ 本月转入已达标' : '✓ Deposit Met') : (lang === 'zh' ? '点此标记已转入' : 'Mark Deposited')}
          </button>
        </div>
      `);
    } else if (card.ruleType === 'growth_only') {
      const diff = rule.netGrowth;
      const diffStr = diff >= 0 ? `+$${Math.round(diff).toLocaleString('en-AU')}` : `-$${Math.abs(Math.round(diff)).toLocaleString('en-AU')}`;
      const needMore = Math.max(0, (card.minGrowth || 0) - diff);
      leftSideControls.push(`
        <div>
          <div class="text-[11px] font-bold text-white/75">${c.backGrowthCalc} (≥ $${card.minGrowth || 0})</div>
          <div class="text-[14px] font-black ${rule.broken ? 'text-red-300' : 'text-emerald-300'} mt-0.5 whitespace-nowrap">
            ${diffStr} ${needMore > 0 ? (lang === 'zh' ? `(差$${Math.ceil(needMore)})` : `(-$${Math.ceil(needMore)})`) : '✓'}
          </div>
        </div>
      `);
    }

    const diff = rule.netGrowth;
    const diffStr = diff >= 0 ? `+$${Math.round(diff)}` : `-$${Math.abs(Math.round(diff))}`;
    const needGrowth = Math.max(0, (card.minGrowth || 0) - diff);
    const rescueText = rule.broken && needGrowth > 0
      ? (lang === 'zh' ? `PayID 补入 $${Math.ceil(needGrowth)} 救回` : `PayID +$${Math.ceil(needGrowth)} to rescue`)
      : '';
    dynamicRuleBlock = `
      <div onclick="event.stopPropagation()" class="flex items-center justify-between gap-2 bg-white/[0.07] border border-white/15 rounded-xl px-2.5 py-1.5">
        <div class="min-w-0">${leftSideControls.join('')}</div>
        <div class="flex flex-col items-end gap-1 shrink-0">
          ${(card.ruleType === 'spend_and_growth' || card.ruleType === 'growth_only') ? `
            <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold whitespace-nowrap ${rule.broken ? 'bg-red-500/35 text-red-200 border border-red-300/35' : 'bg-emerald-500/30 text-emerald-200 border border-emerald-300/30'}">
              ${lang === 'zh' ? '净增长' : 'Growth'} ${diffStr} ${rescueText ? `· ${rescueText}` : ''}
            </span>
          ` : ''}
          <button type="button" onclick="openLedgerModal('${card.id}')"
            class="px-2.5 py-0.5 rounded-full bg-white/15 text-[11.5px] font-extrabold text-white whitespace-nowrap">
            ${c.backLedgerBtn}
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div id="stack-${card.id}" style="z-index: ${zIdx};" class="wallet-stack-item ${isPulled ? 'pulled' : ''}">
      <div class="card-scene">
        <div class="card-3d ${card.flipped ? 'flipped' : ''}">
          <div onclick="flipWalletCard('${card.id}')" class="card-face card-front wallet-rim ${card.gradient} text-white p-5 cursor-pointer">
            <div class="flex items-start justify-between gap-2">
              <div class="space-y-2.5 min-w-0">
                <div class="flex items-center gap-2">
                  ${renderBankBrandMark(card.bank)}
                </div>
                <div class="flex items-center gap-2.5">
                  <span class="emv-chip" aria-hidden="true"></span>
                  ${renderContactlessIcon()}
                  <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-[14px] font-extrabold">${holderStr}</span>
                </div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-[42px] font-black leading-none tracking-tight">${rule.activeRate.toFixed(2)}%</div>
                <div class="text-[15px] font-extrabold text-white/95 mt-1">${rateSub}</div>
                <span class="inline-block mt-1.5 px-3 py-0.5 rounded-full text-[13px] font-extrabold ${rule.badgeClass}">${rule.badgeText}</span>
              </div>
            </div>

            <div class="flex items-center justify-between gap-2 pt-1">
              <span class="text-[19px] font-extrabold tracking-[0.16em] text-white">${last4Str}</span>
              <span class="text-[13px] font-bold text-white/80">${c.flipBtn}</span>
            </div>

            <div class="pt-2.5 border-t border-white/20 flex items-baseline justify-between gap-2 text-[17px]">
              <span class="font-extrabold text-white truncate">${card.nick[lang]} · ${fmtMoney(card.balance)}</span>
              <span class="font-black text-emerald-200 shrink-0">${estMoStr}</span>
            </div>
          </div>

          <div onclick="flipWalletCard('${card.id}')" class="card-face card-back wallet-rim bg-[#141820] text-white p-3.5 flex flex-col justify-between gap-1.5 cursor-pointer">
            <div>
              <div class="card-magstripe"></div>
              <div class="mt-1.5 card-sigstrip px-2.5 py-0.5 flex items-center justify-between gap-2 text-[12.5px] font-black">
                <span class="truncate">${card.bank} · ${last4Str}</span>
                <span class="text-gray-900 shrink-0 whitespace-nowrap">${c.backCap} ${capFormatted}</span>
              </div>
            </div>

            ${dynamicRuleBlock}

            <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl ${rule.broken ? 'bg-red-950/75 border border-red-400/40' : 'bg-amber-950/45 border border-amber-400/25'}">
              <p class="text-[12px] font-extrabold text-white leading-snug line-clamp-2 flex-1">
                ${rule.broken ? rule.alertText : card.pitfall[lang]}
              </p>
              ${rule.broken ? `
                <button type="button" onclick="event.stopPropagation(); triggerStopLoss('${card.id}')" class="px-2.5 py-1 rounded-full bg-[#EF4444] text-white text-[11.5px] font-black shrink-0 whitespace-nowrap shadow-xs">
                  ${c.backStopLossBtn}
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
    }

    return `
      <div id="stack-${card.id}" style="z-index: ${zIdx};" class="wallet-stack-item ${isPulled ? 'pulled' : ''}">
        <div class="card-scene">
          <div class="card-3d ${card.flipped ? 'flipped' : ''}">
            <div onclick="flipWalletCard('${card.id}')" class="card-face card-front wallet-rim ${card.gradient} text-white p-5 cursor-pointer">
              <div class="flex items-start justify-between gap-2">
                <div class="space-y-2.5 min-w-0">
                  <div class="flex items-center gap-2">
                    ${renderBankBrandMark(card.bank)}
                  </div>
                  <div class="flex items-center gap-2.5">
                    <span class="emv-chip" aria-hidden="true"></span>
                    ${renderContactlessIcon()}
                    <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-[14px] font-extrabold">${holderStr}</span>
                  </div>
                </div>
                <div class="text-right shrink-0">
                  <div class="text-[42px] font-black leading-none tracking-tight">${rule.activeRate.toFixed(2)}%</div>
                  <div class="text-[15px] font-extrabold text-white/95 mt-1">${rateSub}</div>
                  <span class="inline-block mt-1.5 px-3 py-0.5 rounded-full text-[13px] font-extrabold ${rule.badgeClass}">${rule.badgeText}</span>
                </div>
              </div>

              <div class="flex items-center justify-between gap-2 pt-1">
                <span class="text-[19px] font-extrabold tracking-[0.16em] text-white">${last4Str}</span>
                <span class="text-[13px] font-bold text-white/80">${c.flipBtn}</span>
              </div>

              <div class="pt-2.5 border-t border-white/20 flex items-baseline justify-between gap-2 text-[17px]">
                <span class="font-extrabold text-white truncate">${card.nick[lang]} · ${fmtMoney(card.balance)}</span>
                <span class="font-black text-emerald-200 shrink-0">${estMoStr}</span>
              </div>
            </div>

            <div onclick="flipWalletCard('${card.id}')" class="card-face card-back wallet-rim bg-[#141820] text-white p-4 flex flex-col justify-between cursor-pointer">
              <div>
                <div class="card-magstripe"></div>
                <div class="mt-2 card-sigstrip px-3 py-1 flex items-center justify-between text-[14px] font-black">
                  <span class="truncate">${card.bank} · ${last4Str}</span>
                  <span class="text-gray-900 shrink-0">${c.backCap} ${capFormatted}</span>
                </div>
              </div>

              ${dynamicRuleBlock}

              <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl ${rule.broken ? 'bg-red-950/75 border border-red-400/40' : 'bg-amber-950/45 border border-amber-400/25'}">
                <p class="text-[13.5px] font-extrabold text-white leading-snug line-clamp-2 flex-1">
                  ${rule.broken ? rule.alertText : card.pitfall[lang]}
                </p>
                ${rule.broken ? `
                  <button type="button" onclick="event.stopPropagation(); triggerStopLoss('${card.id}')" class="px-3 py-1.5 rounded-full bg-[#EF4444] text-white text-[13px] font-black shrink-0 shadow-xs">
                    ${c.backStopLossBtn}
                  </button>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

window.setCardSpend = function(id, count) {
  const target = walletCards.find(c => c.id === id);
  if (!target) return;
  target.spendDone = target.spendDone === count ? count - 1 : count;
  saveLocalState();
  renderWallet();
  if (target.spendDone >= (target.spendTarget || 5)) {
    notify(COPY[lang].toastSpendDone);
  }
};

window.adjustCardSpend = function(id, delta) {
  const target = walletCards.find(c => c.id === id);
  if (!target) return;
  const maxVal = Math.max(50, (target.spendTarget || 20) + 10);
  target.spendDone = Math.min(maxVal, Math.max(0, (target.spendDone || 0) + delta));
  saveLocalState();
  renderWallet();
  if (delta > 0 && target.spendDone === (target.spendTarget || 20)) {
    notify(COPY[lang].toastSpendDone);
  }
};

window.toggleCardDeposit = function(id) {
  const target = walletCards.find(c => c.id === id);
  if (!target) return;
  const req = target.depositTarget || 500;
  target.depositDone = (target.depositDone || 0) >= req ? 0 : req;
  saveLocalState();
  renderWallet();
};

window.openLedgerModal = function(id) {
  const target = walletCards.find(c => c.id === id);
  if (!target) return;
  activeLedgerCardId = id;
  document.getElementById('ledgerCardBadge').textContent = `${target.bank} · ${target.nick[lang]}`;
  document.getElementById('valLedgerPrev').textContent = fmtMoney(target.prevMonthBalance ?? target.balance);
  document.getElementById('valLedgerCurr').textContent = fmtMoney(target.balance);
  document.getElementById('inpLedgerAmt').value = '600';
  document.getElementById('chkLedgerCountSpend').checked = false;
  setLedgerType('in');
  const lm = document.getElementById('ledgerModal');
  lm.classList.remove('hidden');
  lm.classList.add('flex');
};

window.setLedgerType = function(t) {
  ledgerEntryType = t;
  const isIn = t === 'in';
  document.getElementById('btnLedgerTypeIn').className = isIn
    ? 'py-2.5 rounded-xl bg-emerald-600 text-white font-extrabold text-[14px]'
    : 'py-2.5 rounded-xl bg-gray-100 text-gray-700 font-extrabold text-[14px]';
  document.getElementById('btnLedgerTypeOut').className = !isIn
    ? 'py-2.5 rounded-xl bg-red-600 text-white font-extrabold text-[14px]'
    : 'py-2.5 rounded-xl bg-gray-100 text-gray-700 font-extrabold text-[14px]';
  document.getElementById('chkLedgerCountSpend').checked = !isIn;
};

window.setLedgerQuickAmt = function(amt) {
  document.getElementById('inpLedgerAmt').value = String(amt);
};

window.applyLedgerEntry = function() {
  const target = walletCards.find(c => c.id === activeLedgerCardId);
  if (!target) return;
  const amt = Math.max(0, parseFloat(document.getElementById('inpLedgerAmt').value) || 0);
  if (ledgerEntryType === 'in') {
    target.balance = Math.round(target.balance + amt);
    if (target.ruleType === 'deposit_only') {
      target.depositDone = (target.depositDone || 0) + amt;
    }
  } else {
    target.balance = Math.max(0, Math.round(target.balance - amt));
  }
  if (document.getElementById('chkLedgerCountSpend').checked && (target.ruleType === 'spend_and_growth' || target.ruleType === 'spend_only')) {
    target.spendDone = (target.spendDone || 0) + 1;
  }
  document.getElementById('ledgerModal').classList.add('hidden');
  document.getElementById('ledgerModal').classList.remove('flex');
  saveLocalState();
  renderWallet();
  renderCalc();
  notify(COPY[lang].toastLedgerSaved);
};

window.promptOverwriteBalance = function() {
  const target = walletCards.find(c => c.id === activeLedgerCardId);
  if (!target) return;
  const raw = window.prompt(COPY[lang].promptNewBal, String(target.balance));
  if (raw === null) return;
  const val = parseFloat(raw);
  if (!isNaN(val) && val >= 0) {
    target.balance = Math.round(val);
    document.getElementById('ledgerModal').classList.add('hidden');
    document.getElementById('ledgerModal').classList.remove('flex');
    renderWallet();
    renderCalc();
    notify(COPY[lang].toastLedgerSaved);
  }
};

window.triggerStopLoss = function(id) {
  const target = walletCards.find(c => c.id === id);
  if (!target) return;
  document.getElementById('inpCalcBal').value = target.balance;
  document.getElementById('inpCalcCurr').value = target.baseRate.toFixed(2);
  document.getElementById('inpCalcTarg').value = '5.75';
  renderCalc();
  switchTab('calc');
  notify(COPY[lang].toastStopLoss);
};

window.flipWalletCard = function(id) {
  const target = walletCards.find(c => c.id === id);
  if (!target) return;
  const nextFlipped = !target.flipped;
  target.flipped = nextFlipped;
  focusedCardId = nextFlipped ? id : null;
  renderWallet();
};

window.inspectBrokenCard = function() {
  const visible = getFilteredWalletCards();
  const broken = visible.find(c => runAutoRuleEngine(c).broken);
  if (!broken) return;
  focusedCardId = broken.id;
  broken.flipped = true;
  renderWallet();
  document.getElementById(`stack-${broken.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

window.setCalcBal = function(val) {
  document.getElementById('inpCalcBal').value = val;
  renderCalc();
};

window.setCalcMonitored = function() {
  const sum = getFilteredWalletCards().reduce((acc, c) => acc + c.balance, 0);
  document.getElementById('inpCalcBal').value = sum;
  renderCalc();
};

window.setCalcAgeGroup = function(group) {
  calcAgeGroup = group;
  const isYouth = group === 'youth';
  document.getElementById('btnAgeYouth').className = isYouth
    ? 'px-2.5 py-1 rounded-lg text-[12.5px] font-extrabold bg-[#111827] text-white'
    : 'px-2.5 py-1 rounded-lg text-[12.5px] font-bold text-gray-600';
  document.getElementById('btnAgeSenior').className = !isYouth
    ? 'px-2.5 py-1 rounded-lg text-[12.5px] font-extrabold bg-[#111827] text-white'
    : 'px-2.5 py-1 rounded-lg text-[12.5px] font-bold text-gray-600';
  document.getElementById('txtCalcTopBadge').textContent = isYouth ? 'Top 6.25%' : '41+ Top 6.00%';
  document.getElementById('inpCalcTarg').value = isYouth ? '6.20' : '6.00';
  renderCalc();
};

function renderCalc() {
  const c = COPY[lang];
  const bal = Math.max(0, parseFloat(document.getElementById('inpCalcBal').value) || 0);
  const curr = Math.max(0, parseFloat(document.getElementById('inpCalcCurr').value) || 0);
  const targ = Math.max(0, parseFloat(document.getElementById('inpCalcTarg').value) || 0);

  const effTarg = offsetEnabled ? (targ / (1 - 0.32)) : targ;
  const spread = Math.max(0, effTarg - curr);
  const annual = bal * (spread / 100);
  const monthly = annual / 12;
  const daily = annual / 365;

  document.getElementById('txtCalcEffRate').textContent = `${c.rateGap} ${spread.toFixed(2)}%`;
  document.getElementById('valCalcAnnual').textContent = `$${Math.round(annual).toLocaleString('en-AU')} ${c.perYear}`;
  document.getElementById('valCalcMonthly').textContent = `${c.monthlyLoss} $${Math.round(monthly).toLocaleString('en-AU')}`;
  document.getElementById('valCalcDaily').textContent = `${c.dailyLoss} $${Math.round(daily).toLocaleString('en-AU')}`;
  document.getElementById('txtCalcRescueHint').textContent = lang === 'zh'
    ? `澳储习惯提示：${calcAgeGroup === '41plus' ? '41岁+ 建议优先选零条件/全年龄高息与配偶分户（30% 边际税率参考）' : '利用 PayID/Osko 固定转入并提前 2 天刷卡入账'}，可减少这笔 $${Math.round(annual).toLocaleString('en-AU')}/年 利息流失。`
    : `AU Habit Tip: ${calcAgeGroup === '41plus' ? 'Prioritise 41+ / all-age high-rate & lower-tax spouse splits' : 'Use PayID/Osko sweeps & settle card taps 2+ days early'} to keep up to $${Math.round(annual).toLocaleString('en-AU')}/yr.`;

  const cardsSorted = [...getFilteredWalletCards()].sort((a, b) => b.bonusRate - a.bonusRate);
  const totalMonitored = cardsSorted.reduce((s, item) => s + item.balance, 0);
  document.getElementById('txtSplitTotal').textContent = `$${totalMonitored.toLocaleString('en-AU')}`;

  let remaining = totalMonitored;
  const splitRows = cardsSorted.map(card => {
    const alloc = Math.min(remaining, card.cap);
    remaining = Math.max(0, remaining - alloc);
    const estYr = alloc * (card.bonusRate / 100);
    return `
      <div class="flex items-center justify-between p-3 rounded-2xl bg-[#F3F4F6] text-[14px]">
        <div>
          <div class="font-extrabold text-gray-900">[${getHolderLabel(card.holder)}] ${card.bank} · ${card.bonusRate.toFixed(2)}%</div>
          <div class="text-[12.5px] font-semibold text-gray-500">${c.backCap}: $${card.cap.toLocaleString('en-AU')}</div>
        </div>
        <div class="text-right">
          <div class="font-black text-gray-900">$${alloc.toLocaleString('en-AU')}</div>
          <div class="text-[12.5px] font-extrabold text-emerald-700">+$${Math.round(estYr).toLocaleString('en-AU')}/yr</div>
        </div>
      </div>
    `;
  });

  if (remaining > 0) {
    splitRows.push(`
      <div class="flex items-center justify-between p-3 rounded-2xl bg-amber-50 border border-amber-200 text-[13.5px]">
        <span class="font-bold text-amber-900 pr-2">${c.splitOverflow}</span>
        <span class="font-black text-amber-800 shrink-0">$${remaining.toLocaleString('en-AU')}</span>
      </div>
    `);
  }

  document.getElementById('smartSplitRows').innerHTML = splitRows.join('');
}

function renderRates() {
  const c = COPY[lang];
  const rows = filterKey === 'all' ? rateCards : rateCards.filter(r => r.tags.includes(filterKey));

  document.getElementById('rateCardsList').innerHTML = rows.map(r => {
    const est50k = Math.round((50000 * (r.rate / 100)) / 12);
    const primaryProd = lang === 'zh' ? r.prodZh : r.prodEn;
    const secondaryProd = lang === 'zh' ? r.prodEn : '';
    const rateDisplay = r.closedRetail ? (lang === 'zh' ? '停新户' : 'Closed') : `${r.rate.toFixed(2)}%`;
    const capDisplay = r.closedRetail ? (lang === 'zh' ? '零售业务退出' : 'Retail Exit') : `${c.capShort} ${r.capText}`;
    const monthlyDisplay = r.closedRetail ? '—' : `~$${est50k}/m`;
    return `
      <div class="card-scene">
        <div class="card-3d ${r.flipped ? 'flipped' : ''}">
          <div onclick="flipRateCard('${r.id}')" class="card-face card-front wallet-rim ${r.gradient} text-white p-5 cursor-pointer">
            <div class="flex items-start justify-between gap-2">
              <div class="space-y-2 min-w-0">
                <div>
                  ${renderBankBrandMark(r.bank)}
                  <div class="text-[17px] font-extrabold text-white mt-1.5 truncate">${primaryProd}</div>
                  ${secondaryProd ? `<div class="text-[13px] font-bold text-white/80 truncate">${secondaryProd}</div>` : ''}
                </div>
                <div class="flex items-center gap-3 pt-0.5">
                  <span class="emv-chip" aria-hidden="true"></span>
                  ${renderContactlessIcon()}
                </div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-[38px] font-black leading-none tracking-tight">${rateDisplay}</div>
                <div class="text-[15px] font-extrabold ${r.closedRetail ? 'text-amber-300' : 'text-emerald-200'} mt-1">${capDisplay}</div>
                <div class="text-[15px] font-extrabold text-white/95 mt-0.5">${monthlyDisplay}</div>
              </div>
            </div>

            <div class="flex items-center justify-between gap-2 pt-1">
              <span class="text-[15px] font-extrabold tracking-wider text-white/90">${r.date}</span>
              <span class="text-[13px] font-bold text-white/80 shrink-0">${c.flipCard}</span>
            </div>

            <div class="pt-2 border-t border-white/20 flex items-center justify-between gap-2 text-[15px]">
              <span class="font-extrabold text-white truncate">${r.bank}</span>
              <span class="text-white/95 font-bold shrink-0">${r.closedRetail ? (lang === 'zh' ? '请勿新开户' : 'Do Not Apply') : c.est50k}</span>
            </div>
          </div>

          <div onclick="flipRateCard('${r.id}')" class="card-face card-back wallet-rim bg-[#141820] text-white p-4 flex flex-col justify-between cursor-pointer">
            <div>
              <div class="card-magstripe"></div>
              <div class="mt-2 card-sigstrip px-3 py-1 flex items-center justify-between text-[14px] font-black">
                <span class="truncate">${r.bank}</span>
                <span class="text-gray-900 shrink-0">${capDisplay}</span>
              </div>
            </div>

            <div class="space-y-1.5">
              <div class="px-3 py-2 rounded-xl bg-white/[0.08] border border-white/15">
                <div class="text-[12px] font-black text-emerald-300">${c.backCond}</div>
                <p class="text-[14.5px] font-extrabold text-white leading-snug line-clamp-1">${r.cond[lang]}</p>
              </div>
              <div class="px-3 py-2 rounded-xl bg-amber-950/65 border border-amber-400/30">
                <div class="text-[12px] font-black text-amber-300">${c.backPitfall}</div>
                <p class="text-[14.5px] font-extrabold text-white leading-snug line-clamp-1">${r.pitfall[lang]}</p>
              </div>
            </div>

            <div class="flex items-center justify-between gap-2">
              <span class="text-[14px] font-extrabold text-white/80">${r.date}</span>
              ${r.closedRetail ? `
                <span class="px-3.5 py-1.5 rounded-full bg-red-500/25 border border-red-400/40 text-red-200 text-[13px] font-extrabold">
                  ${lang === 'zh' ? '已停止新零售开户' : 'New Retail Closed'}
                </span>
              ` : `
                <button type="button" onclick="event.stopPropagation(); sendRateToCalc(${r.rate})" class="px-4 py-1.5 rounded-full bg-[#007AFF] text-white text-[13.5px] font-extrabold">
                  ${c.sendToCalc} (${r.rate.toFixed(2)}%)
                </button>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

window.flipRateCard = function(id) {
  const target = rateCards.find(r => r.id === id);
  if (!target) return;
  target.flipped = !target.flipped;
  renderRates();
};

window.sendRateToCalc = function(rateVal) {
  document.getElementById('inpCalcTarg').value = rateVal.toFixed(2);
  renderCalc();
  switchTab('calc');
  notify(COPY[lang].toastCalcSent);
};

function switchTab(view) {
  document.querySelectorAll('.nav-tab').forEach(btn => {
    const active = btn.dataset.view === view;
    btn.className = active
      ? 'nav-tab py-1.5 rounded-lg text-[13px] font-extrabold bg-white text-gray-900 shadow-2xs transition truncate px-1'
      : 'nav-tab py-1.5 rounded-lg text-[13px] font-bold text-gray-500 transition truncate px-1';
  });
  ['wallet', 'calc', 'rates', 'rba'].forEach(v => {
    document.getElementById(`view-${v}`).classList.toggle('hidden', v !== view);
  });
}

function renderRba() {
  const listEl = document.getElementById('rbaEventsList');
  listEl.innerHTML = rbaEvents.map(ev => `
    <div class="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-2xs space-y-1.5">
      <div class="flex items-center justify-between gap-2">
        <span class="px-2.5 py-0.5 rounded-full text-[12.5px] font-extrabold ${ev.badgeClass}">${ev.tag[lang]}</span>
        <span class="text-[14px] font-extrabold text-gray-500">${ev.date}</span>
      </div>
      <div class="text-[16px] font-extrabold text-gray-900 leading-snug">${ev.title[lang]}</div>
      <p class="text-[14px] text-gray-600 leading-snug">${ev.desc[lang]}</p>
    </div>
  `).join('');
}

window.openProDrawer = function() {
  const pm = document.getElementById('proModal');
  pm.classList.remove('hidden');
  pm.classList.add('flex');
};

window.setSyncMode = function(mode) {
  syncMode = mode;
  const isManual = mode === 'manual';
  document.getElementById('btnChooseManual').className = isManual
    ? 'py-2.5 px-3 rounded-xl bg-gray-900 text-white text-[13px] font-extrabold text-left'
    : 'py-2.5 px-3 rounded-xl bg-white border border-gray-300 text-gray-900 text-[13px] font-extrabold text-left';
  document.getElementById('btnChooseAuto').className = !isManual
    ? 'py-2.5 px-3 rounded-xl bg-amber-500 text-white text-[13px] font-extrabold text-left'
    : 'py-2.5 px-3 rounded-xl bg-white border border-gray-300 text-gray-900 text-[13px] font-extrabold text-left';
  saveLocalState();
  syncCopy();
  notify(isManual ? COPY[lang].toastSyncManual : COPY[lang].toastSyncAuto);
};

window.toggleSyncMode = function() {
  setSyncMode(syncMode === 'manual' ? 'auto' : 'manual');
};

window.exportBackupJson = function() {
  const payload = JSON.stringify({
    app: 'AU RateGuard',
    version: '2.2.0',
    exportedAt: '2026-12-02',
    syncMode,
    cards: walletCards
  }, null, 2);

  const ta = document.createElement('textarea');
  ta.value = payload;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch (e) {}
  document.body.removeChild(ta);

  try {
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'au-rateguard-backup-2026-12-02.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (e) {}

  notify(COPY[lang].toastBackup);
};

function applyRestoredJsonString(rawStr) {
  try {
    const parsed = JSON.parse(rawStr);
    const list = Array.isArray(parsed) ? parsed : parsed.cards;
    if (!Array.isArray(list) || list.length === 0) throw new Error('Invalid cards');
    walletCards = list;
    if (parsed.syncMode === 'manual' || parsed.syncMode === 'auto') {
      syncMode = parsed.syncMode;
    }
    focusedCardId = null;
    syncCopy();
    renderWallet();
    renderCalc();
    notify(COPY[lang].toastRestored);
  } catch (e) {
    notify(COPY[lang].toastRestoreErr);
  }
}

window.handleRestoreFile = function(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    applyRestoredJsonString(String(e.target.result || ''));
  };
  reader.readAsText(file);
};

window.restoreFromPaste = function() {
  const raw = document.getElementById('txtRestorePaste').value.trim();
  if (!raw) {
    notify(COPY[lang].toastRestoreErr);
    return;
  }
  applyRestoredJsonString(raw);
};

window.resetDemoState = function() {
  walletCards = JSON.parse(JSON.stringify(INITIAL_WALLET_CARDS));
  holderFilter = 'all';
  focusedCardId = null;
  document.querySelectorAll('.hflt-btn').forEach(b => {
    const active = b.dataset.holder === 'all';
    b.className = active
      ? 'hflt-btn px-3 py-1.5 rounded-full text-[13px] font-extrabold bg-[#111827] text-white shrink-0'
      : 'hflt-btn px-3 py-1.5 rounded-full text-[13px] font-bold bg-white text-gray-700 border border-gray-200 shrink-0';
  });
  try { localStorage.removeItem('au_rateguard_v22_state'); } catch (e) {}
  renderWallet();
  renderCalc();
  notify(COPY[lang].toastReset);
};

document.querySelectorAll('.nav-tab').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.view));
});

document.querySelectorAll('.hflt-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    holderFilter = btn.dataset.holder;
    document.querySelectorAll('.hflt-btn').forEach(b => {
      const active = b.dataset.holder === holderFilter;
      b.className = active
        ? 'hflt-btn px-3 py-1.5 rounded-full text-[13px] font-extrabold bg-[#111827] text-white shrink-0'
        : 'hflt-btn px-3 py-1.5 rounded-full text-[13px] font-bold bg-white text-gray-700 border border-gray-200 shrink-0';
    });
    renderWallet();
    renderCalc();
  });
});

document.getElementById('btnShield').addEventListener('click', () => {
  shieldTapCount++;
  if (shieldTapCount >= 5) {
    shieldTapCount = 0;
    document.getElementById('devDebugBar').classList.remove('hidden');
    notify(COPY[lang].toastDebug);
  }
});

document.getElementById('btnHideDebug').addEventListener('click', () => {
  document.getElementById('devDebugBar').classList.add('hidden');
});

document.getElementById('selSimDate').addEventListener('change', e => {
  debugMode = e.target.value;
  renderWallet();
});

document.getElementById('btnMask').addEventListener('click', () => {
  hiddenBal = !hiddenBal;
  document.getElementById('iconEyeOpen').classList.toggle('hidden', hiddenBal);
  document.getElementById('iconEyeClosed').classList.toggle('hidden', !hiddenBal);
  renderWallet();
});

document.getElementById('btnBreakdown').addEventListener('click', () => {
  breakdownExpanded = !breakdownExpanded;
  renderWallet();
});

['inpCalcBal', 'inpCalcCurr', 'inpCalcTarg'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderCalc);
});

document.getElementById('btnOffset').addEventListener('click', () => {
  offsetEnabled = !offsetEnabled;
  const sw = document.getElementById('btnOffset');
  const kb = document.getElementById('knobOffset');
  sw.classList.toggle('bg-emerald-600', offsetEnabled);
  sw.classList.toggle('bg-gray-200', !offsetEnabled);
  kb.classList.toggle('translate-x-5', offsetEnabled);
  renderCalc();
});

document.querySelectorAll('.flt-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    filterKey = btn.dataset.filter;
    document.querySelectorAll('.flt-btn').forEach(b => {
      const active = b.dataset.filter === filterKey;
      b.className = active
        ? 'flt-btn px-3.5 py-2 rounded-full text-[13px] font-bold bg-[#111827] text-white shrink-0'
        : 'flt-btn px-3.5 py-2 rounded-full text-[13px] font-bold bg-white text-gray-700 border border-gray-200 shrink-0';
    });
    renderRates();
  });
});

const modal = document.getElementById('addCardModal');
document.getElementById('btnOpenAdd').addEventListener('click', () => {
  modal.classList.remove('hidden');
  modal.classList.add('flex');
});
document.getElementById('btnCloseModal').addEventListener('click', () => {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
});

document.getElementById('btnCloseLedger').addEventListener('click', () => {
  document.getElementById('ledgerModal').classList.add('hidden');
  document.getElementById('ledgerModal').classList.remove('flex');
});

const proModal = document.getElementById('proModal');
document.getElementById('btnPro').addEventListener('click', openProDrawer);
document.getElementById('btnClosePro').addEventListener('click', () => {
  proModal.classList.add('hidden');
  proModal.classList.remove('flex');
});

document.getElementById('selModalBank').addEventListener('change', e => {
  document.getElementById('customBankFields').classList.toggle('hidden', e.target.value !== 'custom');
});

document.getElementById('btnSaveCard').addEventListener('click', () => {
  const holder = document.getElementById('selModalHolder').value || 'self';
  const choice = document.getElementById('selModalBank').value;
  const bal = parseFloat(document.getElementById('inpModalBal').value) || 20000;
  const last4 = document.getElementById('inpModalLast4').value.trim();
  const nickRaw = document.getElementById('inpModalNick').value.trim();

  const presets = {
    ubank: { bank: 'ubank', cap: 250000, baseRate: 0.00, bonusRate: 5.60, ruleType: 'deposit_only', spendTarget: 0, minGrowth: 0, depositDone: 500, depositTarget: 500, gradient: 'bg-gradient-to-br from-[#BE123C] via-[#9F1239] to-[#4C0519]', pitfall: { zh: '每月必须转入 $500+，无需刷卡、允许取款。', en: 'Deposit $500+/mo; no card spend required.' } },
    anzplus: { bank: 'ANZ Plus', cap: 250000, baseRate: 0.50, bonusRate: 5.60, ruleType: 'growth_only', spendTarget: 0, minGrowth: 100, gradient: 'bg-gradient-to-br from-[#0369A1] via-[#075985] to-[#082F49]', pitfall: { zh: '无需刷卡！每月余额比上月底多至少 $100 即可。', en: 'No card spend! Grow balance by ≥ $100 over last month.' } },
    commbank: { bank: 'CommBank', cap: 250000, baseRate: 0.35, bonusRate: 5.75, ruleType: 'no_hoops', spendTarget: 0, minGrowth: 0, introDaysLeft: 140, gradient: 'bg-gradient-to-br from-[#27272A] via-[#18181B] to-[#09090B]', pitfall: { zh: '迎新期 5 个月内无需刷卡，到期前记得换卡搬家。', en: '5-month intro rate with no card spend; switch before expiry.' } },
    boq: { bank: 'BOQ', cap: 50000, baseRate: 0.40, bonusRate: 6.25, ruleType: 'spend_and_growth', spendTarget: 5, minGrowth: 0.01, gradient: 'bg-gradient-to-br from-[#1D4ED8] via-[#1E40AF] to-[#172554]', pitfall: { zh: '每月存 $1,000 + 消费卡刷 5 笔入账，上限 $50k。', en: 'Deposit $1,000/mo + 5 settled card txns; $50k cap.' } },
    macquarie: { bank: 'Macquarie', cap: 1000000, baseRate: 5.35, bonusRate: 5.35, ruleType: 'no_hoops', spendTarget: 0, minGrowth: 0, gradient: 'bg-gradient-to-br from-[#18181B] via-[#27272A] to-[#09090B]', pitfall: { zh: '零条件无需刷卡，上限高达 $1,000,000。', en: 'True zero hoops up to $1,000,000 cap.' } },
    boc: { bank: 'Bank of China AU', cap: 500000, baseRate: 0.65, bonusRate: 5.15, ruleType: 'no_hoops', spendTarget: 0, minGrowth: 0, introDaysLeft: 90, gradient: 'bg-gradient-to-br from-[#991B1B] via-[#7F1D1D] to-[#450A0A]', pitfall: { zh: '支持中文客服与网点，注意新客推广期或定存到期日。', en: 'Bilingual support; track intro period or Term Deposit maturity.' } }
  };

  let p = presets[choice];
  if (choice === 'custom') {
    const cName = document.getElementById('inpCustomBankName').value.trim() || 'Custom Bank';
    const cBonus = parseFloat(document.getElementById('inpCustomBonus').value) || 5.50;
    const cBase = parseFloat(document.getElementById('inpCustomBase').value) || 0.10;
    const cCapK = parseFloat(document.getElementById('inpCustomCap').value) || 250;
    const cRule = document.getElementById('selCustomRuleType').value || 'spend_and_growth';
    const cSpend = Math.max(0, parseInt(document.getElementById('inpCustomSpendCount').value, 10) || 0);
    p = {
      bank: cName,
      cap: Math.max(1000, cCapK * 1000),
      baseRate: cBase,
      bonusRate: cBonus,
      ruleType: cRule,
      spendTarget: cSpend,
      minGrowth: cRule === 'growth_only' || cRule === 'spend_and_growth' ? 1 : 0,
      depositDone: 500,
      depositTarget: 500,
      gradient: 'bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#0F172A]',
      pitfall: {
        zh: cSpend > 0 ? `每月需刷卡 ${cSpend} 笔入账，留意月底结算时间。` : '按自定义月度规则监控，留意月底结算时间。',
        en: cSpend > 0 ? `Requires ${cSpend} settled card txns/mo; watch month-end cutoff.` : 'Monitored by custom monthly rule.'
      }
    };
  }

  walletCards.push({
    id: `${choice}-${Date.now()}`,
    bank: p.bank,
    holder,
    nick: { zh: nickRaw || `${p.bank} 账户`, en: nickRaw || `${p.bank} Account` },
    last4,
    prevMonthBalance: Math.max(0, bal - (p.minGrowth || 0)),
    balance: bal,
    cap: p.cap,
    baseRate: p.baseRate,
    bonusRate: p.bonusRate,
    ruleType: p.ruleType,
    spendDone: p.spendTarget || 0,
    spendTarget: p.spendTarget || 0,
    minGrowth: p.minGrowth || 0,
    depositDone: p.depositDone || 0,
    depositTarget: p.depositTarget || 0,
    introDaysLeft: p.introDaysLeft || null,
    flipped: false,
    gradient: p.gradient,
    pitfall: p.pitfall
  });

  modal.classList.add('hidden');
  modal.classList.remove('flex');
  saveLocalState();
  renderWallet();
  renderCalc();
  notify(COPY[lang].toastAdded);
});

document.getElementById('btnLang').addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  saveLocalState();
  syncCopy();
  renderWallet();
  renderCalc();
  renderRates();
  renderRba();
});

let toastTimer = null;
window.notify = function(msg) {
  const el = document.getElementById('toastBanner');
  el.textContent = msg;
  el.classList.remove('opacity-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('opacity-0'), 2400);
};

const FALLBACK_RULES = {"version": "2.2.0", "updatedAt": "2026-12-01", "initialWalletCards": [{"id": "wbc-1", "bank": "Westpac", "holder": "self", "nick": {"zh": "主储蓄账户", "en": "Primary Savings"}, "last4": "4821", "prevMonthBalance": 45500, "balance": 45000, "cap": 30000, "baseRate": 0.1, "bonusRate": 6.2, "ruleType": "spend_and_growth", "spendDone": 5, "spendTarget": 5, "minGrowth": 0.01, "flipped": false, "gradient": "bg-gradient-to-br from-[#B91C1C] via-[#991B1B] to-[#6B0F0F]", "pitfall": {"zh": "18–40岁高息上限仅 $30k，本月余额比上月底少 $500（负增长），已跌回 0.10%！", "en": "Youth bonus caps at $30k; balance dropped $500 below last month—reverted to 0.10%!"}}, {"id": "ing-1", "bank": "ING", "holder": "spouse", "nick": {"zh": "家庭日常高息", "en": "Household Saver"}, "last4": "9104", "prevMonthBalance": 81500, "balance": 82000, "cap": 100000, "baseRate": 0.05, "bonusRate": 6.0, "ruleType": "spend_and_growth", "spendDone": 4, "spendTarget": 5, "minGrowth": 0.01, "flipped": false, "gradient": "bg-gradient-to-br from-[#EA580C] via-[#C2410C] to-[#7C2D12]", "pitfall": {"zh": "全年龄适用！已刷 4/5 笔，还差 1 笔入账（Settled），切勿等到每月 28 号后刷卡。", "en": "All ages eligible! 4/5 card txns done—1 more settled txn needed before month-end."}}, {"id": "ba-1", "bank": "Bank Australia", "holder": "self", "nick": {"zh": "零刷卡增长账户", "en": "Growth Saver"}, "last4": "3370", "prevMonthBalance": 15950, "balance": 16000, "cap": 100000, "baseRate": 0.05, "bonusRate": 5.55, "ruleType": "growth_only", "spendDone": 0, "spendTarget": 0, "minGrowth": 100, "flipped": false, "gradient": "bg-gradient-to-br from-[#0F766E] via-[#115E59] to-[#064E3B]", "pitfall": {"zh": "无需刷卡！但要求每月净增长 ≥ $100 且零取款（当前仅增 +$50，还差 $50 达标）。", "en": "No card spend! Requires +$100/mo net growth & 0 withdrawals (+$50 so far; $50 short)."}}, {"id": "amp-1", "bank": "AMP Bank", "holder": "parents", "nick": {"zh": "父母省心养老金", "en": "Parents Nest Egg"}, "last4": "7719", "prevMonthBalance": 20000, "balance": 20000, "cap": 250000, "baseRate": 0.85, "bonusRate": 5.75, "ruleType": "no_hoops", "spendDone": 0, "spendTarget": 0, "minGrowth": 0, "introDaysLeft": 12, "flipped": false, "gradient": "bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#0F172A]", "pitfall": {"zh": "41岁+ 及父母首选：无需刷卡、无强制增长，留意迎新优惠剩余 12 天到期。", "en": "Top 41+ & parents \"pick\": zero hoops; promotional bonus has 12 days left."}}], "rateCards": [{"id": "r-boq", "bank": "BOQ", "prodZh": "昆士兰银行 未来高息储蓄", "prodEn": "Future Saver (14–35)", "rate": 6.25, "base": 0.4, "capNum": 50000, "capText": "$50,000", "date": "2026-11-13", "tags": ["youth"], "gradient": "bg-gradient-to-br from-[#1D4ED8] via-[#1E40AF] to-[#172554]", "flipped": false, "cond": {"zh": "限 14–35 岁，每月存 $1,000 + 消费卡刷 5 笔入账", "en": "Age 14–35 only, deposit $1,000/mo + 5 settled card txns"}, "pitfall": {"zh": "36 岁以上无法申请，且超出 $50k 部分利率大幅下降。", "en": "Not available for age 36+; above $50k earns lower tier."}}, {"id": "r-westpac", "bank": "Westpac", "prodZh": "西太平洋银行 青年高息账户", "prodEn": "Westpac Life (18–40)", "rate": 6.2, "base": 0.1, "capNum": 30000, "capText": "$30,000", "date": "2026-11-13", "tags": ["youth"], "gradient": "bg-gradient-to-br from-[#B91C1C] via-[#991B1B] to-[#6B0F0F]", "flipped": false, "cond": {"zh": "限 18–40 岁，余额比上月底多至少 $0.01 + 刷卡 5 笔", "en": "Age 18–40 only, net growth ≥ $0.01 + 5 settled Choice txns"}, "pitfall": {"zh": "41 岁起自动失去青年高息，高息上限仅 $30k。", "en": "Youth bonus ends at age 41; capped at $30k."}}, {"id": "r-ing", "bank": "ING", "prodZh": "ING 储蓄最大化账户 (全年龄)", "prodEn": "Savings Maximiser (All Ages)", "rate": 6.0, "base": 0.05, "capNum": 100000, "capText": "$100,000", "date": "2026-11-13", "tags": ["41plus", "intro"], "gradient": "bg-gradient-to-br from-[#EA580C] via-[#C2410C] to-[#7C2D12]", "flipped": false, "cond": {"zh": "无年龄限制！外部转入 $1,000+、刷卡 5 笔且余额高于上月", "en": "All ages \"eligible\": $1,000+ deposit, 5 card txns, higher balance"}, "pitfall": {"zh": "40 岁以上也能拿 6.00%，但月底 Pending 未入账极易破功。", "en": "41+ eligible for 6.00%, but month-end Pending txns can break it."}}, {"id": "r-amp", "bank": "AMP Bank", "prodZh": "AMP 零条件随心储蓄 (全年龄)", "prodEn": "AMP Bank GO Save (All Ages)", "rate": 5.75, "base": 0.85, "capNum": 250000, "capText": "$250,000", "date": "2026-11-09", "tags": ["41plus", "no_hoops"], "gradient": "bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#0F172A]", "flipped": false, "cond": {"zh": "无年龄限制、无每月刷卡、无强制存入或增长门槛", "en": "All ages; no monthly card spend, deposit, or growth hoops"}, "pitfall": {"zh": "最适合 41 岁+ 及父母长辈大额资金省心停泊。", "en": "Top hassle-free choice for 41+ and senior savers."}}, {"id": "r-rabo", "bank": "Rabobank", "prodZh": "荷兰合作银行 高息迎新储蓄", "prodEn": "High Interest Savings (4m Intro)", "rate": 5.75, "base": 4.15, "capNum": 250000, "capText": "$250,000", "date": "2026-11-14", "tags": ["41plus", "intro", "no_hoops"], "gradient": "bg-gradient-to-br from-[#C2410C] via-[#9A3412] to-[#431407]", "flipped": false, "cond": {"zh": "无年龄限制，新客户前 4 个月零条件享高息", "en": "All ages; 4-month no-hoops intro bonus for new customers"}, "pitfall": {"zh": "4 个月迎新期满后回落至常规利率，适合短期轮动。", "en": "Reverts to ongoing rate after 4 months."}}, {"id": "r-cba", "bank": "CommBank", "prodZh": "联邦银行 网上高息储蓄", "prodEn": "NetBank Saver (5m Intro)", "rate": 5.75, "base": 0.35, "capNum": 250000, "capText": "$250,000", "date": "2026-11-13", "tags": ["41plus", "intro"], "gradient": "bg-gradient-to-br from-[#27272A] via-[#18181B] to-[#09090B]", "flipped": false, "cond": {"zh": "无年龄限制，新开户前 5 个月享迎新期高息，无需刷卡", "en": "All ages; 5-month introductory bonus rate with no card spend"}, "pitfall": {"zh": "5 个月迎新期一到利率自动腰斩，到期前务必搬家。", "en": "Reverts to low standard rate after 5-month intro."}}, {"id": "r-stgeorge", "bank": "St.George", "prodZh": "圣乔治银行 奖励储蓄", "prodEn": "Incentive Saver", "rate": 5.65, "base": 0.25, "capNum": 250000, "capText": "$250,000", "date": "2026-11-13", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#991B1B] via-[#7F1D1D] to-[#450A0A]", "flipped": false, "cond": {"zh": "全年龄适用，每月余额净增长并满足关联账户条件", "en": "All ages; grow balance monthly and meet linked rules"}, "pitfall": {"zh": "当月未净增长将无法拿到奖金利率。", "en": "No monthly growth forfeits bonus interest."}}, {"id": "r-bom", "bank": "Bank of Melbourne", "prodZh": "墨尔本银行 奖励储蓄", "prodEn": "Incentive Saver", "rate": 5.65, "base": 0.25, "capNum": 250000, "capText": "$250,000", "date": "2026-11-13", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#4C1D95] via-[#5B21B6] to-[#2E1065]", "flipped": false, "cond": {"zh": "全年龄适用，每月余额净增长并满足关联账户活跃要求", "en": "All ages; monthly net balance growth + linked account rule"}, "pitfall": {"zh": "与 Westpac 集团共享后端规则，注意跨行转账截止时间。", "en": "Watch interbank transfer cutoff before month-end."}}, {"id": "r-banksa", "bank": "BankSA", "prodZh": "南澳银行 奖励储蓄", "prodEn": "Incentive Saver", "rate": 5.65, "base": 0.25, "capNum": 250000, "capText": "$250,000", "date": "2026-11-13", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#9F1239] via-[#881337] to-[#4C0519]", "flipped": false, "cond": {"zh": "全年龄适用，每月余额净增长并保持账户正常状态", "en": "All ages; monthly net balance growth required"}, "pitfall": {"zh": "当月发生大额取款容易导致净增长不达标。", "en": "Withdrawals can break monthly net growth."}}, {"id": "r-ubank", "bank": "ubank", "prodZh": "ubank 优银行高息储蓄", "prodEn": "ubank Save", "rate": 5.6, "base": 0.0, "capNum": 250000, "capText": "$250,000", "date": "2026-11-10", "tags": ["41plus", "intro"], "gradient": "bg-gradient-to-br from-[#BE123C] via-[#9F1239] to-[#4C0519]", "flipped": false, "cond": {"zh": "全年龄适用，每月转入 $500+ 至关联账户（无需刷卡）", "en": "All ages; deposit $500+/mo into linked account (no card spend)"}, "pitfall": {"zh": "若当月忘记转入 $500，当月利息直接归零。", "en": "Missing the $500 monthly deposit drops rate to 0%."}}, {"id": "r-anz", "bank": "ANZ Plus", "prodZh": "澳新数字银行 增长储蓄", "prodEn": "ANZ Plus Growth Saver", "rate": 5.6, "base": 0.5, "capNum": 250000, "capText": "$250,000", "date": "2026-11-13", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#0F4C81] via-[#1E3A8A] to-[#091E3A]", "flipped": false, "cond": {"zh": "全年龄适用，每月余额净增长 ≥ $100（无需刷卡）", "en": "All ages; net monthly balance growth ≥ $100 (no card spend)"}, "pitfall": {"zh": "月底最后一天转入若未实时到账，会算作下月净增长。", "en": "Late month-end transfers may post next month."}}, {"id": "r-suncorp", "bank": "Suncorp", "prodZh": "太阳 corp 增长储蓄", "prodEn": "Growth Saver", "rate": 5.6, "base": 0.35, "capNum": 250000, "capText": "$250,000", "date": "2026-11-12", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#082F49]", "flipped": false, "cond": {"zh": "全年龄适用，每月净增 $200+ 且最多取款 1 次", "en": "All ages; grow balance by $200+/mo with max 1 withdrawal"}, "pitfall": {"zh": "当月取款超过 1 次将直接失去奖金利率。", "en": "More than 1 withdrawal forfeits bonus interest."}}, {"id": "r-virgin", "bank": "Virgin Money", "prodZh": "维珍金融 加速高息储蓄", "prodEn": "Boost Saver", "rate": 5.55, "base": 0.15, "capNum": 250000, "capText": "$250,000", "date": "2026-11-14", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#B91C1C] via-[#991B1B] to-[#450A0A]", "flipped": false, "cond": {"zh": "全年龄适用，每月转入 $1,000+ 且借记卡消费 5 笔", "en": "All ages; deposit $1,000+/mo + 5 settled card purchases"}, "pitfall": {"zh": "开启 Lock Saver 锁定功能还可额外获得锁定加息。", "en": "Lock Saver feature offers extra bonus if funds stay locked."}}, {"id": "r-bankaus", "bank": "Bank Australia", "prodZh": "澳洲互助银行 奖金储蓄", "prodEn": "Bonus Saver", "rate": 5.55, "base": 0.05, "capNum": 100000, "capText": "$100,000", "date": "2026-11-14", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#0F766E] via-[#115E59] to-[#064E3B]", "flipped": false, "cond": {"zh": "全年龄适用，每月净增长 ≥ $100 且当月零取款", "en": "All ages; net growth ≥ $100/mo + zero withdrawals"}, "pitfall": {"zh": "哪怕取款 $1 都会导致当月降回 0.05%。", "en": "Even a $1 withdrawal drops rate to 0.05%."}}, {"id": "r-mystate", "bank": "MyState", "prodZh": "MyState 奖励高息储蓄", "prodEn": "Bonus Saver", "rate": 5.5, "base": 0.15, "capNum": 250000, "capText": "$250,000", "date": "2026-11-12", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#047857] via-[#065F46] to-[#022C22]", "flipped": false, "cond": {"zh": "全年龄适用，每月存入 $20+ 且借记卡消费 5 笔入账", "en": "All ages; deposit $20+/mo + 5 settled Visa debit purchases"}, "pitfall": {"zh": "需确保 5 笔消费在月底前完成结算。", "en": "Ensure all 5 card purchases settle before month-end."}}, {"id": "r-bankwest", "bank": "Bankwest", "prodZh": "西澳银行 英雄高息储蓄", "prodEn": "Hero Saver", "rate": 5.5, "base": 0.15, "capNum": 250000, "capText": "$250,000", "date": "2026-11-13", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#7C2D12] via-[#9A3412] to-[#431407]", "flipped": false, "cond": {"zh": "全年龄适用，每月存入 $200+ 且当月零取款", "en": "All ages; deposit $200+/mo with zero withdrawals"}, "pitfall": {"zh": "发生取款即降回基础利率。", "en": "Any withdrawal drops interest to base tier."}}, {"id": "r-gsb", "bank": "Great Southern Bank", "prodZh": "大南方银行 目标储蓄", "prodEn": "Goal Saver", "rate": 5.5, "base": 0.25, "capNum": 100000, "capText": "$100,000", "date": "2026-11-15", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#1E40AF] via-[#1D4ED8] to-[#1E3A8A]", "flipped": false, "cond": {"zh": "全年龄适用，每月转入 $500+ 且刷卡 5 笔入账", "en": "All ages; deposit $500+/mo + 5 settled card transactions"}, "pitfall": {"zh": "计息上限 $100k，超额部分按低息计算。", "en": "Bonus rate applies up to $100k cap."}}, {"id": "r-me", "bank": "ME Bank", "prodZh": "ME 银行 家庭高息储蓄", "prodEn": "HomeME Savings", "rate": 5.45, "base": 0.15, "capNum": 100000, "capText": "$100,000", "date": "2026-11-14", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#065F46] via-[#047857] to-[#064E3B]", "flipped": false, "cond": {"zh": "全年龄适用，每月余额净增长且关联消费卡刷卡达标", "en": "All ages; grow balance monthly + linked SpendME card activity"}, "pitfall": {"zh": "条件较多，适合已习惯用 ME 卡日常消费的用户。", "en": "Multiple hoops; best if using SpendME daily."}}, {"id": "r-macquarie", "bank": "Macquarie", "prodZh": "麦格理银行 零条件储蓄", "prodEn": "Savings Account", "rate": 5.35, "base": 5.35, "capNum": 1000000, "capText": "$1,000,000", "date": "2026-11-11", "tags": ["41plus", "no_hoops"], "gradient": "bg-gradient-to-br from-[#18181B] via-[#27272A] to-[#09090B]", "flipped": false, "cond": {"zh": "全年龄真正零条件！无需刷卡、无最低存款、上限高达 $1M", "en": "All ages, zero hoops—no spend, no growth rule, up to $1M cap"}, "pitfall": {"zh": "41 岁+ 大额资金（$250k–$1M）停泊首选，省心不操心。", "en": "Top pick for 41+ large balances ($250k–$1M) with zero hassle."}}, {"id": "r-up", "bank": "Up Bank", "prodZh": "Up 数字银行 储蓄罐", "prodEn": "Up Saver", "rate": 5.35, "base": 0.0, "capNum": 250000, "capText": "$250,000", "date": "2026-11-13", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#D97706] via-[#B45309] to-[#78350F]", "flipped": false, "cond": {"zh": "全年龄适用，每月用 Up 卡完成 5 笔有效消费即可解锁", "en": "All ages; make 5 eligible Up card purchases/mo across Savers"}, "pitfall": {"zh": "不限制余额必须净增长，适合经常需要动用存款的人。", "en": "No balance growth required—withdraw freely once 5 txns done."}}, {"id": "r-bendigo", "bank": "Bendigo Bank", "prodZh": "本迪戈银行 奖励储蓄", "prodEn": "Reward Saver", "rate": 5.35, "base": 0.15, "capNum": 250000, "capText": "$250,000", "date": "2026-11-23", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#374151] via-[#1F2937] to-[#111827]", "flipped": false, "cond": {"zh": "全年龄适用，每月余额净增长并满足账户活跃规则", "en": "All ages; monthly net balance growth required"}, "pitfall": {"zh": "网点遍布全澳，适合习惯线下银行服务的长辈。", "en": "Wide branch network; ensure balance grows each month."}}, {"id": "r-nab", "bank": "NAB", "prodZh": "澳洲国民银行 奖励储蓄", "prodEn": "NAB Reward Saver", "rate": 5.25, "base": 0.1, "capNum": 250000, "capText": "$250,000", "date": "2026-11-13", "tags": ["41plus"], "gradient": "bg-gradient-to-br from-[#991B1B] via-[#B91C1C] to-[#450A0A]", "flipped": false, "cond": {"zh": "全年龄适用，每月至少存入 1 笔且当月零取款", "en": "All ages; at least 1 deposit/mo and zero withdrawals"}, "pitfall": {"zh": "只要当月不取款且存入 $1 即达标，规则非常简单。", "en": "Very simple \"rule\": 1 deposit + 0 withdrawals."}}, {"id": "r-boc", "bank": "Bank of China AU", "prodZh": "中国银行(澳洲) 网银储蓄/定存", "prodEn": "Online Saver & Term Deposit", "rate": 5.15, "base": 0.65, "capNum": 500000, "capText": "$500,000", "date": "2026-11-15", "tags": ["41plus", "intro", "no_hoops"], "gradient": "bg-gradient-to-br from-[#991B1B] via-[#7F1D1D] to-[#450A0A]", "flipped": false, "cond": {"zh": "中文网点与客服友好，新客网银储蓄推广期或定存锁定利率", "en": "Bilingual branch support; new-customer Online Saver intro & TD rates"}, "pitfall": {"zh": "常规活期利率低于数字银行，更适合新客优惠期或定期存款。", "en": "Standard ongoing saver rate is lower; best for intro or Term Deposits."}}, {"id": "r-hsbc", "bank": "HSBC", "prodZh": "⚠️ 个人业务逐步关停·已停新户", "prodEn": "Retail Banking Wind-Down (Closed to New)", "rate": 0.0, "base": 0.0, "capNum": 0, "capText": "已停新户", "date": "2026-07-31", "closedRetail": true, "tags": [], "gradient": "bg-gradient-to-br from-[#4B5563] via-[#374151] to-[#1F2937]", "flipped": false, "cond": {"zh": "HSBC 澳洲已宣布分阶段关闭个人零售银行业务，不再接受新开户", "en": "HSBC Australia announced phased retail wind-down; closed to new retail applicants"}, "pitfall": {"zh": "仅存量老客户按官方通知过渡，新储蓄资金请勿再考虑汇丰个人账户。", "en": "Existing customers follow transition notices; do not apply for new retail accounts."}}], "rbaEvents": [{"date": "2026-12-08", "tag": {"zh": "RBA 议息日", "en": "RBA Decision"}, "badgeClass": "bg-sky-100 text-sky-800", "title": {"zh": "澳洲联储 12 月现金利率决议 (14:30 AEDT)", "en": "RBA December Cash Rate Announcement (14:30 AEDT)"}, "desc": {"zh": "市场预期维持 3.60% 或小幅下调，议息后 3 天内关注四大行变动。", "en": "Market watching 3.60% hold vs cut; monitor Big 4 moves within 3 days."}}, {"date": "2026-11-23", "tag": {"zh": "已生效", "en": "Effective"}, "badgeClass": "bg-emerald-100 text-emerald-800", "title": {"zh": "Bendigo Bank Reward Saver 调整至 5.35%", "en": "Bendigo Bank Reward Saver adjusted to 5.35%"}, "desc": {"zh": "计息上限 $250,000，需满足当月余额净增长条件。", "en": "Balance cap $250,000; monthly net balance growth required."}}, {"date": "2026-11-13", "tag": {"zh": "已生效", "en": "Effective"}, "badgeClass": "bg-emerald-100 text-emerald-800", "title": {"zh": "Westpac / ING / ANZ Plus / CommBank / NAB 利率更新", "en": "Big 4 & ING November Rate Effective Date"}, "desc": {"zh": "Westpac Life 维持 6.20% ($30k 上限)，ING 维持 6.00% ($100k 上限)。", "en": "Westpac Life holds 6.20% ($30k cap); ING holds 6.00% ($100k cap)."}}, {"date": "2026-11-09", "tag": {"zh": "已生效", "en": "Effective"}, "badgeClass": "bg-emerald-100 text-emerald-800", "title": {"zh": "AMP Bank GO Save 零条件 5.75% 生效", "en": "AMP Bank GO Save No-Hoops 5.75% Effective"}, "desc": {"zh": "无需每月刷卡或强制增长，适合父母或大额资金省心停泊。", "en": "No monthly spend or growth hoops; ideal for parents & large balances."}}]};

function saveLocalState() {
  try {
    localStorage.setItem('au_rateguard_v22_state', JSON.stringify({
      walletCards,
      syncMode,
      lang
    }));
  } catch (e) {}
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem('au_rateguard_v22_state');
    if (!raw) return false;
    const st = JSON.parse(raw);
    if (Array.isArray(st.walletCards) && st.walletCards.length > 0) {
      walletCards = st.walletCards;
    }
    if (st.syncMode === 'manual' || st.syncMode === 'auto') syncMode = st.syncMode;
    if (st.lang === 'zh' || st.lang === 'en') lang = st.lang;
    return true;
  } catch (e) {
    return false;
  }
}

async function bootApp() {
  let loaded = false;
  try {
    const res = await fetch('./banks_rules.json', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.initialWalletCards) && data.initialWalletCards.length > 0) {
        INITIAL_WALLET_CARDS = data.initialWalletCards;
        rateCards = Array.isArray(data.rateCards) ? data.rateCards : [];
        rbaEvents = Array.isArray(data.rbaEvents) ? data.rbaEvents : [];
        loaded = true;
      }
    }
  } catch (e) {}

  if (!loaded) {
    INITIAL_WALLET_CARDS = FALLBACK_RULES.initialWalletCards || [];
    rateCards = FALLBACK_RULES.rateCards || [];
    rbaEvents = FALLBACK_RULES.rbaEvents || [];
  }

  walletCards = JSON.parse(JSON.stringify(INITIAL_WALLET_CARDS));
  loadLocalState();
  syncCopy();
  renderWallet();
  renderCalc();
  renderRates();
  renderRba();
}

bootApp();