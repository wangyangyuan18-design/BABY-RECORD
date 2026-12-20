import { firebaseConfig } from "./firebase-config.js";

const STORAGE_KEY = "baby-record-pwa-v1";
const translations = {
  zh: {
    greeting: "你好，今天也辛苦了",
    babyRecord: "宝宝记录",
    age: "宝宝日龄",
    days: "天",
    profile: "宝宝资料",
    editProfile: "编辑资料",
    today: "今日",
    summary: "每日统计",
    feeds: "喂养",
    milk: "瓶喂奶量",
    diapers: "尿布记录",
    baths: "洗澡",
    calendar: "月历",
    logToday: "今天的记录",
    addRecord: "添加记录",
    feeding: "喂养",
    diaper: "尿布",
    bath: "洗澡",
    direct: "亲喂母乳",
    expressed: "瓶喂母乳",
    formula: "配方奶",
    duration: "时长",
    amount: "奶量",
    minutes: "分钟",
    ml: "mL",
    pee: "尿尿",
    poop: "便便",
    both: "大小便",
    change: "更换尿布",
    bathDone: "完成洗澡记录",
    note: "备注（选填）",
    notePlaceholder: "例如：左侧、睡前、便便颜色…",
    save: "保存记录",
    saved: "记录已保存",
    noRecords: "这一天还没有记录",
    delete: "删除",
    deleteConfirm: "确定删除这条记录吗？",
    todayLabel: "今天",
    previous: "上个月",
    next: "下个月",
    feedsCount: "喂养次数",
    milkTotal: "瓶喂总量",
    diaperCount: "尿布次数",
    bathCount: "洗澡次数",
    expressedTotal: "瓶喂母乳",
    formulaTotal: "配方奶",
    peeCount: "尿尿",
    poopCount: "便便",
    changeCount: "更换尿布",
    profileTitle: "宝宝资料",
    babyName: "宝宝昵称",
    birthDate: "出生日期",
    sex: "性别",
    notSet: "未设置",
    boy: "男孩",
    girl: "女孩",
    birthHeight: "出生身长（cm）",
    birthWeight: "出生体重（kg）",
    currentHeight: "当前身长（cm）",
    currentWeight: "当前体重（kg）",
    timeZone: "家庭统计时区",
    timezoneHint: "爸爸和妈妈在不同时区时，统一按这个时区统计每天的数据。",
    cancel: "取消",
    close: "关闭",
    cloudTitle: "家庭共享与云同步",
    cloudReady: "云同步已连接",
    localOnly: "当前为本机模式",
    localOnlyDesc: "记录保存在这台设备的浏览器中。要让爸爸和妈妈共享，需要先配置 Firebase 云端项目。",
    firebaseHelp: "Firebase 配置步骤",
    firebaseSteps: "1. 在 Firebase Console 创建项目并添加 Web 应用。<br>2. 开启 Authentication 的 Email/Password 登录。<br>3. 创建 Firestore Database，并部署仓库中的 firestore.rules。<br>4. 将 Web 应用配置复制到 web/firebase-config.js。",
    signIn: "登录",
    createAccount: "注册账号",
    email: "邮箱",
    password: "密码（至少 6 位）",
    login: "登录",
    register: "创建账号",
    signOut: "退出登录",
    familyTitle: "家庭空间",
    familyDesc: "创建一个宝宝家庭空间，或输入另一位家长发来的邀请码加入。",
    createFamily: "创建家庭空间",
    inviteCode: "家庭邀请码",
    joinFamily: "使用邀请码加入",
    invite: "邀请另一位家长",
    generateInvite: "生成 48 小时有效的邀请码",
    copy: "复制邀请码",
    copied: "邀请码已复制",
    inviteReady: "把这个邀请码发给宝妈。她注册/登录后输入邀请码即可加入。",
    inviteInvalid: "邀请码无效、已使用或已过期。",
    familyConnected: "已连接家庭空间",
    cloudSaveError: "云端暂时无法保存，记录已保留在当前设备。",
    cloudSetupNeeded: "需要先完成 Firebase 配置，才能启用两台设备同步。",
    installTitle: "添加到 iPhone 主屏幕",
    installSteps: "在 iPhone Safari 打开此网页 → 点击底部“分享”图标 → 选择“添加到主屏幕” → 点击“添加”。",
    installButton: "如何安装到主屏幕",
    directTip: "亲喂记录时长，不会估算成 mL。",
    date: "日期",
    language: "EN",
    back: "返回",
    nameRequired: "请输入宝宝昵称。",
    entryRequired: "请填写有效的记录数值。",
    cloudStatus: "同步状态",
    localStatus: "本机保存",
    syncStatus: "家庭云同步",
    todayMilk: "今日瓶喂总量",
    ageWeek: "周",
    ageMonth: "个月",
    justBorn: "出生第 1 天"
  },
  en: {
    greeting: "A little care, one day at a time",
    babyRecord: "Baby Record",
    age: "Baby's age",
    days: "days",
    profile: "Baby profile",
    editProfile: "Edit profile",
    today: "Today",
    summary: "Daily summary",
    feeds: "Feeds",
    milk: "Bottle milk",
    diapers: "Diaper logs",
    baths: "Baths",
    calendar: "Calendar",
    logToday: "Daily records",
    addRecord: "Add a record",
    feeding: "Feeding",
    diaper: "Diaper",
    bath: "Bath",
    direct: "Direct breastfeeding",
    expressed: "Expressed breast milk",
    formula: "Formula",
    duration: "Duration",
    amount: "Amount",
    minutes: "min",
    ml: "mL",
    pee: "Pee",
    poop: "Poop",
    both: "Pee + poop",
    change: "Diaper change",
    bathDone: "Save bath record",
    note: "Note (optional)",
    notePlaceholder: "e.g. left side, before sleep, stool color…",
    save: "Save record",
    saved: "Record saved",
    noRecords: "No records for this day",
    delete: "Delete",
    deleteConfirm: "Delete this record?",
    todayLabel: "Today",
    previous: "Previous month",
    next: "Next month",
    feedsCount: "Feed count",
    milkTotal: "Bottle total",
    diaperCount: "Diaper logs",
    bathCount: "Bath count",
    expressedTotal: "Breast milk",
    formulaTotal: "Formula",
    peeCount: "Pee",
    poopCount: "Poop",
    changeCount: "Changes",
    profileTitle: "Baby profile",
    babyName: "Baby's name",
    birthDate: "Date of birth",
    sex: "Sex",
    notSet: "Not set",
    boy: "Boy",
    girl: "Girl",
    birthHeight: "Birth length (cm)",
    birthWeight: "Birth weight (kg)",
    currentHeight: "Current length (cm)",
    currentWeight: "Current weight (kg)",
    timeZone: "Family reporting time zone",
    timezoneHint: "Both parents' daily summaries use this time zone, even when their phones are in different countries.",
    cancel: "Cancel",
    close: "Close",
    cloudTitle: "Family sharing & cloud sync",
    cloudReady: "Cloud sync connected",
    localOnly: "Local-only mode",
    localOnlyDesc: "Records are stored in this browser on this device. Firebase setup is required before both parents can share data.",
    firebaseHelp: "Firebase setup",
    firebaseSteps: "1. Create a Firebase project and add a Web app.<br>2. Enable Email/Password in Authentication.<br>3. Create Firestore Database and deploy the firestore.rules file in this repository.<br>4. Copy the Web app config into web/firebase-config.js.",
    signIn: "Sign in",
    createAccount: "Create account",
    email: "Email",
    password: "Password (at least 6 characters)",
    login: "Sign in",
    register: "Create account",
    signOut: "Sign out",
    familyTitle: "Family space",
    familyDesc: "Create a shared baby space, or join one using the invitation code from the other parent.",
    createFamily: "Create family space",
    inviteCode: "Family invitation code",
    joinFamily: "Join with code",
    invite: "Invite the other parent",
    generateInvite: "Generate a code valid for 48 hours",
    copy: "Copy code",
    copied: "Invitation code copied",
    inviteReady: "Send this code to the other parent. They can join after signing in or creating an account.",
    inviteInvalid: "The invitation code is invalid, already used, or expired.",
    familyConnected: "Connected to family space",
    cloudSaveError: "Cloud save unavailable. The record remains on this device.",
    cloudSetupNeeded: "Complete Firebase setup to enable sync between devices.",
    installTitle: "Add to iPhone Home Screen",
    installSteps: "Open this page in iPhone Safari → tap the Share icon → choose “Add to Home Screen” → tap “Add”.",
    installButton: "How to install",
    directTip: "Direct breastfeeding is recorded by duration, not estimated as mL.",
    date: "Date",
    language: "中文",
    back: "Back",
    nameRequired: "Please enter the baby's name.",
    entryRequired: "Please enter a valid amount or duration.",
    cloudStatus: "Sync status",
    localStatus: "Saved on this device",
    syncStatus: "Family cloud sync",
    todayMilk: "Today's bottle milk",
    ageWeek: "weeks",
    ageMonth: "months",
    justBorn: "Day 1"
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const t = key => translations[language][key] ?? key;
const deepCopy = value => JSON.parse(JSON.stringify(value));

let language = localStorage.getItem("baby-record-language") || (navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en");
let state = loadState();
let calendarMonth = state.selectedDate.slice(0, 7);
let calendarOpen = false;
let currentTab = "feeding";
let modalType = null;
let installPrompt = null;

let firebase = null;
let authUser = null;
let familyId = localStorage.getItem("baby-record-family-id") || null;
let familyName = "";
let unsubscribeFamily = null;
let unsubscribeEntries = null;
let authReady = false;
let firebaseInitError = false;
let inviteCodeShown = "";
let authMode = "login";
let busy = false;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && saved.baby && Array.isArray(saved.entries)) {
      return {
        baby: { ...defaultBaby(), ...saved.baby },
        entries: saved.entries,
        timeZone: saved.timeZone || "Asia/Shanghai",
        selectedDate: saved.selectedDate || todayKey("Asia/Shanghai")
      };
    }
  } catch (error) {
    console.warn("Could not load saved Baby Record data:", error);
  }
  return {
    baby: defaultBaby(),
    entries: [],
    timeZone: "Asia/Shanghai",
    selectedDate: todayKey("Asia/Shanghai")
  };
}

