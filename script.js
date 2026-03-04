let selectedDepartment = "";
let currentReportUrl = "";

/* i18n */
const i18n = {
  ar: {
    appName: "Dara Health Co",
    selectDept: "اختر القسم",
    selectDeptDesc: "حدد القسم للوصول للتقارير الخاصة به",
    salesDept: "قسم المبيعات",
    financeDept: "قسم المالية",
    loginTitle: "تسجيل الدخول",
    loginDesc: "أدخل بياناتك للوصول إلى التقارير",
    usernameLabel: "اسم المستخدم",
    passwordLabel: "كلمة المرور",
    rememberUsername: "تذكّر اسم المستخدم",
    loginBtn: "دخول",
    changeDept: "تغيير القسم",
    chooseCompany: "اختر الشركة لفتح التقرير",
    logout: "تسجيل خروج",
    backToReports: "التقارير",
    loadingTitle: "جارِ تحميل التقرير…",
    loadingSub: "قد يستغرق ثوانٍ حسب الاتصال",
    salesReports: "تقارير المبيعات",
    financeReports: "تقارير المالية",
    capsHint: "تنبيه: Caps Lock مفعّل",
    accessDenied: "❌ لا يوجد صلاحية لهذا المستخدم ضمن هذا القسم",
    deptBannerSales: "📊 قسم المبيعات",
    deptBannerFinance: "💰 قسم المالية",
    usernamePh: "مثال: sales.user1",
    passwordPh: "كلمة المرور",
    tooltipLang: "اللغة",
    companies: { dara: "دار الدواء (Dara)", salutem: "Salutem", joswe: "Joswe", AMS: "AMS" }
  },
  en: {
    appName: "Dara Health Co",
    selectDept: "Select Department",
    selectDeptDesc: "Choose a department to access its reports",
    salesDept: "Sales Department",
    financeDept: "Finance Department",
    loginTitle: "Sign in",
    loginDesc: "Enter your credentials to access reports",
    usernameLabel: "Username",
    passwordLabel: "Password",
    rememberUsername: "Remember username",
    loginBtn: "Login",
    changeDept: "Change Department",
    chooseCompany: "Select a company to open the report",
    logout: "Logout",
    backToReports: "Reports",
    loadingTitle: "Loading report…",
    loadingSub: "This may take a few seconds depending on your connection",
    salesReports: "Sales Reports",
    financeReports: "Finance Reports",
    capsHint: "Caps Lock is ON",
    accessDenied: "❌ Access denied for this department",
    deptBannerSales: "📊 Sales Department",
    deptBannerFinance: "💰 Finance Department",
    usernamePh: "e.g. sales.user1",
    passwordPh: "Password",
    tooltipLang: "Language",
    companies: { dara: "Dar Al Dawa (Dara)", salutem: "Salutem", joswe: "Joswe", AMS: "AMS" }
  }
};

let currentLang = localStorage.getItem("lang") || "ar";

/* Demo users */
const users = {
  sales: { "sales.user1": "Sale@123", "sr": "sr123" },
  finance: { "finance.user1": "Fin@123", "sr": "sr123" }
};

