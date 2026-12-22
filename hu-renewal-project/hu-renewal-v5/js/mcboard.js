/* 마이클래스 보드(2026-12-22, 브랜치 hu-v5-myclass-dash) — 아티팩트 「HU 모듈 샘플안」 기능 33개를 한 화면 틀에 모은 기본안(추가 제안)
   틀: 머리 띠(프로필 · 커리어 칩 · 탭 5) → 회색 바탕 위 흰 카드(60 : 40 두 칸). 카드 하나 = 제목 → 결론 한 문장(강조 숫자) → 그림 하나 → 할 일 하나
   app.js보다 먼저 읽히지만 app.js의 값(S · crBase · hsView …)은 그릴 때만 씀. 데이터 = V5 예시 데이터 + 스킬 이름에서 정해지는 고정 값
   카드를 더할 때: CARD에 함수 하나(문자열을 돌려줌) + TABS의 줄에 이름. 누르는 것 = data-b="동작" data-v="값" → ACT[동작], 그 카드만 다시 그림 */
const MCB = (() => {
  const TABS = [
    ['home', '한눈에', [['goal', 'today'], ['sum', 'week'], ['learn', 'like']]],
    ['skill', '스킬', [['map'], [['state', 'chg'], ['comp', 'aim']], ['find']]],
    ['career', '커리어', [['mine', 'rec'], ['trend'], ['cmap']]],
    ['log', '기록', [['month', 'cal'], ['past', 'hist']]],
    ['habit', '챌린지', [[['chal', 'streak', 'pile'], ['badge', 'rest', 'alert']]]]];
  const init = () => ({ tab: 'home', all: false, td: 0, tdDone: false, m: 't', goal: 7, lt: '학습 중', lk: '스킬', who: '나', mv: '맵', per: '월', off: 0, top: 12, st: 'flow', stk: '', chg: 'visit', fd: '뜨는', fs: 0, co: '', hide: new Set(), rb: 'skill', tr: 'mine', mo: 0, cm: 0, day: 0, ago: 6, hf: '전체', hn: 4, join: new Set(['c1', 'c3']), fix: new Set(), rest: '', restN: 2, form: false, fk: '', fp: '매주', fn: 3, aimAdd: false, start: new Set(),
    aim: null, pile: null, al: { goal: true, avg: true, stop: false, fill: true, less: false } });
  let B = init();
  const q = (s, r = document) => r.querySelector(s), nf = n => Math.round(n).toLocaleString(), em = t => `<em class="num">${t}</em>`, enc = k => 'skills/' + encodeURIComponent(k), cenc = k => 'careers/' + encodeURIComponent(k);
  const sum = a => Math.round(a.reduce((t, x) => t + (x || 0), 0) * 10) / 10, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fresh = () => !!S.fresh || crNew(crBase()), base = () => B.all ? crBase() : crCur();
  /* ----- 데이터 ----- */
  const own = k => fresh() ? [] : crOwnOf(k), owned = () => fresh() ? [] : [...new Set([...own(crBase()), ...SK_ETC.filter(skEtcOwn)])];
  const pt = k => fresh() ? 0 : msaData('전체').pt(k) || 0;
  const mine = () => { if (fresh()) return []; const D = msaData('전체'); return [...new Set([...owned(), ...D.all, ...D.etc])].filter(k => D.pt(k) > 0 && skillOf(k)).sort((a, b) => D.pt(b) - D.pt(a)); };
  const isNew = k => pt(k) < 400 && hsR('bn' + k) % 100 < 7;
  /* 포인트 장부 — 스킬마다 지금 포인트를 가입한 달부터 달별로 나눠 둠. 카드의 포인트 값(머리 띠 · 요약 · 지도 · 구성 · 변화 · 결산 · 과거)은 모두 여기서만 읽어서 서로 합이 맞음 */
  const iso = d => `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`, MN = (HS_Y() - HS_J()) + 1;
  function HS_Y() { return 2026 * 12 + 10; } function HS_J() { return 2025 * 12 + 2; }   // 오늘(2026.11) · 가입(2025.03) — app.js의 HS_TODAY · HS_JOIN과 같은 달
  const split = (t, w) => { const S0 = w.reduce((a, b) => a + b, 0); let c = 0, u = 0; return w.map(x => { if (!S0) return 0; c += x; const v = Math.round(t * c / S0) - u; u += v; return v; }); };   // 정수로 나눠도 합이 t 그대로
  let LG = null;
  function led() {
    if (LG) return LG; const M = mine(), now = MN - 1, H = new Set(hist().filter(h => h.d >= '2026.11.01').map(h => h.k).concat('요구사항 정의')), act = Array.from({ length: MN }, (_, i) => hsSum(hsMonthM('p', 2025 + Math.floor((i + 2) / 12), (i + 2) % 12)) || 1), g = new Map();
    M.forEach(k => { const n = isNew(k), st = n ? now : hsR('ls' + k) % 13, stop = !n && !H.has(k) && hsR('bg' + k) % 100 < 30; g.set(k, split(pt(k), act.map((a, i) => i < st || (stop && i === now) ? 0 : a * (.25 + hsR('lw' + k + i) % 150 / 100)))); });
    const tot = act.map((_, i) => M.reduce((a, k) => a + g.get(k)[i], 0)); return LG = { M, g, tot, day: {}, wk: {} };
  }
  const ixOf = (y, m) => y * 12 + m - HS_J(), dayP = (y, m) => { const L = led(), i = ixOf(y, m); return L.day[i] || (L.day[i] = (r => { const v = split(L.tot[i] || 0, r.map(x => x || 0)); return r.map((x, j) => x === null ? null : v[j]); })(hsMonthM('p', y, m))); };
  const view = (p, o, m) => { const V = hsView(p, o, m); if (m !== 'p' || fresh()) return V; const L = led(), d = V.d0, at = t => (dayP(t.getFullYear(), t.getMonth()) || [])[t.getDate() - 1]; return { ...V, cells: V.cells.map((c, i) => c.v === null || c.v === undefined ? c : { ...c, v: p === '올해' ? L.tot[ixOf(2026 + o, i)] : at(new Date(d.getFullYear(), d.getMonth(), d.getDate() + i)) }) }; };
  const wkG = o => { const L = led(); if (L.wk[o]) return L.wk[o]; const V = view('이번 주', o, 'p'), e = new Date(V.d0.getFullYear(), V.d0.getMonth(), V.d0.getDate() + 6), i = Math.min(MN - 1, ixOf(V.d0.getFullYear(), V.d0.getMonth())), H = new Set(hist().filter(h => h.d >= iso(V.d0) && h.d <= iso(e)).map(h => h.k).concat(o ? [] : '요구사항 정의')), w = L.M.map(k => H.has(k) || hsR('bw' + k + o) % 3 === 0 ? L.g.get(k)[i] : 0), v = split(sum(V.cells.map(c => c.v)), w); return L.wk[o] = new Map(L.M.map((k, j) => [k, v[j]])); };
  const gr = (k, p, o = 0) => { const g = led().g.get(k); if (!g) return 0; return p === '주' ? wkG(o).get(k) : p === '월' ? g[MN - 1 + o] || 0 : g.reduce((a, v, i) => a + (Math.floor((i + 2) / 12) === 1 + o ? v : 0), 0); };
  const atM = (k, i) => (led().g.get(k) || []).reduce((a, v, j) => a + (j <= i ? v : 0), 0), at = (k, p, o = 0) => { if (!o) return pt(k); if (p === '주') { let v = pt(k); for (let i = 0; i > o; i--) v -= gr(k, '주', i); return Math.max(0, v); } return atM(k, p === '월' ? MN - 1 + o : ixOf(2026 + o, 11)); };
  const flow = k => isNew(k) ? 'new' : !gr(k, '월') ? 'stop' : gr(k, '월') >= pt(k) * .1 ? 'up' : 'keep', FLOW = { up: '성장 중', keep: '유지 중', stop: '정체', new: 'New' };
  const scPt = k => { const P = B.all ? null : new Set(careerOf(k).pool); return sum(mine().filter(x => !P || P.has(x)).map(pt)); };
  const cells = (p, o, m) => view(p, o, m).cells.map(c => c.v);
  const cmp = (p, m) => { if (fresh()) return [0, 0]; const a = cells(p, 0, m), n = a.filter(v => v !== null).length; return [sum(a), hsView(p, 0, m).prev ? sum(cells(p, -1, m).slice(0, n)) : 0]; };   // [지금, 지난 기간 같은 날까지]
  const WK = 5, weeks = () => { const o = []; for (let i = 0; i < 12; i++) { const c = cells('이번 주', -i, 'd'); o.push({ i, n: sum(c), lb: hsView('이번 주', -i, 'd').lb, on: sum(c) >= WK || B.fix.has(i) }); } return o; };
  const strk = () => { if (fresh()) return 0; let n = 0; for (const w of weeks()) { if (w.on) n++; else if (w.i) break; } return n; };
  const lvOf = p => { const l = Math.floor(p / 1500) + 1; return [l, l * 1500 - p]; };
  const hist = () => { const L = []; if (fresh()) return L; const seen = new Set(); skHistAll().m.forEach((H, k) => H.forEach(h => { if (h.d <= '2026.11.27') { const id = k + h.c.cd; if (!seen.has(id)) { seen.add(id); L.push({ k, c: h.c, d: h.d, p: info(h.c.cd).pt }); } } })); return L.sort((a, b) => b.d.localeCompare(a.d)); };
  /* ----- 조각 ----- */
  const seg = (act, items, cur, lab) => `<div class="b-sg" role="group" aria-label="${lab}">${items.map(x => { const [v, t] = Array.isArray(x) ? x : [x, x]; return `<button type="button" class="${v === cur ? 'on' : ''}" data-b="${act}" data-v="${esc(String(v))}" aria-pressed="${v === cur}">${t}</button>`; }).join('')}</div>`;
  const chips = (act, items, cur, lab) => `<div class="b-ch" role="group" aria-label="${lab}">${items.map(([v, t]) => `<button type="button" class="b-c${v === cur ? ' on' : ''}" data-b="${act}" data-v="${esc(String(v))}" aria-pressed="${v === cur}">${t}</button>`).join('')}</div>`;
  const head = (t, r = '', tip = '') => `<header class="b-h"><h3>${t}${tip ? `<button type="button" class="b-i" data-bt="${esc(tip)}" aria-label="${esc(tip)}">i</button>` : ''}</h3>${r}</header>`;
  const say = (t, s = '') => `<p class="b-say">${t}</p>${s ? `<p class="b-sub">${s}</p>` : ''}`;
  const more = (t, a) => `<${a.startsWith('#') ? `a href="${a}"` : `button type="button" ${a}`} class="b-more">${t}${I.right}</${a.startsWith('#') ? 'a' : 'button'}>`;
  const btn = (t, act, v = '', c = 'line') => `<button type="button" class="btn ${c} sm" data-b="${act}" data-v="${esc(String(v))}">${t}</button>`;
  const bar = (v, m, x = '') => `<span class="b-bar ${x}"><i style="width:${clamp(v / (m || 1) * 100, 0, 100).toFixed(1)}%"></i></span>`;
  const sk = k => FI((skillOf(k) || { g: 'plus' }).g, 20);
  const row = (key, ic, t, s, r = '', x = '') => `<div class="b-r" ${x}><button type="button" class="b-rm" data-pkey="${esc(key)}">${ic}<span class="b-rt"><b>${esc(t)}</b>${s ? `<small>${s}</small>` : ''}</span></button>${r}</div>`;
  const xb = (act, v, l) => `<button type="button" class="b-x" data-b="${act}" data-v="${esc(v)}" aria-label="${esc(l)}" title="${esc(l)}">${I.x}</button>`;
  const grip = k => `<button type="button" class="b-gr" data-bgrip aria-label="${esc(k)} 순서 바꾸기, 위아래 화살표 키로 옮겨요" title="끌어서 순서 바꾸기"><i></i></button>`;
  const lk = k => { const on = S.liked.has(k); return `<button type="button" class="b-hr${on ? ' on' : ''}" data-b="like" data-v="${esc(k)}" aria-pressed="${on}" aria-label="${esc(k)} 관심 스킬">${I.heart}</button>`; };
  const pill = (t, c = '') => `<span class="b-p ${c}">${t}</span>`, dl = (n, u = '') => n > 0 ? `<span class="b-d up">▲ ${nf(n) === '0' ? n : n % 1 ? n.toFixed(1) : nf(n)}${u}</span>` : n < 0 ? `<span class="b-d">▼ ${-n % 1 ? (-n).toFixed(1) : nf(-n)}${u}</span>` : '<span class="b-d">그대로</span>';
  const emp = (t, s, b = '') => `<div class="b-emp"><b>${t}</b><p>${s}</p>${b}</div>`, noRec = (T, s) => head(T) + emp('아직 기록이 없어요', s, '<a class="btn line sm" href="#contents">첫 콘텐츠 고르기</a>');
  const thS = cd => `<span class="b-th">${thumb(course(cd))}</span>`;
  const nav = (act, lb, pv, nx) => `<div class="b-nv"><button type="button" data-b="${act}" data-v="-1" aria-label="이전" ${pv ? '' : 'disabled'}>${I.left}</button><b class="num">${lb}</b><button type="button" data-b="${act}" data-v="1" aria-label="다음" ${nx ? '' : 'disabled'}>${I.right}</button></div>`;
  /* 네모 지도(트리맵): 큰 값부터 칸 짧은 쪽에 쌓아 되도록 정사각형에 가깝게 — 위치는 %라 폭이 바뀌어도 그대로 */
  function tree(L, W, H) {
    const T = L.reduce((a, x) => a + x.v, 0) || 1, R = [], A = L.map(x => ({ ...x, a: x.v / T * W * H })); let x = 0, y = 0, w = W, h = H, i = 0;
    while (i < A.length) { const s = Math.min(w, h), bad = r => { const t = r.reduce((a, b) => a + b.a, 0), m = Math.max(...r.map(b => b.a)), n = Math.min(...r.map(b => b.a)); return Math.max(s * s * m / (t * t), t * t / (s * s * n)); };
      const r = [A[i++]]; while (i < A.length && bad([...r, A[i]]) <= bad(r)) r.push(A[i++]);
      const d = r.reduce((a, b) => a + b.a, 0) / s; let o = 0; r.forEach(b => { const e = b.a / d; R.push({ ...b, x: w >= h ? x : x + o, y: w >= h ? y + o : y, w: w >= h ? d : e, h: w >= h ? e : d }); o += e; });
      if (w >= h) { x += d; w -= d; } else { y += d; h -= d; } }
    return `<div class="b-tm" style="aspect-ratio:${W}/${H}">${R.map(b => `<button type="button" class="b-tl ${b.c || ''}${b.w < 54 || b.h < 38 ? ' xs' : b.w < 120 || b.h < 66 ? ' s' : ''}" style="left:${(b.x / W * 100).toFixed(2)}%;top:${(b.y / H * 100).toFixed(2)}%;width:${(b.w / W * 100).toFixed(2)}%;height:${(b.h / H * 100).toFixed(2)}%;--p:${b.p || 0}%" data-pkey="${b.key}" data-bt="${esc(b.tip)}" aria-label="${esc(b.tip)}"><span><b>${esc(b.t)}</b><small>${b.s}</small></span></button>`).join('')}</div>`;
  }
  const tmS = () => vp() === 'mo' ? [330, 400] : [1100, 380];
  /* ----- 카드 ----- */
  const CARD = {
    goal() {
      if (B.all) { const L = [crBase(), ...crInt()].map(k => ({ k, o: own(k).length, n: careerOf(k).pool.length })).sort((a, b) => b.o / b.n - a.o / a.n), f = L[0];
        return head('내 커리어') + say(fresh() ? '첫 스킬을 채우면 가까운 커리어가 보여요' : `<b>${esc(f.k)}</b>에 ${em(Math.round(f.o / f.n * 100) + '%')} 다가갔어요`, `담은 커리어 ${L.length}개 중 가장 가까워요`) + `<div class="b-l">${L.map(x => row(cenc(x.k), crIco(x.k), x.k, bar(x.o, x.n), `<b class="b-v num">${x.o}<small> / ${x.n}</small></b>`)).join('')}</div>` + more('커리어 관리', 'data-b="tab" data-v="career"'); }
      const k = base(), c = careerOf(k), o = own(k), n = c.pool.length, has = new Set(o), lack = c.pool.filter(x => !has.has(x)).sort((a, b) => (skAvg(b) || 0) - (skAvg(a) || 0)), nx = lack[0], ks = [...o, ...lack].slice(0, 6), mc = nx && skillContents(nx, 8).sort((a, b) => info(a.cd).mins - info(b.cd).mins)[0];
      return `<div class="b-2"><div>${head('커리어까지', '', '커리어에 필요한 스킬 중 내가 가진 스킬의 수예요')}${say(`<b>${esc(k)}</b>까지<br>스킬 ${em(n - o.length + '개')} 남았어요`)}
        <div class="b-ps"><span class="num"><b>${o.length}</b> / ${n}</span>${bar(o.length, n)}</div>
        ${nx ? `<button type="button" class="b-in" data-pkey="${enc(nx)}"><b>다음은 ‘${esc(nx)}’부터 채워 보세요</b><span>이 커리어 사람들이 가장 많이 쌓은 스킬이에요.${mc ? ` ${esc(info(mc.cd).dur)}짜리 콘텐츠로 시작할 수 있어요.` : ''}</span></button>` : ''}
        ${more('부족한 스킬 보기', 'data-b="lack"')}</div><div class="b-rad">${popRadar(ks, new Map(ks.map(x => [x, fresh() ? 0 : has.has(x) ? skPt(x, true) : pt(x)])), new Map(ks.map(x => [x, skAvg(x) || 0])), true)}${popLg(k)}</div></div>`;
    },
    today() {
      if (fresh()) { const L = [['cr', '커리어 살펴보기', '되고 싶은 커리어를 골라요'], ['gx', '갤럭시 둘러보기', '스킬이 어떻게 이어지는지 봐요'], ['ct', '첫 콘텐츠 듣기', '10분짜리부터 시작해요']], n = B.start.size;
        return head('시작하기', `<span class="b-n num">${n} / 3</span>`) + say(n === 3 ? '준비가 끝났어요' : `${em(3 - n + '가지')}만 하면 준비가 끝나요`, n === 3 ? '첫발 배지를 받았어요' : '다 하면 첫발 배지를 드려요') + `<ol class="b-st">${L.map(([v, t, s], i) => `<li class="${B.start.has(v) ? 'on' : ''}"><button type="button" data-b="start" data-v="${v}"><i class="num">${B.start.has(v) ? I.check : i + 1}</i><span><b>${t}</b><small>${s}</small></span>${I.right}</button></li>`).join('')}</ol>`; }
      const L = mcLearn().filter(x => x[1] > 0 && x[1] < 95), [cd, p] = L[B.td % L.length], c = course(cd), f = info(cd), left = Math.max(5, Math.round(f.mins * (100 - p) / 100));
      if (B.tdDone) { const n = L[(B.td + 1) % L.length]; return head('오늘 학습', pill('완료', 'ok')) + say('오늘 할 일을 마쳤어요', '더 듣고 싶다면 다음 콘텐츠를 골라 두었어요') + `<button type="button" class="b-td" data-pkey="c/${n[0]}">${thumb(course(n[0]))}<b>${esc(course(n[0]).title)}</b></button><div class="b-ac">${btn('다음 콘텐츠 듣기', 'tdNext', '', 'ink')}</div>`; }
      return head('오늘 학습', `<span class="b-n">${f.type}</span>`) + say(`${em('10분')}만 이어 들어도 충분해요`, `듣다 멈춘 콘텐츠예요. 끝까지 ${left >= 60 ? Math.round(left / 60) + '시간' : left + '분'} 남았어요.`) + `<button type="button" class="b-td" data-pkey="c/${cd}">${thumb(c)}<b>${esc(c.title)}</b></button><div class="b-ps"><span class="num"><b>${p}%</b></span>${bar(p, 100)}</div>
        <div class="b-ac">${btn('이어서 학습하기', 'tdGo', '', 'ink')}${btn('다른 콘텐츠', 'tdSwap')}</div><p class="b-nt">같은 커리어 ${nf(hash('td' + cd) % 180 + 40)}명이 이번 주에 들었어요</p>`;
    },
    sum() {
      const p = S.period || '이번 주', w = { '이번 주': '지난주', '이번 달': '지난달', 올해: '작년' }[p], M = ['d', 't', 'p', 'c'], D = Object.fromEntries(M.map(m => [m, cmp(p, m)])), t = Math.round((D.t[0] - D.t[1]) * 10) / 10, m = B.m, V = view(p, 0, m), mx = Math.max(...V.cells.map(c => c.v || 0), .1);
      if (fresh()) return noRec('학습 요약', '첫 콘텐츠를 들으면 학습한 날과 시간이 쌓여요');
      const F = (k, v) => k === 't' ? v.toFixed(1) : nf(v);
      return head('학습 요약', seg('per', ['이번 주', '이번 달', '올해'], p, '기간')) + say(t > 0 ? `${w} 이맘때보다 ${em(t.toFixed(1) + '시간')} 더 배웠어요` : t < 0 ? `${w} 이맘때보다 ${em((-t).toFixed(1) + '시간')} 덜 배웠어요` : `${w} 이맘때와 똑같이 배웠어요`)
        + `<div class="b-ts">${M.map(k => `<button type="button" class="b-t${k === m ? ' on' : ''}" data-b="m" data-v="${k}" aria-pressed="${k === m}"><span>${{ d: '학습한 날', t: '학습 시간', p: '얻은 포인트', c: '완료 콘텐츠' }[k]}</span><b class="num">${F(k, D[k][0])}<small>${HS_M[k][1]}</small></b>${dl(Math.round((D[k][0] - D[k][1]) * 10) / 10)}</button>`).join('')}
          <button type="button" class="b-t" data-b="tab" data-v="skill"><span>가진 스킬</span><b class="num">${owned().length}<small>개</small></b><span class="b-d">키우는 중 ${mine().length - owned().length}</span></button><button type="button" class="b-t" data-b="tab" data-v="habit"><span>연속 학습</span><b class="num">${strk()}<small>주</small></b><span class="b-d">${B.rest ? '쉬어가는 중' : '주 ' + WK + '일 이상'}</span></button></div>
        <div class="b-bs" role="img" aria-label="${p} ${HS_M[m][0]} 그래프">${V.cells.map(c => `<span class="${c.on ? 'on' : ''}" ${c.v === null ? '' : `data-bt="${esc(c.t)} · ${F(m, c.v)}${HS_M[m][1]}"`}><i style="height:${c.v ? Math.max(6, c.v / mx * 100).toFixed(0) : 0}%"></i><small>${c.ax}</small></span>`).join('')}</div>`;
    },
    week() {
      if (fresh()) return noRec('이번 주 목표', '한 주에 며칠 배울지 정하고 하나씩 채워요');
      const c = hsView('이번 주', 0, 'd').cells, n = sum(c.map(x => x.v)), g = B.goal, l = Math.max(0, g - n);
      return head('이번 주 목표', '', `한 주에 ${WK}일 이상 배우면 연속 학습이 이어져요`) + say(l ? `${em(l + '번')} 더 배우면 목표를 채워요` : '이번 주 목표를 채웠어요', `이번 주 ${n}일 배웠어요`)
        + `<div class="b-seg" role="img" aria-label="목표 ${g}번 중 ${Math.min(n, g)}번">${Array.from({ length: g }, (_, i) => `<i class="${i < n ? 'on' : ''}" style="--p:${28 + Math.round((i + 1) / g * 72)}%"></i>`).join('')}<span class="b-tip num" style="left:${clamp((Math.min(n, g) - .5) / g * 100, 8, 92)}%">${Math.min(n, g)}번</span></div><p class="b-sc num"><span>0</span><span>${g}번</span></p>
        <div class="b-wk">${c.map(x => `<span class="${x.v ? 'on' : ''}${x.on ? ' td' : ''}" data-bt="${esc(x.t)} · ${x.v ? '배웠어요' : x.v === null ? '아직이에요' : '쉬었어요'}"><i>${x.v ? I.check : ''}</i><small>${x.ax}</small></span>`).join('')}</div>
        <h4>지난 주에는</h4><div class="b-pw">${weeks().slice(1, 4).map(w => `<div data-bt="${esc(w.lb)}"><span class="num">${w.i}주 전</span>${bar(w.n, 7)}<b class="num">${w.n}일</b></div>`).join('')}</div>
        <div class="b-f"><span>목표</span>${seg('goal', [[3, '3번'], [5, '5번'], [7, '7번']], g, '이번 주 목표 횟수')}</div>`;
    },
    learn() {
      const T = B.lt, D = { '학습 중': () => mcLearn().slice(0, 4), '학습 완료': () => CERT_PDF.slice(0, 4), 증명서: () => CERT_PDF.slice(0, 4), 오픈배지: () => CERT_BADGE.slice(0, 4) }, L = fresh() ? [] : D[T]();
      const R = x => T === '학습 중' ? row('c/' + x[0], thS(x[0]), course(x[0]).title, bar(x[1], 100), `<b class="b-v num">${x[1]}%</b>`) : T === '오픈배지' ? row('c/' + x.cd, thS(x.cd), course(x.cd).title, '오픈배지', '<a class="b-tx" href="#mycourses" data-b="cert" data-v="증명서">보기</a>') : row('c/' + x.cd, thS(x.cd), course(x.cd).title, `<span class="num">${x.to}</span> ${T === '증명서' ? '발급' : '완료'}`, T === '증명서' ? `<a class="b-tx" href="#mycourses/${x.cd}">열람</a>` : '');
      return head('나의 학습', more('전체보기', 'data-b="cert" data-v="' + (T === '오픈배지' ? '증명서' : T) + '"')) + seg('lt', Object.keys(D), T, '나의 학습 나눠 보기') + (L.length ? `<div class="b-l">${L.filter(x => course(x.cd || x[0])).map(R).join('')}</div>` : emp('아직 콘텐츠가 없어요', '듣기 시작한 콘텐츠가 여기에 모여요', '<a class="btn line sm" href="#contents">콘텐츠 둘러보기</a>'));
    },
    like() {
      const T = B.lk, L = T === '스킬' ? [...S.liked].filter(skillOf) : T === '커리어' ? crInt() : [...S.saved].filter(cd => course(cd));
      const R = k => T === '스킬' ? row(enc(k), sk(k), k, pt(k) ? `${nf(pt(k))}pt` : '아직 시작 전', grip(k) + xb('unlike', k, k + ' 관심에서 빼기'), `data-dk="${esc(k)}"`) : T === '커리어' ? row(cenc(k), crIco(k), k, `스킬 ${own(k).length} / ${careerOf(k).pool.length}`, grip(k) + xb('crDel', k, k + ' 관심에서 빼기'), `data-dk="${esc(k)}"`) : row('c/' + k, thS(k), course(k).title, info(k).type + ' · ' + info(k).dur, grip(course(k).title) + xb('unsave', k, '관심에서 빼기'), `data-dk="${esc(k)}"`);
      return head('내 관심', `<span class="b-n num">${L.length}개</span>`) + seg('lk', ['스킬', '커리어', '콘텐츠'], T, '관심 종류') + (L.length ? `<div class="b-l sc" data-dl="${T}">${L.map(R).join('')}</div>` : emp(`관심 ${T}${josa(T, '이', '가')} 없어요`, '핀을 누르면 여기에 모여요', btn(T === '커리어' ? '추천 커리어 보기' : '둘러보기', 'tab', T === '커리어' ? 'career' : 'skill')));
    },
    map() {
      const all = B.who === '전체', w = { 주: '이번 주', 월: '이번 달', 년: '올해' }[B.per], v = hsView(w, B.off, 't'), G = k => all ? 20 + hsR('ag' + k + B.per + B.off) % 400 : gr(k, B.per, B.off);
      let L = all ? SKILLS.map(s => s.k).sort((a, b) => hsR('ap' + b) % 9000 - hsR('ap' + a) % 9000).slice(0, B.top) : mine().filter(k => at(k, B.per, B.off) > 0).sort((a, b) => at(b, B.per, B.off) - at(a, B.per, B.off)).slice(0, B.top); if (!L.length) return noRec('스킬 지도', '콘텐츠를 끝내면 얻은 스킬이 네모로 그려져요');
      const val = k => all ? 1000 + hsR('ap' + k) % 9000 : at(k, B.per, B.off), U = all ? '명' : 'pt', mg = Math.max(...L.map(G), 1), up = (all ? L : mine()).slice().sort((a, b) => G(b) - G(a))[0], st = k => !all && isNew(k) && !B.off ? 'new' : G(k) ? 'up' : 'stop', D = L.map(k => ({ k, t: k, v: val(k), s: `${nf(val(k))}${U}`, key: enc(k), c: st(k), p: 10 + Math.round(G(k) / mg * 34), tip: `${k} · ${nf(val(k))}${U} · ${G(k) ? '+' + nf(G(k)) + U : '변화 없음'}` }));
      return head('스킬 지도', `<div class="b-hs">${seg('who', ['나', '전체'], B.who, '누구의 스킬')}${seg('mv', ['맵', '목록'], B.mv, '보는 방법')}</div>`, '네모가 클수록 포인트가 많고, 진할수록 이 기간에 많이 늘었어요')
        + say(`${B.off ? '이 기간에' : w} ${all ? '배우는 사람이' : ''} 가장 많이 늘어난 스킬은 ${em(esc(up))}${josa(up, '이에요', '예요')}`, `${all ? '모든 학습자' : '내 스킬'} 기준 · ${nf(G(up))}${U} 늘었어요`)
        + `<div class="b-f b-ff">${seg('mper', [['주', '주'], ['월', '월'], ['년', '년']], B.per, '기간')}${nav('off', v.lb, v.prev, B.off < 0)}<span class="sp"></span>${seg('top', [[6, 'Top 6'], [12, 'Top 12'], [24, 'Top 24']], B.top, '보이는 개수')}</div>`
        + (B.mv === '맵' ? tree(D, ...tmS()) + `<p class="b-lg"><span><i class="up"></i>늘었어요</span>${all ? '' : '<span><i class="new"></i>New</span>'}<span><i class="stop"></i>정체</span></p>` : `<div class="b-l two">${D.map(d => row(d.key, sk(d.k), d.k, bar(d.v, D[0].v), `<b class="b-v num">${d.s}${G(d.k) ? `<small class="up">+${nf(G(d.k))}</small>` : '<small>정체</small>'}</b>`)).join('')}</div>`);
    },
    state() {
      const M = mine(); if (!M.length) return noRec('스킬 상태', '스킬이 생기면 자라는 중인지 멈췄는지 알려 드려요');
      const k = base(), c = careerOf(k), o = new Set(own(k)), fl = B.st === 'flow', G = fl ? Object.keys(FLOW).map(x => [x, FLOW[x], M.filter(s => flow(s) === x)]) : [['up', '강점', c.pool.filter(x => o.has(x) && skPt(x, true) >= (skAvg(x) || 0))], ['keep', '보완', c.pool.filter(x => pt(x) > 0 && !(o.has(x) && skPt(x, true) >= (skAvg(x) || 0)) && hsR('fx' + x) % 100 < 35)], ['stop', '아직 없음', []]];
      if (!fl) { const u = new Set([...G[0][2], ...G[1][2]]); G[2][2] = c.pool.filter(x => !u.has(x)); }
      const T = G.reduce((a, g) => a + g[2].length, 0), cur = G.find(g => g[0] === B.stk && g[2].length) || G.find(g => g[2].length);
      return head('스킬 상태', seg('st', [['flow', '학습 흐름'], ['goal', '커리어 기준']], B.st, '상태 기준'), fl ? '최근 한 달 동안 쌓인 포인트로 나눠요' : '전체 평균보다 높으면 강점, 낮으면 보완이에요')
        + say(fl ? (G[2][2].length ? `스킬 ${em(G[2][2].length + '개')}가 한 달째 멈춰 있어요` : '모든 스킬이 자라고 있어요') : `<b>${esc(k)}</b> 기준 강점은 ${em(G[0][2].length + '개')}예요`)
        + `<div class="b-stk" role="group" aria-label="상태별 스킬 수">${G.filter(g => g[2].length).map(g => `<button type="button" class="${g[0]}${g === cur ? ' on' : ''}" style="flex:${g[2].length}" data-b="stk" data-v="${g[0]}" data-bt="${g[1]} ${g[2].length}개" aria-label="${g[1]} ${g[2].length}개"></button>`).join('')}</div>`
        + `<div class="b-lgs">${G.map(g => `<button type="button" class="${g === cur ? 'on' : ''}" data-b="stk" data-v="${g[0]}" ${g[2].length ? '' : 'disabled'}><i class="${g[0]}"></i>${g[1]}<b class="num">${g[2].length}</b></button>`).join('')}</div>`
        + `<div class="b-tags">${cur[2].slice(0, 10).map(x => `<button type="button" class="b-tg" data-pkey="${enc(x)}">${sk(x)}<span>${esc(x)}</span></button>`).join('')}${cur[2].length > 10 ? `<span class="b-n num">+${cur[2].length - 10}</span>` : ''}</div>`;
    },
    comp() {
      const M = mine(), P = new Set(careerOf(base()).pool), a = sum(M.filter(k => P.has(k)).map(pt)), b = sum(M.filter(k => !P.has(k)).map(pt)); if (!M.length) return noRec('스킬 구성', '내 커리어 스킬을 얼마나 배우는지 보여 드려요');
      const r = Math.round(a / (a + b) * 100), C = 2 * Math.PI * 58, oth = M.filter(k => !P.has(k))[0];
      return head('스킬 구성') + say(`내 포인트의 ${em(r + '%')}가 ${B.all ? `<b>${esc(base())}</b>` : '이 커리어'} 스킬이에요`) + `<div class="b-dn"><svg viewBox="0 0 148 148" role="img" aria-label="이 커리어 ${r}퍼센트, 다른 커리어 ${100 - r}퍼센트"><circle class="o" cx="74" cy="74" r="58"/><circle class="m" cx="74" cy="74" r="58" stroke-dasharray="${(C * r / 100 - 2).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 74 74)"/><text x="74" y="82" text-anchor="middle">${r}%</text></svg>
        <dl><div><dt><i class="up"></i>${esc(base())}</dt><dd class="num">${nf(a)}pt</dd></div><div><dt><i class="stop"></i>다른 커리어</dt><dd class="num">${nf(b)}pt</dd></div></dl></div>${oth ? `<p class="b-nt">다른 커리어에서는 ‘${esc(oth)}’${josa(oth, '을', '를')} 가장 많이 쌓았어요</p>` : ''}`;
    },
    chg() {
      const M = mine(); if (!M.length) return noRec('스킬 변화', '다음에 들어오면 그사이 달라진 것을 알려 드려요');
      if (B.chg === 'visit') { const L = M.filter(k => gr(k, '주')).sort((a, b) => gr(b, '주') - gr(a, '주')), t = sum(L.map(k => gr(k, '주')));
        return head('스킬 변화', seg('chg', [['visit', '지난 방문 뒤'], ['pace', '학습 속도']], B.chg, '변화 보기')) + say(`지난 방문 뒤 ${em('+' + nf(t) + 'pt')} 늘었어요`, `스킬 ${L.length}개가 달라졌어요`) + `<div class="b-l">${L.slice(0, 5).map(k => row(enc(k), sk(k), k, `${nf(pt(k) - gr(k, '주'))} → ${nf(pt(k))}pt`, `<b class="b-v num up">+${nf(gr(k, '주'))}</b>`)).join('')}</div>`; }
      const d = Array.from({ length: 12 }, (_, i) => sum(cells('올해', 0, 'p').slice(i, i + 1))).slice(0, 11), a = Math.round(sum(d.slice(-3)) / 3), y = Math.round(sum(d) / d.length), f = Math.round((a / y - 1) * 100), mx = Math.max(a, y);
      return head('스킬 변화', seg('chg', [['visit', '지난 방문 뒤'], ['pace', '학습 속도']], B.chg, '변화 보기')) + say(f >= 0 ? `최근 석 달, 평소보다 ${em(f + '%')} 빨라졌어요` : `최근 석 달, 평소보다 ${em(-f + '%')} 느려졌어요`, '한 달에 얻은 포인트를 올해 평균과 비교했어요') + `<div class="b-cp"><div><span>최근 석 달</span>${bar(a, mx, 'lg')}<b class="num">${nf(a)}pt</b></div><div class="g"><span>올해 평균</span>${bar(y, mx, 'lg')}<b class="num">${nf(y)}pt</b></div></div>`;
    },
    aim() {
      if (!B.aim) B.aim = new Map(owned().slice(0, 3).map(k => [k, Math.ceil((pt(k) + 60) / 100) * 100])); const L = [...B.aim], F = L.slice().sort((a, b) => (a[1] - pt(a[0])) - (b[1] - pt(b[0])))[0], can = careerOf(base()).pool.filter(k => !B.aim.has(k)).slice(0, 8);
      return head('내 스킬 목표', `<span class="b-n num">${L.length}개</span>`) + (L.length ? say(F[1] > pt(F[0]) ? `<b>${esc(F[0])}</b>${josa(F[0], '이', '가')} ${em(nf(F[1] - pt(F[0])) + 'pt')} 남았어요` : `<b>${esc(F[0])}</b> 목표를 채웠어요`) : say('키우고 싶은 스킬을 목표로 정해 보세요')) + `<div class="b-l">${L.map(([k, t]) => row(enc(k), sk(k), k, bar(pt(k), t), `<span class="b-stp num"><button type="button" data-b="aimDn" data-v="${esc(k)}" aria-label="목표 100 낮추기">−</button>${nf(t)}<button type="button" data-b="aimUp" data-v="${esc(k)}" aria-label="목표 100 올리기">+</button></span>${xb('aimDel', k, k + ' 목표 해제')}`)).join('')}</div>`
        + (B.aimAdd ? `<div class="b-tags">${can.map(k => `<button type="button" class="b-tg" data-b="aimPut" data-v="${esc(k)}">${sk(k)}<span>${esc(k)}</span></button>`).join('')}</div>` : '') + `<div class="b-ac">${btn(B.aimAdd ? '닫기' : '목표 추가', 'aimAdd')}</div>`;
    },
    find() {
      const has = new Set(mine()), A = SKILLS.map(s => s.k), pick = (s, n, f = () => true) => A.filter(k => !B.hide.has(k) && f(k)).sort((a, b) => hsR(s + a) - hsR(s + b)).slice(0, n), P = new Set(careerOf(base()).pool), i = B.fs, N = vp() === 'mo' ? 4 : 8; let L, sub, t, lead;
      if (B.fd === '뜨는') { sub = ['급상승', '인기', '새로 생긴', '급하락']; L = pick('tr' + i, N); const v = L.map((k, j) => i === 1 ? `${nf(4200 - j * 380 - hsR(k) % 200)}명이 배워요` : i === 2 ? '이번 달 새로 생겼어요' : `지난달보다 ${i ? '−' : '+'}${48 - j * 5}%`); t = (k, j) => v[j]; lead = `요즘 ${em(esc(L[0]))}${josa(L[0], '을', '를')} ${['찾는 사람이 가장 빠르게 늘었어요', '가장 많이 배워요', '새로 배울 수 있어요', '찾는 사람이 줄었어요'][i]}`; }
      else if (B.fd === '고르기') { sub = ['입문하기 좋은', '여러 커리어에 통하는', '짧게 얻는', '내 커리어 핵심']; const cn = k => CAREERS.filter(c => c.pool.includes(k)).length, mn = k => crwMin(k); L = i === 1 ? A.filter(k => !B.hide.has(k) && !has.has(k)).sort((a, b) => cn(b) - cn(a)).slice(0, N) : i === 2 ? A.filter(k => !B.hide.has(k) && !has.has(k)).sort((a, b) => mn(a) - mn(b)).slice(0, N) : pick('ch' + i, N, k => !has.has(k) && (i !== 3 || P.has(k))); t = k => i === 1 ? `커리어 ${cn(k)}개에 필요해요` : i === 2 ? `${mn(k) < 60 ? mn(k) + '분' : Math.round(mn(k) / 60) + '시간'}이면 얻어요` : i === 3 ? `평균 ${nf(skAvg(k) || 0)}pt` : '기초부터 배워요'; lead = ['처음이라면 여기서 골라 보세요', '하나를 배워 여러 커리어에 써 보세요', '오늘 하나 얻을 수 있는 스킬이에요', `<b>${esc(base())}</b>에 꼭 필요한 스킬이에요`][i]; }
      else { sub = (owned().length ? owned() : careerOf(base()).pool).slice(0, 4); const s = sub[i] || sub[0]; L = pick('co' + s, N, k => k !== s && (skillOf(k).g === skillOf(s).g || hsR(s + k) % 4 === 0)); const v = L.map((_, j) => 64 - j * 6); t = (k, j) => `${v[j]}%가 함께 배웠어요`; lead = `${em(esc(s))}${josa(s, '을', '를')} 배운 사람들이 함께 키웠어요`; }
      return head('새 스킬 찾기', seg('fd', [['뜨는', '요즘 뜨는'], ['고르기', '골라 보기'], ['함께', '함께 키운']], B.fd, '찾는 방법')) + say(lead) + chips('fs', sub.map((x, j) => [j, esc(x)]), i, '나눠 보기') + `<div class="b-g4">${L.map((k, j) => `<div class="b-sk" data-pkey="${enc(k)}" tabindex="0" role="button"><span class="ic">${FI((skillOf(k) || { g: 'plus' }).g, 32)}</span><b>${esc(k)}</b><small>${t(k, j)}</small><span class="b-ka">${lk(k)}${xb('hide', k, k + ' 추천에서 빼기')}</span></div>`).join('')}</div>${B.hide.size ? `<p class="b-nt">추천에서 뺀 항목이 ${B.hide.size}개 있어요 <button type="button" class="b-tx" data-b="unhide">다시 보기</button></p>` : ''}`;
    },
    mine() {
      const b = crBase(), L = [b, ...crInt()];
      return head('내 커리어', `<span class="b-n num">${L.length} / ${CRI_MAX + 1}</span>`, '끌어서 우선순위를 바꿔요') + say(`지금 <b>${esc(b)}</b>${josa(b, '을', '를')} 향해 가고 있어요`, L.length > 1 ? '순서는 관심이 큰 커리어부터예요' : '관심 있는 커리어를 3개까지 더 담을 수 있어요') + `<div class="b-l" data-dl="커리어">${L.map((k, i) => row(cenc(k), crIco(k), k, bar(own(k).length, careerOf(k).pool.length), `<b class="b-v num">${own(k).length}<small> / ${careerOf(k).pool.length}</small></b>${i ? `<button type="button" class="b-tx" data-b="crBase" data-v="${esc(k)}">기본으로</button>${grip(k)}${xb('crDel', k, k + ' 내 커리어에서 빼기')}` : pill('기본', 'k')}`, i ? `data-dk="${esc(k)}"` : '')).join('')}</div>${L.length <= CRI_MAX ? `<div class="b-slot" aria-hidden="true">${'<span>관심 커리어 자리</span>'.repeat(CRI_MAX + 1 - L.length)}</div>` : ''}`;
    },
    rec() {
      const mineS = new Set([crBase(), ...crInt()]), P = new Set(careerOf(crBase()).pool), T = careerOf(crBase()).tags; let L = B.rb === 'skill' ? crNear().map(x => ({ ...x, f: Math.round((x.own + 3) / x.n * 100), r: Math.round(x.r * 100) })) : CAREERS.filter(c => c.tags.some(t => T.includes(t))).map(c => { const o = c.pool.filter(k => P.has(k)).length; return { k: c.k, own: o, n: c.pool.length, r: Math.round(o / c.pool.length * 100), f: 0 }; }).sort((a, b) => b.r - a.r);
      L = L.filter(x => !mineS.has(x.k) && !B.hide.has(x.k)).slice(0, 4); const f = L[0];
      return head('추천 커리어', seg('rb', [['skill', '내 스킬'], ['career', '내 커리어']], B.rb, '추천 기준')) + (f ? say(B.rb === 'skill' ? `<b>${esc(f.k)}</b>에 이미 ${em(f.r + '%')} 와 있어요` : `<b>${esc(f.k)}</b>${josa(f.k, '과', '와')} 스킬이 ${em(f.r + '%')} 겹쳐요`) : say('추천할 커리어를 모두 봤어요')) + `<div class="b-l">${L.map(x => row(cenc(x.k), crIco(x.k), x.k, B.rb === 'skill' ? `스킬 3개를 채우면 ${Math.min(100, x.f)}%` : `겹치는 스킬 ${x.own}개`, `<b class="b-v num">${x.r}%</b><button type="button" class="b-ad" data-b="crAdd" data-v="${esc(x.k)}" aria-label="${esc(x.k)} 내 커리어에 담기">+</button>${xb('hide', x.k, x.k + ' 추천에서 빼기')}`)).join('')}</div>${B.hide.size ? `<p class="b-nt">추천에서 뺀 항목이 ${B.hide.size}개 있어요 <button type="button" class="b-tx" data-b="unhide">다시 보기</button></p>` : ''}`;
    },
    trend() {
      const k = base(), all = B.tr === 'all', has = new Set(owned()), L = (all ? SKILLS.map(s => s.k).sort((a, b) => hsR('ta' + a) - hsR('ta' + b)) : crPop(k)).slice(0, 8), v = L.map((_, i) => 72 - i * 7 - hsR(k + i) % 4), g = L.findIndex(x => !has.has(x));
      return head('같은 커리어 동향', seg('tr', [['mine', '내 커리어'], ['all', '전체']], B.tr, '누구의 동향')) + `<div class="b-2 r"><div>${say(`${all ? '모든 학습자' : `<b>${esc(k)}</b>`} 10명 중 ${em(Math.round(v[0] / 10) + '명')}이<br>${esc(L[0])}${josa(L[0], '을', '를')} 배우고 있어요`)}${g >= 0 ? `<button type="button" class="b-in" data-pkey="${enc(L[g])}"><b>${pt(L[g]) ? `‘${esc(L[g])}’${josa(L[g], '을', '를')} ${nf(pt(L[g]))}pt 쌓았어요` : `‘${esc(L[g])}’${josa(L[g], '은', '는')} 아직 시작 전이에요`}</b><span>${v[g]}%가 배우고 있어요. ${pt(L[g]) ? '조금 더 배우면' : '지금 시작하면'} 평균을 따라갈 수 있어요.</span></button>` : ''}</div>
        <div class="b-hb">${L.map((x, i) => `<button type="button" data-pkey="${enc(x)}" class="${has.has(x) ? 'on' : ''}"><span>${esc(x)}</span>${bar(v[i], 80)}<b class="num">${v[i]}%</b></button>`).join('')}<p class="b-lg"><span><i class="up"></i>가진 스킬</span><span><i class="stop"></i>아직 채우지 못한 스킬</span></p></div></div>`;
    },
    cmap() {
      const L = CAREERS.map(c => ({ k: c.k, u: hash(c.k) % 5000 + 800, o: own(c.k).length, n: c.pool.length })).sort((a, b) => b.u - a.u).slice(0, vp() === 'mo' ? 12 : 20), me = new Set([crBase(), ...crInt()]), nr = L.slice().sort((a, b) => b.o / b.n - a.o / a.n)[0];
      return head('커리어 지도', '', '네모가 클수록 그 커리어를 목표로 한 사람이 많고, 진할수록 내 스킬과 가까워요') + say(`가장 많은 사람이 ${em(esc(L[0].k))}${josa(L[0].k, '을', '를')} 목표로 해요`, `이 중 내 스킬과 가장 가까운 커리어는 ${esc(nr.k)}${josa(nr.k, '이에요', '예요')}`) + tree(L.map(x => ({ t: x.k, v: x.u, s: `${nf(x.u)}명`, key: cenc(x.k), c: x.o ? 'up' + (me.has(x.k) ? ' my' : '') : 'stop' + (me.has(x.k) ? ' my' : ''), p: 10 + Math.round(x.o / x.n * 120), tip: `${x.k} · ${nf(x.u)}명 · 내 스킬 ${x.o} / ${x.n}` })), ...tmS()) + '<p class="b-lg"><span><i class="up"></i>내 스킬과 겹쳐요</span><span><i class="stop"></i>아직 겹치지 않아요</span><span><i class="my"></i>내 커리어</span></p>';
    },
    month() {
      if (fresh()) return noRec('월간 결산', '한 달 동안 배운 것을 매달 정리해 드려요');
      const o = B.mo, V = hsView('이번 달', o, 'p'), n = cells('이번 달', o, 'p').filter(v => v !== null).length, g = m => { const a = sum(cells('이번 달', o, m)), z = V.prev ? sum(cells('이번 달', o - 1, m).slice(0, o ? 99 : n)) : 0; return [a, Math.round((a - z) * 10) / 10]; }, p = g('p'), M = mine(), up = M.slice().sort((a, b) => gr(b, '월', o) - gr(a, '월', o)).slice(0, 3), I0 = MN - 1 + o, st = M.filter(k => !gr(k, '월', o) && atM(k, I0) > 0).slice(0, 2), nw = M.filter(k => atM(k, I0) > 0 && !atM(k, I0 - 1)).length, k = base(), c = careerOf(k), ow = own(k), sg = ow.filter(x => skPt(x, true) >= (skAvg(x) || 0)).length, mx = Math.max(gr(up[0], '월', o), 1);
      return head('월간 결산', nav('mo', V.lb, V.prev, o < 0)) + say(`${em(nf(p[0]) + 'pt')}를 얻었어요`, V.prev ? (p[1] >= 0 ? `지난달보다 ${nf(p[1])}pt 많아요` : `지난달보다 ${nf(-p[1])}pt 적어요`) : '첫 달이에요')
        + `<div class="b-ts f4">${[['학습한 날', ...g('d'), '일'], ['학습 시간', ...g('t'), '시간'], ['완료 콘텐츠', ...g('c'), '개'], ['새 스킬', nw, null, '개']].map(([t, a, d, u]) => `<div class="b-t"><span>${t}</span><b class="num">${a % 1 ? a.toFixed(1) : nf(a)}<small>${u}</small></b>${d === null ? '<span class="b-d">이 달에 시작</span>' : dl(d)}</div>`).join('')}</div>
        <div class="b-2 e"><div><h4>많이 늘어난 스킬</h4><div class="b-l">${up.map(x => row(enc(x), sk(x), x, bar(gr(x, '월', o), mx), `<b class="b-v num up">+${nf(gr(x, '월', o))}</b>`)).join('')}</div></div><div><h4>${esc(k)} 기준</h4><dl class="b-kv"><div><dt>채운 스킬</dt><dd class="num">${ow.length}개</dd></div><div><dt>강점</dt><dd class="num">${sg}개</dd></div><div><dt>부족</dt><dd class="num">${c.pool.length - ow.length}개</dd></div></dl>${st.length ? `<p class="b-nt">${st.map(esc).join(', ')}${josa(st[st.length - 1], '은', '는')} 이 달에 멈췄어요</p>` : ''}</div></div>`;
    },
    cal() {
      const f = new Date(HS_TODAY.getFullYear(), HS_TODAY.getMonth() + B.cm, 1), y = f.getFullYear(), m = f.getMonth(), D = hsMonth(y, m), now = !B.cm, td = HS_TODAY.getDate(), sel = B.day || (now ? td : 0), PL = now ? { 28: 'HLSP91107', 30: 'HLAP01419' } : {}, z = fresh(), on = z ? 0 : D.filter(v => v > 0).length;
      const dt = sel ? `${y}.${String(m + 1).padStart(2, '0')}.${String(sel).padStart(2, '0')}` : '', done = sel ? hist().filter(h => h.d === dt) : [], L = mcLearn(), cd = sel && (PL[sel] || (D[sel - 1] > 0 && !z ? L[hash(dt) % L.length][0] : ''));
      return head('학습 캘린더', nav('cm', `${y}.${String(m + 1).padStart(2, '0')}`, new Date(y, m, 0) >= HS_JOIN, !now)) + say(z ? '배운 날에 점이 찍혀요' : `${now ? '이번 달' : m + 1 + '월에'} ${em(on + '일')} 배웠어요`) + `<div class="b-cal"><div class="w">${[...'일월화수목금토'].map(x => `<span>${x}</span>`).join('')}</div><div class="d">${'<span></span>'.repeat(f.getDay())}${D.map((v, i) => `<button type="button" class="${v > 0 && !z ? 'on' : ''}${PL[i + 1] ? ' pl' : ''}${sel === i + 1 ? ' sel' : ''}${now && td === i + 1 ? ' td' : ''} num" data-b="day" data-v="${i + 1}" aria-pressed="${sel === i + 1}" aria-label="${m + 1}월 ${i + 1}일${v > 0 && !z ? ', 배운 날' : PL[i + 1] ? ', 학습 예정' : ''}">${i + 1}</button>`).join('')}</div></div>
        <p class="b-lg"><span><i class="up"></i>배운 날</span><span><i class="my"></i>예정</span></p>${sel ? `<div class="b-dy"><h4 class="num">${m + 1}월 ${sel}일${PL[sel] ? ' 예정' : D[sel - 1] > 0 && !z ? ` · ${D[sel - 1].toFixed(1)}시간` : ''}</h4>${done.slice(0, 2).map(h => row('c/' + h.c.cd, thS(h.c.cd), h.c.title, `${esc(h.k)} +${h.p}pt`)).join('')}${cd && !done.some(h => h.c.cd === cd) ? row('c/' + cd, thS(cd), course(cd).title, PL[sel] ? '이어서 들을 차례예요' : info(cd).sks.slice(0, 2).map(esc).join(' · ')) : ''}${!cd && !done.length ? '<p class="b-nt">배운 기록이 없어요</p>' : ''}</div>` : ''}`;
    },
    past() {
      const M = mine(); if (!M.length) return noRec('과거의 나와 비교', '세 달 뒤, 지금의 나와 비교해 드려요');
      const a = B.ago, was = k => atM(k, MN - 1 - a), n0 = M.filter(k => was(k) >= 100).length, n1 = M.filter(k => pt(k) >= 100).length, t0 = sum(M.map(was)), t1 = sum(M.map(pt)), L = M.slice().sort((x, y) => (pt(y) - was(y)) - (pt(x) - was(x))).slice(0, vp() === 'mo' ? 6 : 10), mx = Math.max(...L.map(pt));
      return head('과거의 나와 비교', seg('ago', [[3, '3개월 전'], [6, '6개월 전'], [12, '1년 전']], a, '비교할 때')) + say(`${a === 12 ? '1년' : a + '개월'} 전보다 ${em(nf(t1 - t0) + 'pt')} 자랐어요`) + `<div class="b-vs"><div><span>100pt 넘은 스킬</span><b class="num"><s>${n0}</s>${I.right}${n1}<small>개</small></b></div><div><span>스킬 포인트</span><b class="num"><s>${nf(t0)}</s>${I.right}${nf(t1)}<small>pt</small></b></div></div>
        <div class="b-hb p">${L.map(k => `<button type="button" data-pkey="${enc(k)}" data-bt="${esc(k)} · ${nf(was(k))} → ${nf(pt(k))}pt"><span>${esc(k)}</span><span class="b-bar w"><i style="width:${(pt(k) / mx * 100).toFixed(1)}%"></i><u style="width:${(was(k) / mx * 100).toFixed(1)}%"></u></span><b class="num up">+${nf(pt(k) - was(k))}</b></button>`).join('')}</div><p class="b-lg"><span><i class="was"></i>그때</span><span><i class="up"></i>늘어난 만큼</span></p>`;
    },
    hist() {
      const P = new Set(careerOf(crBase()).pool), I2 = new Set(crInt().flatMap(k => careerOf(k).pool)), F = { 전체: () => true, '내 커리어': h => P.has(h.k), 목표: h => B.aim ? B.aim.has(h.k) : owned().slice(0, 3).includes(h.k), 관심: h => S.liked.has(h.k), 추천: h => I2.has(h.k) || !P.has(h.k) }, A = hist(); if (!A.length) return noRec('스킬 히스토리', '콘텐츠를 끝낼 때마다 얻은 스킬이 날짜순으로 남아요');
      const L = A.filter(F[B.hf]), S1 = L.slice(0, B.hn); let d0 = '';
      return head('스킬 히스토리', `<span class="b-n num">${L.length}개</span>`) + say(`지금까지 ${em(new Set(A.map(h => h.c.cd)).size + '개')} 콘텐츠로 스킬을 키웠어요`) + chips('hf', Object.keys(F).map(x => [x, x]), B.hf, '히스토리 나눠 보기') + (S1.length ? `<div class="b-hi">${S1.map(h => { const d = h.d !== d0 ? `<h4 class="num">${d0 = h.d}</h4>` : ''; return d + row(enc(h.k), sk(h.k), h.k, esc(h.c.title), `<b class="b-v num up">+${h.p}</b>`); }).join('')}</div>` : emp('해당하는 기록이 없어요', '다른 기준으로 골라 보세요')) + (L.length > B.hn ? `<div class="b-ac">${btn('더보기', 'hn')}</div>` : '');
    },
    chal() {
      const n = strk(), L = [['c1', '한 주에 5일 배우기', sum(cells('이번 주', 0, 'd')), 5, '일', '주간'], ['c2', '이번 달 콘텐츠 15개 끝내기', cmp('이번 달', 'c')[0], 15, '개', '완주'], ['c3', '8주 이어서 배우기', n, 8, '주', '8주'], ['c4', '정체된 스킬 3개 깨우기', 1, 3, '개', '깨움'], ['c5', '새 스킬 2개 시작하기', 0, 2, '개', '새싹']].map(x => fresh() ? [x[0], x[1], 0, ...x.slice(3)] : x), J = L.filter(x => B.join.has(x[0])), N = L.filter(x => !B.join.has(x[0])), nr = J.filter(x => x[2] < x[3]).sort((a, b) => b[2] / b[3] - a[2] / a[3])[0];
      const R = (x, on) => `<div class="b-cl"><span class="md">${bdgMedal({ g: 'steady', ic: x[5] }, 48)}</span><span class="b-rt"><b>${x[1]}</b>${on ? bar(x[2], x[3]) : ''}<small class="num">${on ? (x[2] >= x[3] ? '다 채웠어요' : `${Math.min(x[2], x[3])} / ${x[3]}${x[4]}`) : `${nf(hash(x[1]) % 900 + 120)}명이 하고 있어요`}</small></span>${x[2] >= x[3] && on ? pill('완료', 'ok') : btn(on ? '그만두기' : '참여하기', on ? 'cOut' : 'cIn', x[0])}</div>`;
      return head('성장 챌린지', `<span class="b-n num">참여 ${J.length}개</span>`) + say(nr ? `<b>${nr[1]}</b>까지 ${em(nr[3] - nr[2] + nr[4])} 남았어요` : J.length ? '참여한 챌린지를 모두 채웠어요' : '하나 골라 시작해 보세요') + J.map(x => R(x, true)).join('') + (N.length ? `<h4>참여할 수 있는 챌린지</h4>${N.map(x => R(x)).join('')}` : '');
    },
    badge() {
      const L = BDG(), T = BDG_ALL.length + Object.values(BDG_LOCK).flat().length;
      return head('획득한 배지', more('전체보기', '#mybadges')) + (L.length ? say(`배지 ${em(L.length + '개')}를 모았어요`, `모두 ${T}개 중이고, 최근에는 ‘${esc(L[0].t)}’${josa(L[0].t, '을', '를')} 받았어요`) + `<div class="b-bg">${L.slice(0, vp() === 'mo' ? 6 : 9).map(b => `<button type="button" data-b="bdg" data-v="${b.id}">${bdgMedal(b, 56)}<b>${esc(b.t)}</b></button>`).join('')}</div>` : say('첫 콘텐츠를 열면 첫 배지를 받아요') + `<div class="b-bg off">${BDG_ALL.slice(-6).map(b => `<span>${bdgMedal(b, 56).replace('class="bdg-m"', 'class="bdg-m off"')}<b>${esc(b.t)}</b></span>`).join('')}</div>`);
    },
    streak() {
      if (fresh()) return noRec('연속 학습', `한 주에 ${WK}일 이상 배우면 한 주가 채워져요`);
      const W = weeks().reverse(), n = strk(), ms = W.filter(w => !w.on && w.i), last = ms[ms.length - 1], st = mine().filter(k => flow(k) === 'stop').slice(0, 2), t = st[0];
      return head('연속 학습', B.rest ? pill('쉬어가는 중') : '', `한 주에 ${WK}일 이상 배우면 이어져요`) + say(n ? `${em(n + '주')} 연속으로 배우고 있어요` : '이번 주부터 다시 시작해요', B.rest ? '쉬는 동안에는 연속 기록이 멈춰 있어요' : '')
        + `<div class="b-ws">${W.map(w => `<span class="${w.on ? 'on' : w.i ? 'ms' : 'now'}${B.fix.has(w.i) ? ' fx' : ''}" data-bt="${esc(w.lb)} · ${B.fix.has(w.i) ? '복구한 주' : w.n + '일 배웠어요'}"><i>${w.on ? I.check : ''}</i><small class="num">${w.i ? w.i + '주 전' : '이번 주'}</small></span>`).join('')}</div>${last ? `<div class="b-rw"><span><b>놓친 주를 되살릴 수 있어요</b><small>${last.lb} · 이번 달 복구 ${Math.max(0, 1 - B.fix.size)}번 남음</small></span>${btn('복구하기', 'fix', last.i)}</div>` : ''}
        ${t ? `<h4>이번 주에 하나만 깨워 볼까요?</h4><div class="b-l">${st.map(k => row(enc(k), sk(k), k, '한 달째 멈췄어요', `<button type="button" class="b-tx" data-b="wake" data-v="${esc(k)}">10분 듣기</button>`)).join('')}</div>` : ''}`;
    },
    rest() {
      return head('쉬어가기', `<span class="b-n num">올해 ${B.restN}번 남음</span>`) + (B.rest ? say(`${em(B.rest)} 쉬어가는 중이에요`, '연속 학습과 정체 표시가 멈춰 있어요. 언제든 다시 시작할 수 있어요.') + `<div class="b-ac">${btn('다시 시작하기', 'restOff', '', 'ink')}</div>` : say('바쁠 때는 잠시 쉬어도 괜찮아요', '쉬는 동안 연속 기록은 그대로 지켜 드려요') + `<div class="b-g3">${[['1주', '짧은 휴가'], ['2주', '바쁜 시기'], ['한 달', '길게 쉬기']].map(([v, s]) => `<button type="button" data-b="rest" data-v="${v}" ${B.restN ? '' : 'disabled'}><b>${v}</b><small>${s}</small></button>`).join('')}</div>`);
    },
    pile() {
      if (!B.pile) B.pile = fresh() ? [] : [{ k: owned()[0], p: '매주', n: 5, d: 3 }, { k: owned()[1], p: '매달', n: 3, d: 1 }, { k: owned()[2], p: '매일', n: 1, d: 1 }]; const L = B.pile, l = L.find(x => x.d < x.n), W = { 매일: '오늘', 매주: '이번 주', 매달: '이번 달' }, ks = [...new Set([...owned(), ...careerOf(crBase()).pool])].filter(k => !L.some(x => x.k === k)).slice(0, 6), fk = ks.includes(B.fk) ? B.fk : ks[0];
      return head('학습 모으기', `<span class="b-n num">${L.length}개</span>`, '스킬 하나를 정해 조금씩 꾸준히 모아요') + say(l ? `<b>${esc(l.k)}</b>, ${W[l.p]} ${em(l.n - l.d + '번')} 남았어요` : L.length ? '모으기를 모두 채웠어요' : '스킬 하나를 정해 조금씩 모아 보세요') + `<div class="b-l">${L.map((x, i) => row(enc(x.k), sk(x.k), x.k, `<span class="b-dt">${Array.from({ length: x.n }, (_, j) => `<i class="${j < x.d ? 'on' : ''}"></i>`).join('')}</span>`, `<b class="b-v num">${x.d}<small> / ${x.n}회</small></b><span class="b-n">${x.p}</span>${xb('pDel', String(i), x.k + ' 모으기 그만두기')}`)).join('')}</div>`
        + (B.form ? `<div class="b-fm"><h4>어떤 스킬을 모을까요?</h4>${chips('fk', ks.map(k => [k, esc(k)]), fk, '스킬')}<h4>얼마나 자주 할까요?</h4>${chips('fp', ['매일', '매주', '매달'].map(x => [x, x]), B.fp, '주기')}<h4>몇 번씩 할까요?</h4>${chips('fn', [1, 3, 5].map(x => [x, x + '번']), B.fn, '횟수')}<div class="b-ac">${btn('취소', 'form')}${btn('모으기 시작', 'pAdd', fk, 'ink')}</div></div>` : `<div class="b-ac">${btn('새로 모으기', 'form')}</div>`);
    },
    alert() {
      const A = [['goal', '목표 포인트를 채웠을 때'], ['avg', '커리어 평균을 넘었을 때'], ['stop', '스킬이 한 달째 멈췄을 때'], ['fill', '새로 채울 스킬이 생겼을 때'], ['less', '부족한 스킬이 줄었을 때']], n = Object.values(B.al).filter(Boolean).length, L = NOTI.filter(x => x.type === '스킬' && SKILLS.every(s => !x.title.includes(s.k) || pt(s.k))).slice(0, 2);
      return head('스킬 알림', more('알림함', '#noti')) + say(n ? `${em(n + '가지')} 소식을 받고 있어요` : '받는 알림이 없어요') + `<div class="b-al">${A.map(([v, t]) => `<div><span id="bal-${v}">${t}</span><button type="button" class="b-sw" role="switch" aria-checked="${B.al[v]}" aria-labelledby="bal-${v}" data-b="al" data-v="${v}"><i></i></button></div>`).join('')}</div>${L.length && !fresh() ? `<h4>최근 받은 알림</h4>${L.map(x => `<a class="b-no" href="#noti/${x.id}"><b>${esc(x.title)}</b><small class="num">${x.time}</small></a>`).join('')}` : ''}`;
    }
  };
  const card = n => { let h; try { h = CARD[n](); } catch (e) { console.error('마이클래스 카드', n, e); h = emp('불러오지 못했어요', '잠시 뒤 다시 열어 주세요'); } return `<section class="b-card c-${n}" data-card="${n}">${h}</section>`; };
  function headHTML() {
    const k = base(), p = scPt(k), [lv, left] = lvOf(sum(mine().map(pt))), u = unread(), rc = crRec(), b = crBase(), f = crFk(k), rk = f === 1 ? 18 : 20 + hash(k) % 35;
    return `<div class="b-top"><div class="b-w"><div class="b-pf"><img src="${AV}" alt="${esc(NAME)} 프로필 사진"><div class="b-id"><h2>${esc(NAME)}<button type="button" class="b-lv num" data-bt="${fresh() ? '첫 학습을 마치면 포인트가 쌓여요' : `다음 레벨까지 ${nf(left)}pt`}">Lv.${lv}</button></h2>
      <p class="b-mt"><button type="button" data-goms>${mbMem() ? 'HU 멤버십' : '멤버십 가입하기'}</button><span>${esc(k)}</span><span>스킬 포인트 <b class="num">${nf(p)}pt</b></span>${fresh() ? '' : `<span>상위 <b class="num">${rk}%</b></span>`}</p></div>
      <div class="b-ic"><a class="b-nb" href="#noti">${I.bell}<span>${u ? `읽지 않은 알림 <b class="num">${u}</b>` : '새 알림이 없어요'}</span></a><a href="#mygalaxy" title="나의 갤럭시" aria-label="나의 갤럭시">${I.galaxy}</a><button type="button" data-goset title="설정" aria-label="설정">${I.gear}</button></div></div>
      <div class="b-cr" role="group" aria-label="기준 커리어">${[['', '전체'], [b, b], ...crInt().map(x => [x, x])].map(([v, t], i) => { const on = v ? !B.all && crCur() === v : B.all; return `<button type="button" class="b-c${on ? ' on' : ''}" data-b="cr" data-v="${esc(v)}" aria-pressed="${on}">${i ? crIco(v) : ''}<span>${esc(t)}</span>${i === 1 ? '<small>기본</small>' : ''}</button>`; }).join('')}${rc && !B.hide.has(rc.k) ? `<span class="b-c rc"><button type="button" data-pkey="${cenc(rc.k)}">${crIco(rc.k)}<span>${esc(rc.k)}</span><small>추천</small></button><button type="button" class="b-ad" data-b="crAdd" data-v="${esc(rc.k)}" aria-label="${esc(rc.k)} 내 커리어에 담기">+</button></span>` : crInt().length < CRI_MAX ? '<button type="button" class="b-c add" data-b="tab" data-v="career">+ 커리어 추가</button>' : ''}</div>
      <div class="b-tab" role="tablist" aria-label="마이클래스 나눠 보기">${TABS.map(([v, t]) => `<button type="button" role="tab" aria-selected="${v === B.tab}" class="${v === B.tab ? 'on' : ''}" data-b="tab" data-v="${v}">${t}</button>`).join('')}</div></div></div>`;
  }
  const html = () => { LG = null; const T = TABS.find(t => t[0] === B.tab) || TABS[0]; return `<div class="mcb" data-tab="${T[0]}">${headHTML()}<div class="b-w b-bd" role="tabpanel">${T[2].map(r => `<div class="b-row${r.length < 2 ? ' one' : ''}">${r.map((c, i) => Array.isArray(c) ? `<div class="b-col">${c.map((n, j) => card(n).replace('<section ', `<section style="order:${j * 2 + i}" `)).join('')}</div>` : card(c)).join('')}</div>`).join('')}<div class="logout-row">${logoutBtn}</div></div><div class="b-tt" role="tooltip" hidden></div></div>`; };
  const root = () => q('#dash .mcb');
  function fades(r) { r.querySelectorAll('.b-cr,.b-tab').forEach(x => { const o = x.querySelector('.on'); if (o && o.getBoundingClientRect().right > x.getBoundingClientRect().right - 16) x.scrollLeft = Math.max(0, o.offsetLeft - x.offsetLeft - 40); }); }
  function redraw(names) { const r = root(); if (!r) return; names.forEach(n => { const c = q(`[data-card="${n}"]`, r); if (c) { const o = c.style.order; c.outerHTML = card(n); if (o) q(`[data-card="${n}"]`, r).style.order = o; } }); pkOnSync(); }
  function all(top) { const r = root(); if (!r) return; const d = document.getElementById('dash'), y = d.scrollTop, wy = scrollY; renderDash(); if (top) { d.scrollTop = 0; scrollTo(0, 0); } else { d.scrollTop = y; scrollTo(0, wy); } }
  /* ----- 동작 — 돌려주는 값: 없음 = 그 카드만, 이름 목록 = 그 카드들, 'all' = 화면 전체, 'top' = 전체 + 맨 위로, 0 = 그대로 ----- */
  const set = k => v => { B[k] = v; }, num = k => v => { B[k] = +v; };
  const ACT = {
    tab(v) { B.tab = v; return 'top'; }, lack() { B.tab = 'skill'; B.st = 'goal'; B.stk = 'stop'; return 'top'; }, cr(v) { B.all = !v; if (v) S.crView = v; B.stk = ''; return 'all'; },
    per(v) { S.period = v; }, m: set('m'), goal: num('goal'), lt: set('lt'), lk: set('lk'), who: set('who'), mv: set('mv'), mper(v) { B.per = v; B.off = 0; }, off(v) { B.off = Math.min(0, B.off + +v); }, top: num('top'), st(v) { B.st = v; B.stk = ''; }, stk: set('stk'), chg: set('chg'), fd(v) { B.fd = v; B.fs = 0; }, fs: num('fs'), rb: set('rb'), tr: set('tr'),
    mo(v) { B.mo = Math.min(0, B.mo + +v); }, cm(v) { B.cm = Math.min(0, B.cm + +v); B.day = 0; }, day: num('day'), ago: num('ago'), hf(v) { B.hf = v; B.hn = 4; }, hn() { B.hn += 10; },
    tdSwap() { B.td++; }, tdGo() { const L = mcLearn().filter(x => x[1] > 0 && x[1] < 95); go('c/' + L[B.td % L.length][0]); return 0; }, tdNext() { B.td++; B.tdDone = false; },
    start(v) { B.start.add(v); if (v === 'cr') { B.tab = 'career'; return 'top'; } go(v === 'gx' ? 'galaxy' : 'contents'); return 0; },
    cert(v) { S.mcTab = v; go('mycourses'); return 0; }, bdg(v) { bdgOpen(v); return 0; },
    like(v) { const on = S.liked.has(v); on ? S.liked.delete(v) : S.liked.add(v); toast(on ? '관심 스킬에서 뺐어요' : '관심 스킬에 담았어요'); return ['find', 'like']; }, unlike(v) { S.liked.delete(v); toast('관심 스킬에서 뺐어요'); }, unsave(v) { S.saved.delete(v); toast('관심 목록에서 뺐어요'); },
    hide(v) { B.hide.add(v); toast('추천에서 뺐어요'); return careerOf(v) ? 'all' : undefined; }, unhide() { B.hide.clear(); toast('뺀 추천을 다시 보여 드려요'); return 'all'; },
    crAdd(v) { if (crInt().length >= CRI_MAX) { toast(`내 커리어는 ${CRI_MAX + 1}개까지 담을 수 있어요`); return 0; } S.crInt = [...crInt(), v]; toast(`${v}${josa(v, '을', '를')} 내 커리어에 담았어요`); return 'all'; }, crDel(v) { S.crInt = crInt().filter(x => x !== v); if (S.crView === v) S.crView = ''; toast('내 커리어에서 뺐어요'); return 'all'; }, crBase(v, b) { crAsk(v, b); return 0; },
    aimAdd() { B.aimAdd = !B.aimAdd; }, aimPut(v) { B.aim.set(v, Math.ceil((pt(v) + 100) / 100) * 100); B.aimAdd = false; toast('목표로 정했어요'); }, aimDel(v) { B.aim.delete(v); toast('목표를 해제했어요'); }, aimUp(v) { B.aim.set(v, B.aim.get(v) + 100); }, aimDn(v) { B.aim.set(v, Math.max(100, B.aim.get(v) - 100)); },
    cIn(v) { B.join.add(v); toast('챌린지에 참여했어요'); }, cOut(v) { B.join.delete(v); toast('챌린지를 그만뒀어요'); },
    fix(v) { if (B.fix.size) { toast('이번 달 복구를 다 썼어요'); return 0; } B.fix.add(+v); toast('놓친 주를 되살렸어요'); return ['streak', 'chal']; }, wake(v) { const c = skillContents(v, 1)[0]; if (c) pkOpenKey('c/' + c.cd); return 0; },
    rest(v) { B.rest = v; B.restN--; toast(`${v} 동안 쉬어가요`); return ['rest', 'streak']; }, restOff() { B.rest = ''; toast('다시 시작했어요'); return ['rest', 'streak']; },
    form() { B.form = !B.form; }, fk: set('fk'), fp: set('fp'), fn: num('fn'), pAdd(v) { B.pile.push({ k: v, p: B.fp, n: B.fn, d: 0 }); B.form = false; B.fk = ''; toast('모으기를 시작했어요'); }, pDel(v) { B.pile.splice(+v, 1); toast('모으기를 그만뒀어요'); }, al(v) { B.al[v] = !B.al[v]; } };
  document.addEventListener('click', e => {
    const r = e.target.closest('.mcb'); if (!r) return;
    const pp = e.target.closest('[data-peek]'); if (pp) { e.stopPropagation(); pkOpenKey(pp.dataset.peek); return; }
    const b = e.target.closest('[data-b]'); if (!b || b.disabled) return; e.preventDefault(); e.stopPropagation(); hideT();
    const { b: a, v } = b.dataset, c = b.closest('[data-card]'), n = c && c.dataset.card, out = ACT[a](v, b);
    if (out === 0) return; if (out === 'all' || out === 'top') all(out === 'top'); else redraw(out || [n]);
    const same = [...(root()?.querySelectorAll(`${n && out !== 'top' ? `[data-card="${n}"] ` : ''}[data-b="${a}"]`) || [])], t = same.find(x => x.dataset.v === v) || (e.detail ? null : same[0]); if (t && !t.disabled) t.focus({ preventScroll: true });
  }, true);
  document.addEventListener('keydown', e => { const k = e.target.closest && e.target.closest('.mcb .b-sk'); if (k && e.target === k && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); k.click(); } });
  /* 말풍선 하나를 돌려 씀 — 마우스 · 키보드 초점 */
  const tt = () => q('#dash .b-tt'), hideT = () => { const t = tt(); if (t) t.hidden = true; };
  const showT = x => { const t = tt(); if (!t) return; t.textContent = x.dataset.bt; t.hidden = false; const a = x.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight, top = a.top - h - 8; t.style.left = clamp(a.left + a.width / 2 - w / 2, 8, innerWidth - w - 8) + 'px'; t.style.top = (top < 8 ? a.bottom + 8 : top) + 'px'; };
  document.addEventListener('pointerover', e => { const x = e.target.closest && e.target.closest('.mcb [data-bt]'); x ? showT(x) : hideT(); });
  document.addEventListener('focusin', e => { const x = e.target.closest && e.target.closest('.mcb [data-bt]'); if (x && x.matches(':focus-visible')) showT(x); else hideT(); });
  document.addEventListener('scroll', hideT, { passive: true, capture: true });
  /* 순서 바꾸기: 손잡이를 끌거나 ↑ ↓ */
  function save(box) { const L = [...box.querySelectorAll('[data-dk]')].map(x => x.dataset.dk), T = box.dataset.dl; if (T === '커리어') S.crInt = L; else S[T === '스킬' ? 'liked' : 'saved'] = new Set([...L, ...S[T === '스킬' ? 'liked' : 'saved']]); }
  document.addEventListener('pointerdown', e => {
    const g = e.target.closest && e.target.closest('.mcb [data-bgrip]'); if (!g) return; e.preventDefault(); const it = g.closest('[data-dk]'), box = it.parentElement; it.classList.add('dg'); let mv = false;
    const move = ev => { const o = [...box.querySelectorAll('[data-dk]')].filter(x => x !== it), t = o.find(x => { const r = x.getBoundingClientRect(); return ev.clientY < r.top + r.height / 2; }); const ref = t || null; if (it.nextElementSibling !== ref) { box.insertBefore(it, ref); mv = true; } };
    const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); it.classList.remove('dg'); if (mv) { save(box); if (box.dataset.dl === '커리어') all(); } };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  });
  document.addEventListener('keydown', e => { const g = e.target.closest && e.target.closest('.mcb [data-bgrip]'); if (!g || !/^Arrow(Up|Down)$/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); const it = g.closest('[data-dk]'), s = e.key === 'ArrowUp' ? it.previousElementSibling : it.nextElementSibling; if (!s || !s.dataset.dk) return; e.key === 'ArrowUp' ? s.before(it) : s.after(it); save(it.parentElement); g.focus(); });
  return { on: () => S.mcV !== 'crx', html, after() { const r = root(); if (r) fades(r); }, reset(o = {}) { B = Object.assign(init(), o); }, get st() { return B; }, pts: () => { const a = B.all; B.all = false; const v = scPt(crBase()); B.all = a; return nf(v); },
    dn() {   // 다이렉트 네비 줄 — 새 화면 7개, 전 두 구역 화면은 이름 앞에 「이전」
      const pre = (o, fr) => () => { S.mcV = ''; S.panel = 'dash'; S.stSc = ''; S.fresh = !!fr; S.careers = [...CR_DEF]; S.crNew = new Set(fr ? CR_DEF : []); S.crInt = []; S.crView = ''; S.bdgN = 0; S.period = '이번 주'; MCB.reset(o); }, is = (t, f) => () => current[0] === 'dashboard' && S.mcV !== 'crx' && B.tab === t && !!S.fresh === !!f && !B.tdDone;
      return [...TABS.map(([v, t], i) => [i ? '마이클래스 · ' + t : '마이클래스', '#dashboard', pre({ tab: v }), null, is(v)]), ['마이클래스 · 오늘 학습 완료', '#dashboard', pre({ tdDone: true }), null, () => current[0] === 'dashboard' && S.mcV !== 'crx' && B.tdDone], ['마이클래스 · 처음 온 날', '#dashboard', pre({}, true), null, is('home', true)]];
    } };
})();