function defaultBaby() {
  return {
    name: "宝宝",
    birthDate: "2026-12-03",
    sex: "",
    birthHeight: "",
    birthWeight: "",
    height: "",
    weight: ""
  };
}

function persistLocal() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function todayKey(timeZone = state.timeZone) {
  return dateKeyFor(new Date(), timeZone);
}

function dateKeyFor(date, timeZone = state.timeZone) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const part = Object.fromEntries(parts.map(item => [item.type, item.value]));
  return `${part.year}-${part.month}-${part.day}`;
}

function parseDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function dateDiffInDays(start, end) {
  const [sy, sm, sd] = start.split("-").map(Number);
  const [ey, em, ed] = end.split("-").map(Number);
  return Math.floor((Date.UTC(ey, em - 1, ed) - Date.UTC(sy, sm - 1, sd)) / 86400000);
}

function ageLabel(dateKey = state.selectedDate) {
  const days = Math.max(0, dateDiffInDays(state.baby.birthDate, dateKey) + 1);
  if (days <= 1) return t("justBorn");
  if (days < 7) return `${t("age")}: ${days} ${t("days")}`;
  if (days < 28) return `${t("age")}: ${Math.floor(days / 7)} ${t("ageWeek")} · ${days} ${t("days")}`;
  const months = Math.max(1, Math.floor(days / 30.4375));
  return `${t("age")}: ${months} ${t("ageMonth")} · ${days} ${t("days")}`;
}

