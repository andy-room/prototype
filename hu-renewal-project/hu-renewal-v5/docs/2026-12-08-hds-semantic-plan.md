# V5 → 최신 HDS 시멘틱 값 맞추기 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** V5 CSS · JS가 깃 HDS(`andy-room/hds` `04ac761`)의 시멘틱 토큰을 쓰게 바꾼다. 맞추기 전 V5(`hu-renewal-v5-backup`)와 비교해 의도한 변화만 생긴 것을 단계마다 증명한다.

**Architecture**
- 파이썬 도구 두 개가 V5를 바꾼다. 둘 다 `hu-renewal-v5/tools/`에 둔다.
  - `sync-hds.py`: 깃 토큰을 받아 `css/hds-tokens.css`를 만든다.
  - `hds_migrate.py`: 단계(P0~P6)별 규칙으로 CSS · JS를 다시 쓴다. 바꾼 내역과 「기대 변화 목록」을 함께 낸다.
- 브라우저 비교 도구 `style-diff.html` · `style-diff.js`가 v5와 v5-backup의 같은 화면(`?dn=` 링크)을 iframe 둘로 연다. 계산된 스타일을 비교하고, 기대 변화 목록 밖의 차이만 보여 준다.

**Tech Stack:** Python 3 표준 라이브러리(unittest, urllib, re, json), 바닐라 JS, 로컬 서버 `python3 .claude/serve_nocache.py`(http://127.0.0.1:8765)

**Spec:** `hu-renewal-project/hu-renewal-v5/docs/2026-12-08-hds-semantic-design.md`(사용자 승인 2026-12-08, 결정 ①②③ 제안대로 → 같은 날 §0으로 범위 좁힘: 같은 값만 잇고 HU 디자인 유지, ③ 「HDS 값 따라감」)

## Global Constraints

- **커밋 · 푸시는 사용자가 「푸시」라고 할 때만** 한다. 각 Task 끝은 커밋 대신 「체크포인트」로 끝낸다.
  - `index.html`의 `?v=`를 올린다(`hds-tokens.css` · `app.css` · `home.css` · `app.js` 중 바뀐 것).
  - README 4차 기록 줄과 파일 버전 줄 두 곳(16행 · 4차 끝 줄)을 고친다.
- 고치는 곳: `hu-renewal-project/hu-renewal-v5/`만. **`hu-renewal-v5-backup/`과 다른 버전 폴더는 건드리지 않는다.**
- 그대로 두는 것(spec §8)
  - 강조색 톤 변수 `--ac` · `--ac-text` · `--ac-tint` · `--ac-dark` · `--key` · `html[data-ac=…]`
  - 글자 크기 규칙: 14~24만. 예외는 왼쪽 메뉴 13 · 로그인 말풍선 12 · 프리미엄 세로 썸네일 제목 최대 24
  - 글로벌 메뉴: 글자 16 · 아이콘 20
  - 모달 · 시트 아래 버튼 위 구분선 없음
  - `skill-galaxy-v2` iframe 안, `body.gx-page` 다크 색
  - 콘텐츠 · 데이터 · 일러스트 색
- ~~같은 거리 규칙(결정 ①)~~ — spec §0으로 쓰지 않음(같은 값만 잇는다)
  - 기본: 단위 밖 값이 두 토큰과 같은 거리면 작은 쪽
  - 예외: 버튼 · 입력칸 · 칩(높이 고정 없이 안쪽 여백이 높이를 정하는 것)의 **padding-top/bottom**은 큰 쪽
- 화면 문구는 바꾸지 않는다. 정책 변경 표(컨플)에 적을 일도 없다(스타일 변경만이다).
- 단계마다 통과 기준: `style-diff`의 「예상 밖 차이 = 0」(1280 · 375 · 768 세로, 라이트 · 다크, 기본 톤 · `data-ac=blue`), 콘솔 오류 0.

## Review Focus

1. **다크 모드에서 색이 뒤집힘**
   - 상황: 라이트 기준으로 같은 값이라 토큰으로 바꾼 숫자 색(예: 흰 카드 위 #171719 글자)이, 다크에서 토큰 다크 값으로 뒤집힌다.
   - 기대: 원래 고정 밝은 면 위의 글자 · 배지는 다크에서도 그대로다.
   - 테스트: Task 7의 style-diff를 다크로도 돌린다. 다크 차이는 기대 목록에 없으면 「예상 밖」이다.
2. **강조색 톤**
   - 상황: 기본 톤에서 파랑으로 보이던 숫자 파랑을 `--ac`로 바꾸면, 기본 톤(검정)에서 검정이 된다.
   - 기대: 기본 톤 화면에서 파랑이어야 할 곳(`--key` 기본값 #0066FF 등)은 파랑으로 남는다.
   - 테스트: Task 7의 style-diff를 기본 톤과 `data-ac=blue` 둘 다로 돌린다.
3. **미디어쿼리 안 값**
   - 상황: 모바일 · 태블릿 블록의 여백 · 모서리가 PC와 다르게 매핑된다.
   - 기대: 같은 규칙이 적용되고, 375 · 768 세로 화면에서 넘침이 없다.
   - 테스트: Task 2 경로 목록에 모바일 · 태블릿 전용 화면(글로벌 메뉴, 태블릿 마이 스킬 2열)을 넣는다.
4. **상호작용으로만 열리는 부분**
   - 상황: 정적 주소 비교로는 정보 패널 · 크게 보기 · 모달 · 시트 · 토스트 · 드롭다운이 빠진다.
   - 기대: 모두 비교된다.
   - 테스트: Task 2 경로 목록 = 다이렉트 네비 묶음마다 최소 하나 + 패널 · 모달 · 시트가 열리는 항목 전부(`?dn=` 아이디).
5. **갤럭시 화면**
   - 상황: `body.gx-page`의 다크 고정 색이 토큰으로 바뀌어 라이트 값이 된다.
   - 기대: 갤럭시 화면은 기대 변화 밖 차이 0이다.
   - 테스트: Task 2 경로 목록에 나의 갤럭시를 넣고, Task 7에서 `gx-page` 아래 규칙을 색 매핑에서 뺀다.

---

### Task 1: 깃 토큰 동기화 스크립트

**Files:**
- Create: `hu-renewal-project/hu-renewal-v5/tools/sync-hds.py`
- Test: `hu-renewal-project/hu-renewal-v5/tools/test_sync_hds.py`

**Interfaces:**
- Produces:
  - `transform(files: dict[str, str], commit: str, date: str) -> str`: 파일 이름 → 내용을 받아 완성된 `hds-tokens.css` 문자열을 돌려준다.
  - CLI `python3 tools/sync-hds.py <commit> [--out css/hds-tokens.css]`

- [ ] **Step 1: 실패하는 테스트 작성**(unittest, 작은 가짜 파일 dict로)
  - `test_drops_prefers_color_scheme_block`: 결과에 `prefers-color-scheme`가 없다. 중첩 중괄호 블록 전체가 사라진다.
  - `test_keeps_data_theme_dark`: `[data-theme='dark']` 블록이 남는다.
  - `test_font_stacks`: `--font-default: 'Pretendard Variable', 'Pretendard'`로 시작한다. `--font-number: 'SUIT Variable', 'SUIT', 'Pretendard Variable', 'Pretendard'`로 시작한다.
  - `test_order_and_header`: 첫 주석에 `andy-room/hds`와 커밋이 있다. 내용 순서가 atomic → colors → typography → spacing → radius → border → shadow → breakpoints → size다.
- [ ] **Step 2: 실패 확인** — `cd hu-renewal-project/hu-renewal-v5/tools && python3 -m unittest test_sync_hds -v` → FAIL(모듈 없음)
- [ ] **Step 3: 구현**
  - 받는 주소: `https://raw.githubusercontent.com/andy-room/hds/<commit>/src/tokens/<name>.css`(urllib)
  - `@import` 줄은 버린다.
- [ ] **Step 4: 통과 확인** — 같은 명령 → 4 tests OK
- [ ] **Step 5: 실제로 받아 보기**(아직 V5에 쓰지 않음)
  - 명령: `python3 tools/sync-hds.py 04ac761 --out /tmp/hds-check.css`
  - 기대: 파일에 `--spacing-50: 100px`, `--radius-xs: 4px`, `--bg-ghost: #F4F4F5`가 있고 `prefers-color-scheme`가 없다.

### Task 2: 스타일 비교 도구(style-diff)

**Files:**
- Create: `hu-renewal-project/hu-renewal-v5/tools/style-diff.html`, `tools/style-diff.js`, `tools/style-diff-routes.json`
- Create(출력 폴더): `tools/out/`(기대 변화 목록 `p0-expected.json` … `p6-expected.json`을 Task 3~9가 쓴다)

**Interfaces:**
- Consumes: 두 폴더 `index.html?dn=<DN_ID>`(V5의 `DN_ID` · `?dn=` 처리, `js/app.js` 6026행 근처)
- Produces:
  - 페이지 주소 `tools/style-diff.html?w=1280&theme=light&ac=&upto=p0`
    - `upto`까지의 `pN-expected.json`을 모두 합쳐 기대 목록으로 쓴다. `upto` 없음 = 기대 목록 비어 있음.
  - 결과는 화면 표와 `window.diffResult`에 담긴다: `{routes:n, compared:n, unexpected:[{route, path, prop, before, after}], expected:n}`
  - 기대 목록 형식: `[{"prop":"border-top-color","from":"rgb(225, 226, 228)","to":"rgb(234, 235, 236)"}]`. 값은 `getComputedStyle` 문자열 그대로다. `from`/`to` 쌍이 맞으면 「예상함」이다.
  - 비교 속성: padding-*, margin-*, row-gap, column-gap, border-*-radius(4), font-size, line-height, letter-spacing, color, background-color, border-*-color, border-*-width, box-shadow, outline-color

- [ ] **Step 1: 경로 목록 작성**(`style-diff-routes.json`)
  - `DN_ID` 중 다이렉트 네비 묶음마다 최소 1개 + 정보 패널 · 크게 보기 · 모달 · 시트가 열리는 항목 전부를 넣는다.
  - `#home` · `#dashboard` · `#contents` · 나의 갤럭시 · 글로벌 메뉴 열린 상태(375)도 넣는다.
  - 30~50개.
- [ ] **Step 2: 도구 구현**
  - 같은 크기 iframe 두 개(`../index.html`와 `../../hu-renewal-v5-backup/index.html`)에 경로를 차례로 연다.
  - 열 때마다 `localStorage`에 같은 테마 · 톤 값을 넣는다. V5 키는 `hu-v5-*`, 백업 키는 `hu-v5-backup-*`다.
  - 이벤트 팝업을 닫고, 두 문서를 같은 순서로 걷는다. 요소 짝은 DOM 순서 경로로 맞춘다.
  - 애니메이션 · 전환은 `*{transition:none!important;animation:none!important}`를 주입해서 끈다.
- [ ] **Step 3: 기준선 확인**(아직 V5를 바꾸지 않은 상태)
  - 명령: 브라우저로 `http://127.0.0.1:8765/hu-renewal-project/hu-renewal-v5/tools/style-diff.html?w=1280&theme=light` → `window.diffResult`
  - 기대: `unexpected.length === 0`, `compared > 5000`(375 · 다크 · `ac=blue`도 각각 0)
  - 0이 아니면 도구 짝 맞추기 문제다. 고친 뒤 다시 확인한다.
- [ ] **Step 4: 감지 확인**
  - 콘솔에서 V5 iframe 안 `.top`의 padding을 바꾸고 비교 함수를 다시 부른다.
  - 기대: `unexpected`에 그 요소 1건이 잡힌다.
  - 확인한 뒤 되돌린다(파일은 바꾸지 않음).

### Task 3: P0 — 새 토큰 + 이름 대응표 일괄 적용

**Files:**
- Create: `tools/hds_migrate.py`, `tools/test_hds_migrate.py`
- Modify: `css/hds-tokens.css`(sync로 생성), `css/home.css`, `css/app.css`, `js/app.js`, `index.html`, `README.md`

**Interfaces:**
- Consumes: `sync-hds.py`(Task 1), style-diff(Task 2)
- Produces(뒤 Task가 쓰는 공용 함수, `hds_migrate.py`)
  - `iter_decls(text: str) -> Iterator[Decl]`
    - `Decl` = `(start:int, end:int, selector:str, media:str|None, prop:str, value:str)`
    - CSS 텍스트의 선언을 하나씩 돌려준다. @media 중첩, 주석, 한 줄 규칙을 다룬다.
  - `apply_edits(text: str, edits: list[tuple[int,int,str]]) -> str`
  - `undefined_vars(text: str, defined: set[str]) -> list[str]`
  - `defined_vars(css: str) -> set[str]`
  - `write_expected(phase: str, pairs: list[dict]) -> None`: `tools/out/<phase>-expected.json`을 쓴다.
  - CLI: `python3 tools/hds_migrate.py <p0|p1|…|p6> [--dry-run]` → 파일 수정 + `tools/out/<phase>-report.txt`(바꾼 자리 · 판단이 필요했던 자리)
  - `RENAME: dict[str,str]`(spec §6 전부)
  - `rename_tokens(text: str) -> str`: 동시 치환이다. `--spacing-4`가 `--spacing-8`이 된 뒤 다시 `--spacing-16`으로 바뀌지 않는다.

- [ ] **Step 1: 실패하는 테스트 작성**
  - `test_rename_simultaneous`: `"var(--spacing-4) var(--spacing-8)"` → `"var(--spacing-8) var(--spacing-16)"`
  - `test_rename_word_boundary`: `--spacing-1`이 `--spacing-10` · `--spacing-12`를 건드리지 않는다. `--bg-strong`이 `--bg-strong-x`를 건드리지 않는다.
  - `test_rename_table_covers_spec`: §6의 각 행이 있다.
    - `--spacing-0-5→--spacing-1`, `--radius-md→--radius-sm`, `--radius-sm→--radius-xs`, `--bg-strong→--bg-ghost`, `--bg-muted→--bg-faint`
    - `--interaction-text-hover→--role-hover`, `--interaction-text-pressed→--role-pressed`, `--font-regular→--font-normal`
    - `--role-success-fg→--icon-success-color-round`, `--role-success-bg→--st-success-bg`(warning · error · info도 같음)
  - `test_iter_decls_media_and_comments`: `@media(...){.a{padding:10px}}` 안 선언이 `media`와 함께 나온다. `/* x{y:z} */`는 무시된다.
  - `test_undefined_vars`
- [ ] **Step 2: 실패 확인** — `python3 -m unittest test_hds_migrate -v` → FAIL
- [ ] **Step 3: 구현**
  - `hds_migrate.py`의 공용 함수와 `p0`를 만든다.
  - `p0`는 `home.css` 맨 위 별칭 층을 고친다: `--canvas: var(--bg-ghost)`
  - 다음 별칭을 정의한다(spec §6-6).
    - `--st-success-bg` · `--st-warning-bg` · `--st-error-bg` · `--st-info-bg`
    - 라이트 = `var(--color-green-200)` · `var(--color-orange-200)` · `var(--color-red-100)` · `var(--color-blue-200)`
    - `[data-theme='dark']` = `rgba(0,153,51,.15)` · `rgba(255,146,0,.15)` · `rgba(250,46,67,.15)` · `rgba(0,102,255,.15)`
  - 기대 목록 p0: 선 2종 · 호버 · 포커스 · 성공 글자색 · 오류 · 정보 바탕의 계산값 쌍(spec §6-4 · 6-5 · 6-6)을 적는다.
- [ ] **Step 4: 통과 확인** — unittest OK
- [ ] **Step 5: 실행**
  - 명령: `python3 tools/sync-hds.py 04ac761 && python3 tools/hds_migrate.py p0`
  - 기대: `report`의 「정의 없는 var」 = 0. 0이 아니면 `RENAME`에 더하고 다시 돌린다.
  - 정의 판단에는 V5 자체 별칭과 JS가 쓰는 `--` 변수도 포함한다.
- [ ] **Step 6: 비교** — `style-diff.html?upto=p0` 4종(1280 · 375 · 768 세로 × 라이트 · 다크, 기본 톤 · `ac=blue`)
  - 기대: 예상 밖 0, 콘솔 오류 0
  - 예상 변화가 실제로 보이는지 스크린샷 1장을 찍는다: 홈 카드 테두리, 입력칸.
- [ ] **Step 7: 체크포인트** — `?v=` 올림(hds-tokens · home · app.css), README에 「HDS P0」 기록(커밋 `04ac761`, 바뀐 이름 수, 보이는 변화)

### Task 4: P1 — 같은 값 숫자 → 토큰(간격 · 모서리 · 글자 크기 · 선 두께)

> 2026-12-08 범위 변경(spec §0)으로 옛 Task 4~10(끌어 맞추기 · 역할 규칙 · 그림자 · 행간 · 자간)을 이 Task 4~6으로 바꿈.

**Files:**
- Modify: `tools/hds_migrate.py`, `tools/test_hds_migrate.py`, `css/home.css`, `css/app.css`, `index.html`, `README.md`

**Interfaces:**
- Consumes: `iter_decls` · `apply_edits` · `write_expected`(Task 3), style-diff(Task 2)
- Produces: `link_number(prop: str, value: str) -> str` — 값 안의 px 숫자 중 토큰과 **같은 값만** `var(--토큰)`으로 바꾼 문자열(나머지는 그대로). CLI `p1`.

- [ ] **Step 1: 실패하는 테스트**
  - `test_link_spacing_equal_only`: `padding`, `10px 16px` → `10px var(--spacing-8)`; `gap`, `6px` → `var(--spacing-3)`; `margin`, `-8px` → `calc(var(--spacing-4) * -1)`; `margin`, `0 auto` 그대로
  - `test_link_radius`: `12px` → `var(--radius-md)`; `10px` 그대로; `999px` → `var(--radius-full)`; `50%` 그대로; `12px 12px 0 0` → `var(--radius-md) var(--radius-md) 0 0`
  - `test_link_font_size`: `16px` → `var(--text-16)`; `13px` · `15px` 그대로
  - `test_link_border_width`: `border`, `1px solid var(--line)` → `var(--border-1) solid var(--line)`; `border-bottom-width`, `2px` → `var(--border-2)`
  - `test_skip_calc_and_custom_props`: `calc(100% - 24px)` 그대로, `--top: 76px` 같은 사용자 속성 선언은 건드리지 않음
- [ ] **Step 2: 실패 확인** — `python3 -m unittest test_hds_migrate -v` → FAIL
- [ ] **Step 3: 구현** — 간격: padding*/margin*/gap/row-gap/column-gap, 눈금 `2N px`(N ∈ 1,2,3,4,6,8,10,12,16,20,24,32,40,48,50). 모서리: border*-radius, xs4 · sm8 · md12 · lg16 · xl20 · 2xl32 · 3xl40, ≥999px → full. 글자: font-size 12 · 14 · 16 · 18 · 20 · 24 · 28 · 32 · 40 · 48 · 64 → `--text-N`. 선 두께: border · border-*(-width) · outline(-width)의 1~4px → `--border-N`(토큰 파일에 있는 것만). `@keyframes` 안 · `calc()` 안 · `var()` 대체값 안 · `--*` 선언은 건너뜀. 기대 목록 p1 = 모서리 `{"sub":true,"prop":"*","from":"999px","to":"900px"}` · `9999px → 900px`.
- [ ] **Step 4: 통과 확인** — unittest OK
- [ ] **Step 5: 실행 · 비교** — `python3 tools/hds_migrate.py p1` → style-diff `?all=quick&upto=p1` 예상 밖 0
- [ ] **Step 6: 체크포인트** — `?v=` · README

### Task 5: P2 — 같은 값 숫자 색 → 테마 토큰

**Files:**
- Modify: `tools/hds_migrate.py`, `tools/test_hds_migrate.py`, `css/home.css`, `index.html`, `README.md`

**Interfaces:**
- Produces: `color_token(prop: str, color: str) -> str|None` — 속성 역할에 맞는 테마 토큰 중 **라이트 값이 같은** 것(없으면 None). CLI `p2 [--revert <json>]`.

- [ ] **Step 1: 실패하는 테스트**
  - `test_color_role`: (`background`, `#FFFFFF`) → `--bg-surface`; (`color`, `#171719`) → `--typography-black-100`; (`border-color`, `#EAEBEC`) → `--line-layout`; (`color`, `#FA2E43`) → None(브랜드 · 콘텐츠 색은 잇지 않음 — 상태 · 브랜드는 이름이 분명할 때만, Step 3)
  - `test_color_skip`: `[data-theme='dark']` 안 선언 · 사용자 속성(`--x:#fff`) · `body.gx-page` 선택자 · 강조색 톤(`--ac*`) 선언은 건너뜀
- [ ] **Step 2: 실패 확인**
- [ ] **Step 3: 구현** — 역할: `color` → typography-*, `background(-color)` → bg-*, `border*`/`outline` · `box-shadow` 안 선 → line-*, `fill`/`stroke` → typography-*(아이콘). 후보 중 첫 번째(토큰 파일 순서)를 쓴다. `--revert <json>`은 다크 비교에서 달라진 자리(선택자 · 속성) 목록을 받아 그 자리만 숫자로 되돌린다.
- [ ] **Step 4: 통과 확인**
- [ ] **Step 5: 실행 · 다크 확인 반복** — `p2` → style-diff 다크(`?all=1&upto=p2`) → 예상 밖 자리를 style-diff의 `diffBlame()`(요소 + 속성 → 그 요소에 맞는 p2 바꾼 선언)으로 찾아 `--revert` → 다시 비교, 예상 밖 0이 될 때까지. 되돌린 자리 수를 report에 남긴다.
- [ ] **Step 6: 체크포인트**

### Task 6: 마무리 — 문서 · 전체 확인 · 보고

**Files:**
- Modify: `README.md`, `/Users/syhong/prototype/CLAUDE.md`(V5 줄에 한 줄), `index.html`

- [ ] **Step 1: README** — 「HDS 연동」 절: 가져오는 것 / HU 것(spec §0-1 · 0-2 요약), 동기화 절차(`sync-hds.py <커밋>` → `hds_migrate.py` 이름 대응 → style-diff), 디바이스 경계 대응(HDS xsmall ~767 · small 768~1023 · medium 1024~1439 · large 1440~ ↔ V5 모바일 ~767 · 태블릿 768~1199 · PC 1200~), 컴포넌트 대응표(HDS 12종 ↔ V5 클래스, 없는 것은 「없음」)
- [ ] **Step 2: 전체 비교** — `?all=1&upto=p2` 12가지 예상 밖 0, 콘솔 오류 0, 주요 화면 스크린샷(홈 · 마이클래스 · 콘텐츠 정보 패널 · 모바일 글로벌 메뉴, 라이트 · 다크)
- [ ] **Step 3: 보고** — 바뀐 것(5곳 값 변화)과 그대로인 것, 남긴 목록(다크 때문에 잇지 않은 색 · 정의 없는 var 0 확인)