/* Report URLs */
const reports = {
  sales: {
    dara: "https://app.powerbi.com/view?r=eyJrIjoiOGZkY2VlMGEtZTNlMy00MjY2LWFjOWQtZmU1YjI5MDg5ZGQwIiwidCI6IjQ5MTMxMjY0LWUzYWMtNDczNi04MzgxLTVmYzM4Y2EzYTgyZSIsImMiOjl9",
    salutem: "https://app.powerbi.com/view?r=eyJrIjoiNzlhZWYzMTItOGYxMC00MjkyLTk0ZWYtYzRjZDVmOGEzMmM5IiwidCI6IjQ5MTMxMjY0LWUzYWMtNDczNi04MzgxLTVmYzM4Y2EzYTgyZSIsImMiOjl9",
    joswe: "https://app.powerbi.com/view?r=eyJrIjoiYWFiN2VjZDgtZWY0Yi00MDc1LWE3ZDQtMDFlZTJmNzAxYjBiIiwidCI6IjQ5MTMxMjY0LWUzYWMtNDczNi04MzgxLTVmYzM4Y2EzYTgyZSIsImMiOjl9",
    AMS: "https://app.powerbi.com/view?r=eyJrIjoiZjAxMzRlZTItM2QyNS00Yzc4LWFmOWUtN2FlMDZmODE5ODdkIiwidCI6IjQ5MTMxMjY0LWUzYWMtNDczNi04MzgxLTVmYzM4Y2EzYTgyZSIsImMiOjl9"
  },
  finance: {
    dara: "https://app.powerbi.com/view?r=eyJrIjoiZjhhNjUwN2MtYjhiMC00MzI4LWIyZmYtZGM3YzM5MzFmOTI0IiwidCI6IjQ5MTMxMjY0LWUzYWMtNDczNi04MzgxLTVmYzM4Y2EzYTgyZSIsImMiOjl9",
    salutem: "https://app.powerbi.com/view?r=eyJrIjoiNzE3MTZhYWQtMzA5ZS00MzFhLTg0NWUtODBlMzg0NDEyZGRlIiwidCI6IjQ5MTMxMjY0LWUzYWMtNDczNi04MzgxLTVmYzM4Y2EzYTgyZSIsImMiOjl9",
    joswe: "https://app.powerbi.com/view?r=eyJrIjoiNzZjYjhkYWEtZDQ5My00MmM2LWEwYzAtNzZhZjc4NTBjYmYyIiwidCI6IjQ5MTMxMjY0LWUzYWMtNDczNi04MzgxLTVmYzM4Y2EzYTgyZSIsImMiOjl9"
  }
};

const companies = [
  { key: "dara", logo: "Assets/dara.png" },
  { key: "salutem", logo: "Assets/salutem.png" },
  { key: "joswe", logo: "Assets/joswe.png" },
  { key: "AMS", logo: "Assets/AMS.png", only: "sales" }
];

/* DOM */
const deptBox = document.getElementById("deptBox");
const loginBox = document.getElementById("loginBox");
const menuBox = document.getElementById("menuBox");
const reportContainer = document.getElementById("reportContainer");
const bgLogos = document.getElementById("bgLogos");

const deptBanner = document.getElementById("deptBanner");
const usernameEl = document.getElementById("username");
const passwordEl = document.getElementById("password");
const errorEl = document.getElementById("error");

const loginForm = document.getElementById("loginForm");
const togglePassBtn = document.getElementById("togglePassBtn");
const capsHint = document.getElementById("capsHint");

const menuTitle = document.getElementById("menuTitle");
const reportsGrid = document.getElementById("reportsGrid");

const backDeptBtn = document.getElementById("backDeptBtn");
const changeDeptFromMenu = document.getElementById("changeDeptFromMenu");
const logoutBtn = document.getElementById("logoutBtn");

const reportFrame = document.getElementById("reportFrame");
const reportLoading = document.getElementById("reportLoading");
const reloadReportBtn = document.getElementById("reloadReportBtn");
const openNewTabBtn = document.getElementById("openNewTabBtn");

const toggleThemeBtn = document.getElementById("toggleThemeBtn");
const floatingBackBtn = document.getElementById("floatingBackBtn");

const langToggle = document.getElementById("langToggle");
const langDropdown = document.getElementById("langDropdown");
const langItems = Array.from(document.querySelectorAll(".lang-item"));

