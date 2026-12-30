/* 공지 배너(2026-12-30) — 위쪽 바 아래 붙는 그레이 띠 하나. 안 여러 개를 비교해 고름(사용자 지정 「기본으로 정하기」 · 「나머지 지우기」)
   app.js보다 먼저 불러옴(app.js의 DN이 ntDnItems()를 씀). S · I · ic · GL(아이콘)은 그릴 때 읽음.
   켜는 법 = S.tmNote(약관 개정 고지 기간) 또는 S.nt = { k: 공지 종류 }(다이렉트 네비 「공지 배너」).
   공지를 더하려면 NOTICE에 한 칸만 더하면 됨. close: false = 닫을 수 없음(점검, 알림 정책서 §8.4) */
const NOTICE = {
  terms: { n: '약관 개정', ic: 'file', title: '약관이 개정돼요', desc: '시행일(2027년\u00a01월\u00a01일) 전에 확인해 주세요', mo: '2027년 1월 1일 전에 확인해 주세요', cta: '바뀌는 약관 보기', href: '#terms/service/next', close: true },
  check: { n: '서비스 점검', ic: 'gear', title: '서비스 점검이 있어요', desc: '1월 10일(일) 02:00~04:00에는 이용할 수 없어요', mo: '1월 10일(일) 02:00~04:00 이용 불가', cta: '점검 안내 보기', href: '#cscenter', close: false },
  fresh: { n: '새 기능', ic: 'orbit', title: '스킬 갤럭시가 새로워졌어요', desc: '나와 이어진 스킬과 커리어를 한눈에 봐요', cta: '갤럭시 보기', href: '#galaxy', close: true },
};
/* 글자 기준(2026-12-30 사용자 지정 「최대 텍스트 가이드 · 모바일은 두 줄 넘지 않게」) — 한글 1자, 숫자 · 영문 · 기호 · 띄어쓰기 0.5자로 셈. 폭 360(모바일) · 768(태블릿)에서 기본 배너 한 줄에 다 들어가는 수.
   넘치면 줄이 늘지 않고 말줄임(…) + 콘솔 경고. mo = 모바일 설명(없으면 desc를 씀 — 그때는 desc도 20자까지) */
const NT_MAX = { title: 20, desc: 24, mo: 20, cta: 8 };
const ntLen = s => [...(s || '')].reduce((n, c) => n + (/[\u3131-\uD7A3]/.test(c) ? 1 : .5), 0);
const ntWarn = o => Object.entries(NT_MAX).forEach(([f, m]) => { const n = ntLen(f === 'mo' ? o.mo || o.desc : o[f]); if (n > m) console.warn(`[공지 배너] ${o.n} · ${f} ${n}자 — 최대 ${m}자`); });
/* 글자 기준 확인용 공지(다이렉트 네비 「공지 배너」 맨 뒤 둘) */
const NT_LEN = {
  max: { n: '글자 최대', ic: 'file', title: '연휴에 고객행복센터 운영 시간이 바뀌어요', desc: '1월 1일부터 3일까지 쉬고 4일 오전 9시에 열어요', mo: '1월 1일~3일 휴무, 4일 오전 9시 운영', cta: '운영 시간 보기', href: '#cscenter', close: true },
  over: { n: '글자 넘침', ic: 'file', title: '새해 연휴 기간에는 고객행복센터 전화 상담과 채팅 상담 운영 시간이 모두 바뀌어요', desc: '1월 1일부터 3일까지는 상담을 쉬고 4일 오전 9시부터 평소처럼 다시 순서대로 답변해 드려요', cta: '바뀌는 운영 시간 자세히 보기', href: '#cscenter', close: true },
};
const ntDnItems = () => Object.entries({ ...NOTICE, ...NT_LEN }).map(([k, o]) => [o.n, '#home', () => { dnHome(); S.evSeen = true; S.nt = { k }; S.tmNote = k === 'terms'; }, null, () => current[0] === 'home' && S.nt?.k === k]);

/* 화면이 바뀔 때마다 부름(tmBan) — 로그인한 화면 모두. 공지가 가리키는 화면(바뀌는 약관 · 갤럭시)에서는 숨김 */
function ntBan(page, arg, show) {
  const k = S.nt?.k || (S.tmNote ? 'terms' : ''), on = !!(k && show && !(k === 'terms' && page === 'terms' && /\/next$/.test(arg || '')) && !(k === 'fresh' && page === 'galaxy'));
  let b = document.getElementById('ntBan'); document.body.classList.toggle('has-tb', on);
  if (b && (!on || b.dataset.k !== k)) { b.remove(); b = null; }
  if (!on) return;
  if (!b) {
    const o = NOTICE[k] || NT_LEN[k]; ntWarn(o);
    b = document.createElement('div'); b.id = 'ntBan'; b.className = `ntb tmb${o.close ? '' : ' ntb-nox'}`; b.dataset.k = k; b.setAttribute('role', 'region'); b.setAttribute('aria-label', `${o.n} 안내`);
    b.innerHTML = `<a class="ntb-a" href="${o.href}"><span class="ntb-ic">${GL[o.ic] ? ic(GL[o.ic], 20) : I[o.ic]}</span><span class="ntb-tx"><b>${o.title}</b><span class="ntb-pc">${o.desc}</span><span class="ntb-mo">${o.mo || o.desc}</span></span><span class="ntb-more"><span class="ntb-pc">${o.cta}</span><span class="ntb-mo">보기</span>${I.right}</span></a>${o.close ? `<button type="button" class="ntb-x" aria-label="${o.n} 안내 닫기" title="닫기">${I.x}</button>` : ''}`;
    document.getElementById('top').after(b);
    b.querySelector('.ntb-x')?.addEventListener('click', () => { S.nt = null; S.tmNote = false; tmBan(...current); dnSync(); });
  }
  if (document.body.classList.contains('gx-page')) b.dataset.theme = 'dark'; else delete b.dataset.theme;   // 갤럭시 화면 = 배너만 다크 토큰
}
