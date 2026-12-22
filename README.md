# 통합시스템 (관리부 ERP 통합 대시보드)

회계관리 → 예산관리 → 자금집행 → 실적분석 4개 모듈로 들어가는 **로그인 게이트웨이**입니다.
접근키 하나만 입력하면 그 키가 접근 가능한 시스템 타일을 보여주고, 클릭하면 접근키가 자동으로
채워진 상태로 해당 시스템으로 이동합니다.

다른 4개 모듈과 동일하게 바닐라 HTML/JS/CSS + Supabase + GitHub Pages 구조이며, **같은 관리부
ERP 전용 Supabase 프로젝트**를 그대로 공유합니다. 새 테이블/함수를 만들지 않고, 이미 있는
`verify_access_key` RPC만 그대로 호출합니다.

## 동작 방식
1. 사용자가 접근키를 입력 → `verify_access_key(key)` 호출 (4개 모듈이 이미 쓰는 것과 동일한 RPC).
2. 성공하면 role/branch_scope/office_scope를 화면에 표시하고, 4개 모듈 타일을 보여줍니다.
   **지점 담당자 키도 4개 모듈 전부 타일이 보입니다** (기능 접근 제한은 각 모듈 내부의
   role/branch_scope/office_scope 로직이 이미 담당하므로, 대시보드 단계에서 앱 단위로 추가
   제한을 두지 않았습니다).
3. 타일 클릭 시 `<모듈 주소>/index.html` 로 이동합니다(주소에 키를 싣지 않음). 각 모듈은 같은 탭의
   sessionStorage에서 키를 읽어 접근키 입력칸을 자동으로 채웁니다(법인/지점/년월은
   여전히 직접 선택). 기존처럼 각 모듈 주소로 바로 들어가서 수동으로 키를 입력하는 것도 그대로
   가능합니다(하위호환).

## 보안 원칙 (중요)
- 접근키는 **현재 브라우저 탭의 sessionStorage에만** 임시로 보관합니다(localStorage에는 저장하지
  않음). 로그아웃하거나 탭을 닫거나 60분 동안 사용하지 않으면 삭제됩니다.
- 관리자 접근키는 서버가 system_admin/finance 권한으로 확인한 경우에만 따로 보관합니다.
- 세션 공유·자동 잠금 코드는 5개 저장소의 `docs/js/common.js` 끝에 같은 내용으로 들어 있습니다.
  잠금 시간(`IDLE_MINUTES`)을 바꿀 때는 5곳을 함께 수정하세요.
- **실제 운영 접근키는 어떤 파일에도 커밋하지 않습니다.** 발급은 각 모듈의
  `supabase/README-deploy.md` "접근키 발급/교체" 절차대로 Supabase SQL Editor에서 직접
  `insert into access_keys ...` 하고, 키 값은 담당자에게 개별 전달합니다.

## 구성
- `docs/` — GitHub Pages로 배포되는 프론트엔드
  - `index.html` — 로그인 + 모듈 타일 (이 저장소의 유일한 화면)
- `supabase/` — 없음 (새 테이블/함수를 만들지 않으므로 회계관리 등의 schema.sql만 적용되어 있으면 됩니다)

## 배포 방법
1. `docs/js/config.js`에서 `SUPABASE_URL`/`SUPABASE_ANON_KEY`가 다른 모듈과 동일한지 확인합니다
   (이미 채워져 있음).
2. `docs/js/config.js`의 `MODULES` 배열에 4개 모듈의 실제 GitHub Pages 주소가 맞는지 확인합니다.
3. GitHub Pages로 배포하세요 (저장소 Settings → Pages → Deploy from branch → main/docs).

## 로컬 실행
```
python -m http.server 8094 --directory docs
```
로컬에서는 다른 4개 모듈도 각자 로컬 서버(8090~8093)로 띄워야 딥링크를 끝까지 테스트할 수
있습니다. 실제 크로스-사이트 이동은 4개 모듈이 모두 GitHub Pages에 배포된 뒤에 확인하세요.

## 커스터마이징
- 모듈 목록/주소: `docs/js/config.js`의 `MODULES`
- 다국어 문구: `docs/js/i18n.js`