/* Helpers */
function scrollTopNow(){
  window.scrollTo(0,0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}
function setError(msg=""){ errorEl.textContent = msg; }
function sanitizeUsername(u){ return (u||"").trim(); }

function setScreenClass(screenId){
  document.body.classList.remove("screen-dept","screen-login","screen-menu","screen-report");
  if(screenId === "deptBox") document.body.classList.add("screen-dept");
  else if(screenId === "loginBox") document.body.classList.add("screen-login");
  else if(screenId === "menuBox") document.body.classList.add("screen-menu");
  else if(screenId === "reportContainer") document.body.classList.add("screen-report");
}

function showScreen(screenId){
  [deptBox, loginBox, menuBox, reportContainer].forEach(el=>{
    el.classList.toggle("is-active", el.id === screenId);
  });

  floatingBackBtn.classList.toggle("is-visible", screenId === "reportContainer");
  setScreenClass(screenId);

  // logos visible on 3 screens, hidden on report
  if(screenId === "reportContainer"){
    if(bgLogos) bgLogos.style.display = "none";
  } else {
    if(bgLogos) bgLogos.style.display = "block";
  }

  // safety: disable reveal when leaving dept screen
  if(screenId !== "deptBox"){
    document.body.classList.remove("logos-reveal");
  }

  scrollTopNow();
}

function setThemeByDept(dept){
  document.body.classList.remove("theme-default","theme-sales","theme-finance");
  if(dept==="sales") document.body.classList.add("theme-sales");
  else if(dept==="finance") document.body.classList.add("theme-finance");
  else document.body.classList.add("theme-default");
}

/* Theme toggle */
function applyMode(mode){
  document.body.classList.remove("mode-dark","mode-light");
  document.body.classList.add(mode==="light" ? "mode-light" : "mode-dark");
  localStorage.setItem("ui_mode", mode==="light" ? "light" : "dark");
}
function initMode(){
  const saved = localStorage.getItem("ui_mode");
  applyMode(saved==="light" ? "light" : "dark");
}
toggleThemeBtn.addEventListener("click", ()=>{
  const isDark = document.body.classList.contains("mode-dark");
  applyMode(isDark ? "light" : "dark");
});

/* Popup open/close + hide background */
function setLangDropdown(open){
  langDropdown.classList.toggle("open", !!open);
  langToggle.setAttribute("aria-expanded", open ? "true" : "false");
  document.body.classList.toggle("lang-open", !!open);
}
langToggle.addEventListener("click", (e)=>{
  e.stopPropagation();
  setLangDropdown(!langDropdown.classList.contains("open"));
});
document.addEventListener("click", (e)=>{
  if(!e.target.closest(".lang-menu")) setLangDropdown(false);
});
document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape") setLangDropdown(false);
});

/* Language UI */
function updateLangUI(){
  langToggle.dataset.tooltip = i18n[currentLang].tooltipLang;
  langItems.forEach(btn=>{
    const isSel = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-selected", isSel);
    btn.setAttribute("aria-checked", isSel ? "true" : "false");
  });
}

function refreshDynamicTexts(){
  if(capsHint) capsHint.textContent = i18n[currentLang].capsHint;

  if(selectedDepartment){
    if(deptBanner){
      deptBanner.textContent = selectedDepartment === "sales"
        ? i18n[currentLang].deptBannerSales
        : i18n[currentLang].deptBannerFinance;
    }
    if(menuTitle){
      menuTitle.textContent = selectedDepartment === "sales"
        ? i18n[currentLang].salesReports
        : i18n[currentLang].financeReports;
    }
  }
}

function applyLanguage(lang){
  currentLang = lang;
  localStorage.setItem("lang", lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    const val = i18n[lang]?.[key];
    if(typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key = el.getAttribute("data-i18n-placeholder");
    const val = i18n[lang]?.[key];
    if(typeof val === "string") el.setAttribute("placeholder", val);
  });

  refreshDynamicTexts();
  if(menuBox.classList.contains("is-active") && selectedDepartment) buildReportsMenu();
  updateTimes();
  updateLangUI();
}

langItems.forEach(btn=>{
  btn.addEventListener("click", ()=>{
    applyLanguage(btn.dataset.lang);
    setLangDropdown(false);
  });
});

/* Date & Time */
function updateTimes(){
  const now = new Date();
  const locale = (currentLang === "ar") ? "ar" : "en-GB";
  const opts = { weekday:"short", year:"numeric", month:"short", day:"2-digit", hour:"2-digit", minute:"2-digit", second:"2-digit" };

  const jo = new Intl.DateTimeFormat(locale, { ...opts, timeZone:"Asia/Amman" }).format(now);
  const iq = new Intl.DateTimeFormat(locale, { ...opts, timeZone:"Asia/Baghdad" }).format(now);

  const elJO = document.getElementById("time-jo");
  const elIQ = document.getElementById("time-iq");
  if(elJO) elJO.textContent = `🇯🇴 ${jo}`;
  if(elIQ) elIQ.textContent = `🇮🇶 ${iq}`;
}
setInterval(updateTimes, 1000);

/* Build reports list */
function buildReportsMenu(){
  reportsGrid.innerHTML = "";
  const allowed = companies.filter(c => !c.only || c.only === selectedDepartment);

  allowed.forEach(c=>{
    const url = reports[selectedDepartment]?.[c.key];
    if(!url) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "report-btn";
    btn.innerHTML = `
      <img src="${c.logo}" class="report-logo" alt="" />
      <div class="report-name">${i18n[currentLang].companies[c.key] || c.key}</div>
    `;
    btn.addEventListener("click", ()=> openReport(c.key));
    reportsGrid.appendChild(btn);
  });
}

