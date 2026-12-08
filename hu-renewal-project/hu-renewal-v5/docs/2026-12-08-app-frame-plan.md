# V5 앱 화면 폰 틀 — 구현 계획

**Goal:** 앱 상태(`S.app`)의 설정 · 회원정보 화면을 PC · 태블릿에서는 폰 틀 안에, 모바일에서는 전체 화면 앱 모양으로 보인다.
**Architecture:** 바깥 페이지(호스트)는 앱 상태면 화면 대신 회색 바탕 + 폰 틀 + iframe(`index.html?inapp=1&dn=<항목>#<화면>`)을 그린다. iframe 안(`INAPP`)은 웹 위쪽 바 · 왼쪽 메뉴 · 푸터 · 다이렉트 네비 없이 같은 화면을 375 폭으로 그리고, 설정 · 회원정보 밖으로 가면 바깥 주소를 바꿔 틀을 닫는다.
**Tech Stack:** 정적 HTML · CSS · 바닐라 JS(`js/app.js`, `css/home.css`)
**Spec:** [docs/2026-12-08-app-frame-design.md](2026-12-08-app-frame-design.md)

## Global Constraints
- 화면 흐름 · 문구 · 웹 화면은 바꾸지 않는다. 「앱 화면」 같은 안내 글을 달지 않는다.
- 색 = HDS 토큰 · V5 변수(`--bg-*` · `--line-*` · `--ink` · `--ac`), 수치 = HDS 눈금(`--spacing-*` · `--radius-*`), 글자 14~24.
- `?v=` 올리고 README 버전 줄 · 기록을 맞춘다.
- 자동 테스트 틀이 없는 프로토타입 화면이라(TDD 예외) 검증은 브라우저로 한다: 1280 · 768 · 375, 라이트 · 다크.

## Review Focus
1. iframe 안에서 `?dn=` 처리 뒤 주소에서 `inapp`이 빠져 새로 고치면 웹 화면이 되는 것 — `inapp`은 남겨야 한다.
2. 바깥에서 「보안설정 · 자동 로그인 켜기 확인(앱)」을 고른 뒤 웹 설정으로 가면 확인 창이 잘못 뜨는 것(`S.alAsk`가 바깥에 남음) — 호스트가 지운다.
3. 창 높이 800에서 폰 틀이 잘리는 것 — 비율로 줄여 다 보여야 한다.
4. 틀 안에서 멤버십 · 구매내역 등 밖으로 가는 링크 — 틀이 닫히고 바깥이 그 화면으로.
5. 테마 · 사이트 톤을 바깥(다이렉트 네비)이나 틀 안(설정 › 화면)에서 바꾸면 양쪽이 같이 바뀐다.

---

### Task 1: 틀 안(앱 화면) 모드
**Files:** Modify `js/app.js`(상태 초기화 근처 · `render()` 앞부분 · `dnInit` · `?dn=` 처리 · 테마/톤 저장값), `css/home.css`(끝에 `body.inapp` 규칙)
**Produces:** `const INAPP: boolean`(주소에 `inapp` 있음), `body.inapp` 클래스
- [ ] `INAPP`이면 `S.app = true`, `document.body.classList.add('inapp')`.
- [ ] `render()`: `INAPP`이고 화면이 settings · profile이 아니면 `parent.location.hash = location.hash` 후 그리지 않음.
- [ ] `dnInit`은 `INAPP`이면 만들지 않음. `?dn=` 처리는 `dn`만 지우고 `inapp`은 남김.
- [ ] `storage` 이벤트: `hu-v5-theme` → `S.set.theme` + `thmApply()`(설정 화면이면 다시 그림), `hu-v5-accent` → 톤 적용(바깥 · 안 공통).
- [ ] CSS: `body.inapp`에서 `.top` · `.lnb` · `.dash` · `.ft` · `.dn-tab` 숨김, 본문 바탕 = `--bg-surface`.
- [ ] 확인: `index.html?inapp=1#settings/security`를 375 폭으로 열면 웹 바 없이 「‹ 설정 / 보안설정」, `#home` 링크 → 바깥으로.

### Task 2: 바깥 폰 틀(호스트)
**Files:** Modify `js/app.js`(`renderAll` · `dnGo` · 다이렉트 네비 앱 항목 test), `css/home.css`
**Consumes:** `INAPP`, `DN_ID`. **Produces:** `appHost(page: string, arg: string): void`, `S.appDn: string|null`, `.ah` · `.ah-ph` · `.ah-sb` · `.ah-if`
- [ ] `dnGo`: 항목을 고를 때 `S.appDn = DN_ID[i]`.
- [ ] `renderAll`: `!INAPP && S.app && (page === 'settings' || page === 'profile')`이면 `ROUTES` 대신 `appHost(page, arg)`, `body.app-host` 토글.
- [ ] `appHost`: `S.alAsk = false`, `#view`에 `.ah > .ah-ph > (.ah-sb 상태 표시줄 9:41 · 신호 · 와이파이 · 배터리) + iframe.ah-if[title="앱 화면"]`, src = `index.html?inapp=1` + (`S.appDn`이 있으면 `&dn=`) + `#page/arg`. 창 크기에 맞춰 `--ahs` = min(1, (높이 − 48) / 836, (너비 − 32) / 399).
- [ ] 앱 항목 test의 `document.getElementById('alT')` → 틀 안 문서에서 찾기(`appQ('#alT')`).
- [ ] CSS: `.ah` = 화면 전체 고정(z 150, 바탕 `--bg-faint`, 가운데 정렬) · `.ah-ph` = 375 × 812 화면 + 테두리 12(`--spacing-6`), 화면 모서리 `--radius-3xl`, `transform: scale(var(--ahs))` · `.ah-sb` 44 · `.ah-if` 375 × 768. 모바일(~767): 바탕 · 테두리 · 상태 표시줄 없이 iframe이 화면 전체. `body.app-host`에서 `.top` · `.lnb` · `.dash` · `.ft` 숨김.
- [ ] 확인: 다이렉트 네비 「설정(앱)」 · 「보안설정(앱)」 · 「…패스키 켬(앱)」 · 「…자동 로그인 켜기 확인(앱)」 · 「…소셜 계정(앱)」을 1280 · 768 · 375, 라이트 · 다크에서. 1280 × 800에서 틀이 다 보임. 웹 「설정」을 고르면 틀이 사라짐.

### Task 3: 기록
- [ ] `home.css` · `app.js` `?v=` 올림, README 버전 줄 + 4차 끝에 「앱 화면 = 폰 틀」 기록.