function formatDate(key, options = {}) {
  return new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en", {
    timeZone: "UTC",
    year: "numeric", month: "short", day: "numeric",
    ...options
  }).format(parseDateKey(key));
}

function formatTime(value) {
  try {
    return new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en", {
      timeZone: state.timeZone, hour: "2-digit", minute: "2-digit"
    }).format(new Date(value));
  } catch {
    return "--:--";
  }
}

function entriesForDate(key) {
  return state.entries
    .filter(entry => dateKeyFor(new Date(entry.time), state.timeZone) === key)
    .sort((a, b) => new Date(b.time) - new Date(a.time));
}

function statsForDate(key) {
  const entries = entriesForDate(key);
  const feeding = entries.filter(entry => entry.category === "feeding");
  const diaper = entries.filter(entry => entry.category === "diaper");
  const expressed = feeding.filter(entry => entry.type === "expressed").reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);
  const formula = feeding.filter(entry => entry.type === "formula").reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);
  return {
    feeds: feeding.length,
    expressed,
    formula,
    milk: expressed + formula,
    diapers: diaper.length,
    baths: entries.filter(entry => entry.category === "bath").length,
    pee: diaper.filter(entry => entry.type === "pee" || entry.type === "both").length,
    poop: diaper.filter(entry => entry.type === "poop" || entry.type === "both").length,
    changes: diaper.filter(entry => entry.type === "change").length
  };
}

function entryTypeLabel(entry) {
  const key = entry.type === "direct" ? "direct"
    : entry.type === "expressed" ? "expressed"
    : entry.type === "formula" ? "formula"
    : entry.type === "pee" ? "pee"
    : entry.type === "poop" ? "poop"
    : entry.type === "both" ? "both"
    : entry.type === "change" ? "change"
    : "bath";
  return t(key);
}

function entryAmountLabel(entry) {
  if (!entry.amount) return "";
  return entry.unit === "min"
    ? `${entry.amount} ${t("minutes")}`
    : `${entry.amount} ${t("ml")}`;
}

function render() {
  const selected = state.selectedDate;
  const stats = statsForDate(selected);
  const isToday = selected === todayKey();
  const displayName = state.baby.name?.trim() || (language === "zh" ? "宝宝" : "Baby");
  const dayEntries = entriesForDate(selected);

  $("#app").innerHTML = `
    <section class="welcome-row">
      <div>
        <p class="eyebrow">${t("greeting")}</p>
        <h1>${escapeHtml(displayName)} <span class="soft-heart">♡</span></h1>
        <p class="subline">${escapeHtml(ageLabel(selected))}</p>
      </div>
      <button id="profile-open" class="avatar-button" type="button" title="${t("profile")}">♡</button>
    </section>

    <section class="summary-card">
      <div class="section-heading">
        <div>
          <p class="eyebrow">${t("summary")}</p>
          <h2>${isToday ? t("today") : formatDate(selected)}</h2>
        </div>
        <button id="calendar-toggle" class="text-button" type="button">▦ ${t("calendar")}</button>
      </div>
      <div class="metrics-grid">
        <div class="metric"><span class="metric-icon">🍼</span><strong>${stats.feeds}</strong><small>${t("feedsCount")}</small></div>
        <div class="metric"><span class="metric-icon">🥛</span><strong>${stats.milk} <i>mL</i></strong><small>${t("milkTotal")}</small></div>
        <div class="metric"><span class="metric-icon">🧷</span><strong>${stats.diapers}</strong><small>${t("diaperCount")}</small></div>
        <div class="metric"><span class="metric-icon">🛁</span><strong>${stats.baths}</strong><small>${t("bathCount")}</small></div>
      </div>
      <div class="summary-details">
        <span>${t("expressedTotal")} <b>${stats.expressed} mL</b></span>
        <span>${t("formulaTotal")} <b>${stats.formula} mL</b></span>
        <span>${t("peeCount")} <b>${stats.pee}</b></span>
        <span>${t("poopCount")} <b>${stats.poop}</b></span>
        <span>${t("changeCount")} <b>${stats.changes}</b></span>
      </div>
    </section>

    ${calendarOpen ? renderCalendar() : ""}

    <section class="record-section">
      <div class="section-heading records-heading">
        <div>
          <p class="eyebrow">${t("logToday")}</p>
          <h2>${formatDate(selected, { weekday: "short" })}</h2>
        </div>
        <label class="date-field">
          <span>${t("date")}</span>
          <input id="selected-date" type="date" value="${selected}">
        </label>
      </div>

      <div class="tab-switch" role="tablist" aria-label="Record category">
        <button class="${currentTab === "feeding" ? "active" : ""}" data-tab="feeding" type="button">🍼 ${t("feeding")}</button>
        <button class="${currentTab === "diaper" ? "active" : ""}" data-tab="diaper" type="button">🧷 ${t("diaper")}</button>
        <button class="${currentTab === "bath" ? "active" : ""}" data-tab="bath" type="button">🛁 ${t("bath")}</button>
      </div>

      ${renderEntryForm()}

      <div class="timeline">
        <div class="timeline-title"><h3>${t("logToday")}</h3><span>${dayEntries.length}</span></div>
        ${dayEntries.length ? dayEntries.map(renderEntry).join("") : `<div class="empty-state"><span>🌷</span><p>${t("noRecords")}</p></div>`}
      </div>
    </section>

    <section class="install-card">
      <div class="install-icon">⌂</div>
      <div><strong>${t("installTitle")}</strong><p>${t("installSteps")}</p></div>
      <button id="install-help" class="small-text-button" type="button">ⓘ</button>
    </section>
  `;

  bindMainEvents();
  updateSyncIndicator();
}