/* ✅ Dept hover => reveal logos (mouse + keyboard + touch) */
function setupDeptReveal(){
  const deptBtns = Array.from(document.querySelectorAll(".dept-btn"));
  if(!deptBtns.length) return;

  const enable = () => {
    if(document.body.classList.contains("screen-dept")){
      document.body.classList.add("logos-reveal");
    }
  };
  const disable = () => document.body.classList.remove("logos-reveal");

  deptBtns.forEach(btn=>{
    btn.addEventListener("mouseenter", enable);
    btn.addEventListener("mouseleave", disable);

    // keyboard
    btn.addEventListener("focus", enable);
    btn.addEventListener("blur", disable);

    // touch (mobile)
    btn.addEventListener("touchstart", enable, { passive: true });
    btn.addEventListener("touchend", disable, { passive: true });
  });

  // if user clicks elsewhere on dept screen, turn off reveal
  document.addEventListener("pointerdown", (e)=>{
    if(document.body.classList.contains("screen-dept") && !e.target.closest(".dept-btn")){
      disable();
    }
  });
}

/* Department selection */
function selectDepartment(dept){
  selectedDepartment = dept;
  setThemeByDept(dept);

  passwordEl.value = "";
  setError("");

  refreshDynamicTexts();
  showScreen("loginBox");
  setTimeout(()=> usernameEl.focus(), 30);
}
document.querySelectorAll(".dept-btn").forEach(btn=>{
  btn.addEventListener("click", ()=> selectDepartment(btn.dataset.dept));
});

/* Login */
function login(){
  const enteredUsername = sanitizeUsername(usernameEl.value).toLowerCase();
  const deptUsers = users[selectedDepartment] || {};
  const matchedUser = Object.keys(deptUsers).find(u => u.toLowerCase() === enteredUsername);

  if(matchedUser && deptUsers[matchedUser] === passwordEl.value){
    buildReportsMenu();
    setError("");
    passwordEl.value = "";

    refreshDynamicTexts();
    showScreen("menuBox");
  } else {
    setError(i18n[currentLang].accessDenied);
  }
}
loginForm.addEventListener("submit", (e)=>{ e.preventDefault(); login(); });

togglePassBtn.addEventListener("click", ()=>{
  const isPass = passwordEl.type === "password";
  passwordEl.type = isPass ? "text" : "password";
  togglePassBtn.textContent = isPass ? "🙈" : "👁️";
  passwordEl.focus();
});
passwordEl.addEventListener("keyup", (e)=>{
  const caps = e.getModifierState && e.getModifierState("CapsLock");
  if(capsHint) capsHint.hidden = !caps;
});

/* Navigation */
function backToDepartments(){
  selectedDepartment = "";
  setThemeByDept("");
  usernameEl.value = "";
  passwordEl.value = "";
  setError("");

  showScreen("deptBox");
}
backDeptBtn.addEventListener("click", backToDepartments);
changeDeptFromMenu.addEventListener("click", backToDepartments);

logoutBtn.addEventListener("click", ()=> location.reload());

/* Report viewer */
function openReport(key){
  const url = reports[selectedDepartment]?.[key];
  if(!url) return;

  currentReportUrl = url;
  showScreen("reportContainer");

  reportLoading.style.display = "flex";
  scrollTopNow();
  reportFrame.src = url;
}
function backToMenu(){
  reportFrame.src = "";
  currentReportUrl = "";
  reportLoading.style.display = "none";
  showScreen("menuBox");
}
floatingBackBtn.addEventListener("click", backToMenu);

reportFrame.addEventListener("load", ()=>{
  reportLoading.style.display = "none";
  scrollTopNow();
});
reloadReportBtn.addEventListener("click", ()=>{
  if(!currentReportUrl) return;
  reportLoading.style.display = "flex";
  scrollTopNow();
  reportFrame.src = currentReportUrl;
});
openNewTabBtn.addEventListener("click", ()=>{
  if(!currentReportUrl) return;
  window.open(currentReportUrl, "_blank", "noopener");
});

/* Init */
initMode();
applyLanguage(currentLang);
updateTimes();
updateLangUI();
showScreen("deptBox");
setThemeByDept("");
setupDeptReveal();