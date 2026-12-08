/* style-diff — V5(../index.html)와 백업(../../hu-renewal-v5-backup/index.html)을 같은 크기 iframe 두 개로 열어
 * 다이렉트 네비 경로마다 모든 요소(+ ::before/::after)의 계산된 스타일을 비교한다.
 * 주소: tools/style-diff.html?w=1280&theme=light|dark&ac=|blue&upto=p0..p6[&only=0,5,9]
 *   upto = 그 단계까지의 out/pN-expected.json(속성 · 바뀌기 전 값 · 바뀐 값 짝)을 합쳐 「예상함」으로 본다.
 *   clip=1 = 백업에서 안 넘치던 요소가 V5에서 넘쳐 잘리는지(+ 문서 가로 스크롤)
 *   probe=1[&probeonly=1] = 눈금 밖 숫자 자리별 요소 높이 · 태그 측정(P3), post=URL = 끝나면 결과 POST
 * 결과: window.diffResult = {routes, compared, unexpected:[{route,path,prop,before,after}], expected, pairs:[{prop,from,to,n}]}
 *       pairs = 예상 밖 변화를 (속성, 전, 후)로 묶은 개수(기대 목록을 만들 때 참고). */
(() => {
  const P = new URLSearchParams(location.search);
  const HS = { 1280: 800, 375: 812, 768: 1024 };
  let W = +(P.get('w') || 1280), H = HS[W] || 900;
  let THEME = P.get('theme') === 'dark' ? '다크' : '라이트', AC = P.get('ac') || 'base';
  const UPTO = P.get('upto') || '';
  /* ?all=1 → 12가지(1280 · 375 · 768 × 라이트 · 다크 × 기본 · blue)를 차례로. ?all=quick → 1280 라이트 · 375 라이트 · 1280 다크 · 1280 blue · 1280 다크 blue */
  const ALL = [1280, 375, 768].flatMap(w => ['라이트', '다크'].flatMap(t => ['base', 'blue'].map(a => [w, t, a])));
  const QUICK = [[1280, '라이트', 'base'], [375, '라이트', 'base'], [1280, '다크', 'base'], [1280, '라이트', 'blue'], [1280, '다크', 'blue']];
  const ONLY = P.get('only') ? P.get('only').split(',').map(Number) : null;
  const PHASES = ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
  const SIDES = ['top', 'right', 'bottom', 'left'];
  const PROPS = [
    ...SIDES.map(s => 'padding-' + s), ...SIDES.map(s => 'margin-' + s), 'row-gap', 'column-gap',
    'border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius',
    'font-size', 'font-weight', 'line-height', 'letter-spacing',
    'color', 'background-color', 'background-image', ...SIDES.map(s => `border-${s}-color`), ...SIDES.map(s => `border-${s}-width`),
    'box-shadow', 'outline-color', 'fill', 'stroke',
  ];
  const SKIP = new Set(['HEAD', 'SCRIPT', 'STYLE', 'LINK', 'META', 'TITLE', 'NOSCRIPT', 'TEMPLATE']);
  /* ?all=dark → 다크 6가지만(색 단계 확인용) */
  const DARK = ALL.filter(c => c[1] === '다크');
  /* 시간 · 난수로 그려지는 그림(두 iframe이 같은 순간을 그리지 않음) — 그 요소 자체만 비교하고 안쪽은 건너뜀 */
  const UNSTABLE = 'svg.ad-art';
  const A = { name: 'v5', base: '../index.html', pre: 'hu-v5-' }, B = { name: 'backup', base: '../../hu-renewal-v5-backup/index.html', pre: 'hu-v5-backup-' };
  const $ = s => document.querySelector(s), sleep = ms => new Promise(r => setTimeout(r, ms));
  const evpDay = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const norm = v => v.replaceAll('/hu-renewal-v5-backup/', '/hu-renewal-v5/');

  function frame(side, host) {
    const f = document.createElement('iframe'); f.width = W; f.height = H; f.title = side.name; host.appendChild(f); side.f = f;
  }
  function prime(side) {
    try {
      /* 두 앱의 저장값을 같은 출발점으로: 자기 접두사 키를 모두 지우고 테마 · 톤 · 이벤트 팝업만 넣음(최근 로그인 등 테스트 흔적 차이 방지) */
      for (const k of Object.keys(localStorage)) if (k.startsWith(side.pre) && (side === B || !k.startsWith(B.pre))) localStorage.removeItem(k);
      localStorage.setItem(side.pre + 'theme', THEME); localStorage.setItem(side.pre + 'accent', AC);
      localStorage.setItem(side.pre + 'evpop', evpDay());
    } catch (e) {}
  }
  function load(side, url) {
    return new Promise(res => {
      const f = side.f; let done = false;
      f.onload = () => { if (done) return; done = true; const d = f.contentDocument; const s = d.createElement('style'); s.textContent = '*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}'; d.head.appendChild(s); res(); };
      f.src = url;
    });
  }
  async function settle(side, min = 1200, max = 6000) {
    const d = side.f.contentDocument; let last = Date.now(); const t0 = Date.now();
    const mo = new MutationObserver(() => { last = Date.now(); }); mo.observe(d, { subtree: true, childList: true, attributes: true, characterData: true });
    await sleep(min);
    while (Date.now() - last < 500 && Date.now() - t0 < max) await sleep(100);
    mo.disconnect();
    try { await d.fonts.ready; } catch (e) {}
  }
  function collect(doc) {
    const out = new Map();
    const walk = (el, path) => {
      out.set(path, el); if (el.matches(UNSTABLE)) return; let i = 0;
      for (const c of el.children) { if (SKIP.has(c.tagName)) { i++; continue; } walk(c, `${path}>${c.tagName.toLowerCase()}${c.id ? '#' + c.id : c.classList[0] ? '.' + c.classList[0] : ''}:${i++}`); }
    };
    walk(doc.documentElement, 'html'); return out;
  }
  function styles(el, pseudo) {
    const cs = el.ownerDocument.defaultView.getComputedStyle(el, pseudo);
    if (pseudo && (cs.content === 'none' || cs.content === 'normal')) return null;
    const o = {}; for (const p of PROPS) o[p] = norm(cs.getPropertyValue(p)); return o;
  }
  /* ?blame=1 → 예상 밖 색 차이를 낸 P2 바꾼 자리(out/p2-edits.json)를 찾아 R.blame(id 목록)에 모음 */
  const FAM = p => p === 'color' || p === 'fill' || p === 'stroke' ? [p]
    : p.startsWith('background') ? ['background', 'background-color']
    : /^border-(top|right|bottom|left)-color$/.test(p) ? ['border', 'border-' + p.split('-')[1], 'border-color', p]
    : p === 'outline-color' ? ['outline', 'outline-color'] : [];
  function splitSel(sel) { const out = []; let d = 0, cur = ''; for (const c of sel) { if (c === ',' && !d) { out.push(cur.trim()); cur = ''; continue; } d += (c === '(') - (c === ')'); cur += c; } out.push(cur.trim()); return out; }
  function blame(R, el, pseudo, prop) {
    if (!BLAME) return; const fam = FAM(prop);
    for (const e of BLAME) {
      if (!fam.includes(e.prop)) continue;
      for (const part of splitSel(e.sel || '')) {
        const pm = part.match(/::?(before|after)\s*$/), want = pm ? '::' + pm[1] : null;
        if (want !== pseudo) continue;
        try { if (el.matches(part.replace(/::?(before|after)\s*$/, '') || '*')) { R.blame.add(e.id); break; } } catch (x) {}
      }
    }
  }
  let BLAME = null; const RECT = P.has('rect');
  /* ?cover=1 → 다크에서 값이 바뀌는 P2 자리(--static-white 아닌 것) 중 실제로 그려진 요소에 걸린 것을 R.cover에 모음 — 안 걸린 자리는 다크 안전을 확인 못 한 자리 */
  function cover(R, el) {
    for (const e of BLAME) {
      if (R.cover.has(e.id) || /static-white/.test(e.new)) continue;
      for (const part of splitSel(e.sel || '')) {
        const pm = part.match(/::?(before|after|-webkit-slider-thumb|-moz-range-thumb)\s*$/);
        if (pm && !/before|after/.test(pm[1])) continue;
        const ps = pm ? '::' + pm[1] : null;
        if (ps && !(getComputedStyle(el, ps).content || 'none').match(/^(?!none$)/)) continue;
        try { if (el.matches(part.replace(/::?(before|after)\s*$/, '') || '*')) { R.cover.add(e.id); break; } } catch (x) {}
      }
    }
  }
  /* ?probe=1 → out/p3-probe.json(눈금 밖 숫자 자리)마다 실제로 걸린 요소의 최대 높이 · 태그를 window.diffProbe에 모음
   * (모서리 역할 = 높이, 버튼류 = 태그). &probeonly=1 → 비교는 건너뜀. &post=URL → 다 끝나면 결과를 그 주소로 POST */
  const PROBE = P.has('probe'); let PCAND = null; const PRES = {}; window.diffProbe = PRES;
  const STATE = /:(hover|focus-visible|focus-within|focus|active)\b/g;
  function probe(el) {
    const win = el.ownerDocument.defaultView;
    for (const c of PCAND) {
      if (c.media && !c.media.startsWith('@') && !win.matchMedia(c.media).matches) continue;
      for (const part of splitSel(c.sel || '')) {
        const pm = part.match(/(?:::([\w-]+)|:(before|after))\s*$/), pn = pm && (pm[1] || pm[2]);   /* 끝의 가상 요소만(:hover 같은 상태는 아래에서 뺌) */
        if (pm && !/^(before|after)$/.test(pn)) continue;
        const base = (pm ? part.slice(0, pm.index) : part).replace(STATE, '') || '*';
        let ok = false; try { ok = el.matches(base); } catch (x) {}
        if (!ok) continue;
        let h;
        if (pm) { const cs = win.getComputedStyle(el, '::' + pn); if (cs.content === 'none' || cs.content === 'normal') continue; h = parseFloat(cs.height); }
        else h = el.getBoundingClientRect().height;
        const r = PRES[c.id] ||= { h: null, tags: [], n: 0 };
        r.n++; if (!r.tags.includes(el.tagName)) r.tags.push(el.tagName);
        if (h > 0 && (r.h === null || h > r.h)) r.h = Math.round(h * 10) / 10;
        break;
      }
    }
  }
  const post = body => P.get('post') && fetch(P.get('post'), { method: 'POST', body: JSON.stringify(body) }).catch(() => {});
  const CLIP = P.has('clip');
  function clipped(el, path) {
    if (!el.scrollWidth && !el.scrollHeight) return '';
    const cs = el.ownerDocument.defaultView.getComputedStyle(el), top = path === 'html';
    const x = el.scrollWidth > el.clientWidth + 1 && (top || cs.overflowX !== 'visible');
    const y = !top && el.scrollHeight > el.clientHeight + 1 && cs.overflowY !== 'visible';
    return (x ? 'x' : '') + (y ? 'y' : '');
  }
  function compare(route, ma, mb, exp, R) {
    let miss = 0;
    for (const [path, ea] of ma) {
      if (BLAME && P.has('cover')) cover(R, ea);
      const eb = mb.get(path);
      if (!eb) { if (miss++ < 5) R.unexpected.push({ route, path, prop: '(structure)', before: '(없음)', after: '(있음)' }); continue; }
      for (const ps of [null, '::before', '::after']) {
        const sa = styles(ea, ps), sb = styles(eb, ps);
        if (!sa && !sb) continue;
        if (!sa || !sb) { R.unexpected.push({ route, path: path + (ps || ''), prop: '(pseudo)', before: sb ? '있음' : '없음', after: sa ? '있음' : '없음' }); continue; }
        for (const p of PROPS) {
          R.compared++;
          if (sa[p] === sb[p]) continue;
          if (exp.has(`${p}|${sb[p]}|${sa[p]}`) || (exp.subs?.length && subOk(exp, p, sb[p], sa[p]))) { R.expected++; continue; }
          R.unexpected.push({ route, path: path + (ps || ''), prop: p, before: sb[p], after: sa[p] });
          blame(R, ea, ps, p);
        }
      }
    }
    /* ?rect=1 → 요소 위치 · 크기(0.5px 단위)도 비교 — 레이아웃이 틀어졌는지 */
    if (RECT) for (const [path, ea] of ma) {
      const eb = mb.get(path); if (!eb) continue;
      const ra = ea.getBoundingClientRect(), rb = eb.getBoundingClientRect(), r = v => Math.round(v * 2) / 2;
      const fa = [ra.x, ra.y, ra.width, ra.height].map(r).join(','), fb = [rb.x, rb.y, rb.width, rb.height].map(r).join(',');
      R.compared++;
      if (fa !== fb) R.unexpected.push({ route, path, prop: '(rect)', before: fb, after: fa });
    }
    /* ?clip=1 → 백업에서는 안 넘치던 요소가 V5에서 넘쳐 잘리는지(가로 x · 세로 y, overflow가 visible이 아닌 요소 + 문서 가로 스크롤) */
    if (CLIP) for (const [path, ea] of ma) {
      const eb = mb.get(path); if (!eb) continue;
      const fa = clipped(ea, path), fb = clipped(eb, path); R.compared++;
      for (const ax of fa) if (!fb.includes(ax)) R.unexpected.push({ route, path, prop: '(clip)', before: fb || '-', after: fa });
    }
    for (const path of mb.keys()) if (!ma.has(path) && miss++ < 5) R.unexpected.push({ route, path, prop: '(structure)', before: '(있음)', after: '(없음)' });
  }
  /* 기대 목록: {prop, from, to} = 계산값 그대로의 짝, {sub:true, prop:'*'|속성, from, to} = 값 안의 부분 바꿈(그림자 · 그러데이션 안 토큰 색 등) */
  async function expected() {
    const set = new Set(); set.subs = []; if (!UPTO) return set;
    for (const ph of PHASES.slice(0, PHASES.indexOf(UPTO) + 1)) {
      try { const r = await fetch(`out/${ph}-expected.json?t=${Date.now()}`); if (r.ok) for (const e of await r.json()) { if (e.sub) set.subs.push(e); else set.add(`${e.prop}|${e.from}|${e.to}`); } } catch (e) {}
    }
    return set;
  }
  const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  /* 부분 바꿈 규칙으로 before → after가 설명되는지. 같은 from에 to가 여럿(예: 다크 #333438 → 선 #292A2D · 옅은 배경 #70737C)이면 자리마다 하나씩 골라 봄 */
  function subOk(exp, prop, before, after) {
    const rules = exp.subs.filter(r => (r.prop === '*' || r.prop === prop) && (!r.theme || r.theme === THEME)); if (!rules.length) return false;
    const map = new Map(); for (const r of rules) { if (!map.has(r.from)) map.set(r.from, new Set()); map.get(r.from).add(r.to); }
    const re = new RegExp([...map.keys()].sort((a, b) => b.length - a.length).map(esc).join('|'), 'g');
    const parts = before.split(re), hits = before.match(re) || [];
    if (!hits.length || hits.length > 6) return false;
    const go = (i, acc) => i === hits.length ? acc + parts[i] === after : [...map.get(hits[i]), hits[i]].some(t => go(i + 1, acc + parts[i] + t));
    return go(0, '');
  }
  function pairs(list) {
    const m = new Map(); for (const u of list) { const k = `${u.prop}|${u.before}|${u.after}`; m.set(k, (m.get(k) || 0) + 1); }
    return [...m].sort((a, b) => b[1] - a[1]).map(([k, n]) => { const [prop, from, to] = k.split('|'); return { prop, from, to, n }; });
  }
  function draw(R, status) {
    $('#st').textContent = status;
    $('#sum').textContent = `경로 ${R.routes} · 비교 ${R.compared} · 예상함 ${R.expected} · 예상 밖 ${R.unexpected.length}`;
    $('#tb').innerHTML = R.unexpected.slice(0, 400).map(u => `<tr><td>${u.route}</td><td>${u.path}</td><td>${u.prop}</td><td>${u.before}</td><td>${u.after}</td></tr>`).join('');
  }
  window.diffRun = async function () {
    for (const s of [A, B]) { s.f.width = W; s.f.height = H; }
    $('#cfg').textContent = `w=${W} · 테마=${THEME} · 톤=${AC} · 기대 목록=${UPTO || '없음'}`;
    const routes = await (await fetch('style-diff-routes.json?t=' + Date.now())).json();
    const exp = await expected();
    if (PROBE && !PCAND) PCAND = await (await fetch('out/p3-probe.json?t=' + Date.now())).json();
    if (P.get('blame') && !BLAME) BLAME = await (await fetch('out/p2-edits.json?t=' + Date.now())).json();
    const R = { routes: 0, compared: 0, unexpected: [], expected: 0, pairs: [], w: W, theme: THEME, ac: AC, upto: UPTO, done: false, blame: new Set(), cover: new Set() };
    window.diffResult = R;
    for (let i = 0; i < routes.length; i++) {
      const rt = routes[i];
      if (ONLY && !ONLY.includes(i)) continue;
      if (rt.only && !rt.only.includes(W)) continue;
      draw(R, `${i + 1} / ${routes.length} ${rt.n}`);
      const q = `?${rt.dn ? 'dn=' + rt.dn : 'r=' + i}&t=${Date.now()}${rt.hash || ''}`;
      [A, B].forEach(prime);
      await Promise.all([A, B].map(s => load(s, s.base + q)));
      await Promise.all([A, B].map(s => settle(s)));
      if (rt.click) { [A, B].forEach(s => s.f.contentDocument.querySelector(rt.click)?.click()); await Promise.all([A, B].map(s => settle(s, 600))); }
      /* 포커스는 한 iframe에만 남으므로(나중에 불린 쪽) 둘 다 풀고 비교 */
      for (const s of [A, B]) { const d = s.f.contentDocument; d.activeElement?.blur?.(); }
      await sleep(50);
      if (PROBE) for (const el of collect(A.f.contentDocument).values()) probe(el);
      if (!P.has('probeonly')) compare(`${i} ${rt.n}`, collect(A.f.contentDocument), collect(B.f.contentDocument), exp, R);
      R.routes++;
    }
    R.pairs = pairs(R.unexpected); R.done = true; draw(R, '끝');
    return { routes: R.routes, compared: R.compared, expected: R.expected, unexpected: R.unexpected.length };
  };
  /* 감지 확인 · 디버깅용: 지금 열린 두 iframe만 다시 비교 */
  window.diffNow = async function () {
    const exp = await expected(); const R = { routes: 1, compared: 0, unexpected: [], expected: 0 };
    compare('now', collect(A.f.contentDocument), collect(B.f.contentDocument), exp, R); R.pairs = pairs(R.unexpected); return R;
  };
  window.diffFrames = { A, B };
  addEventListener('DOMContentLoaded', () => {
    frame(A, $('#fa')); frame(B, $('#fb'));
    $('#cfg').textContent = `w=${W} · 테마=${THEME} · 톤=${AC} · 기대 목록=${UPTO || '없음'}`;
    if (P.has('manual')) return;
    if (!P.get('all')) return window.diffRun().then(r => post({ sum: [r], probe: PROBE ? PRES : undefined }));
    (async () => {
      /* ?all=1280/dark/blue,375/light/base … → 고른 조합만 */
      const pick = P.get('all').includes('/') ? P.get('all').split(',').map(x => { const [w, t, a] = x.split('/'); return [+w, t === 'dark' ? '다크' : '라이트', a || 'base']; }) : null;
      const list = pick || (P.get('all') === 'quick' ? QUICK : P.get('all') === 'dark' ? DARK : ALL), sum = [];
      window.diffAll = { done: false, sum, unexpected: [] };
      for (const [w, t, a] of list) {
        W = w; H = HS[w]; THEME = t; AC = a;
        const r = await window.diffRun();
        sum.push({ w, theme: t, ac: a, ...r });
        window.diffAll.unexpected.push(...window.diffResult.unexpected.map(u => ({ cfg: `${w}/${t}/${a}`, ...u })));
        window.diffResult.blame.forEach(id => (window.diffAll.blame ||= new Set()).add(id));
        window.diffResult.cover.forEach(id => (window.diffAll.cover ||= new Set()).add(id));
      }
      window.diffAll.pairs = pairs(window.diffAll.unexpected); window.diffAll.done = true;
      post({ sum, unexpected: window.diffAll.unexpected.slice(0, 3000), blame: [...(window.diffAll.blame || [])], probe: PROBE ? PRES : undefined });
      $('#st').textContent = '전체 끝 — ' + sum.map(x => `${x.w}/${x.theme}/${x.ac}: ${x.unexpected}`).join(' · ');
    })();
  });
})();