function renderCalendar() {
  const [year, month] = calendarMonth.split("-").map(Number);
  const firstDay = new Date(year, month - 1, 1);
  const numberOfDays = new Date(year, month, 0).getDate();
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const start = language === "zh" ? ["一", "二", "三", "四", "五", "六", "日"] : ["M", "T", "W", "T", "F", "S", "S"];
  let cells = "";
  for (let i = 0; i < mondayOffset; i++) cells += '<div class="calendar-day blank"></div>';
  for (let day = 1; day <= numberOfDays; day++) {
    const key = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const count = entriesForDate(key).length;
    const classes = ["calendar-day", key === state.selectedDate ? "selected" : "", key === todayKey() ? "is-today" : ""].filter(Boolean).join(" ");
    cells += `<button type="button" class="${classes}" data-date="${key}"><span>${day}</span>${count ? `<i>${count}</i>` : ""}</button>`;
  }
  return `
    <section class="calendar-panel">
      <div class="calendar-toolbar">
        <button type="button" class="calendar-arrow" id="month-prev" aria-label="${t("previous")}">‹</button>
        <strong>${new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en", { month: "long", year: "numeric" }).format(firstDay)}</strong>
        <button type="button" class="calendar-arrow" id="month-next" aria-label="${t("next")}">›</button>
      </div>
      <div class="calendar-grid weekdays">${start.map(day => `<span>${day}</span>`).join("")}</div>
      <div class="calendar-grid">${cells}</div>
    </section>
  `;
}

function renderEntryForm() {
  if (currentTab === "feeding") {
    return `
      <form id="entry-form" class="entry-form">
        <label class="field-label">${t("feeding")}</label>
        <div class="choice-grid three">
          <label class="choice"><input type="radio" name="type" value="direct" checked><span>🤱<b>${t("direct")}</b></span></label>
          <label class="choice"><input type="radio" name="type" value="expressed"><span>🥛<b>${t("expressed")}</b></span></label>
          <label class="choice"><input type="radio" name="type" value="formula"><span>🍼<b>${t("formula")}</b></span></label>
        </div>
        <div id="amount-field" class="form-row hidden">
          <label class="input-wrap"><span id="amount-label">${t("duration")} (${t("minutes")})</span><input name="amount" type="number" min="1" max="999" inputmode="numeric" placeholder="15"></label>
          <p class="field-hint" id="feeding-tip">${t("directTip")}</p>
        </div>
        <label class="input-wrap"><span>${t("note")}</span><input name="note" maxlength="240" placeholder="${t("notePlaceholder")}"></label>
        <button class="primary-button" type="submit">＋ ${t("save")}</button>
      </form>
    `;
  }
  if (currentTab === "diaper") {
    return `
      <form id="entry-form" class="entry-form">
        <label class="field-label">${t("diaper")}</label>
        <div class="choice-grid four">
          <label class="choice"><input type="radio" name="type" value="pee" checked><span>💧<b>${t("pee")}</b></span></label>
          <label class="choice"><input type="radio" name="type" value="poop"><span>💩<b>${t("poop")}</b></span></label>
          <label class="choice"><input type="radio" name="type" value="both"><span>🧷<b>${t("both")}</b></span></label>
          <label class="choice"><input type="radio" name="type" value="change"><span>✨<b>${t("change")}</b></span></label>
        </div>
        <label class="input-wrap"><span>${t("note")}</span><input name="note" maxlength="240" placeholder="${t("notePlaceholder")}"></label>
        <button class="primary-button" type="submit">＋ ${t("save")}</button>
      </form>
    `;
  }
  return `
    <form id="entry-form" class="entry-form bath-form">
      <div class="bath-illustration">🛁</div>
      <p>${t("bath")}</p>
      <label class="input-wrap"><span>${t("note")}</span><input name="note" maxlength="240" placeholder="${t("notePlaceholder")}"></label>
      <button class="primary-button" type="submit">＋ ${t("bathDone")}</button>
    </form>
  `;
}

function renderEntry(entry) {
  const icon = entry.category === "feeding" ? (entry.type === "direct" ? "🤱" : "🍼")
    : entry.category === "diaper" ? (entry.type === "poop" || entry.type === "both" ? "💩" : "🧷") : "🛁";
  const detail = entryAmountLabel(entry);
  return `
    <article class="entry-item">
      <div class="entry-icon">${icon}</div>
      <div class="entry-copy">
        <strong>${escapeHtml(entryTypeLabel(entry))}</strong>
        <span>${formatTime(entry.time)} ${detail ? `· ${escapeHtml(detail)}` : ""}</span>
        ${entry.note ? `<small>${escapeHtml(entry.note)}</small>` : ""}
      </div>
      <button class="delete-button" type="button" data-delete="${escapeHtml(entry.id)}" aria-label="${t("delete")}">×</button>
    </article>
  `;
}

function bindMainEvents() {
  $("#profile-open")?.addEventListener("click", showProfileModal);
  $("#calendar-toggle")?.addEventListener("click", () => { calendarOpen = !calendarOpen; render(); });
  $("#selected-date")?.addEventListener("change", event => {
    state.selectedDate = event.target.value || todayKey();
    calendarMonth = state.selectedDate.slice(0, 7);
    persistLocal();
    render();
  });
  $$("[data-tab]").forEach(button => button.addEventListener("click", () => {
    currentTab = button.dataset.tab;
    render();
  }));
  $("#entry-form")?.addEventListener("change", event => {
    if (event.target.name === "type" && currentTab === "feeding") updateFeedingAmountField();
  });
  $("#entry-form")?.addEventListener("submit", addEntryFromForm);
  if (currentTab === "feeding") updateFeedingAmountField();
  $$("[data-delete]").forEach(button => button.addEventListener("click", () => deleteEntry(button.dataset.delete)));
  $$("[data-date]").forEach(button => button.addEventListener("click", () => {
    state.selectedDate = button.dataset.date;
    calendarMonth = button.dataset.date.slice(0, 7);
    persistLocal();
    render();
  }));
  $("#month-prev")?.addEventListener("click", () => moveCalendarMonth(-1));
  $("#month-next")?.addEventListener("click", () => moveCalendarMonth(1));
  $("#install-help")?.addEventListener("click", () => showInfoModal("install"));
}

