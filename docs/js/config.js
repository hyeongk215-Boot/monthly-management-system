// ===== 이 파일만 수정하면 됩니다 =====
window.APP_CONFIG = {
  // 관리부 ERP 전용 Supabase 프로젝트 (회계관리/예산관리/자금집행/실적분석과 동일).
  SUPABASE_URL: "https://pobpxmqobeqrvuncobnh.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_bMGDHv8z9Shw1IJ39Wj10w_0O3G2g6U",

  // 4개 모듈 GitHub Pages 주소. 접근키 검증 후 이 목록을 타일로 보여주고,
  // 클릭하면 모듈로 이동합니다. 키는 주소에 싣지 않고 sessionStorage로 공유합니다(common.js 참고).
  // 로컬 테스트 중에는 각 모듈을 개별 포트(8090~8093)로 띄워 이 값을 임시로 바꿔서 확인하세요.
  MODULES: [
    { id: "acct", nameKo: "회계관리", nameZh: "会计管理", path: "https://hyeongk215-boot.github.io/monthly-accounting-report/index.html" },
    { id: "bgt", nameKo: "예산관리", nameZh: "预算管理", path: "https://hyeongk215-boot.github.io/monthly-budget-report/index.html" },
    { id: "fund", nameKo: "자금집행", nameZh: "资金执行", path: "https://hyeongk215-boot.github.io/monthly-cash-monitor/index.html" },
    { id: "perf", nameKo: "실적분석", nameZh: "业绩分析", path: "https://hyeongk215-boot.github.io/monthly-performance-report/index.html" }
  ]
};
