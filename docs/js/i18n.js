window.I18N = {
  ko: {
    moduleName: "관리부 ERP",
    navDash: "대시보드",
    appTitle: "관리부 ERP 통합 대시보드",
    langName: "한국어",

    loginHeading: "관리부 ERP 통합 대시보드",
    loginDesc: "접근키 하나로 회계관리·예산관리·자금집행·실적분석 4개 시스템에 접속할 수 있습니다.",
    accessKeyLabel: "접근키",
    loginBtn: "로그인",
    requiredWarning: "접근키를 입력해주세요.",
    invalidKey: "접근키가 올바르지 않습니다. 본사 담당자에게 확인해주세요.",
    fetchFail: "조회에 실패했습니다. 잠시 후 다시 시도해주세요.",
    logoutBtn: "로그아웃",

    welcomeLabel: "환영합니다",
    roleLabel: "권한",
    role_system_admin: "시스템 관리자",
    role_finance: "본사 회계",
    roleBranchPrefix: "지점 담당",
    branchScopeLabel: "소속 법인",
    officeScopeLabel: "담당 지점",

    moduleHeading: "이용 가능한 시스템",
    moduleDesc: "타일을 클릭하면 접근키가 자동으로 채워진 상태로 해당 시스템으로 이동합니다.",
    moduleAcctDesc: "법인×지점별 재무제표 제출/집계 · 합병 재무제표",
    moduleBgtDesc: "연간 예산 · 일반관리비 실적 입력/취합",
    moduleFundDesc: "시재/차입금 현황 · 배당가능금액",
    modulePerfDesc: "수익성·재무안정성·목표실적 관리표 · 경영지표",

    securityNote: "접근키는 이 브라우저 탭에만 임시로 보관되며, 한 번 로그인하면 4개 시스템에서 다시 입력하지 않아도 됩니다. 로그아웃하거나 탭을 닫거나 60분 동안 사용하지 않으면 삭제되어 다시 로그인해야 합니다."
  },
  zh: {
    moduleName: "管理部 ERP",
    navDash: "开始页面",
    appTitle: "管理部ERP开始页面",
    langName: "中文",

    loginHeading: "管理部ERP开始页面",
    loginDesc: "使用同一个接入密钥即可访问会计管理·预算管理·资金执行·业绩分析四大系统。",
    accessKeyLabel: "接入密钥",
    loginBtn: "登录",
    requiredWarning: "请输入接入密钥。",
    invalidKey: "接入密钥不正确，请向总部负责人确认。",
    fetchFail: "查询失败，请稍后重试。",
    logoutBtn: "退出登录",

    welcomeLabel: "欢迎",
    roleLabel: "权限",
    role_system_admin: "系统管理员",
    role_finance: "总部会计",
    roleBranchPrefix: "分公司负责人",
    branchScopeLabel: "所属法人",
    officeScopeLabel: "负责分公司",

    moduleHeading: "可用系统",
    moduleDesc: "点击图块将自动带着接入密钥跳转到对应系统。",
    moduleAcctDesc: "按法人×分公司提交/汇总财务报表 · 合并财务报表",
    moduleBgtDesc: "年度预算 · 一般管理费实际数录入/汇总",
    moduleFundDesc: "资金/借款现状 · 可分配利润",
    modulePerfDesc: "盈利能力·财务稳定性·目标实绩管理表 · 经营指标",

    securityNote: "接入密钥仅临时保存在当前浏览器标签页中，登录一次后访问四大系统无需重复输入。退出登录、关闭标签页或60分钟未操作后，密钥将被清除，需要重新登录。"
  }
};

window.getLang = function () {
  return localStorage.getItem("appLang") || "ko";
};
window.setLang = function (lang) {
  localStorage.setItem("appLang", lang);
  applyI18n();
  document.dispatchEvent(new CustomEvent("langchange"));
};
window.t = function (key, vars) {
  var lang = getLang();
  var dict = window.I18N[lang] || window.I18N.ko;
  var str = dict[key] || window.I18N.ko[key] || key;
  if (vars) {
    Object.keys(vars).forEach(function (k) {
      str = str.split("{" + k + "}").join(vars[k]);
    });
  }
  return str;
};
window.applyI18n = function () {
  document.documentElement.lang = getLang();
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });
  document.title = t("appTitle");
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.lang === getLang());
  });
};
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.dataset.lang); });
  });
  applyI18n();
});