function updateFeedingAmountField() {
  const type = $('input[name="type"]:checked', $("#entry-form"))?.value || "direct";
  const field = $("#amount-field");
  const label = $("#amount-label");
  const tip = $("#feeding-tip");
  if (!field || !label || !tip) return;
  field.classList.remove("hidden");
  if (type === "direct") {
    label.textContent = `${t("duration")} (${t("minutes")})`;
    tip.textContent = t("directTip");
    field.querySelector("input").placeholder = "15";
  } else {
    label.textContent = `${t("amount")} (mL)`;
    tip.textContent = "";
    field.querySelector("input").placeholder = "90";
  }
}

async function addEntryFromForm(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const type = currentTab === "bath" ? "bath" : String(data.get("type") || "");
  const amount = currentTab === "feeding" ? String(data.get("amount") || "").trim() : "";
  const direct = type === "direct";
  if (currentTab === "feeding" && (!amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0)) {
    showToast(t("entryRequired"));
    return;
  }
  const entry = {
    id: crypto.randomUUID ? crypto.randomUUID() : `entry-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    category: currentTab,
    type,
    amount,
    unit: currentTab === "feeding" ? (direct ? "min" : "mL") : "",
    time: new Date().toISOString(),
    note: String(data.get("note") || "").trim(),
    createdBy: authUser?.uid || "local"
  };
  state.entries.push(entry);
  persistLocal();
  render();
  showToast(t("saved"));
  if (firebase && authUser && familyId) {
    try {
      await firebase.setDoc(firebase.doc(firebase.db, "families", familyId, "entries", entry.id), entry);
    } catch (error) {
      console.error("Cloud entry save failed:", error);
      showToast(t("cloudSaveError"));
    }
  }
}

async function deleteEntry(id) {
  if (!window.confirm(t("deleteConfirm"))) return;
  state.entries = state.entries.filter(entry => entry.id !== id);
  persistLocal();
  render();
  if (firebase && authUser && familyId) {
    try {
      await firebase.deleteDoc(firebase.doc(firebase.db, "families", familyId, "entries", id));
    } catch (error) {
      console.error("Cloud entry delete failed:", error);
      showToast(t("cloudSaveError"));
    }
  }
}

function moveCalendarMonth(step) {
  const [year, month] = calendarMonth.split("-").map(Number);
  const date = new Date(year, month - 1 + step, 1);
  calendarMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  render();
}

function showProfileModal() {
  modalType = "profile";
  renderModal();
}

function showInfoModal(kind) {
  modalType = kind;
  renderModal();
}

function renderModal() {
  const root = $("#modal-root");
  if (!modalType) {
    root.innerHTML = "";
    return;
  }
  if (modalType === "profile") {
    root.innerHTML = `
      <div class="modal-backdrop" data-close-modal>
        <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="modal-header"><h2 id="modal-title">${t("profileTitle")}</h2><button type="button" class="close-button" data-close-modal>×</button></div>
          <form id="profile-form" class="modal-form">
            <label class="input-wrap"><span>${t("babyName")}</span><input name="name" required maxlength="40" value="${escapeHtml(state.baby.name)}"></label>
            <label class="input-wrap"><span>${t("birthDate")}</span><input name="birthDate" type="date" required value="${escapeHtml(state.baby.birthDate)}"></label>
            <label class="input-wrap"><span>${t("sex")}</span><select name="sex"><option value="">${t("notSet")}</option><option value="boy" ${state.baby.sex === "boy" ? "selected" : ""}>${t("boy")}</option><option value="girl" ${state.baby.sex === "girl" ? "selected" : ""}>${t("girl")}</option></select></label>
            <div class="two-fields">
              <label class="input-wrap"><span>${t("birthHeight")}</span><input name="birthHeight" type="number" min="0" step="0.1" value="${escapeHtml(state.baby.birthHeight)}"></label>
              <label class="input-wrap"><span>${t("birthWeight")}</span><input name="birthWeight" type="number" min="0" step="0.01" value="${escapeHtml(state.baby.birthWeight)}"></label>
              <label class="input-wrap"><span>${t("currentHeight")}</span><input name="height" type="number" min="0" step="0.1" value="${escapeHtml(state.baby.height)}"></label>
              <label class="input-wrap"><span>${t("currentWeight")}</span><input name="weight" type="number" min="0" step="0.01" value="${escapeHtml(state.baby.weight)}"></label>
            </div>
            <label class="input-wrap"><span>${t("timeZone")}</span><select name="timeZone">
              <option value="Asia/Shanghai" ${state.timeZone === "Asia/Shanghai" ? "selected" : ""}>中国 / China (Asia/Shanghai)</option>
              <option value="Asia/Manila" ${state.timeZone === "Asia/Manila" ? "selected" : ""}>菲律宾 / Philippines (Asia/Manila)</option>
              <option value="Asia/Tokyo" ${state.timeZone === "Asia/Tokyo" ? "selected" : ""}>日本 / Japan (Asia/Tokyo)</option>
            </select></label>
            <p class="field-hint">${t("timezoneHint")}</p>
            <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>${t("cancel")}</button><button class="primary-button" type="submit">${t("save")}</button></div>
          </form>
        </section>
      </div>`;
    $$("#modal-root [data-close-modal]").forEach(el => el.addEventListener("click", event => {
      if (event.target === el || el.classList.contains("close-button") || el.tagName === "BUTTON") closeModal();
    }));
    $("#profile-form").addEventListener("submit", saveProfile);
    return;
  }
  if (modalType === "install") {
    root.innerHTML = `
      <div class="modal-backdrop" data-close-modal>
        <section class="modal-card compact-modal" role="dialog" aria-modal="true">
          <div class="modal-header"><h2>${t("installTitle")}</h2><button type="button" class="close-button" data-close-modal>×</button></div>
          <p class="install-instructions">${t("installSteps")}</p>
          <button class="primary-button" type="button" data-close-modal>${t("close")}</button>
        </section>
      </div>`;
    $$("#modal-root [data-close-modal]").forEach(el => el.addEventListener("click", event => {
      if (event.target === el || el.tagName === "BUTTON") closeModal();
    }));
    return;
  }
  renderCloudModal();
}

async function saveProfile(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name") || "").trim();
  if (!name) { showToast(t("nameRequired")); return; }
  state.baby = {
    name,
    birthDate: String(data.get("birthDate") || state.baby.birthDate),
    sex: String(data.get("sex") || ""),
    birthHeight: String(data.get("birthHeight") || ""),
    birthWeight: String(data.get("birthWeight") || ""),
    height: String(data.get("height") || ""),
    weight: String(data.get("weight") || "")
  };
  state.timeZone = String(data.get("timeZone") || "Asia/Shanghai");
  if (state.selectedDate === "") state.selectedDate = todayKey();
  calendarMonth = state.selectedDate.slice(0, 7);
  persistLocal();
  closeModal();
  render();
  if (firebase && authUser && familyId) {
    try {
      await firebase.updateDoc(firebase.doc(firebase.db, "families", familyId), {
        baby: state.baby, timeZone: state.timeZone, updatedAt: firebase.serverTimestamp()
      });
    } catch (error) {
      console.error("Cloud profile update failed:", error);
      showToast(t("cloudSaveError"));
    }
  }
}

function closeModal() {
  modalType = null;
  $("#modal-root").innerHTML = "";
}

function updateSyncIndicator() {
  const indicator = $("#sync-indicator");
  const footer = $("#footer-status");
  const online = firebase && authUser && familyId;
  if (online) {
    indicator.textContent = "● " + (language === "zh" ? "家庭已同步" : "Family synced");
    indicator.classList.add("connected");
    footer.textContent = t("syncStatus");
  } else {
    indicator.textContent = "● " + t("localStatus");
    indicator.classList.remove("connected");
    footer.textContent = "离线可用 · Offline ready";
  }
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function firebaseConfigReady() {
  return ["apiKey", "authDomain", "projectId", "appId"].every(key =>
    typeof firebaseConfig[key] === "string"
    && firebaseConfig[key].trim().length > 8
    && !firebaseConfig[key].includes("REPLACE")
  );
}

async function initialiseFirebase() {
  if (!firebaseConfigReady()) return;
  try {
    const [appSdk, authSdk, dbSdk] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js")
    ]);
    const app = appSdk.initializeApp(firebaseConfig);
    const auth = authSdk.getAuth(app);
    const db = dbSdk.getFirestore(app);
    firebase = {
      ...authSdk, ...dbSdk, auth, db,
      app, setDoc: dbSdk.setDoc, doc: dbSdk.doc, deleteDoc: dbSdk.deleteDoc
    };
    firebaseInitError = false;
    authSdk.onAuthStateChanged(auth, async user => {
      authUser = user;
      authReady = true;
      if (unsubscribeFamily) unsubscribeFamily();
      if (unsubscribeEntries) unsubscribeEntries();
      unsubscribeFamily = null;
      unsubscribeEntries = null;
      familyId = null;
      familyName = "";
      if (user) {
        try {
          const userRef = dbSdk.doc(db, "users", user.uid);
          const userSnap = await dbSdk.getDoc(userRef);
          if (userSnap.exists()) {
            familyId = userSnap.data().familyId;
            localStorage.setItem("baby-record-family-id", familyId);
            subscribeToFamily();
          }
        } catch (error) {
          console.error("Could not load family link:", error);
        }
      }
      updateSyncIndicator();
      if (modalType === "cloud") renderCloudModal();
    });
  } catch (error) {
    console.error("Firebase could not be initialised:", error);
    firebaseInitError = true;
    authReady = true;
    if (modalType === "cloud") renderCloudModal();
    showToast("Firebase 初始化失败 / Could not connect to Firebase");
  }
}

function subscribeToFamily() {
  if (!firebase || !familyId || !authUser) return;
  const familyRef = firebase.doc(firebase.db, "families", familyId);
  unsubscribeFamily = firebase.onSnapshot(familyRef, snapshot => {
    if (!snapshot.exists()) return;
    const family = snapshot.data();
    familyName = family.name || "Baby Record Family";
    if (family.baby) state.baby = { ...defaultBaby(), ...family.baby };
    if (family.timeZone) state.timeZone = family.timeZone;
    persistLocal();
    if (modalType === "cloud") renderCloudModal();
    else render();
  }, error => console.error("Family listener:", error));

  const entriesRef = firebase.collection(firebase.db, "families", familyId, "entries");
  unsubscribeEntries = firebase.onSnapshot(entriesRef, snapshot => {
    state.entries = snapshot.docs.map(item => item.data());
    persistLocal();
    render();
  }, error => console.error("Entry listener:", error));
}

async function createAccountOrLogin(event) {
  event.preventDefault();
  if (!firebase) return;
  const form = event.currentTarget;
  const email = String(new FormData(form).get("email") || "").trim();
  const password = String(new FormData(form).get("password") || "");
  if (!email || password.length < 6) {
    showToast(language === "zh" ? "请填写邮箱，密码至少 6 位。" : "Enter an email and a password of at least 6 characters.");
    return;
  }
  setBusy(true);
  try {
    if (authMode === "register") {
      await firebase.createUserWithEmailAndPassword(firebase.auth, email, password);
    } else {
      await firebase.signInWithEmailAndPassword(firebase.auth, email, password);
    }
  } catch (error) {
    console.error("Authentication error:", error);
    showToast(authErrorMessage(error));
  } finally {
    setBusy(false);
  }
}

function authErrorMessage(error) {
  const code = error?.code || "";
  const zh = {
    "auth/email-already-in-use": "这个邮箱已经注册，请直接登录。",
    "auth/invalid-credential": "邮箱或密码不正确。",
    "auth/weak-password": "密码至少需要 6 位。",
    "auth/invalid-email": "邮箱格式不正确。",
    "auth/too-many-requests": "尝试次数过多，请稍后再试。",
    "auth/network-request-failed": "网络连接失败，请检查网络。"
  };
  const en = {
    "auth/email-already-in-use": "This email is already registered. Please sign in.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/network-request-failed": "Network error. Check your connection."
  };
  return (language === "zh" ? zh : en)[code] || error?.message || "Authentication failed";
}

async function createFamily() {
  if (!firebase || !authUser) return;
  setBusy(true);
  try {
    const familyRef = firebase.doc(firebase.collection(firebase.db, "families"));
    await firebase.setDoc(familyRef, {
      name: `${state.baby.name || "Baby"} Family`,
      baby: state.baby,
      timeZone: state.timeZone,
      createdBy: authUser.uid,
      createdAt: firebase.serverTimestamp()
    });
    await firebase.setDoc(firebase.doc(firebase.db, "families", familyRef.id, "members", authUser.uid), {
      role: "admin",
      displayName: authUser.email || "Parent",
      joinedAt: firebase.serverTimestamp()
    });
    await firebase.setDoc(firebase.doc(firebase.db, "users", authUser.uid), { familyId: familyRef.id });

    // Import any records entered on this device before the family space was created.
    const localEntries = [...state.entries];
    for (let offset = 0; offset < localEntries.length; offset += 450) {
      const batch = firebase.writeBatch(firebase.db);
      localEntries.slice(offset, offset + 450).forEach(entry => {
        batch.set(firebase.doc(firebase.db, "families", familyRef.id, "entries", entry.id), {
          ...entry,
          createdBy: authUser.uid
        });
      });
      await batch.commit();
    }

    familyId = familyRef.id;
    localStorage.setItem("baby-record-family-id", familyId);
    subscribeToFamily();
    renderCloudModal();
    updateSyncIndicator();
  } catch (error) {
    console.error("Create family failed:", error);
    showToast(language === "zh" ? "创建家庭空间失败，请检查 Firestore 规则。" : "Could not create family space. Check Firestore rules.");
  } finally {
    setBusy(false);
  }
}

async function joinFamily(event) {
  event.preventDefault();
  if (!firebase || !authUser) return;
  const code = String(new FormData(event.currentTarget).get("code") || "").trim().toUpperCase();
  if (!code) return;
  setBusy(true);
  try {
    const inviteRef = firebase.doc(firebase.db, "inviteCodes", code);
    const inviteSnap = await firebase.getDoc(inviteRef);
    if (!inviteSnap.exists()) throw new Error("INVALID_INVITE");
    const invite = inviteSnap.data();
    if ((invite.usedBy && invite.usedBy !== authUser.uid) || invite.expiresAt.toDate() <= new Date()) throw new Error("INVALID_INVITE");
    // Allow the same parent to retry if the invite was claimed but joining was interrupted.
    if (!invite.usedBy) {
      await firebase.updateDoc(inviteRef, {
        usedBy: authUser.uid,
        usedAt: firebase.serverTimestamp()
      });
    }
    await firebase.setDoc(firebase.doc(firebase.db, "families", invite.familyId, "members", authUser.uid), {
      role: "member",
      displayName: authUser.email || "Parent",
      inviteCode: code,
      joinedAt: firebase.serverTimestamp()
    });
    await firebase.setDoc(firebase.doc(firebase.db, "users", authUser.uid), { familyId: invite.familyId });
    familyId = invite.familyId;
    localStorage.setItem("baby-record-family-id", familyId);
    subscribeToFamily();
    renderCloudModal();
    updateSyncIndicator();
  } catch (error) {
    console.error("Join family failed:", error);
    showToast(error.message === "INVALID_INVITE" ? t("inviteInvalid") : (language === "zh" ? "加入失败，请检查邀请码及云端规则。" : "Could not join. Check the code and Firestore rules."));
  } finally {
    setBusy(false);
  }
}

async function generateInvite() {
  if (!firebase || !authUser || !familyId) return;
  setBusy(true);
  try {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const random = new Uint8Array(10);
    crypto.getRandomValues(random);
    const code = [...random].map(value => alphabet[value % alphabet.length]).join("");
    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000);
    await firebase.setDoc(firebase.doc(firebase.db, "inviteCodes", code), {
      familyId,
      createdBy: authUser.uid,
      usedBy: null,
      createdAt: firebase.serverTimestamp(),
      expiresAt: firebase.Timestamp.fromDate(expiresAt)
    });
    inviteCodeShown = code;
    renderCloudModal();
  } catch (error) {
    console.error("Invite creation failed:", error);
    showToast(language === "zh" ? "邀请码生成失败，请检查 Firestore 规则。" : "Could not create an invitation. Check Firestore rules.");
  } finally {
    setBusy(false);
  }
}

async function copyInvite() {
  if (!inviteCodeShown) return;
  try {
    await navigator.clipboard.writeText(inviteCodeShown);
    showToast(t("copied"));
  } catch {
    showToast(inviteCodeShown);
  }
}

async function signOut() {
  if (!firebase) return;
  await firebase.signOut(firebase.auth);
  closeModal();
}

function setBusy(value) {
  busy = value;
  if (modalType === "cloud") renderCloudModal();
}

function renderCloudModal() {
  const root = $("#modal-root");
  const backdrop = `<div class="modal-backdrop" data-close-modal><section class="modal-card cloud-modal" role="dialog" aria-modal="true" aria-labelledby="cloud-title"><div class="modal-header"><h2 id="cloud-title">☁ ${t("cloudTitle")}</h2><button type="button" class="close-button" data-close-modal>×</button></div>`;
  if (!firebaseConfigReady()) {
    root.innerHTML = backdrop + `
      <div class="local-mode-note"><span class="local-mode-icon">▣</span><strong>${t("localOnly")}</strong><p>${t("localOnlyDesc")}</p></div>
      <div class="setup-instructions"><strong>${t("firebaseHelp")}</strong><p>${t("firebaseSteps")}</p></div>
      <div class="modal-actions"><button class="secondary-button" id="install-howto" type="button">${t("installButton")}</button><button class="primary-button" type="button" data-close-modal>${t("close")}</button></div>
    </section></div>`;
    bindModalClose();
    $("#install-howto").addEventListener("click", () => { modalType = "install"; renderModal(); });
    return;
  }
  if (firebaseInitError || !firebase) {
    root.innerHTML = backdrop + `
      <div class="local-mode-note"><strong>Firebase 连接失败 / Firebase connection failed</strong><p>${language === "zh" ? "请检查 web/firebase-config.js 中的项目配置，以及 Authentication、Firestore 是否已启用。" : "Check the project values in web/firebase-config.js and make sure Authentication and Firestore are enabled."}</p></div>
      <div class="modal-actions"><button class="primary-button" type="button" data-close-modal>${t("close")}</button></div>
    </section></div>`;
    bindModalClose();
    return;
  }
  if (!authReady) {
    root.innerHTML = backdrop + `<div class="empty-state"><span>☁</span><p>${language === "zh" ? "正在连接云端…" : "Connecting to cloud…"}</p></div></section></div>`;
    bindModalClose();
    return;
  }
  if (!authUser) {
    root.innerHTML = backdrop + `
      <div class="auth-tabs"><button type="button" data-auth-mode="login" class="${authMode === "login" ? "active" : ""}">${t("signIn")}</button><button type="button" data-auth-mode="register" class="${authMode === "register" ? "active" : ""}">${t("createAccount")}</button></div>
      <form id="auth-form" class="modal-form">
        <label class="input-wrap"><span>${t("email")}</span><input name="email" type="email" autocomplete="email" required></label>
        <label class="input-wrap"><span>${t("password")}</span><input name="password" type="password" minlength="6" autocomplete="current-password" required></label>
        <button class="primary-button" type="submit" ${busy ? "disabled" : ""}>${busy ? "…" : (authMode === "register" ? t("register") : t("login"))}</button>
      </form>
      <p class="field-hint security-hint">${language === "zh" ? "爸爸和妈妈分别使用自己的邮箱账号，不要共用密码。" : "Each parent should use their own email account. Do not share passwords."}</p>
    </section></div>`;
    bindModalClose();
    $$("[data-auth-mode]").forEach(button => button.addEventListener("click", () => { authMode = button.dataset.authMode; renderCloudModal(); }));
    $("#auth-form").addEventListener("submit", createAccountOrLogin);
    return;
  }
  if (!familyId) {
    root.innerHTML = backdrop + `
      <div class="signed-in-line"><span class="status-dot"></span><span>${escapeHtml(authUser.email || "")}</span></div>
      <p class="modal-description">${t("familyDesc")}</p>
      <button id="create-family" class="primary-button" type="button" ${busy ? "disabled" : ""}>＋ ${t("createFamily")}</button>
      <div class="separator"><span>OR</span></div>
      <form id="join-family-form" class="modal-form">
        <label class="input-wrap"><span>${t("inviteCode")}</span><input name="code" maxlength="10" autocapitalize="characters" autocomplete="off" required placeholder="ABCD234567"></label>
        <button class="secondary-button" type="submit" ${busy ? "disabled" : ""}>${t("joinFamily")}</button>
      </form>
      <button id="sign-out" class="plain-button" type="button">${t("signOut")}</button>
    </section></div>`;
    bindModalClose();
    $("#create-family").addEventListener("click", createFamily);
    $("#join-family-form").addEventListener("submit", joinFamily);
    $("#sign-out").addEventListener("click", signOut);
    return;
  }
  root.innerHTML = backdrop + `
    <div class="family-connected"><span class="status-dot"></span><div><strong>${t("familyConnected")}</strong><p>${escapeHtml(familyName)}</p><small>${escapeHtml(authUser.email || "")}</small></div></div>
    <div class="invite-section"><h3>${t("invite")}</h3><p>${t("inviteReady")}</p><button class="primary-button" id="generate-invite" type="button" ${busy ? "disabled" : ""}>${t("generateInvite")}</button>
      ${inviteCodeShown ? `<div class="invite-code-box"><strong>${inviteCodeShown}</strong><button type="button" id="copy-invite">${t("copy")}</button></div>` : ""}
    </div>
    <div class="modal-actions"><button class="secondary-button" type="button" id="sign-out">${t("signOut")}</button><button class="primary-button" type="button" data-close-modal>${t("close")}</button></div>
  </section></div>`;
  bindModalClose();
  $("#generate-invite").addEventListener("click", generateInvite);
  $("#copy-invite")?.addEventListener("click", copyInvite);
  $("#sign-out").addEventListener("click", signOut);
}

function bindModalClose() {
  $$("#modal-root [data-close-modal]").forEach(element => element.addEventListener("click", event => {
    if (event.target === element || element.tagName === "BUTTON") closeModal();
  }));
}

function toggleLanguage() {
  language = language === "zh" ? "en" : "zh";
  localStorage.setItem("baby-record-language", language);
  render();
  if (modalType) renderModal();
  $("#language-toggle").textContent = t("language");
}

$("#language-toggle").addEventListener("click", toggleLanguage);
$("#cloud-button").addEventListener("click", () => {
  modalType = "cloud";
  renderModal();
});
$("#language-toggle").textContent = t("language");

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
});
window.addEventListener("appinstalled", () => showToast(language === "zh" ? "已添加到主屏幕" : "App installed"));

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(error => console.warn("Service worker:", error)));
}

render();
initialiseFirebase();
