// HU 리뉴얼 v3 — 레퍼런스(AUTO ULTIMATE) 톤으로 다시 잡는 시안. 구조·화면·콘텐츠는 V2와 같다(V1 기준).
//   세 단 고정 틀: 왼쪽 메뉴(LNB) │ 두 번째 패널 = 마이 대시보드(모든 페이지에서 고정) │ 오른쪽 콘텐츠 영역(페이지마다 바뀜)
// 이미지는 모두 course()로 꺼낸 AI 강의 썸네일, 제목은 강의명 그대로. 수치는 예시 값.

/* ---------- 아이콘 (선 아이콘) ---------- */
const ic = (d, w = 20) => `<svg class="ic" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const DN_ICO = ic('<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>', 22);   // 다이렉트 네비 열기 아이콘(모바일 아래 메뉴 오른쪽 구석 · 메뉴 없는 화면은 떠 있는 동그라미)
const I = {
  check: ic('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 16),
  home: ic('<path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/>'),
  grid: ic('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  career: ic('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'),
  skill: ic('<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>'),
  myclass: ic('<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h9"/>'),
  premium: ic('<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8"/>'),
  bell: ic('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
  gear: ic('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),   // 45차: 해처럼 보이던 설정 아이콘을 톱니바퀴로
  search: ic('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>'),
  down: ic('<path d="m6 9 6 6 6-6"/>', 16),
  x: ic('<path d="M7 7l10 10M17 7 7 17"/>', 18),
  out: ic('<path d="M7 17 17 7M9 7h8v8"/>', 16),
  filter: ic('<path d="M4 6h16M7 12h10M10 18h4"/>', 16),
  bm: ic('<path d="M7 4h10v16l-5-4-5 4z"/>', 16),
  share: ic('<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>'),
  heart: ic('<path d="M9.2 3.5h5.6l-.9 5.6 3.6 3.4v1.8H6.5v-1.8l3.6-3.4z"/><path d="M12 14.3V21"/>'),   // 102차: 즐겨찾기(관심 목록 · 마이커리어 담기) 아이콘 = 하트 → 핀(이름은 그대로 heart — 쓰는 곳 모두 한 번에 바뀜)
  orbit: ic('<path d="M11.9995 11.9997H12.0095M15.535 15.5352C10.8488 20.2215 5.46685 22.4376 3.51423 20.4849C1.56161 18.5323 3.77769 13.1504 8.46398 8.46412C13.1503 3.77783 18.5322 1.56175 20.4848 3.51437C22.4374 5.46699 20.2213 10.8489 15.535 15.5352ZM15.535 8.46394C20.2213 13.1502 22.4374 18.5321 20.4848 20.4848C18.5321 22.4374 13.1502 20.2213 8.46394 15.535C3.77765 10.8487 1.56157 5.46681 3.51419 3.51419C5.46681 1.56157 10.8487 3.77765 15.535 8.46394ZM12.4995 11.9997C12.4995 12.2758 12.2757 12.4997 11.9995 12.4997C11.7234 12.4997 11.4995 12.2758 11.4995 11.9997C11.4995 11.7235 11.7234 11.4997 11.9995 11.4997C12.2757 11.4997 12.4995 11.7235 12.4995 11.9997Z"/>'),   // 64차: 왼쪽 메뉴 '갤럭시' → V5 1차: HDS 아이콘 education/atom-01(line), 선 두께는 다른 아이콘과 같은 1.8
  galaxy: ic('<path d="M11.9995 11.9997H12.0095M15.535 15.5352C10.8488 20.2215 5.46685 22.4376 3.51423 20.4849C1.56161 18.5323 3.77769 13.1504 8.46398 8.46412C13.1503 3.77783 18.5322 1.56175 20.4848 3.51437C22.4374 5.46699 20.2213 10.8489 15.535 15.5352ZM15.535 8.46394C20.2213 13.1502 22.4374 18.5321 20.4848 20.4848C18.5321 22.4374 13.1502 20.2213 8.46394 15.535C3.77765 10.8487 1.56157 5.46681 3.51419 3.51419C5.46681 1.56157 10.8487 3.77765 15.535 8.46394ZM12.4995 11.9997C12.4995 12.2758 12.2757 12.4997 11.9995 12.4997C11.7234 12.4997 11.4995 12.2758 11.4995 11.9997C11.4995 11.7235 11.7234 11.4997 11.9995 11.4997C12.2757 11.4997 12.4995 11.7235 12.4995 11.9997Z"/>', 16),   // V5 1차: 갤럭시 버튼 아이콘도 HDS atom-01
  reset: ic('<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/>', 16),
};

/* ---------- 커리어·스킬 데이터 (skill-galaxy-v2에서 가져온 구조) ---------- */
const TAG = { lang: '어학', law: '법무', it: 'IT·개발', industry: '산업 전문', culture: '인문·교양', etc: '기타', problem: '문제해결', collab: '협업', work: '업무관리', self: '자기관리', writing: '글쓰기', lead: '리더십', perform: '성과관리', strategy: '경영기획', hr: 'HR', finance: '재무', data: '데이터', ai: 'AI', pm: 'PM', design: '디자인', marketing: '마케팅', cs: '고객 서비스', scm: '공급망', journalism: '콘텐츠', edu: '교육', health: '헬스케어' };
const SK = {
  problem: ['논리적 사고', '문제 정의', '가설 설정', '디자인 씽킹', '아이디어 발상', '비판적 사고'],
  collab: ['비즈니스 커뮤니케이션', '회의 퍼실리테이션', '협상', '갈등 관리', '피드백', '협업 툴 활용'],
  work: ['우선순위 관리', '시간 관리', 'OKR 설정', '업무 자동화', '일정 관리'],
  self: ['학습 전략', '스트레스 관리', '커리어 설계', '셀프 브랜딩', '번아웃 예방을 위한 회복 탄력성 관리'],   // 끝 = 이름이 긴 스킬(두 줄 확인용, 사용자 지정 2026-12-04 — 그 외 스킬 예시, 첫 4개만 쓰는 커리어에는 안 듦)
  writing: ['보고서 작성', '기획서 작성', '비즈니스 이메일', '핵심 요약', '발표 자료 작성', '스토리텔링'],
  lead: ['코칭', '1on1 미팅', '동기 부여', '신뢰 구축', '위임'],
  perform: ['성과 관리', '목표 합의', '평가 면담', '의사결정'],
  strategy: ['사업 기획', '경영 분석', '시장 조사', 'KPI 설계', '예산 관리'],
  hr: ['채용 면접', '온보딩 설계', '교육 기획', '노무 관리', '조직 문화'],
  finance: ['재무제표 분석', '원가 관리', '세무 기초', '자금 관리', '재무 모델링'],
  data: ['SQL', '파이썬 데이터 분석', '통계 분석', '머신러닝 기초', '데이터 엔지니어링', '데이터 시각화'],
  ai: ['생성형 AI 업무 활용', 'AI 서비스 기획', 'AI 윤리', 'LLM 이해', 'ChatGPT 활용', '프롬프트 엔지니어링'],
  pm: ['프로젝트 관리', '애자일 스크럼', '요구사항 정의', '리스크 관리', '로드맵 수립', '서비스 정책 수립과 운영 기준 설계', '이해관계자 커뮤니케이션과 일정 조율'],   // 끝 두 개 = 이름이 긴 스킬(두 줄 확인용, 사용자 지정 2026-12-04 — 서비스 기획자 33 → 35)
  design: ['UX 리서치', 'UI 디자인', '브랜드 디자인', '모션 그래픽', '디자인 시스템'],
  marketing: ['퍼포먼스 마케팅', 'CRM 마케팅', 'B2B 영업', '그로스 해킹', '시장 세분화', '광고 기획', '콘텐츠 전략'],
  cs: ['고객 응대', 'VOC 분석', 'CS 프로세스 설계'],
  scm: ['수요 예측', '재고 관리', '구매 협상'],
  journalism: ['콘텐츠 기획', '영상 편집', '카피라이팅'],
  edu: ['교수 설계', '이러닝 콘텐츠 개발', '강의 스킬'],
  health: ['헬스케어 서비스 기획', '의료 데이터 이해'],
};
const CAREERS = [
  ['팀장', 'lead collab perform'], ['파트장', 'lead collab perform'], ['조직 리더', 'perform lead work'],
  ['경영기획 담당자', 'strategy problem data'], ['전략 컨설턴트', 'strategy problem data'],
  ['HR 담당자', 'hr lead edu'], ['HRD 담당자', 'hr edu lead'], ['채용 담당자', 'hr collab'],
  ['재무 담당자', 'finance data strategy'], ['회계 담당자', 'finance data'],
  ['데이터 분석가', 'data problem ai'], ['데이터 엔지니어', 'data ai'], ['BI 분석가', 'data strategy'],
  ['AI 기획자', 'ai data writing'], ['AI 프로덕트 매니저', 'ai pm data'],
  ['프로젝트 매니저', 'pm work collab'], ['서비스 기획자', 'pm problem design data writing ai collab strategy'], ['프로덕트 오너', 'pm data collab'],   // 서비스 기획자 = 스킬 33개(30개 넘는 경우 확인용, 사용자 지정 2026-12-04 — 전에는 pm · problem · design 13개)
  ['UX 디자이너', 'design problem'], ['그래픽 디자이너', 'design journalism'],
  ['퍼포먼스 마케터', 'marketing data'], ['영업 관리자', 'marketing collab'], ['그로스 마케터', 'marketing data ai'],
  ['CS 매니저', 'cs collab marketing'], ['SCM 담당자', 'scm data strategy'], ['구매 담당자', 'scm collab'],
  ['콘텐츠 기획자', 'journalism writing marketing'], ['교육 기획자', 'edu writing hr'], ['사내 강사', 'edu collab writing'],
  ['헬스케어 기획자', 'health data strategy'], ['카피라이터', 'writing journalism marketing'],
].map(([k, t]) => { const tags = t.split(' '); return { k, tags, fam: TAG[tags[0]], pool: [...new Set(tags.flatMap((g, i) => i ? SK[g].slice(0, 4) : SK[g]))] }; });
const careerOf = k => CAREERS.find(c => c.k === k);
const SKILLS = Object.entries(SK).flatMap(([g, ks]) => ks.map(k => ({ k, g, fam: TAG[g] }))).filter((s, i, a) => a.findIndex(x => x.k === s.k) === i);
const SKILLS_BASE = SKILLS.slice();   // 커리어·추천이 쓰는 기본 94개
/* 32차: 스킬 목록 데이터 늘리기 — hu.dev.hunet.com/skills 1,257개(data/skills-ref.js)에서 기본에 없는 것을 덧붙임(한글명·영문명·아이콘·색·갈래) */
(typeof HU_SKILLS_REF !== 'undefined' ? HU_SKILLS_REF : []).forEach(([k, en, gl, col, g]) => { if (!SKILLS.some(s => s.k === k)) SKILLS.push({ k, g, fam: TAG[g] || '기타', en, gl, col, ref: true }); });
const SKMAP = new Map(SKILLS.map(s => [s.k, s])), SKBI = new Map(SKILLS_BASE.map((s, i) => [s.k, i]));
const skillOf = k => SKMAP.get(k);
const FAMS = [...new Set(CAREERS.map(c => c.fam))];
const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? a : b; };

/* ---------- 강의 목록 가공 (V1 콘텐츠 카테고리 · 카드 정보) ---------- */
const CATS = ['전체', '리더십', '비즈니스', '업무생산성', 'AI', '데이터 사이언스', '인문/교양', '어학', '라이프', '커리어'];
const CAT_SK = { 리더십: 'lead', 비즈니스: 'strategy', 업무생산성: 'work', AI: 'ai', '데이터 사이언스': 'data', '인문/교양': 'self', 어학: 'collab', 라이프: 'self', 커리어: 'self' };
const hash = s => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h; };
function catOf(c) {
  const n = c.name;
  if (c.cat1 === '외국어') return '어학';
  if (c.cat3 === 'AI' || /AI|ChatGPT|GPT|인공지능|생성형/.test(n)) return 'AI';
  if (/데이터|파이썬|SQL|통계|머신러닝|엑셀 분석/.test(n)) return '데이터 사이언스';
  if (['자기관리', '재테크', '가정친화'].includes(c.cat2)) return '라이프';   // 33차: 리더십·인문/교양보다 먼저 봐야 라이프가 비지 않는다(전에는 0개)
  if (c.cat1 === '리더십' || /리더/.test(c.cat3)) return '리더십';
  if (c.cat1 === '인문교양') return '인문/교양';
  if (c.cat1 === '자격' || c.cat2 === '전직지원') return '커리어';
  if (['비즈니스 스킬', 'OA', 'IT/OA', 'IT'].includes(c.cat2)) return '업무생산성';
  return '비즈니스';
}
/* 31차: 콘텐츠 유형 — 강의명으로 나눔(과정 6,856 · 영상 284 · 시리즈 155 · 아티클 54 · 카드뉴스 19). 유형에 따라 학습 시간·차시가 달라진다 */
const TYPES = ['영상', '카드뉴스', '아티클', '과정', '시리즈'], LEVELS = ['입문', '초급', '중급', '고급'];
const typeOf = n => /카드뉴스/.test(n) ? '카드뉴스' : /Micro ?Learning|마이크로러닝|하루 ?\d+분|\d+분 ?(만에|완성|특강|클래스)|숏폼|클립|H Pick|EBS/i.test(n) ? '영상'
  : /아티클|인사이트|리포트|포사이트|칼럼|매거진/.test(n) ? '아티클' : /시리즈|시즌|\d+편|Vol\.?\s?\d|\[[^\]]*(스쿨|아카이브|레전드|SSS급|오피스백서|직Lab|How2)[^\]]*\]/i.test(n) ? '시리즈' : '과정';
/* 33차: 2뎁스 세부 분류 — 1뎁스를 고르면 그 아래가 열린다. 강의의 cat3 → cat2 순으로 이름을 찾고, 없으면 d. o = 보여 주는 순서 */
const SUBS = {
  리더십: { o: ['리더십 일반', '계층별 리더십', '사람 관리', '조직 관리', '성과 관리'], d: '리더십 일반', by: { '계층별 리더십': '계층별 리더십', 사람관리: '사람 관리', 조직관리: '조직 관리', 성과관리: '성과 관리' } },
  비즈니스: { o: ['경영 직무', '경영 인사이트', '법정·필수교육', '금융', '제조', '건설', '의료', '무역·물류·유통', '이공계 기초', '서비스', 'MBA'], d: '경영 직무',
    by: { 경영인사이트: '경영 인사이트', 필수교육: '법정·필수교육', 금융: '금융', 제조: '제조', 건설: '건설', 의료일반: '의료', '무역/물류/유통': '무역·물류·유통', '이공계 기초': '이공계 기초', 서비스: '서비스', MBA: 'MBA' } },
  업무생산성: { o: ['커뮤니케이션', '기획·문제 해결', '문서·OA', '디자인', '개발', 'IT 인프라·보안'], d: 'IT 인프라·보안',
    by: { 커뮤니케이션: '커뮤니케이션', 협상: '커뮤니케이션', '비즈니스 매너': '커뮤니케이션', 프리젠테이션: '커뮤니케이션', '창의/기획력': '기획·문제 해결', 문제해결: '기획·문제 해결', '프로젝트 관리': '기획·문제 해결',
      문서작성: '문서·OA', 엑셀: '문서·OA', 파워포인트: '문서·OA', 워드: '문서·OA', 한글: '문서·OA', OA기타: '문서·OA', OA종합: '문서·OA', 디자인: '디자인',
      프로그래밍: '개발', '웹/모바일': '개발', '데이터 사이언스': '개발', '데이터 리터러시': '개발', 데이터분석: '개발', DB: '개발' } },
  AI: { o: ['AI 이해·활용', '업무 자동화', '직무별 AI 활용', 'AI 개발·데이터'], d: '직무별 AI 활용',
    by: { AI: 'AI 이해·활용', 엑셀: '업무 자동화', 문서작성: '업무 자동화', 파워포인트: '업무 자동화', 'IT/OA 기타': '업무 자동화',
      프로그래밍: 'AI 개발·데이터', 데이터분석: 'AI 개발·데이터', '데이터 사이언스': 'AI 개발·데이터', '데이터 리터러시': 'AI 개발·데이터', DB: 'AI 개발·데이터', 'IT 기획/전략': 'AI 개발·데이터', 'IT 기타': 'AI 개발·데이터', Security: 'AI 개발·데이터', 정보처리: 'AI 개발·데이터' } },
  '데이터 사이언스': { o: ['데이터 분석', '데이터 사이언스', '통계', '파이썬·프로그래밍', 'DB·SQL', '직무 데이터 활용'], d: '직무 데이터 활용',
    by: { 데이터분석: '데이터 분석', '데이터 분석': '데이터 분석', '데이터 리터러시': '데이터 분석', 엑셀: '데이터 분석', 컴퓨터활용능력: '데이터 분석', '데이터 사이언스': '데이터 사이언스', 통계학: '통계', 사회조사분석사: '통계', 프로그래밍: '파이썬·프로그래밍', DB: 'DB·SQL' } },
  '인문/교양': { o: ['철학', '역사', '문학', '예술', '여행·취미', '생활·건강', '교양 종합'], d: '교양 종합',
    by: { 철학: '철학', 역사: '역사', 문학: '문학', 신화: '문학', 미술: '예술', 음악: '예술', 건축: '예술', 예술기타: '예술', '여행/취미': '여행·취미', '생활/건강': '생활·건강' } },
  어학: { o: ['영어', '중국어', '일본어', '기타 외국어'], d: '기타 외국어', by: { 영어: '영어', 중국어: '중국어', 일본어: '일본어' } },
  라이프: { o: ['자기 계발', '마음 관리', '재테크', '가정·육아'], d: '자기 계발', by: { 자기개발: '자기 계발', 시간관리: '자기 계발', 마음관리: '마음 관리', 재테크: '재테크', 가정친화: '가정·육아' } },
  커리어: { o: ['건설', '전기·전자·기계', '안전', '제조·환경·산업', '금융·부동산', 'IT·OA', '세무·회계', '서비스', '물류·유통·구매', '전직 지원', '기타 자격증'], d: '기타 자격증',
    by: { 건설: '건설', '전기/전자/기계': '전기·전자·기계', 안전: '안전', '제조/환경/산업': '제조·환경·산업', '금융/부동산': '금융·부동산', 'IT/OA': 'IT·OA', '세무/회계': '세무·회계', 서비스: '서비스', '물류/유통/구매': '물류·유통·구매', 전직지원: '전직 지원' } },
};
const subOf = (c, cat) => { const m = SUBS[cat]; return m ? m.by[c.cat3] || m.by[c.cat2] || m.d : ''; };
const ALL = HU_COURSES.map(c => { const h = hash(c.cd), cat = catOf(c); return { ...c, cat, sub: subOf(c, cat), h, type: typeOf(c.name) }; });
const SUBN = {}; ALL.forEach(c => { const k = c.cat + '>' + c.sub; SUBN[k] = (SUBN[k] || 0) + 1; SUBN[c.cat] = (SUBN[c.cat] || 0) + 1; });   // 세부 분류별 개수(2뎁스 메뉴 숫자)
const META = new Map(ALL.map(c => [c.cd, c]));
const INFO = new Map();
const FREE_PICK = new Set(['HLSP28153', 'HLAP00612', 'HLSP20337', 'HLAP08209']);   // 100차: 홈 '무료 콘텐츠'에 고른 강의는 무료로(카드 · 정보 패널 · 상세 모두)
function info(cd) {   // 카드에 쓰는 예시 정보(과정코드에서 정해지는 고정 값) — 필터가 전체 목록을 자주 훑으니 한 번 만든 값은 기억
  if (INFO.has(cd)) return INFO.get(cd);
  const m = META.get(cd), h = m.h;
  const pr = FREE_PICK.has(cd) || h % 5 === 0 ? { t: 'free' } : h % 5 === 1 ? { t: 'mem' } : { t: 'paid', was: (h % 9 + 4) * 20000, off: (h >>> 11) % 5 < 2 ? [10, 20, 30, 15, 40][(h >>> 5) % 5] : 0 };   // 53차: 할인은 유료 강의 중 군데군데(약 40%)만, 할인율 10~40%
  if (pr.t === 'paid') pr.now = Math.round(pr.was * (100 - pr.off) / 100 / 1000) * 1000;
  const g = CAT_SK[m.cat], hit = SKILLS_BASE.filter(s => m.name.includes(s.k.split(' ')[0]) && s.k.length > 1).map(s => s.k);
  const sks = [...new Set([...hit, SK[g][h % SK[g].length], SK[g][(h >>> 3) % SK[g].length]])].slice(0, 3);
  const t = m.type, mins = t === '카드뉴스' ? (h % 3 + 1) * 5 : t === '아티클' ? (h % 3) * 5 + 10 : t === '영상' ? (h % 6 + 1) * 10 : t === '시리즈' ? (h % 3 + 1) * 60 : (h % 14 + 2) * 60;
  const chap = ['카드뉴스', '아티클'].includes(t) ? 1 : t === '영상' ? h % 3 + 1 : t === '시리즈' ? h % 8 + 4 : h % 12 + 4;
  const r = { cat: m.cat, type: t, pr, mins, dur: durK(mins), durS: durK(mins), chap, level: LEVELS[(h >>> 7) % 4], users: (h % 9000 + 300), rate: (4.3 + (h % 7) / 10).toFixed(1), pt: h % 30 + 8, sks };
  if ((t === '아티클' || t === '카드뉴스') && pr.t === 'paid') r.pr = { t: 'mem' };   // 정책서: 아티클 · 카드뉴스 = 무료 또는 멤버십 전용만(단건 구매 없음)
  r.slides = t === '카드뉴스' ? h % 6 + 5 : 0;   // 카드뉴스 장수(예시)
  r.revN = t === '과정' ? ((h >>> 9) % 8 === 0 ? h % 4 + 1 : h % 40 + 12) : 0; r.cmtN = t === '과정' ? 0 : h % 30 + 3; r.showRate = t === '과정' && r.revN >= 5;   // 2026-12-05 정책서(리뷰 정책 §5 · 콘텐츠 리스트 §7): 평점(별)은 과정 + 리뷰 5개 이상만. 영상 · 아티클 · 카드뉴스 · 시리즈는 평점 없이 댓글
  INFO.set(cd, r); return r;
}
/* 2026-12-05 정책서(리뷰 정책 §5 · §5-1): 과정 = 평점 리뷰(리뷰 5개 이상일 때만 ★ 평균), 영상 · 아티클 · 카드뉴스 · 시리즈 = 평점 없는 댓글 */
const RV_EX = [['박**', '실무에 바로 쓸 수 있는 내용이라 좋았어요.'], ['이**', '사례가 많아 이해가 쉬웠어요.'], ['최**', '차시가 짧아서 출퇴근길에 듣기 좋았어요.']];
const rvStarH = () => `<span class="rv-star">${I.star}</span>`, rvStars = n => `<span class="rv-stars" aria-label="별점 ${n}점">${[1, 2, 3, 4, 5].map(i => `<span class="rv-star${i > n ? ' off' : ''}">${I.star}</span>`).join('')}</span>`;   // 2026-12-05: 별 = 목록 카드와 같은 노란 별 아이콘
const rvHead = f => f.type === '과정' ? { t: '리뷰', s: f.showRate ? `${rvStarH()}${f.rate} · ${f.revN}개` : `${f.revN}개` } : { t: '댓글', s: `${f.cmtN}개` };
const rvItems = (f, cls, stCls) => RV_EX.slice(0, f.type === '과정' ? Math.min(3, f.revN) : 3).map(([n, t], i) => `<div class="${cls}"><div${stCls === 'st' ? ' class="h"' : ''}><b>${n}</b>${f.type === '과정' ? rvStars(i === 2 ? 4 : 5) : ''}${stCls === 'st' ? `<span>2026.11.${20 - i * 3}</span>` : `<small>2026.11.${20 - i * 3}</small>`}</div><p>${t}</p></div>`).join('');
const won = n => n.toLocaleString() + '원';
const priceHTML = p => p.t === 'free' ? '<span class="free">무료</span>' : p.t === 'mem' ? '<span class="chip ac">멤버십 전용</span>' : `<s>${won(p.was)}</s><em>${p.off}%</em><b>${won(p.now)}</b>`;
const POOL = ALL.filter(x => x.cp === '휴넷' && !/도서|교재/.test(x.name) && !['외국어', '자격', '산업별전문직무'].includes(x.cat1));
const tokens = arr => [...new Set(arr.flatMap(w => w.split(/[\s·/()]+/)).filter(w => w.length >= 2))];
function match(words, n, used = new Set(), from = POOL) {
  const ws = tokens(words), out = [], keys = new Set();
  from.map(x => ({ x, s: ws.reduce((t, w) => t + (x.name.includes(w) ? w.length : 0), 0) })).filter(r => r.s).sort((a, b) => b.s - a.s || a.x.h - b.x.h)
    .forEach(r => { const key = r.x.name.replace(/\[[^\]]*\]\s*/g, '').slice(0, 6); if (out.length < n && !used.has(r.x.cd) && !keys.has(key)) { keys.add(key); used.add(r.x.cd); out.push(course(r.x.cd)); } });
  return out;
}
const CNT = new Map();
const countFor = k => { if (CNT.has(k)) return CNT.get(k); const w = tokens([k]).sort((a, b) => b.length - a.length)[0] || k; const n = ALL.filter(x => x.name.includes(w)).length || hash(k) % 40 + 6; CNT.set(k, n); return n; };   // 강의명에 낱말이 없으면 예시 값
const skillContents = (k, n = 6) => { const r = match([k], n); if (r.length < n) { const s = skillOf(k); match([s ? s.fam : k], n - r.length, new Set(r.map(c => c.cd))).forEach(c => r.push(c)); } return r; };

/* ---------- 31차: 커리어 맞춤 추천 ----------
   강의명 낱말을 쪼개 맞추던 방식(match)은 '서비스'·'관리' 같은 흔한 낱말로 안전보건교육·회화 강의까지 끌어와 임시로 깔아 둔 느낌이었다.
   → 스킬마다 [강의 중·소분류, 강의명 검색어]를 정해 두고 점수(검색어 3 + 분류 2 + 휴넷 0.5)로 고른다. 같은 점수는 학습자 수가 많은 순.
   필수교육·외국어·자격·산업별 전문직무(의료 제외)·도서는 뺀다. 휴넷 강의만 쓰던 POOL 대신 전체 강의에서 고른다. */
const SKQ = {
  '논리적 사고': [['문제해결', '창의/기획력'], '논리|로지컬|사고력|생각법'], '문제 정의': [['문제해결'], '문제 ?정의|문제 ?해결'], '가설 설정': [['문제해결', '데이터 리터러시'], '가설|문제 ?해결'], '디자인 씽킹': [['창의/기획력', '문제해결'], '디자인 ?씽킹|디자인씽킹'], '아이디어 발상': [['창의/기획력'], '아이디어|발상|창의'], '비판적 사고': [['문제해결', '인문학적 소양'], '비판적|사고력|생각법'],
  '비즈니스 커뮤니케이션': [['커뮤니케이션'], '커뮤니케이션|소통|말하기|대화법'], '회의 퍼실리테이션': [['협업·갈등 관리', '커뮤니케이션'], '회의|퍼실리테이'], '협상': [['협상'], '협상'], '갈등 관리': [['협업·갈등 관리'], '갈등'], '피드백': [['코칭/피드백'], '피드백'], '협업 툴 활용': [['OA기타', 'DT'], '노션|Notion|슬랙|협업 ?툴|구글 ?워크스페이스|Teams|팀즈|스마트워크'],
  '우선순위 관리': [['시간관리'], '우선순위|일 ?잘|업무 ?효율|일하는 ?방식'], '시간 관리': [['시간관리'], '시간 ?관리'], 'OKR 설정': [['성과창출', '업무성과/혁신'], 'OKR|목표 ?관리|목표 ?설정'], '업무 자동화': [['AI', 'OA기타', '엑셀'], '자동화|VBA|매크로|노코드'], '일정 관리': [['시간관리', '프로젝트 관리'], '일정|스케줄'],
  '학습 전략': [['자기개발'], '학습법|공부법|독서|메타인지'], '스트레스 관리': [['마음관리'], '스트레스|번아웃|회복탄력|마음'], '커리어 설계': [['진로생애', '자기개발'], '커리어|경력|이직|직업'], '셀프 브랜딩': [['자기개발'], '브랜딩|퍼스널'],
  '보고서 작성': [['문서작성'], '보고서|보고'], '기획서 작성': [['문서작성', '창의/기획력'], '기획서|제안서|기획력'], '비즈니스 이메일': [['문서작성', '비즈니스 매너'], '이메일|메일'], '핵심 요약': [['문서작성'], '요약|한 ?장|원페이지|글쓰기'], '발표 자료 작성': [['프리젠테이션', '파워포인트'], '파워포인트|PPT|발표|프레젠테이션|프리젠테이션'], '스토리텔링': [['커뮤니케이션', '마케팅/홍보'], '스토리텔링|스토리'],
  '코칭': [['코칭/피드백'], '코칭'], '1on1 미팅': [['코칭/피드백', '관계/신뢰'], '1on1|원온원|면담'], '동기 부여': [['관계/신뢰', '팀워크'], '동기|몰입|인게이지먼트'], '신뢰 구축': [['관계/신뢰'], '신뢰'], '위임': [['팀장', '중간관리자/과·차장'], '위임|권한'],
  '성과 관리': [['성과창출', '업무성과/혁신'], '성과'], '목표 합의': [['성과창출'], '목표'], '평가 면담': [['코칭/피드백', '인사/노무/HRD'], '평가|면담'], '의사결정': [['의사결정'], '의사 ?결정'],
  '사업 기획': [['경영/전략', '창의/기획력'], '사업 ?기획|사업 ?전략|비즈니스 ?모델|신사업'], '경영 분석': [['경영/전략'], '경영 ?분석|전략 ?분석|경영 ?전략'], '시장 조사': [['마케팅/홍보', '경영/전략', '트렌드'], '시장 ?조사|시장 ?분석|리서치|트렌드'], 'KPI 설계': [['성과창출', '경영/전략'], 'KPI|지표'], '예산 관리': [['재무/회계'], '예산'],
  '채용 면접': [['인사/노무/HRD'], '채용|면접'], '온보딩 설계': [['인사/노무/HRD', '사원/대리'], '온보딩|신입'], '교육 기획': [['인사/노무/HRD'], 'HRD|교육 ?기획|교육 ?담당'], '노무 관리': [['인사/노무/HRD', '법무'], '노무|근로|노동법'], '조직 문화': [['조직문화'], '조직 ?문화'],
  '재무제표 분석': [['재무/회계'], '재무제표|재무'], '원가 관리': [['재무/회계'], '원가'], '세무 기초': [['재무/회계'], '세무|세금|부가가치세|법인세'], '자금 관리': [['재무/회계'], '자금|현금'], '재무 모델링': [['재무/회계', '엑셀'], '모델링|밸류에이션|가치 ?평가'],
  'SQL': [['DB'], 'SQL'], '파이썬 데이터 분석': [['데이터 사이언스', '프로그래밍'], '파이썬|Python'], '통계 분석': [['데이터분석'], '통계'], '머신러닝 기초': [['데이터 사이언스'], '머신 ?러닝|딥 ?러닝'], '데이터 엔지니어링': [['DB', '데이터 사이언스'], '데이터 ?엔지니어|빅데이터|파이프라인'], '데이터 시각화': [['데이터분석', '데이터 리터러시'], '시각화|Power BI|파워 ?BI|태블로|Tableau|대시보드'],
  '생성형 AI 업무 활용': [['AI'], '생성형|AI 활용|AI로|업무에 AI|AI 업무'], 'AI 서비스 기획': [['AI', 'IT 기획/전략'], 'AI 서비스|AI 기획|AI 비즈니스|AI 전환|AI 시대의 기획'], 'AI 윤리': [['AI', '윤리지향'], 'AI 윤리|윤리적'], 'LLM 이해': [['AI'], 'LLM|언어 ?모델|GPT'], 'ChatGPT 활용': [['AI'], 'ChatGPT|챗GPT|GPT'], '프롬프트 엔지니어링': [['AI'], '프롬프트'],
  '프로젝트 관리': [['프로젝트 관리'], '프로젝트|PM'], '애자일 스크럼': [['업무성과/혁신', '조직문화', 'IT 기획/전략'], '애자일|스크럼'], '요구사항 정의': [['IT 기획/전략', '창의/기획력'], '요구사항|기획|PRD|프로덕트'], '리스크 관리': [['경영/전략', '변화관리'], '리스크|위기'], '로드맵 수립': [['IT 기획/전략', '경영/전략'], '로드맵|전략 ?수립|프로덕트 ?오너|PO스쿨'],
  'UX 리서치': [['디자인', 'CS/CX'], 'UX|사용자|고객 ?경험|CX'], 'UI 디자인': [['디자인', '웹/모바일'], 'UI ?디자인|UX/UI|UI/UX|피그마|Figma'], '브랜드 디자인': [['디자인', '마케팅/홍보'], '브랜드|브랜딩'], '모션 그래픽': [['디자인'], '모션|애프터 ?이펙트|영상'], '디자인 시스템': [['디자인'], '디자인 ?시스템|피그마|Figma'],
  '퍼포먼스 마케팅': [['마케팅/홍보'], '퍼포먼스|광고|그로스|애널리틱스'], 'CRM 마케팅': [['마케팅/홍보', 'CS/CX'], 'CRM|고객 ?관계|충성 ?고객'], 'B2B 영업': [['영업'], 'B2B|영업|세일즈'], '그로스 해킹': [['마케팅/홍보'], '그로스|A/B|실험'], '시장 세분화': [['마케팅/홍보'], '세분화|타깃|타겟|STP|페르소나'], '광고 기획': [['마케팅/홍보'], '광고|카피'], '콘텐츠 전략': [['마케팅/홍보'], '콘텐츠 ?마케팅|콘텐츠 ?전략|SNS|유튜브|브랜디드|숏폼'],
  '고객 응대': [['CS/CX', '비즈니스 매너'], '고객 ?응대|서비스 ?마인드|불만|클레임'], 'VOC 분석': [['CS/CX'], 'VOC|고객 ?의견|고객 ?데이터'], 'CS 프로세스 설계': [['CS/CX'], '고객 ?만족|고객 ?경험|CX'],
  '수요 예측': [['생산/품질관리', '구매'], '수요|예측'], '재고 관리': [['생산/품질관리', '물류일반'], '재고|물류|SCM|공급망'], '구매 협상': [['구매', '협상'], '구매|협상'],
  '콘텐츠 기획': [['마케팅/홍보', '창의/기획력'], '콘텐츠'], '영상 편집': [['디자인'], '영상|프리미어|유튜브|편집'], '카피라이팅': [['마케팅/홍보', '문서작성'], '카피|글쓰기|문장'],
  '교수 설계': [['인사/노무/HRD'], '교수 ?설계|교육 ?설계|HRD'], '이러닝 콘텐츠 개발': [['인사/노무/HRD'], '이러닝|e-?러닝|온라인 ?교육'], '강의 스킬': [['프리젠테이션', '인사/노무/HRD'], '강의|강사|스피치'],
  '헬스케어 서비스 기획': [['의료'], '헬스케어|의료|디지털 ?헬스'], '의료 데이터 이해': [['의료', '데이터분석'], '의료 ?데이터|헬스케어'],
};
const REC_POOL = ALL.filter(x => !/도서|교재|안전보건/.test(x.name) && !['외국어', '자격'].includes(x.cat1) && x.cat2 !== '필수교육' && !(x.cat1 === '산업별전문직무' && x.cat2 !== '의료일반'));
const BIZ1 = new Set(['공통/직무', '리더십']), users = x => x.h % 9000 + 300;   // info().users와 같은 값
const recKey = x => x.name.replace(/\[[^\]]*\]\s*/g, '').slice(0, 6);   // 같은 시리즈가 몰리지 않게
const RANK = new Map();
function skillRank(k) {   // 스킬 하나에 맞는 강의를 점수순으로(분류가 맞거나, 검색어만 맞으면 업무·리더십 강의일 때만)
  if (RANK.has(k)) return RANK.get(k);
  const [cats = [], q = k.split(' ')[0]] = SKQ[k] || [], cs = new Set(cats), re = new RegExp(q);
  const r = REC_POOL.map(x => { const kw = re.test(x.name), ct = cs.has(x.cat3) || cs.has(x.cat2); return { x, s: (kw && (ct || BIZ1.has(x.cat1)) ? 3 : 0) + (ct ? 2 : 0) + (x.cp === '휴넷' ? .5 : 0) }; })
    .filter(r => r.s >= 2).sort((a, b) => b.s - a.s || users(b.x) - users(a.x));
  const out = r.map(r => r.x); out.strong = r.filter(r => r.s >= 3).length;   // 강의명이 검색어와 맞는 것(분류만 맞은 것 제외)
  RANK.set(k, out); return out;
}
function recFor(skills, n, used = new Set()) {   // 스킬을 번갈아 돌며 위에서부터 고른다 → 한 스킬에 몰리지 않음. 고른 이유(스킬)도 함께
  const L = skills.map(k => ({ k, l: skillRank(k), i: 0 })), out = [], keys = new Set();
  for (let more = true; out.length < n && more;) {
    more = false;
    for (const s of L) {
      if (out.length >= n) break;
      while (s.i < s.l.length) { const x = s.l[s.i++]; if (used.has(x.cd) || keys.has(recKey(x))) continue; used.add(x.cd); keys.add(recKey(x)); out.push({ c: course(x.cd), why: s.k }); more = true; break; }
    }
  }
  return out;
}
function popularFor(c, n, used = new Set()) {   // 그 커리어 핵심 스킬(앞 7개)에 강의명이 맞는 강의 중 학습자가 많은 순
  const m = new Map(); c.pool.slice(0, 7).forEach(k => { const l = skillRank(k); l.slice(0, Math.min(24, l.strong)).forEach(x => { if (!m.has(x.cd)) m.set(x.cd, { x, why: k }); }); });
  const out = [], keys = new Set();
  [...m.values()].sort((a, b) => users(b.x) - users(a.x)).forEach(({ x, why }) => { if (out.length < n && !used.has(x.cd) && !keys.has(recKey(x))) { used.add(x.cd); keys.add(recKey(x)); out.push({ c: course(x.cd), why, users: users(x) }); } });
  return out;
}

/* ---------- V3 추가 아이콘 ---------- */
Object.assign(I, {
  cs: ic('<path d="M4.5 13.5V12a7.5 7.5 0 0 1 15 0v1.5"/><rect x="3" y="12.5" width="4" height="6.5" rx="1.6"/><rect x="17" y="12.5" width="4" height="6.5" rx="1.6"/><path d="M19 19a3.5 3.5 0 0 1-3.5 2.5H13"/>'),   // 108차: 고객행복센터
  clock: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  pin: ic('<path d="M20 4 4 11l7 2 2 7z"/>'),
  star: '<svg class="ic star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  time: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12h4"/>'),
  up: ic('<path d="m6 15 6-6 6 6"/>', 18),
  chev: ic('<path d="m6 9 6 6 6-6"/>', 18),
  left: ic('<path d="m14 6-6 6 6 6"/>', 18),
  expand: ic('<path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/>', 18),
  shrink: ic('<path d="M4 14h6v6M20 10h-6V4M14 10l6.5-6.5M10 14l-6.5 6.5"/>', 18),
  close: ic('<path d="M6 6l12 12M18 6 6 18"/>', 18),
  right: ic('<path d="m10 6 6 6-6 6"/>', 18),
  play: ic('<path d="M21.58 7.2a2.53 2.53 0 0 0-1.76-1.82C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.53 2.53 0 0 0 2.42 7.24 26.4 26.4 0 0 0 2 12.05a26.4 26.4 0 0 0 .42 4.85 2.53 2.53 0 0 0 1.76 1.74c1.57.42 7.82.42 7.82.42s6.25 0 7.82-.42a2.53 2.53 0 0 0 1.76-1.82 26.4 26.4 0 0 0 .42-4.77 26.4 26.4 0 0 0-.42-4.85"/><path d="M9.75 9.47c0-.48 0-.72.1-.85a.5.5 0 0 1 .36-.2c.17-.01.37.12.77.38l3.94 2.53c.35.22.52.34.58.48a.5.5 0 0 1 0 .39c-.06.14-.23.26-.58.48l-3.94 2.53c-.4.26-.6.39-.77.38a.5.5 0 0 1-.36-.2c-.1-.13-.1-.37-.1-.85z"/>'),   // HDS 아이콘(Untitled UI Youtube)
  logout: ic('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>', 18),
  pencil: ic('<path d="M4 20h4L19 9l-4-4L4 16z"/>', 16),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', 16),
});

/* ---------- 상태 · 공통 ---------- */
let NAME = '김휴넷';   // 55차: 회원정보에서 이름을 바꾸면 화면 전체에 반영(let)
const S = { auth: false, fresh: false, careers: [], q: '', cat: '전체', cat2: '전체', lq: '', shown: 24, liked: new Set(['코칭', '데이터 시각화']), saved: new Set(['HLAP21002']), fam: '전체', skDom: '전체', srTab: '전체', period: '이번 주', alarm: true, open: { skill: true, learning: true, saved: true }, dash: 'open' };
try { const d = localStorage.getItem('hu-v5-dash'); if (['open', 'full', 'closed'].includes(d)) S.dash = d === 'full' ? 'open' : d; } catch (e) {}   // 66차: 크게 보기는 저장하지 않고 #dashboard 화면으로
const view = document.getElementById('view'), mainEl = document.getElementById('main');
let AV = 'data/avatar.webp';   // 55차: 회원정보에서 사진을 바꾸면 이 값이 바뀜
const AV0 = 'data/avatar.webp', AV_DEF = 'data/avatar-default.webp';   // 스킬 갤럭시 가운데 '나' 이미지(사용자 지정 예외)
const go = h => { if (location.hash !== '#' + h) location.hash = h; else render(); };
let toastT;
function toastFloor() {   // 모바일: 아래쪽에 붙은 것(아래 메뉴 · 정보 패널 아래 버튼 · 모달 아래 버튼 · 키보드) 중 가장 높은 윗선 → 화면 아래에서 그 높이(px)
  const H = innerHeight, vv = window.visualViewport;
  let floor = vv ? Math.min(H, vv.offsetTop + vv.height) : H;   // 키보드가 올라와 있으면 키보드 위
  document.querySelectorAll('.lnb, .peek .pk-foot, .flt-f, .dt .act').forEach(e => { const r = e.getBoundingClientRect(); if (r.height && r.top > H / 2 && r.top < floor && getComputedStyle(e).visibility !== 'hidden') floor = r.top; });
  return Math.max(0, Math.round(H - floor));
}
const toast = (m, note) => { const t = document.getElementById('toast'); t.className = 'toast' + (note ? ' tn' : ''); if (note) t.innerHTML = m; else t.textContent = m; if (innerWidth <= 767) t.style.setProperty('--tb', toastFloor() + 'px'); t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), note ? 3600 : 2400); };   // note = 처리 결과 고지(체크 아이콘 + HTML, 조금 더 오래)
const TOTAL = ALL.length;
const PREM = ALL.filter(x => x.cat2 === 'MBA' || /MBA/.test(x.name)).filter(x => !/도서/.test(x.name)).slice(0, 12).map(x => x.cd);
const premInfo = cd => { const h = META.get(cd).h; const st = ['모집중', '마감임박 D-2', '모집예정'][h % 3]; return { st, price: [1250000, 900000, 2500000, 700000, 1000000][h % 5], months: h % 5 + 2, lect: h % 10 + 12, period: ['10.05~10.19 · 10.26 개강', '11.02~11.16 · 11.23 개강', '12.01~12.14 · 12.21 개강'][h % 3] }; };

/* ---------- 목록 카드 (레퍼런스: 위 아이콘/이미지 영역 → 얇은 구분선 → 제목·설명, 테두리는 아주 옅게) ---------- */
/* 스킬 군집(TAG 그룹)마다 플랫 아이콘 하나 — 스킬·커리어 목록이 같은 아이콘을 쓴다 */
const FAM_IC = {
  lang: '<path d="M7 8h22a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H17l-7 6v-6H7a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" fill="#0EA5E9"/><path d="M13 22l4-9 4 9M14.6 18.5h4.8" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  law: '<path d="M20 6v26M12 33h16M8 12h24" stroke="#7C5CFF" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M8 13 3.5 22a4.5 4.5 0 0 0 9 0zM32 13l-4.5 9a4.5 4.5 0 0 0 9 0z" fill="#A78BFA"/>',
  it: '<rect x="5" y="7" width="30" height="21" rx="3.5" fill="#2563EB"/><path d="M15 14l-4 4 4 4M25 14l4 4-4 4M21.5 12.5l-3 11" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 33h12" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>',
  industry: '<path d="M5 33V18l8 5v-5l8 5v-5l8 5V8h6v25z" fill="#F59E0B"/><path d="M10 27h4M18 27h4M26 27h4" stroke="#fff" stroke-width="3"/>',
  culture: '<path d="M20 5C11 5 5 11.5 5 19.5 5 27 11 33 18.5 33c2 0 3-1.2 3-2.7 0-1.6-1.5-2.3-1.5-4 0-1.6 1.3-2.8 3-2.8H27c4.5 0 8-3.4 8-8C35 10 28.5 5 20 5z" fill="#EC4899"/><circle cx="12" cy="18" r="2.4" fill="#fff"/><circle cx="17" cy="11.5" r="2.4" fill="#fff"/><circle cx="25" cy="11.5" r="2.4" fill="#fff"/>',
  etc: '<circle cx="20" cy="20" r="14" fill="#94A3B8"/><circle cx="13" cy="20" r="2.4" fill="#fff"/><circle cx="20" cy="20" r="2.4" fill="#fff"/><circle cx="27" cy="20" r="2.4" fill="#fff"/>',
  problem: '<path d="M8 12H16a4 4 0 0 1 8 0H31V20a4 4 0 0 1 0 8V34H8Z" fill="#FF8A1F"/>',
  collab: '<circle cx="15" cy="20" r="9.5" fill="#2F6BFF"/><circle cx="25" cy="20" r="9.5" fill="#21C3B3" fill-opacity=".85"/>',
  work: '<rect x="8" y="6" width="24" height="28" rx="4" fill="#17B26A"/><path d="M13 15l3 3 6-6M13 25h14" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  self: '<path d="M8 32C8 17 18 9 33 7c0 15-9 25-25 25z" fill="#3CC46B"/><path d="M9 31L24 16" stroke="#1E8E4A" stroke-width="2.4" stroke-linecap="round"/>',
  writing: '<path d="M20 5l11 13-11 17L9 18z" fill="#6E4BFF"/><circle cx="20" cy="19" r="2.8" fill="#fff"/><path d="M20 22v11" stroke="#fff" stroke-width="2"/>',
  lead: '<rect x="9" y="5" width="3.2" height="30" rx="1.6" fill="#1E1E24"/><path d="M12 7h19l-4.5 6.5L31 20H12z" fill="#F0453A"/>',
  perform: '<rect x="6" y="22" width="7.5" height="12" rx="2" fill="#BFD3FF"/><rect x="16.25" y="14" width="7.5" height="20" rx="2" fill="#6E98FF"/><rect x="26.5" y="6" width="7.5" height="28" rx="2" fill="#2F6BFF"/>',
  strategy: '<circle cx="20" cy="20" r="14" fill="#F0453A"/><circle cx="20" cy="20" r="9" fill="#fff"/><circle cx="20" cy="20" r="4.6" fill="#F0453A"/>',
  hr: '<circle cx="27" cy="15" r="4.2" fill="#C4B5FD"/><path d="M20 33c.6-5.5 3.2-8.6 7-8.6s7.4 3.1 8 8.6z" fill="#C4B5FD"/><circle cx="15" cy="13" r="5.4" fill="#8B5CF6"/><path d="M5 33c0-6.5 4.2-10.6 10-10.6S25 26.5 25 33z" fill="#8B5CF6"/>',
  finance: '<rect x="9" y="27" width="22" height="6" fill="#D99500"/><ellipse cx="20" cy="33" rx="11" ry="3.5" fill="#D99500"/><ellipse cx="20" cy="27" rx="11" ry="3.5" fill="#FFC93C"/><rect x="9" y="19" width="22" height="7" fill="#D99500"/><ellipse cx="20" cy="19" rx="11" ry="3.5" fill="#FFC93C"/><rect x="9" y="11" width="22" height="7" fill="#D99500"/><ellipse cx="20" cy="11" rx="11" ry="3.5" fill="#FFD966"/>',
  data: '<circle cx="20" cy="20" r="14" fill="#2F6BFF"/><path d="M20 20V6a14 14 0 0 1 14 14z" fill="#FF8A1F"/>',
  ai: '<path d="M18 6c1.6 8.4 6.4 13.4 15 15-8.6 1.6-13.4 6.6-15 15-1.6-8.4-6.4-13.4-15-15 8.6-1.6 13.4-6.6 15-15z" fill="#5B4BFF"/><path d="M31 4c.6 2.6 2 4 4.6 4.6-2.6.6-4 2-4.6 4.6-.6-2.6-2-4-4.6-4.6 2.6-.6 4-2 4.6-4.6z" fill="#A99BFF"/>',
  pm: '<rect x="5" y="7" width="8.5" height="24" rx="2" fill="#2F6BFF"/><rect x="15.75" y="7" width="8.5" height="15" rx="2" fill="#FFC93C"/><rect x="26.5" y="7" width="8.5" height="19" rx="2" fill="#FF6B9A"/>',
  design: '<circle cx="13" cy="13" r="7.5" fill="#FF5C5C"/><path d="M28 6l8 14H20z" fill="#FFC93C"/><rect x="16" y="22" width="13" height="13" rx="2.5" fill="#2F6BFF"/>',
  marketing: '<path d="M7 15h7l15-8v26l-15-8H7z" fill="#FF5C8A"/><rect x="10" y="24" width="5.5" height="10" rx="2" fill="#C2185B"/><path d="M33 16c2 2 2 6 0 8" stroke="#FF5C8A" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
  cs: '<path d="M6 10a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H17l-7 6v-6a4 4 0 0 1-4-4z" fill="#14B8A6"/><circle cx="13.5" cy="16.5" r="2" fill="#fff"/><circle cx="20" cy="16.5" r="2" fill="#fff"/><circle cx="26.5" cy="16.5" r="2" fill="#fff"/>',
  scm: '<path d="M20 5l14 7.5-14 7.5-14-7.5z" fill="#F4B26A"/><path d="M6 12.5l14 7.5V36L6 28.5z" fill="#D9822B"/><path d="M34 12.5L20 20v16l14-7.5z" fill="#B8651B"/>',
  journalism: '<rect x="5" y="9" width="30" height="22" rx="6" fill="#FF3B30"/><path d="M17 14.5v11l9.5-5.5z" fill="#fff"/>',
  edu: '<path d="M20 7l16 8-16 8-16-8z" fill="#1F3A8A"/><path d="M11 19.5V27c3.5 3.5 14.5 3.5 18 0v-7.5L20 24z" fill="#3B5BDB"/><path d="M34 16v10" stroke="#1F3A8A" stroke-width="2.2" stroke-linecap="round"/>',
  health: '<path d="M20 34S5 25.5 5 15a7.5 7.5 0 0 1 15-2.5A7.5 7.5 0 0 1 35 15c0 10.5-15 19-15 19z" fill="#FF4D6D"/><path d="M20 15v9M15.5 19.5h9" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>',
  plus: '<rect x="5" y="5" width="30" height="30" rx="8" fill="#17171A"/><path d="M20 13v14M13 20h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
};
const FAM_COLOR = { lang: '#0EA5E9', law: '#7C5CFF', it: '#2563EB', industry: '#F59E0B', culture: '#EC4899', etc: '#64748B', problem: '#FF8A1F', collab: '#2F6BFF', work: '#17B26A', self: '#2FAE5E', writing: '#6E4BFF', lead: '#F0453A', perform: '#2F6BFF', strategy: '#E5483D', hr: '#8B5CF6', finance: '#D99500', data: '#2F6BFF', ai: '#5B4BFF', pm: '#2F6BFF', design: '#FF5C5C', marketing: '#FF4F86', cs: '#14B8A6', scm: '#D9822B', journalism: '#FF3B30', edu: '#1F3A8A', health: '#FF4D6D' };
/* 커리어 아이콘 = 사원증 배지(사람 + 목걸이 줄). 스킬 아이콘(자유로운 모양)과 달리 모양은 모두 같고, 색만 그 커리어의 주력 스킬 군집 색 */
/* 커리어 깃발 색 — 직무군(커리어 목록 위 필터)마다 서로 다른 색 */
const CAREER_C = { lead: '#EF4444', perform: '#2563EB', strategy: '#0D9488', hr: '#8B5CF6', finance: '#D97706', data: '#0284C7', ai: '#4F46E5', pm: '#EA580C', design: '#DB2777', marketing: '#C026D3', cs: '#059669', scm: '#92400E', journalism: '#475569', edu: '#1E3A8A', health: '#65A30D', writing: '#9F1239' };
/* 커리어 기호 = 실제 갤럭시(skill-galaxy-v2 ICON.career)와 같은 산 + 깃발(뒤 산은 옅게, 오른쪽 면은 그늘) — 24칸 기준, fg = 색. V5 4차: 깃발만 있던 커리어 아이콘을 앱 전체에서 이것으로 바꿈(사용자 지정) */
const CR_G = fg => `<path fill="${fg}" opacity=".45" d="M11.2 20.6 16.9 12.4 22.2 20.6z"/><path fill="${fg}" d="M1.8 20.6 9.4 9l7.7 11.6z"/><path fill="#000" opacity=".17" d="M9.4 9l7.7 11.6h-6.3z"/><rect fill="${fg}" x="8.85" y="2.5" width="1.25" height="7" rx=".62"/><path fill="${fg}" d="M10 2.8 15.1 4.8 10 6.8z"/><path fill="#000" opacity=".17" d="M10 4.8h5.1L10 6.8z"/>`;
const CI = (g, s = 40) => `<svg class="fi ci" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${CR_G(DOMC.career)}</svg>`;   // 74차: 직무군과 상관없이 모두 같은 블루 · V5 4차: 깃발 → 산 + 깃발(CR_G)
/* 36차: 광원 효과를 한 번 더 줄임(사용자 지시) — 광택 14→6% · 하이라이트 35→15% · 위쪽 밝기 흰색 14→6% 섞기(35차: 38→14 · 80→35 · 32→14)
   34차: 스킬 아이콘 입체(아티팩트 시안 버전 5 수준) — 층마다: 두께(아래로 0.9 내린 한 단계 진한 면) → 몸통(위가 밝은 그라데이션) → 빛(왼쪽 위 광택 · 윗선 하이라이트).
   위에 놓인 조각·흰 무늬는 거의 안 보이는 그림자(불투명도 14%, 번짐 0.4, 오른쪽 아래). 바닥 그림자·번짐 없음. 18px 이하는 가는 하이라이트 선을 뺀 작은 크기용.
   데이터·리더십·AI는 시안에서 손으로 그린 그대로, 그 밖은 평면 아이콘(FAM_IC)을 읽어 같은 규칙으로 바꾼다. 그라데이션·필터는 문서에 한 번만 두고 모든 아이콘이 함께 씀 */
const hexRGB = c => { c = c.replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16)); };
const mixc = (c, to, t) => '#' + hexRGB(c).map(v => Math.round(v + ((to === 'w' ? 255 : 0) - v) * t).toString(16).padStart(2, '0')).join('');
const DX = { el: null, ids: new Set(), cache: {} };
function dxDef(id, html) {   // 문서에 한 번만 넣는 공용 정의(그라데이션·필터)
  if (DX.ids.has(id)) return; DX.ids.add(id);
  if (!DX.el) { document.body.insertAdjacentHTML('afterbegin', '<svg id="dxDefs" width="0" height="0" style="position:absolute;overflow:hidden" aria-hidden="true" focusable="false"><defs></defs></svg>'); DX.el = document.querySelector('#dxDefs defs'); }
  DX.el.insertAdjacentHTML('beforeend', html);
}
function dxBase() {
  dxDef('dxh', '<linearGradient id="dxh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".15"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>');
  dxDef('dxg', '<radialGradient id="dxg" cx=".3" cy=".2" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>');
  dxDef('dxs', '<filter id="dxs" filterUnits="userSpaceOnUse" x="-4" y="-4" width="48" height="48"><feDropShadow dx=".3" dy=".5" stdDeviation=".4" flood-color="#0B1030" flood-opacity=".14"/></filter>');
}
const dxGrad = c => { const id = 'dg' + c.slice(1).toLowerCase(); dxDef(id, `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mixc(c, 'w', .06)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mixc(c, 'k', .1)}"/></linearGradient>`); return id; };
const isWhite = c => !c || c === 'none' || /^#f{3}(f{3})?$/i.test(c);
/* 37차: 접힘 방지 — 조각이 겹친 자리에서 광택·윗선·그림자가 생기면 접힌 종이처럼 보여서(확성기 손잡이 등):
   ① 몸통 뒤에 붙는 조각(확성기 손잡이·학사모 몸체)은 몸통 뒤로 보냄(DX_BEHIND)
   ② 다른 조각에 걸쳐 겹치는 조각은 광택·윗선·그림자 없이 두께와 색 단계만
   ③ 옅은 그림자는 다른 조각 안에 완전히 올라앉은 것(흰 무늬·안쪽 원 등)에만 — 따로 떨어진 조각 밑에는 그림자 없음 */
const DX_BEHIND = { marketing: [1], edu: [1] };
function dxGeneric(g, sm) {   // 평면 아이콘 → 입체: 요소마다 두께 · 몸통 · 빛
  const NS = 'http://www.w3.org/2000/svg', doc = new DOMParser().parseFromString(`<svg xmlns="${NS}">${FAM_IC[g] || FAM_IC.plus}</svg>`, 'image/svg+xml');
  const ser = el => new XMLSerializer().serializeToString(el).replace(/ xmlns="[^"]*"/g, '');
  const els = [...doc.documentElement.children], back = DX_BEHIND[g] || [];
  const host = document.getElementById('dxDefs'), tmp = document.createElementNS(NS, 'g'); host.appendChild(tmp);   // 겹침을 재려고 안 보이는 판에 잠깐 그림
  const box = els.map(el => { const n = tmp.appendChild(document.importNode(el, true)), r = n.getBBox(); return { x: r.x, y: r.y, r: r.x + r.width, b: r.y + r.height }; }); tmp.remove();
  const meets = (a, c) => a.x < c.r && a.r > c.x && a.y < c.b && a.b > c.y, inside = (a, c) => a.x >= c.x - .5 && a.r <= c.r + .5 && a.y >= c.y - .5 && a.b <= c.b + .5;
  const order = [...back, ...els.map((_, i) => i).filter(i => !back.includes(i))], drawn = [];
  let out = '';
  order.forEach(i => {
    const el = els[i], f = el.getAttribute('fill'), st = el.getAttribute('stroke'), col = isWhite(f) ? null : f, scol = isWhite(st) ? null : st;
    const under = drawn.filter(j => meets(box[i], box[j])), onTop = under.some(j => inside(box[i], box[j])), plain = back.includes(i) || (under.length && !onTop);
    const wrap = html => onTop ? `<g filter="url(#dxs)">${html}</g>` : html;
    if (!col && !scol) { out += wrap(ser(el)); return; }   // 흰 글자·무늬
    if (!col && drawn.length) { out += ser(el); return; }  // 몸통 위에 그은 색 선(잎맥 등)은 무늬로 봄
    const t = el.cloneNode(); t.setAttribute('transform', 'translate(0 .9)'); if (col) t.setAttribute('fill', mixc(col, 'k', .2)); if (scol) t.setAttribute('stroke', mixc(scol, 'k', .2));
    let html = ser(t);
    if (col) {
      const bd = el.cloneNode(); bd.setAttribute('fill', `url(#${dxGrad(col)})`); html += ser(bd);
      if (!plain) {
        const gl = el.cloneNode(); gl.setAttribute('fill', 'url(#dxg)'); gl.removeAttribute('fill-opacity'); gl.removeAttribute('stroke'); html += ser(gl);
        if (!sm) { const h = el.cloneNode(); h.setAttribute('fill', 'none'); h.removeAttribute('fill-opacity'); h.setAttribute('stroke', 'url(#dxh)'); h.setAttribute('stroke-width', '.8'); h.setAttribute('stroke-linejoin', 'round'); html += ser(h); }
      }
      if (!back.includes(i)) drawn.push(i);
    } else html += ser(el);
    out += wrap(html);
  });
  return out;
}
/* 데이터·리더십·AI — 시안 그대로(id 앞에 dx-분야-) */
const DX_PIE = 'M19 20L32 20A13 13 0 1 1 19 7Z', DX_SLICE = 'M20.8 18.2V5.2A13 13 0 0 1 33.8 18.2Z';
const DX_FLAG = 'M13.2 8C16.8 6.6 20.6 9.4 24.6 8C27.2 7.1 29.4 7.2 32.4 8L28 14.2L32.4 20.4C29.4 19.6 27.2 19.5 24.6 20.4C20.6 21.8 16.8 19 13.2 20.4Z';
const DX_STAR = 'M18 5.5C19.5 13.3 24.2 18.5 32 20C24.2 21.5 19.5 26.7 18 34.5C16.5 26.7 11.8 21.5 4 20C11.8 18.5 16.5 13.3 18 5.5Z';
const DX_SMALL = 'M31.5 4.2C32 7 33.3 8.4 36.3 9C33.3 9.6 32 11 31.5 13.8C31 11 29.7 9.6 26.7 9C29.7 8.4 31 7 31.5 4.2Z';
const dxStarPts = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 180 * (-90 + 36 * i), d = i % 2 ? r : R; return `${(cx + d * Math.cos(a)).toFixed(2)},${(cy + d * Math.sin(a)).toFixed(2)}`; }).join(' ');
const dxDrop = (id, dx, dy, sd, col, op) => `<filter id="${id}" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="${dx}" dy="${dy}" stdDeviation="${sd}" flood-color="${col}" flood-opacity="${op}"/></filter>`;
const DX_HAND = {
  data: { defs: p => `<linearGradient id="${p}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E76FF"/><stop offset=".55" stop-color="#2F6BFF"/><stop offset="1" stop-color="#1D4ED8"/></linearGradient><linearGradient id="${p}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9637"/><stop offset=".55" stop-color="#FF8A1F"/><stop offset="1" stop-color="#EC6800"/></linearGradient><linearGradient id="${p}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".15"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="${p}g" cx=".3" cy=".2" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>${dxDrop(p + 'd', .3, .6, .5, '#0A2470', .14)}`,
    body: (p, sm) => `<path d="${DX_PIE}" transform="translate(0 .9)" fill="#2456E0"/><path d="${DX_PIE}" fill="url(#${p}b)"/><path d="${DX_PIE}" fill="url(#${p}g)"/>${sm ? '' : `<path d="M32 20A13 13 0 1 1 19 7" fill="none" stroke="url(#${p}h)" stroke-width=".9" stroke-linecap="round"/>`}<g filter="url(#${p}d)"><path d="${DX_SLICE}" transform="translate(0 .9)" fill="#E2700F"/><path d="${DX_SLICE}" fill="url(#${p}s)"/></g>${sm ? '' : `<path d="M20.8 5.2A13 13 0 0 1 33.8 18.2" fill="none" stroke="url(#${p}h)" stroke-width=".9" stroke-linecap="round"/>`}` },
  lead: { defs: p => `<linearGradient id="${p}pole" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3C3C46"/><stop offset=".4" stop-color="#2C2C35"/><stop offset=".75" stop-color="#16161B"/><stop offset="1" stop-color="#3C3C47"/></linearGradient><radialGradient id="${p}knob" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#F3C14E"/><stop offset=".45" stop-color="#F0B535"/><stop offset="1" stop-color="#B57605"/></radialGradient><linearGradient id="${p}flag" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F24E42"/><stop offset=".3" stop-color="#F0453A"/><stop offset=".52" stop-color="#C8271E"/><stop offset=".72" stop-color="#F75A4B"/><stop offset="1" stop-color="#DA362B"/></linearGradient><linearGradient id="${p}fv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".04"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5A0A05" stop-opacity=".16"/></linearGradient><linearGradient id="${p}base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#60606C"/><stop offset="1" stop-color="#1E1E25"/></linearGradient>${dxDrop(p + 'fs', .4, .6, .5, '#5C0A04', .12)}${dxDrop(p + 'ss', .2, .4, .3, '#7A0E07', .2)}`,
    body: (p, sm) => `<ellipse cx="11.6" cy="34" rx="5.2" ry="1.9" fill="url(#${p}base)"/><ellipse cx="11.6" cy="33.3" rx="4.6" ry="1.4" fill="#787884"/><rect x="10" y="6.5" width="3.2" height="27" rx="1.6" fill="url(#${p}pole)"/>${sm ? '' : '<rect x="10.7" y="8" width=".7" height="24" rx=".35" fill="#fff" opacity=".06"/>'}<circle cx="11.6" cy="5.6" r="2.3" fill="url(#${p}knob)"/><circle cx="10.9" cy="4.9" r=".6" fill="#fff" opacity=".2"/><g filter="url(#${p}fs)"><path d="${DX_FLAG}" fill="url(#${p}flag)"/></g><path d="${DX_FLAG}" fill="url(#${p}fv)"/>${sm ? '' : '<path d="M13.2 8C16.8 6.6 20.6 9.4 24.6 8C27.2 7.1 29.4 7.2 32.4 8" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width=".7" stroke-linecap="round"/>'}<polygon points="${dxStarPts(20.6, 14.4, 3.3, 1.4)}" fill="#FFF7F2" stroke="#FFF7F2" stroke-width=".5" stroke-linejoin="round" filter="url(#${p}ss)"/>` },
  ai: { defs: p => `<linearGradient id="${p}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6A5BFF"/><stop offset=".5" stop-color="#5B4BFF"/><stop offset="1" stop-color="#3322CC"/></linearGradient><linearGradient id="${p}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C0B6FF"/><stop offset="1" stop-color="#A99BFF"/></linearGradient><linearGradient id="${p}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="${p}k"><path d="${DX_STAR}"/></clipPath><clipPath id="${p}k2"><path d="${DX_SMALL}"/></clipPath>${dxDrop(p + 'd2', .3, .5, .4, '#24168F', .14)}`,
    body: (p, sm) => `<path d="${DX_STAR}" transform="translate(0 .8)" fill="#4232E6"/><path d="${DX_STAR}" fill="url(#${p}a)"/><g clip-path="url(#${p}k)"><path d="M18 20H0V0H18Z" fill="#fff" opacity=".06"/><path d="M18 20V0H40V20Z" fill="#fff" opacity=".02"/><path d="M18 20H40V40H18Z" fill="#12086B" opacity=".14"/><path d="M18 20V40H0V20Z" fill="#12086B" opacity=".08"/></g>${sm ? '' : `<path d="${DX_STAR}" fill="none" stroke="url(#${p}h)" stroke-width=".8"/>`}<g filter="url(#${p}d2)"><path d="${DX_SMALL}" fill="url(#${p}b)"/></g><g clip-path="url(#${p}k2)"><path d="M31.5 9H20V0H31.5Z" fill="#fff" opacity=".1"/><path d="M31.5 9H40V20H31.5Z" fill="#3A2ACF" opacity=".12"/></g>` },
};
function dxIcon(g, sm) {
  const key = `${g}|${sm ? 1 : 0}`; if (DX.cache[key]) return DX.cache[key];
  dxBase(); const h = DX_HAND[g];
  if (h) { const p = `dx-${g}-`; dxDef(p, h.defs(p)); return (DX.cache[key] = h.body(p, sm)); }
  return (DX.cache[key] = dxGeneric(FAM_IC[g] ? g : 'plus', sm));
}
const CIM = (s = 22) => `<svg class="fi cim" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" style="color:${DOMC.career}">${CR_G('currentColor')}</svg>`;
const FI = (g, s = 40) => `<svg class="fi" width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true">${dxIcon(g, s <= 18)}</svg>`;
/* ---------- 32차: 스킬별 선 아이콘(24×24 SVG 94종) + 색 + 영문명 — 사용자 요청으로 화면에서는 이전 분야 아이콘(FI)으로 원복, 데이터만 남겨 둠 ----------
   참고: hu.dev.hunet.com/skills (옅은 색 둥근 사각 칸 안에 같은 색 선 아이콘, 한글명 + 영문명). 색은 12색 팔레트를 스킬 순서로 고르게 나눔 */
const GL = {
  steps: '<path d="M3 20h5v-5h5v-5h5V5h3"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>', pen: '<path d="m12 19 7-7 3 3-7 7z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18z"/><circle cx="11" cy="11" r="2"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.2h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>', apps: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  sort: '<path d="M4 6h16M4 12h11M4 18h6"/><path d="m17 15 3 3-3 3" transform="translate(0 -3)"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M8.5 14h.01M12 14h.01M15.5 14h.01"/>', book: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M5 18a2 2 0 0 1 2-2h12"/>',
  pulse: '<path d="M20.5 8.5A4.5 4.5 0 0 0 12 6a4.5 4.5 0 0 0-8.5 2.5C3.5 14 12 20 12 20s8.5-6 8.5-11.5z"/><path d="M7 12h2.5l1.5-2.5 2 5 1.5-2.5H17"/>', route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>', file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  lines: '<path d="M4 6h16M4 10h16M4 14h10M4 18h7"/>', present: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M7 12l3-3 2 2 4-4"/>',
  feather: '<path d="M4 20 15 9"/><path d="M20 4c-6 0-11 4-11 10v1h1c6 0 10-5 10-11z"/>', compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  chats: '<path d="M3 4h12v8H7l-4 3z"/><path d="M9 15h8l4 3v-9h-3"/>', fire: '<path d="M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.6-2.6 1.5-3.5.3 1.5 1 2.3 2 2.5-.5-2.5 0-5 .5-7.5z"/><path d="M6 14a6 6 0 0 0 12 0"/>',
  shield: '<path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/>', share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.3 11 15.7 7M8.3 13l7.4 4"/>',
  bars: '<path d="M4 20h16M7 16v-5M12 16V7M17 16v-8"/>', check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  clipcheck: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9z"/><path d="m9 13 2 2 4-4"/>', tree: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10a6 6 0 0 1-6 6H6"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>', pie: '<path d="M12 3v9h9A9 9 0 1 1 12 3z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', gauge: '<path d="M4 16a8 8 0 1 1 16 0"/><path d="m12 16 4-5"/><circle cx="12" cy="16" r="1.5"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>', idcard: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17a3.5 3.5 0 0 1 7 0M15 10h3M15 14h3"/>',
  door: '<path d="M14 4h5v16h-5M10 8l4 4-4 4M14 12H3"/>', cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
  scale: '<path d="M12 4v16M7 20h10M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z"/>', home: '<path d="M4 21V9l8-6 8 6v12"/><path d="M9 21v-6h6v6"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>', coins: '<ellipse cx="9" cy="7" rx="5" ry="2.5"/><path d="M4 7v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7"/><path d="M10 15.5c.6.6 2 1 4 1 2.8 0 5-1.1 5-2.5V10c0-1.4-2.2-2.5-5-2.5"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>', cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01"/>', db: '<ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>', linechart: '<path d="M4 4v16h16"/><path d="m7 14 4-4 3 3 5-6"/>',
  nodes: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><path d="M7 6.8 10.3 11M7 17.2l3.3-4.2M14 12h3"/>', server: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01M12 10v4"/>',
  donut: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 4v4.5M15.5 12H20"/>', spark: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>', gpt: '<path d="M4 5h16v11H9l-5 4z"/><path d="M12 7.5l.9 1.6 1.6.9-1.6.9-.9 1.6-.9-1.6-1.6-.9 1.6-.9z"/>',
  term: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M12 15h5"/>', kanban: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16M5.5 8h1.5M11 8h2M17 8h1.5M11 12h2"/>',
  cycle: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>', listcheck: '<path d="m4 7 2 2 3-3M4 15l2 2 3-3M12 8h8M12 16h8"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>', map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  usersearch: '<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 9.5-5.8"/><circle cx="17" cy="16" r="3"/><path d="m19.2 18.2 2.3 2.3"/>', layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  brush: '<path d="M14 4l6 6-8.5 8.5a3 3 0 0 1-2 .9L5 20l.6-4.5a3 3 0 0 1 .9-2z"/><path d="m12.5 5.5 6 6"/>', play: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
  comps: '<path d="m12 2 4 4-4 4-4-4zM6 8l4 4-4 4-4-4zM18 8l4 4-4 4-4-4zM12 14l4 4-4 4-4-4z"/>', funnel: '<path d="M3 4h18l-7 8v7l-4 2v-9z"/>',
  heart: '<path d="M20.5 8.5A4.5 4.5 0 0 0 12 6a4.5 4.5 0 0 0-8.5 2.5C3.5 14 12 20 12 20s8.5-6 8.5-11.5z"/>', building: '<path d="M4 21V5l8-2v18M12 9h8v12M3 21h18M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>',
  rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15 6 12l1.5-4.5L16 3h5v5l-4.5 8.5L12 18z"/><circle cx="15" cy="9" r="1.5"/>', segments: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9l7.8 4.5M12 12 4.2 16.5"/>',
  mega: '<path d="M3 10v4h3l7 4V6L6 10z"/><path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11"/>', news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h4M7 16h4M14 12h3v4h-3z"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19a3 3 0 0 1-3 3h-2"/>', inbox: '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
  flow: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a3 3 0 0 0 3 3h6"/>', trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  box: '<path d="m12 3 9 5v8l-9 5-9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/>', cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/>',
  edit: '<path d="M4 20h16"/><path d="m14 4 4 4-9 9H5v-4z"/>', scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',
  type: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>', table: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9M13 13h4M13 17h4"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="m10.5 8 4 2-4 2z"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  steth: '<path d="M5 3v6a5 5 0 0 0 10 0V3"/><path d="M10 14v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>', activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
};
const SKX = {   // 스킬 → [아이콘, 영문명]
  '논리적 사고': ['steps', 'Logical Thinking'], '문제 정의': ['target', 'Problem Definition'], '가설 설정': ['flask', 'Hypothesis Setting'], '디자인 씽킹': ['pen', 'Design Thinking'], '아이디어 발상': ['bulb', 'Ideation'], '비판적 사고': ['search', 'Critical Thinking'],
  '비즈니스 커뮤니케이션': ['chat', 'Business Communication'], '회의 퍼실리테이션': ['users', 'Meeting Facilitation'], '협상': ['link', 'Negotiation'], '갈등 관리': ['bolt', 'Conflict Management'], '피드백': ['refresh', 'Feedback'], '협업 툴 활용': ['apps', 'Collaboration Tools'],
  '우선순위 관리': ['sort', 'Prioritization'], '시간 관리': ['clock', 'Time Management'], 'OKR 설정': ['flag', 'OKR Setting'], '업무 자동화': ['gear', 'Work Automation'], '일정 관리': ['cal', 'Schedule Management'],
  '학습 전략': ['book', 'Learning Strategy'], '스트레스 관리': ['pulse', 'Stress Management'], '커리어 설계': ['route', 'Career Planning'], '셀프 브랜딩': ['star', 'Self Branding'],
  '보고서 작성': ['file', 'Report Writing'], '기획서 작성': ['clip', 'Proposal Writing'], '비즈니스 이메일': ['mail', 'Business Email'], '핵심 요약': ['lines', 'Summarizing'], '발표 자료 작성': ['present', 'Presentation Design'], '스토리텔링': ['feather', 'Storytelling'],
  '코칭': ['compass', 'Coaching'], '1on1 미팅': ['chats', '1-on-1 Meetings'], '동기 부여': ['fire', 'Motivation'], '신뢰 구축': ['shield', 'Trust Building'], '위임': ['share', 'Delegation'],
  '성과 관리': ['bars', 'Performance Management'], '목표 합의': ['check', 'Goal Alignment'], '평가 면담': ['clipcheck', 'Performance Review'], '의사결정': ['tree', 'Decision Making'],
  '사업 기획': ['brief', 'Business Planning'], '경영 분석': ['pie', 'Business Analysis'], '시장 조사': ['globe', 'Market Research'], 'KPI 설계': ['gauge', 'KPI Design'], '예산 관리': ['wallet', 'Budget Management'],
  '채용 면접': ['idcard', 'Recruiting Interviews'], '온보딩 설계': ['door', 'Onboarding Design'], '교육 기획': ['cap', 'Training Planning'], '노무 관리': ['scale', 'Labor Relations'], '조직 문화': ['home', 'Organizational Culture'],
  '재무제표 분석': ['receipt', 'Financial Statement Analysis'], '원가 관리': ['coins', 'Cost Management'], '세무 기초': ['percent', 'Tax Basics'], '자금 관리': ['cash', 'Cash Management'], '재무 모델링': ['calc', 'Financial Modeling'],
  'SQL': ['db', 'SQL'], '파이썬 데이터 분석': ['code', 'Python Data Analysis'], '통계 분석': ['linechart', 'Statistical Analysis'], '머신러닝 기초': ['nodes', 'Machine Learning Basics'], '데이터 엔지니어링': ['server', 'Data Engineering'], '데이터 시각화': ['donut', 'Data Visualization'],
  '생성형 AI 업무 활용': ['spark', 'Generative AI at Work'], 'AI 서비스 기획': ['layers', 'AI Service Planning'], 'AI 윤리': ['eye', 'AI Ethics'], 'LLM 이해': ['chip', 'Understanding LLMs'], 'ChatGPT 활용': ['gpt', 'Using ChatGPT'], '프롬프트 엔지니어링': ['term', 'Prompt Engineering'],
  '프로젝트 관리': ['kanban', 'Project Management'], '애자일 스크럼': ['cycle', 'Agile Scrum'], '요구사항 정의': ['listcheck', 'Requirements Definition'], '리스크 관리': ['alert', 'Risk Management'], '로드맵 수립': ['map', 'Roadmap Planning'],
  'UX 리서치': ['usersearch', 'UX Research'], 'UI 디자인': ['layout', 'UI Design'], '브랜드 디자인': ['brush', 'Brand Design'], '모션 그래픽': ['play', 'Motion Graphics'], '디자인 시스템': ['comps', 'Design Systems'],
  '퍼포먼스 마케팅': ['funnel', 'Performance Marketing'], 'CRM 마케팅': ['heart', 'CRM Marketing'], 'B2B 영업': ['building', 'B2B Sales'], '그로스 해킹': ['rocket', 'Growth Hacking'], '시장 세분화': ['segments', 'Market Segmentation'], '광고 기획': ['mega', 'Ad Planning'], '콘텐츠 전략': ['news', 'Content Strategy'],
  '고객 응대': ['headset', 'Customer Service'], 'VOC 분석': ['inbox', 'VOC Analysis'], 'CS 프로세스 설계': ['flow', 'CS Process Design'],
  '수요 예측': ['trend', 'Demand Forecasting'], '재고 관리': ['box', 'Inventory Management'], '구매 협상': ['cart', 'Procurement Negotiation'],
  '콘텐츠 기획': ['edit', 'Content Planning'], '영상 편집': ['scissors', 'Video Editing'], '카피라이팅': ['type', 'Copywriting'],
  '교수 설계': ['table', 'Instructional Design'], '이러닝 콘텐츠 개발': ['monitor', 'E-learning Development'], '강의 스킬': ['mic', 'Teaching Skills'],
  '헬스케어 서비스 기획': ['steth', 'Healthcare Service Planning'], '의료 데이터 이해': ['activity', 'Medical Data Literacy'],
};
const SK_PAL = ['#D946EF', '#10B981', '#06B6D4', '#6366F1', '#0EA5E9', '#EAB308', '#EF4444', '#84CC16', '#8B5CF6', '#F97316', '#14B8A6', '#EC4899'];
const skColor = k => { const s = skillOf(k); if (s && s.col) return s.col; const i = SKBI.has(k) ? SKBI.get(k) : hash(k); return SK_PAL[(i * 5) % SK_PAL.length]; };   // 참고 스킬은 그 페이지 색, 기본 94개는 5칸씩 건너 이웃끼리 겹치지 않게   // 5칸씩 건너 이웃한 스킬끼리 색이 겹치지 않게
const skEn = k => (SKX[k] || [])[1] || (skillOf(k) || {}).en || '';
const skSvg = (k, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GL[(SKX[k] || [])[0] || (skillOf(k) || {}).gl] || GL.star}</svg>`;
const skIcon = (k, box = 48, s = 24, cls = '') => `<span class="ski ${cls}" style="--c:${skColor(k)};--b:${box}px">${skSvg(k, s)}</span>`;   // 옅은 색 둥근 사각 칸 + 같은 색 선 아이콘
const heartBtn = (key, on) => `<button class="hrt ${on ? 'on' : ''}" data-save="${esc(key)}" aria-label="저장">${I.heart}</button>`;
const priceR = f => f.pr.t === 'free' ? '<span class="pr free">무료</span>' : f.pr.t === 'mem' ? '<span class="pr mem">멤버십</span>' : f.pr.off ? `<span class="pr sale"><s>${f.pr.was.toLocaleString()}</s><em>${f.pr.off}%</em><span>${f.pr.now.toLocaleString()}<small>원</small></span></span>` : `<span class="pr">${f.pr.now.toLocaleString()}<small>원</small></span>`;   // 53차: 무료만 보통 굵기, 멤버십 · 가격은 굵게. 92차: 할인이면 위에 줄 그은 정상가, 아래 줄에 빨간 할인율 + 할인가래 가격
/* 2026-12-05(사용자 지정 · 정책서 콘텐츠 리스트 §4-5 · §7): 콘텐츠 카드 = 유형 5가지(과정 · 영상 · 아티클 · 카드뉴스 · 시리즈). 카드 칸 · 썸네일 16:9는 한 규격, 안쪽만 다름.
   공통 = 썸네일 오른쪽 위 유형 배지(한글). 과정 = 썸네일 그대로 · 총 학습시간 · 차시 · 평점(조건). 영상 = 가운데 재생 버튼 + 오른쪽 아래 길이 · N분.
   아티클 = 분야색 바탕 위 문서 한 장(대표 사진 + 본문 줄) · 약 N분 읽기 · 무료면 가격 글자 없음. 카드뉴스 = 분야색 바탕 위 세로 카드 세 장을 부채꼴로(첫 장 = 대표 이미지) · 총 N장 · 무료면 가격 글자 없음.
   시리즈 = 썸네일 뒤로 두 장이 겹쳐 보이는 묶음 + 왼쪽 아래 '총 N편' · N편 · 총 분량 · 학습자 수(가격 · 평점 없음) */
function durK(m) { return m < 60 ? `${m}분` : m % 60 ? `${Math.floor(m / 60)}시간 ${m % 60}분` : `${m / 60}시간`; }   // 시간 표기 = N분 · N시간 · N시간 M분(사용자 지정 2026-12-05 — 영어 h 쓰지 않음)
const TYPE_IC = {
  영상: ic('<path d="M7 5.5v13l11-6.5z"/>', 15),
  아티클: ic('<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4M9 12h6M9 15.5h6"/>', 15),
  카드뉴스: ic('<rect x="5" y="3.5" width="11" height="15" rx="2"/><path d="M19 6.5v12a2 2 0 0 1-2 2H9"/>', 15),
  시리즈: ic('<rect x="3.5" y="8" width="13" height="12" rx="2"/><path d="M7 5h11a2 2 0 0 1 2 2v9"/>', 15),
};
const catTint = c => FAM_COLOR[CAT_SK[c.cat]] || '#64748B';
function cardMedia(c, f) {   // 2026-12-05(사용자 지정): 썸네일 위 = 왼쪽 아래 분량 하나(12px · 700) — 영상 = 시간만, 아티클 = 문서 아이콘 + N분, 카드뉴스 = 카드 아이콘 + N장. 유형 배지 · 재생 버튼 · '총 N편' · 접힌 모서리 없음
  const tm = (t, i = '') => `<span class="ty-tm num">${i}${t}</span>`;
  if (f.type === '영상') return `<div class="media ty-vd">${thumb(c)}${tm(`${f.mins}분`, TYPE_IC.영상)}</div>`;   // 2026-12-05: '10:00' → 재생 아이콘 + N분(카드 아래 시간과 같은 표기)
  if (f.type === '아티클') return `<div class="media ty-ar">${thumb(c)}${tm(`${f.mins}분`, TYPE_IC.아티클)}</div>`;
  if (f.type === '시리즈') return `<div class="media ty-sr"><span class="sr-l2" aria-hidden="true"></span><span class="sr-l1" aria-hidden="true"></span>${thumb(c)}</div>`;
  return `<div class="media">${thumb(c)}</div>`;
}
/* 카드뉴스 카드(사용자 지정 2026-12-05): 콘텐츠 카드 틀을 깨고 정사각 표지 한 장이 '썸네일 + 강의명' 높이를 모두 채움(강의명은 표지 글자로 읽음 · 따로 안 씀) + 오른쪽으로 넘겨지는 카드 두 장(시리즈 겹침과 같은 톤).
   아래 정보 줄 · 가격 · 카드 전체 높이는 다른 카드와 같음. 표지 = 사용자가 준 휴넷CEO 카드뉴스 표지 6장(img/cardnews/cn1~6.jpg)을 돌려 씀 */
const CN_COVER = [['cn1', '혁신은 혼돈의 모서리에서 탄생한다'], ['cn2', '노인을 위한 나라는 있다'], ['cn3', '조직의 뇌가 비어간다'], ['cn4', '일할 사람이 줄어드는 시대, 정서적 연봉이 인재를 잡는다'], ['cn5', '임팩트 투자로 세상을 바꾼 건축가, 프란시스 케레'], ['cn6', '인구 정책의 전환, 일본의 30년 실험에서 배운다'],
  ['cn7', '몽테뉴가 전하는 ‘가벼운 삶의 즐거움’'], ['cn8', '알고리즘이 만든 단절된 세상, 필터버블'], ['cn9', '직장인 카프카의 성공, 자아실현과 경영의 역할'], ['cn10', '스스로 판단하고 결정한다: 인간을 닮은 뉴로모픽과 엣지 컴퓨팅'], ['cn11', '인류, 프레임 밖으로 나서다: 현실과 가상의 연결'], ['cn12', '미국 에너지 인프라 혁신, 한국의 골드러시가 될 수 있을까?'],
  ['cn13', '‘바이오 커스터마이징’ 시대를 가져올 합성생물학', 11], ['cn14', '실행의 혁명: 100명을 이기는 1명의 조직'], ['cn15', '기술보다 늦은 문화, AI 생산성이 오르지 않는 이유'], ['cn16', '그럴듯한 성과로 회사를 망친다: 워크슬롭'], ['cn17', '니얼 퍼거슨 《광장과 타워》, 어떤 질서를 선택할 것인가?'], ['cn18', '중국판 마키아벨리즘, 파격의 구국론 《후흑학》']];   // 사용자가 준 휴넷CEO 카드뉴스 표지 18장(2026-12-05) — 장수는 표지 목록 값(대부분 12장)
const cnCover = cd => { const L = CN_LIST || (CN_LIST = ALL.filter(x => x.type === '카드뉴스').map(x => x.cd)), i = L.indexOf(cd); return CN_COVER[(i < 0 ? hash(cd) : i) % CN_COVER.length]; };
let CN_LIST = null;
/* 아티클 카드(사용자 지정 2026-12-05): 사용자가 준 휴넷CEO 아티클 목록의 대표 이미지 9장(img/article/ar1~9.jpg, 16:9) · 제목 · 분류 · 읽는 시간을 아티클 카드에 차례로 돌려 씀 */
const AR_COVER = [['ar1', '핵심 광물 전쟁 2막, 자원보다 가치사슬을 잡아라', '트렌드', 14], ['ar2', '세상의 끝에서 미래를 발견하다: 반복되는 종말론과 인간의 혁신', '혁신', 13], ['ar3', 'AI 네이티브 기업, 90일 실험으로 시작하라', '혁신', 14],
  ['ar4', '도쿄, 브랜드의 미래② 합리적인 가격으로 세계를 얻을 수 있을까', '트렌드', 13], ['ar5', '도쿄, 브랜드의 미래① 럭셔리로 진화한다: 오니츠카 타이거', '트렌드', 12], ['ar6', '[양면독서] 인간의 일은 어디로 가는가?', '리더십', 16],
  ['ar7', '[비욘드 시네마: 라스트 사무라이] 칼을 넘겨받은 사람', '인문', 10], ['ar8', '1,700만 베이비부머 리포트: 새 시장을 여는 세 가지 얼굴', '트렌드', 18], ['ar9', '100년 프로젝트의 비밀: 가우디가 남긴 유산', '인문', 13]];
let AR_LIST = null;
const arCover = cd => { const L = AR_LIST || (AR_LIST = ALL.filter(x => x.type === '아티클').map(x => x.cd)), i = L.indexOf(cd); return AR_COVER[(i < 0 ? hash(cd) : i) % AR_COVER.length]; };
function cardMeta(f) {
  const rt = f.showRate ? `<span class="mt-rt"><i></i><span class="star">${I.star}</span>${f.rate}</span>` : '';
  if (f.type === '영상') return `${TYPE_IC.영상}${f.mins}분`;
  if (f.type === '아티클') return `${TYPE_IC.아티클}약 ${f.mins}분`;
  if (f.type === '카드뉴스') return `${TYPE_IC.카드뉴스}총 ${f.slides}장`;
  if (f.type === '시리즈') return `${TYPE_IC.시리즈}${f.chap}편<b class="ms">·</b>총 ${f.dur}`;
  return `${TYPE_IC.영상}${f.durS}<span class="mt-ch"><b class="ms">·</b>${f.chap}차시</span>${rt}`;
}
const cardPrice = f => { const rd = f.type === '아티클' || f.type === '카드뉴스', mem = S.auth && mbMem();   // 정책서 §7: 시리즈 = 가격 없음 · 아티클 · 카드뉴스 무료 = 글자 없음 · 멤버십 전용 = 비멤버에게 '멤버십 전용', 멤버십 회원에게 영상 · 과정 '멤버십', 아티클 · 카드뉴스는 글자 없음
  if (f.type === '시리즈' || (rd && f.pr.t === 'free')) return '';
  if (f.pr.t === 'mem') return mem ? (rd ? '' : '<span class="pr mem">멤버십</span>') : '<span class="pr mem">멤버십 전용</span>';
  return priceR(f); };   // 정책서 §7-1: 아티클 · 카드뉴스 무료는 글자 없음, 시리즈는 가격 없음
const card = (c, opt = {}) => { let f = info(c.cd);
  if (f.type === '아티클') { const [im, ttl, cat, mins] = arCover(c.cd); c = { ...c, title: ttl, img: `img/article/${im}.jpg`, cat2: cat, cp: '휴넷CEO' }; f = { ...f, mins }; }
  if (f.type === '카드뉴스') { const [im, ttl, sl = 12] = cnCover(c.cd); f = { ...f, slides: sl }; return `<article class="card ty-카드뉴스 cn-card ${opt.on ? 'on' : ''}" data-go="c/${c.cd}" aria-label="${esc(ttl)}">
  <div class="cn-sq"><span class="cn-c n2" aria-hidden="true"></span><span class="cn-c n1" aria-hidden="true"></span><span class="cn-c f"><img src="img/cardnews/${im}.jpg" alt="${esc(ttl)}" loading="lazy" decoding="async"><span class="ty-tm num">${TYPE_IC.카드뉴스}${f.slides}장</span></span></div>
  <div class="cb"><div class="cf"><span class="mt">${cardMeta(f)}</span>${opt.right !== undefined ? opt.right : cardPrice(f)}</div>${opt.prog !== undefined ? `<div class="pg"><span class="prog"><i style="width:${opt.prog}%"></i></span>${opt.prog}%</div>` : ''}</div>
</article>`; }
  return `<article class="card ty-${f.type} ${opt.on ? 'on' : ''} ${opt.rank ? 'has-rk' : ''}" data-go="c/${c.cd}">
  ${cardMedia(c, f)}${opt.prog !== undefined && opt.progTop ? `<div class="pg pg-t"><span class="prog"><i style="width:${opt.prog}%"></i></span>${opt.prog}%</div>` : ''}
  <div class="cb">${opt.rank ? `<span class="rk" aria-label="${opt.rank}위">${opt.rank}</span>` : ''}<div class="ct"><h3>${esc(c.title)}</h3></div><p class="sub">${opt.sub || (f.type === '시리즈' ? esc(c.cat) : `${esc(c.cat2)} · ${esc(c.cp)}`)}</p>
  <div class="cf"><span class="mt">${cardMeta(f)}</span>${opt.right !== undefined ? opt.right : cardPrice(f)}</div>
  ${opt.prog !== undefined && !opt.progTop ? `<div class="pg"><span class="prog"><i style="width:${opt.prog}%"></i></span>${opt.prog}%</div>` : ''}</div>
</article>`; };
const iconCard = ({ go, g, ico, tc, title, sub, left = '', right = '', foot = '', save = '', on = false, cls = '' }) => `<article class="card ic-card ${cls} ${on ? 'on' : ''}" ${go ? `data-go="${go}"` : ''}>
  <div class="media icon ${ico && !tc ? '' : 'tint'}" ${ico && !tc ? '' : `style="--c:${ico ? tc : FAM_COLOR[g] || '#6B7280'}"`}>${ico || FI(g)}</div>
  <div class="cb"><div class="ct"><h3>${title}</h3>${save}</div><p class="sub two">${sub}</p>${foot ? `<div class="cf sk-row">${foot}</div>` : left || right ? `<div class="cf"><span class="mt">${left}</span>${right}</div>` : ''}</div>
</article>`;
/* 스킬 기본 카드(2026-12-03 사용자 지정 — 「HU 검색 결과 개선안」 B안 가로 레일 스킬 카드를 스킬 카드의 기본으로): 분야 아이콘(갈래 색을 옅게 깐 48칸) · 스킬명 · 콘텐츠 수 · 얻는 포인트.
   스킬 목록 · 검색 결과(전체 = 가로 레일, 스킬 탭 = 격자) 등 스킬을 카드로 보여 주는 곳은 모두 이것을 쓴다. card 클래스 + data-go는 그대로라 정보 패널 · 상세 이동도 같다 */
const skillCard = (s, on) => `<article class="card skc${on ? ' on' : ''}" data-go="skills/${encodeURIComponent(s.k)}" style="--c:${FAM_COLOR[s.g] || '#6B7280'}"><span class="skc-ic">${FI(s.g, 28)}</span><b title="${esc(s.k)}">${esc(s.k)}</b><span class="skc-n">콘텐츠 ${countFor(s.k).toLocaleString()}개</span><span class="skc-pt">+${hash(s.k) % 30 + 8}<small>pt</small></span></article>`;
const skillRail = list => `<div class="rail"><div class="rail-track skc-r">${list.map(x => skillCard(x)).join('')}</div></div>`;   // B안: 한 줄 가로 레일(좌우 넘김)
/* 32차: 커리어 카드 — 제목 아래 한 줄은 직군 · 보유자, 맨 아래 줄은 연관 스킬(스킬 아이콘 + 이름, 12px, 그 스킬 갈래 색을 옅게). 줄 처음부터 인라인으로 이어지고 넘치면 다음 줄 */
const skTag = k => { const s = skillOf(k), g = s ? s.g : 'plus'; return `<span class="sk-tag" style="--c:${FAM_COLOR[g] || '#6B7280'}">${FI(g, 14)}${esc(k)}</span>`; };   // 스킬 목록과 같은 분야 아이콘·색
const crColor = g => CAREER_C[g] || FAM_COLOR[g] || '#17171A';   // 커리어 깃발 색(54차: 썸네일 바탕은 원래 회색 단색으로 되돌림 — iconCard의 tc를 넘기면 다시 색 바탕)
/* 커리어 기본 카드(2026-12-03 사용자 지정 — 「HU 검색 결과 개선안」 B안 커리어 카드): 커리어 아이콘(옅은 파랑 48칸) · 커리어명 · 직군 · 보유자 · 필요 스킬 태그 한 줄.
   태그는 카드 폭에 들어가는 만큼만 보이고 나머지는 '+N'(crcFit). 커리어 목록 · 검색 결과(전체 = 가로 레일, 커리어 탭 = 격자)에서 쓴다 */
const careerCard = (c, on) => { const tg = c.pool.slice(0, 3); return `<article class="card crc${on ? ' on' : ''}" data-go="careers/${encodeURIComponent(c.k)}"><span class="crc-ic">${CI(c.tags[0], 28)}</span><b title="${esc(c.k)}">${esc(c.k)}</b><span class="crc-n">${esc(c.fam)} 직군 · 보유자 ${(hash(c.k) % 5000 + 800).toLocaleString()}명</span><span class="crc-sk" data-total="${c.pool.length}">${tg.map(skTag).join('')}<span class="sk-more" title="필요 스킬 ${c.pool.length}개">${c.pool.length > tg.length ? `+${c.pool.length - tg.length}` : ''}</span></span></article>`; };
const careerRail = list => `<div class="rail"><div class="rail-track crc-r">${list.map(x => careerCard(x)).join('')}</div></div>`;
function crcFit(el) {   // 태그 줄: 넘치면 뒤에서부터 숨기고 숨긴 수만큼 '+N'
  if (!el.isConnected) { crcRO.unobserve(el); return; }
  if (!el.offsetParent) return;
  const tags = [...el.querySelectorAll('.sk-tag')], more = el.querySelector('.sk-more'), total = +el.dataset.total || tags.length;
  for (let n = tags.length; n >= 1; n--) {
    tags.forEach((x, i) => { x.style.display = i < n ? '' : 'none'; });
    const rest = total - n; more.textContent = rest > 0 ? `+${rest}` : ''; more.style.display = rest > 0 ? '' : 'none';
    const r = el.getBoundingClientRect().right, end = Math.max(...[...el.children].filter(x => x.style.display !== 'none').map(x => x.getBoundingClientRect().right));
    if (end <= r + 0.5) break;   // 소수점까지 재서 반 픽셀 넘침도 잡음
  }
}
const crcRO = new ResizeObserver(es => es.forEach(e => crcFit(e.target)));
document.fonts.ready.then(() => document.querySelectorAll('.crc-sk').forEach(crcFit));   // 글꼴이 늦게 들어오면 태그 폭이 바뀌므로 다시 맞춤
new MutationObserver(() => document.querySelectorAll('.crc-sk:not([data-ro])').forEach(el => { el.dataset.ro = '1'; crcRO.observe(el); })).observe(document.body, { childList: true, subtree: true });
const premCard = cd => { const c = course(cd), p = premInfo(cd); return card(c, { sub: `${p.lect}강 · ${p.months}개월 · ${p.st}`, right: `<span class="pr">${(p.price / 10000).toLocaleString()}<small>만원</small></span>` }); };
/* 홈 가로 목록: 8개를 한 줄로 — 화면 폭에 맞춰 1~7열이 오른쪽 여백 없이 꽉 차고, 넘치는 것은 좌우로 넘겨 본다 */
const rail = items => `<div class="rail"><div class="rail-track">${items.join('')}</div></div>`;
const secAL = t => `${String(t).replace(/<[^>]+>/g, '').trim()} 전체보기`;   // 섹션 머리 「전체보기」 링크 이름 — 모바일은 머리 전체(제목 · 설명 · 화살표)가 이 링크(2026-12-09)
const secR = (t, p = '', link) => `<div class="sec-h"><div><h2>${t}</h2>${p ? `<p>${p}</p>` : ''}</div><div class="sec-r"><span class="rail-nav"><button data-rail="-1" aria-label="이전">${I.left}</button><button data-rail="1" aria-label="다음">${I.right}</button></span>${link ? `<a class="sec-all" href="#${link}" aria-label="${esc(secAL(t))}"><span>전체보기 ›</span>${I.right}</a>` : ''}</div></div>`;
const upto = (list, n, words, used) => { const out = list.slice(0, n); out.forEach(c => used.add(c.cd)); if (out.length < n) match(words, n - out.length, used).forEach(c => { out.push(c); used.add(c.cd); }); return out; };
const FREE = POOL.filter(x => info(x.cd).pr.t === 'free');
const freeList = (base, n, used) => { const out = base.filter(c => !used.has(c.cd)).slice(0, n); out.forEach(c => used.add(c.cd)); for (const x of FREE) { if (out.length >= n) break; if (!used.has(x.cd)) { out.push(course(x.cd)); used.add(x.cd); } } return out; };
const careersTo = (names, n, skip = []) => { const out = names.map(careerOf).filter(Boolean).filter(c => !skip.includes(c.k)); for (const c of CAREERS) { if (out.length >= n) break; if (!out.includes(c) && !skip.includes(c.k)) out.push(c); } return out.slice(0, n); };
function railSync(tr) { const sec = tr.closest('.sec, .dtp-recs'); if (!sec) return; const max = tr.scrollWidth - tr.clientWidth - 2; sec.querySelectorAll('[data-rail]').forEach(b => { b.disabled = +b.dataset.rail < 0 ? tr.scrollLeft <= 2 : tr.scrollLeft >= max; }); sec.classList.toggle('rail-fit', max <= 0); }
function railGo(tr, dir) {   // 한 화면만큼 넘긴다 — 직접 움직이고(브라우저마다 다른 부드러운 스크롤 대신) 끝나면 자석 정렬을 되돌린다
  const cs = getComputedStyle(tr), page = tr.clientWidth - 2 * (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.columnGap) || 0);   // 보이는 카드 n장 + 간격 n개 = 정확히 한 화면
  const max = tr.scrollWidth - tr.clientWidth, from = tr.scrollLeft, to = Math.max(0, Math.min(max, from + dir * page));
  if (Math.abs(to - from) < 1) return;
  const t0 = performance.now(), D = 420, ease = x => 1 - Math.pow(1 - x, 3);
  tr.style.scrollSnapType = 'none';
  const step = now => { const k = Math.min(1, (now - t0) / D); tr.scrollLeft = from + (to - from) * ease(k); if (k < 1) requestAnimationFrame(step); else { tr.style.scrollSnapType = ''; railSync(tr); } };
  requestAnimationFrame(step);
}
/* 레일 폭이 바뀌면(정보 패널 여닫기 · 창 크기) 스크롤을 카드 시작에 다시 맞춰 잘린 카드가 없게 하고, 고른 카드(.on)가 화면 안에 오게 */
function railFit(tr) {
  if (!tr.isConnected) { railRO.unobserve(tr); return; }
  const k = [...tr.children]; if (k.length < 2) return;
  const step = k[1].offsetLeft - k[0].offsetLeft; if (step <= 0) return;
  const cs = getComputedStyle(tr), pad = parseFloat(cs.paddingLeft) || 0, gap = parseFloat(cs.columnGap) || 0;
  const n = Math.max(1, Math.round((tr.clientWidth - 2 * pad + gap) / step)), on = k.findIndex(c => c.classList.contains('on'));
  let first = Math.round(tr.scrollLeft / step);
  if (on >= 0) { if (on < first) first = on; else if (on > first + n - 1) first = on - n + 1; }
  first = Math.max(0, Math.min(first, k.length - n));
  if (Math.abs(tr.scrollLeft - first * step) > 1) tr.scrollLeft = first * step;
  railSync(tr);
}
const railRO = new ResizeObserver(es => es.forEach(e => railFit(e.target)));
const railsSync = () => document.querySelectorAll('.rail-track').forEach(tr => { if (!tr.dataset.ro) { tr.dataset.ro = '1'; railRO.observe(tr); } railSync(tr); });
document.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('rail-track')) railSync(e.target); }, true);
new ResizeObserver(railsSync).observe(document.getElementById('main'));
const secH = (t, p = '', link) => `<div class="sec-h"><div><h2>${t}</h2>${p ? `<p>${p}</p>` : ''}</div>${link ? `<a class="sec-all" href="#${link}" aria-label="${esc(secAL(t))}"><span>전체보기 ›</span>${I.right}</a>` : ''}</div>`;
/* V5 4차(사용자 지정 2026-12-04): 검색 · 필터로 결과가 없을 때 = 어디서나 같은 모양 · 같은 문구(빈 칸으로 두지 않음) — 돋보기 동그라미 + '찾는 결과가 없어요' + '다른 검색어나 조건으로 다시 찾아보세요'.
   m: 'sm' = 창 · 자동완성 · 고르기 목록 안(작게), 'dk' = 갤럭시(다크) */
const NORES = (m = '') => `<div class="nores${m ? ' ' + m : ''}" role="status"><span class="nores-ic">${I.search}</span><b>찾는 결과가 없어요</b><p>다른 검색어나 조건으로 다시 찾아보세요</p></div>`;
const mh = (title, sub = '', right = '', cls = '') => `<div class="mh ${cls}"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right ? `<div class="r">${right}</div>` : ''}</div>`;
const PT = t => `<span class="pt" data-t="${esc(String(t))}">${t}</span>`;   // 39차: 고른 항목을 굵게 해도 옆 항목이 밀리지 않게 굵은 글자 폭을 미리 잡아 둠
const pills = (items, on, attr, grp = '', cls = '') => `<div class="pills${cls ? ' ' + cls : ''}"${grp}>${items.map(t => `<button class="pill ${t === on ? 'on' : ''}" ${attr}="${esc(t)}">${PT(t)}</button>`).join('')}</div>`;

/* 2026-12-07(사용자 지정 — 모바일 767 이하만): 분류 알약 줄 → 「고른 값 ▾」 버튼 하나 + 아래 시트(3번 드롭다운).
   알약 묶음(.pills)에 data-mdd="시트 제목"을 달면, 묶음 맨 앞에 버튼을 넣고(모바일에서만 보임 — 알약은 숨김) 고른 항목을 그대로 비춤.
   시트에서 고르면 원래 알약을 누른 것과 같게(그 화면의 기존 동작 그대로). 태블릿 · PC는 지금 알약 그대로.
   적용: 알림 목록 · 마이클래스 마이 스킬 · 나의 학습 · 나의 학습 전체 · 마이 스킬 전체(2026-12-09 사용자 지정: 마이클래스 두 곳은 모바일에서도 알약 그대로 — data-mdd 뗌)
   2026-12-09(사용자 지정): 알림 목록만 밑줄 탭(.pills.ut — 회원정보 「기본 정보 · 멤버십」 탭 크기)으로 바꿔 data-mdd를 뗌, 나머지 네 곳은 그대로
   2026-12-09(사용자 지정 「탭 정리 — 전체 기준」): 나의 학습(마이클래스 · 전체 보기)도 밑줄 탭으로 바꿔 data-mdd를 뗌 — 마이 스킬 전체도 같은 날 사용자 지정 「모바일 알약 탭 원복」으로 data-mdd를 뗌 — 지금 쓰는 곳 없음(부품만 남김) */
const mddSplit = b => { const t = b.textContent.trim(), m = t.match(/^(.*\S)\s+(\d[\d,]*)$/); return m ? [m[1], m[2]] : [t, '']; };   // '학습 중 20' → ['학습 중', '20']
const mddIc = b => { const g = b.querySelector(':scope > svg'); return g ? g.outerHTML : ''; };   // 알약 앞 아이콘(커리어) 그대로
function mddSync() {
  document.querySelectorAll('.pills[data-mdd]').forEach(g => {
    const ps = [...g.querySelectorAll(':scope > .pill')]; if (!ps.length) return;
    const on = ps.find(b => b.classList.contains('on')), b = on || ps[0], [t, n] = mddSplit(b);
    const html = `${mddIc(b)}<span class="mdd-l">${esc(t)}</span>${n ? `<span class="mdd-n num">${n}</span>` : ''}${I.down}`;
    let d = g.querySelector(':scope > .mdd');
    if (!d) { d = document.createElement('button'); d.type = 'button'; d.className = 'mdd'; d.setAttribute('aria-haspopup', 'dialog'); g.prepend(d); }
    if (d._k !== html) { d._k = html; d.innerHTML = html; }   // 비교는 넣은 글자로(innerHTML은 svg를 다르게 적어 돌려줘 끝없이 다시 그리던 것)
    d.classList.toggle('none', !on);   // 관심(핀)을 고른 동안 = 분류는 고른 것 없음(옅게)
    const lb = `${g.dataset.mdd}: ${on ? b.textContent.trim() : '고른 것 없음'}`; if (d.getAttribute('aria-label') !== lb) d.setAttribute('aria-label', lb);
  });
}
new MutationObserver(mddSync).observe(document.body, { childList: true, subtree: true });
function mddOpen(btn) {
  const g = btn.closest('.pills[data-mdd]'), key = g.dataset.mdd, ps = [...g.querySelectorAll(':scope > .pill')], root = g.closest('#view, #dash, [id]');   // 고른 뒤 다시 그려져도 같은 자리 버튼으로 포커스를 돌려주려고 바깥 틀을 기억
  const o = document.createElement('div'); o.className = 'mdd-ov';
  o.innerHTML = `<div class="mdd-sh" role="dialog" aria-modal="true" aria-labelledby="mddT"><div class="mdd-hd"><h2 id="mddT">${esc(key)}</h2></div>
    <div class="mdd-ls" role="listbox" aria-labelledby="mddT">${ps.map((b, i) => { const [t, n] = mddSplit(b), on = b.classList.contains('on');
      return `<button type="button" class="mdd-o" role="option" aria-selected="${on}" data-mddi="${i}">${mddIc(b)}<span class="mdd-l">${esc(t)}</span>${n ? `<span class="mdd-n num">${n}</span>` : ''}<i class="mdd-ck" aria-hidden="true">${on ? I.check : ''}</i></button>`; }).join('')}</div></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const sh = o.querySelector('.mdd-sh');
  const key2 = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const close = (keep) => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key2, true); if (!keep && btn.isConnected) btn.focus({ preventScroll: true }); };
  document.addEventListener('keydown', key2, true);
  o.addEventListener('click', e => {
    const op = e.target.closest('[data-mddi]');
    if (op) { const pill = ps[+op.dataset.mddi]; close(true); if (pill && !pill.classList.contains('on')) pill.click(); mddSync();
      ((root && root.isConnected) ? root : document).querySelector(`.pills[data-mdd="${CSS.escape(key)}"] > .mdd`)?.focus({ preventScroll: true }); return; }
    if (e.target === o) close();
  });
  // 머리(손잡이 줄)를 아래로 끌어 닫기
  const hd = o.querySelector('.mdd-hd'); let y0 = null, dy = 0;
  hd.addEventListener('pointerdown', e => { y0 = e.clientY; dy = 0; hd.setPointerCapture(e.pointerId); sh.style.transition = 'none'; });
  hd.addEventListener('pointermove', e => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); sh.style.transform = dy ? `translateY(${dy}px)` : ''; });
  const end = () => { if (y0 === null) return; y0 = null; sh.style.transition = ''; if (dy > 72) close(); else sh.style.transform = ''; };
  hd.addEventListener('pointerup', end); hd.addEventListener('pointercancel', end);
  (o.querySelector('[aria-selected="true"]') || o.querySelector('[data-mddi]'))?.focus({ preventScroll: true });
}
document.addEventListener('click', e => { const d = e.target.closest('.pills[data-mdd] > .mdd'); if (d) { e.preventDefault(); e.stopPropagation(); mddOpen(d); } }, true);

/* ---------- 홈: HU의 세 개념(스킬 · 콘텐츠 · 커리어)을 알려 주는 구역 — 레퍼런스의 검은 그림 카드 3장 배치 ---------- */
/* 세 개념 카드의 대표 그림 — 빛·깊이를 살린 SVG. 이미지가 오면 INTRO_IMG에 주소만 넣으면 그림 대신 이미지가 들어간다 */
const INTRO_IMG = { skill: '', content: '', career: '' };
const stars = (seed, n, op = .55) => { let s = seed, o = ''; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < n; i++) o += `<circle cx="${(r() * 400).toFixed(1)}" cy="${(r() * 160).toFixed(1)}" r="${(r() * .9 + .3).toFixed(2)}" fill="#fff" fill-opacity="${(r() * op + .1).toFixed(2)}"/>`; return o; };
/* 갤럭시 기호(스킬 = 주황 육각형 + 번개, 콘텐츠 = 초록 원 + 재생, 커리어 = 파란 사각 + 깃발) — 갤럭시 노드와 같은 색·모양 */
const DOMC = { skill: '#F28C00', content: '#17B26A', career: '#2F7BFF' };
const hexPts = (cx, cy, r) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 180 * (60 * i - 90); return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`; }).join(' ');
const symShape = (k, cx, cy, r, fill) => k === 'skill'
  ? `<polygon points="${hexPts(cx, cy, r)}" fill="${fill}" stroke="${fill}" stroke-width="${r * .18}" stroke-linejoin="round"/><path d="M${cx + r * .12} ${cy - r * .62}L${cx - r * .42} ${cy + r * .1}H${cx - r * .02}L${cx - r * .14} ${cy + r * .62}L${cx + r * .42} ${cy - r * .1}H${cx + r * .02}Z" fill="#fff"/>`
  : k === 'content'
    ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/><path d="M${cx - r * .26} ${cy - r * .38}V${cy + r * .38}L${cx + r * .42} ${cy}Z" fill="#fff"/>`
    : `<rect x="${cx - r * .9}" y="${cy - r * .9}" width="${r * 1.8}" height="${r * 1.8}" rx="${r * .42}" fill="${fill}"/><g transform="translate(${(cx - r * .6).toFixed(2)} ${(cy - r * .58).toFixed(2)}) scale(${(r * .05).toFixed(3)})">${CR_G('#fff')}</g>`;   // 커리어 = 둥근 네모 + 흰 산·깃발(V5 4차)
/* 왼쪽 메뉴용: 평소엔 회색 선 기호, 고르면 갤럭시 색으로 채운 기호 */
const NAVDOM = { contents: 'content', careers: 'career', skills: 'skill' };
const NAV_D = { skill: 'M13.6 2.8 5.6 13.6h5.9l-1.1 7.6 8-10.8h-5.9z', content: 'M7.5 4.8v14.4L19 12z', career: 'M6.5 4.5h11.5l-3 4.3 3 4.3H6.5z' };
const NAV_FILL = { orbit: '<path d="M11.9995 11.9997H12.0095M15.535 15.5352C10.8488 20.2215 5.46685 22.4376 3.51423 20.4849C1.56161 18.5323 3.77769 13.1504 8.46398 8.46412C13.1503 3.77783 18.5322 1.56175 20.4848 3.51437C22.4374 5.46699 20.2213 10.8489 15.535 15.5352ZM15.535 8.46394C20.2213 13.1502 22.4374 18.5321 20.4848 20.4848C18.5321 22.4374 13.1502 20.2213 8.46394 15.535C3.77765 10.8487 1.56157 5.46681 3.51419 3.51419C5.46681 1.56157 10.8487 3.77765 15.535 8.46394ZM12.4995 11.9997C12.4995 12.2758 12.2757 12.4997 11.9995 12.4997C11.7234 12.4997 11.4995 12.2758 11.4995 11.9997C11.4995 11.7235 11.7234 11.4997 11.9995 11.4997C12.2757 11.4997 12.4995 11.7235 12.4995 11.9997Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.3" fill="currentColor"/>', home: '<path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  myclass: '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.6 17a2.6 2.6 0 0 1 2.6-2.6H16" fill="none" stroke="#F3F3F5" stroke-width="1.6" stroke-linecap="round"/>',
  premium: '<path d="M7 4h10v5a5 5 0 0 1-10 0z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 20a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="#F3F3F5"/>' };
/* 2026-12-07(사용자 지정 — 모바일): 「찾기」 아이콘 = 목록 줄 + 돋보기(찾기 · 카테고리를 함께) — 아래 메뉴 「찾기」와 콘텐츠 목록 위 찾기 버튼이 같은 아이콘 */
I.biz = ic('<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16"/><path d="M15 9h4a1 1 0 0 1 1 1v11"/><path d="M3 21h18"/><path d="M8 8h3M8 12h3M8 16h3"/>');   // 2026-12-07: 햄버거 메뉴 「기업교육」
I.menu = ic('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>');   // 2026-12-07: 위쪽 바 햄버거(모바일 · 태블릿 세로)
I.fnd = ic('<path d="M21 6H3"/><path d="M10 12H3"/><path d="M10 18H3"/><circle cx="17" cy="15" r="3"/><path d="m21 19-1.9-1.9"/>');
NAV_FILL.fnd = '<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 6H3"/><path d="M10 12H3"/><path d="M10 18H3"/><circle cx="17" cy="15" r="3"/><path d="m21 19-1.9-1.9"/></g>';
const navIco = k => `<span class="ni">${I[k].replace('class="ic"', 'class="ic l"')}<svg class="f" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">${NAV_FILL[k] || ''}</svg></span>`;
const NAV_CR_L = '<path d="M2.6 20.4 9.4 10.2l6.8 10.2z"/><path d="M14.5 16.7l2.4-3.6 5 7.3h-5.7"/><path d="M9.4 10.2V3.2l5.2 2-5.2 2"/>';   // 커리어 선 기호 = 산 + 깃발(V5 4차)
const navSym = k => k === 'career'
  ? `<span class="ni"><svg class="l" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAV_CR_L}</svg><svg class="f" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">${CR_G(DOMC.career)}</svg></span>`
  : `<span class="ni"><svg class="l" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${NAV_D[k]}"/></svg><svg class="f" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="${NAV_D[k]}" fill="${DOMC[k]}" stroke="${DOMC[k]}" stroke-width="1.4" stroke-linejoin="round"/></svg></span>`;
const SYM = k => `<svg class="sym" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">${symShape(k, 12, 12, 10, DOMC[k])}</svg>`;
/* 세 개념 카드 그림 — 같은 바탕(남색 우주·옅은 격자·별) 위에 각자의 기호가 빛나는 한 장 */
function artBase(k, inner, f) {   // 71차: f = 떠 있는 모양(갤럭시 화면 이용 가이드) — 남색 배경판 · 격자 · 그림 속 별 없이 기호 · 빛 · 궤도만
  const c = DOMC[k];
  if (f) inner = inner.replace(/#af-${k}\)/g, `#af-${k}-f)`);   // 이용 안내 그림(f)은 빛 번짐 · 원을 약하게(CSS .gi-art) — 72차에 없앴다가 되살림
  const K = f ? k + '-f' : k;
  return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid ${f ? 'meet' : 'slice'}"><defs>
    <radialGradient id="ab-${K}" cx="50%" cy="50%" r="80%"><stop offset="0" stop-color="#171D3F"/><stop offset=".6" stop-color="#0A0D1F"/><stop offset="1" stop-color="#05060D"/></radialGradient>
    <radialGradient id="ah-${K}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".5" stop-color="${c}" stop-opacity=".14"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
    <pattern id="ag-${K}" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#fff" stroke-opacity=".035"/></pattern>
    <filter id="af-${K}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter></defs>
    ${f ? '' : `<rect width="400" height="160" fill="url(#ab-${K})"/><g class="a-flow"><rect x="-32" y="-16" width="464" height="192" fill="url(#ag-${K})"/>${stars(k.length * 7 + 3, 55, .45)}${stars(k.length * 11 + 5, 14, .35).replace(/cx="([\d.]+)"/g, (m, x) => `cx="${(+x / 400 * 40 + 400).toFixed(1)}"`)}</g>`}
    <ellipse class="a-halo" cx="200" cy="80" rx="130" ry="66" fill="url(#ah-${K})"/>
    <g class="a-orb" fill="none" stroke="#fff" stroke-opacity=".1"><circle cx="200" cy="80" r="46"/><circle cx="200" cy="80" r="72" stroke-dasharray="2 5"/></g>
    <g class="a-rip" fill="none" stroke="${c}" stroke-width="1.5"><circle cx="200" cy="80" r="30" vector-effect="non-scaling-stroke"/><circle cx="200" cy="80" r="30" vector-effect="non-scaling-stroke"/></g>${inner}</svg>`;
}
const glowSym = (k, r) => `<g class="a-core"><g class="a-glow" filter="url(#af-${k})" opacity=".85">${symShape(k, 200, 80, r * 1.05, DOMC[k])}</g>${symShape(k, 200, 80, r, DOMC[k])}</g>`;
const sat = (k, pts, r, op = .55) => `<g class="a-sat">${pts.map(([x, y]) => `<path d="M200 80L${x} ${y}" stroke="#fff" stroke-opacity=".16"/>`).join('') + pts.map(([x, y], i) => `<g opacity="${i % 2 ? op : 1}">${symShape(k, x, y, r, DOMC[k])}</g>`).join('')}</g>`;
const artSkill = f => artBase('skill', sat('skill', [[118, 44], [104, 112], [286, 40], [300, 116], [246, 140], [156, 22]], 7) + glowSym('skill', 26), f);   // 번개 육각형이 중심, 이어진 작은 스킬들
const artContent = f => artBase('content', sat('content', [[124, 50], [116, 114], [284, 46], [292, 110]], 7) + glowSym('content', 24), f);
const artCareer = f => artBase('career', `<path d="M70 140L118 118 160 104 200 80" fill="none" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 5"/>${[[70, 140], [118, 118], [160, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${DOMC.career}"/><circle cx="${x}" cy="${y}" r="9" fill="${DOMC.career}" fill-opacity=".18"/>`).join('')}` + sat('career', [[290, 42], [300, 114]], 7) + glowSym('career', 24), f);
const introItems = () => [['skill', '스킬', INTRO_IMG.skill ? `<img src="${INTRO_IMG.skill}" alt="">` : artSkill(), '스킬로 성장을 확인해요', '배운 만큼 스킬 포인트가 쌓여요. 스킬 갤럭시에서 스킬·콘텐츠·커리어가 어떻게 이어지는지 볼 수 있어요.', 'skills', '스킬 둘러보기'],
    ['content', '콘텐츠', INTRO_IMG.content ? `<img src="${INTRO_IMG.content}" alt="">` : artContent(), `${TOTAL.toLocaleString()}개 콘텐츠로 배워요`, '강의마다 키워 주는 스킬이 붙어 있어요. 필요한 스킬부터 골라 들을 수 있어요.', 'contents', '콘텐츠 보기'],
    ['career', '커리어', INTRO_IMG.career ? `<img src="${INTRO_IMG.career}" alt="">` : artCareer(), '커리어를 목표로 정해요', '마이커리어를 정하면 필요한 스킬과 같은 목표의 학습자가 많이 듣는 콘텐츠를 추천해요', 'careers', '커리어 찾기']];
function introSec() {
  if (S.introOff) return '';
  const items = introItems();
  return `<section class="sec intro"><div class="sec-h"><div><h2>${S.auth ? 'HU를 이렇게 쓰면 좋아요' : 'HU가 처음이세요? 세 가지만 알면 돼요'}</h2></div><button class="lk" id="introX">닫기</button></div>
    <div class="intro-grid">${items.map(([key, k, art, t, d, h, b], i) => `<article class="ic3" style="--dc:${DOMC[key]}"><div class="art">${art}</div><div class="ib"><span class="eb" style="color:${DOMC[key]}">${String(i + 1).padStart(2, '0')} · ${k}</span><h3>${t}</h3><p>${d}</p><a class="btn line sm" href="#${h}">${b}</a></div></article>`).join('')}</div></section>`;
}
/* 70차: 로그인 전 갤럭시 화면(#galaxy) — 들어오면 먼저 홈 'HU가 처음이세요?' 세 장(스킬 · 콘텐츠 · 커리어)을 갤럭시 이용 안내로 한 장씩 보여 줌.
   건너뛰기 · 이전/다음 · 아래 점(인디케이터, 눌러서 이동) · 좌우 밀기 · ←/→ · Esc(건너뛰기). 마지막 장 '갤럭시 시작하기' 또는 건너뛰면 갤럭시로(다시 불러오기 전까지는 다시 안 뜸) */
function gxIntro(show) {
  const box = document.getElementById('gx'); let el = document.getElementById('gxIntro');
  if (!show) { if (el) el.remove(); try { box.querySelector('iframe').contentDocument.documentElement.classList.remove('hu-intro'); } catch (e) {} return; }
  if (el) return;
  const FA = { skill: artSkill, content: artContent, career: artCareer };   // 71차: 배경판 없이 떠 있는 그림
  const items = introItems().map(x => { const y = [...x]; if (!INTRO_IMG[y[0]]) y[2] = FA[y[0]](true); return y; }); let i = 0;
  const heroHide = on => { try { box.querySelector('iframe').contentDocument.documentElement.classList.toggle('hu-intro', on); } catch (e) {} };
  heroHide(true);
  box.insertAdjacentHTML('beforeend', `<div class="gx-intro" id="gxIntro" role="dialog" aria-label="스킬 갤럭시 이용 안내">
    <div class="gi-top"><span class="gi-eb">HU가 처음이세요? 세 가지만 알면 돼요</span><button class="gi-skip" data-gi="skip">건너뛰기</button></div>
    <div class="gi-view"><div class="gi-track">${items.map(([key, k, art, t, d], n) => `<section class="gi-slide" style="--dc:${DOMC[key]}" aria-hidden="${n ? 'true' : 'false'}"><div class="gi-art">${art}</div><div class="gi-tx"><span class="gi-k">${String(n + 1).padStart(2, '0')} · ${k}</span><h2>${t}</h2><p>${d}</p></div></section>`).join('')}</div></div>
    <div class="gi-nav"><button class="gi-arr" data-gi="prev" aria-label="이전">${I.left}</button><div class="gi-dots">${items.map((_, n) => `<button data-gi="${n}" aria-label="${n + 1}번째 안내"></button>`).join('')}</div><button class="gi-arr" data-gi="next" aria-label="다음">${I.right}</button></div>
    <button class="btn gi-go" data-gi="done">갤럭시 시작하기</button>
  </div>`);
  el = document.getElementById('gxIntro');
  const draw = () => { el.querySelector('.gi-track').style.transform = `translateX(${-i * 100}%)`; el.querySelectorAll('.gi-slide').forEach((x, n) => { x.setAttribute('aria-hidden', n !== i); x.classList.remove('play'); if (n === i) { void x.offsetWidth; x.classList.add('play'); } }); el.querySelectorAll('.gi-dots button').forEach((x, n) => x.classList.toggle('on', n === i));   // 72차: 그 장으로 올 때마다(돌아올 때도) 홈 카드 마우스 오버 움직임을 자동으로
    el.querySelector('[data-gi="prev"]').disabled = i === 0; const last = i === items.length - 1; el.querySelector('[data-gi="next"]').disabled = last; el.classList.toggle('last', last); };   // 마지막 장에서는 다음 화살표를 끄고 '갤럭시 시작하기'로
  const close = () => { S.gxIntroDone = true; removeEventListener('keydown', key); heroHide(false); el.classList.add('out'); setTimeout(() => el.remove(), 320); gxCold(current[0] === 'galaxy' && !S.auth); if (current[0] === 'galaxy' && !S.auth && !S.gxGoal) setTimeout(() => gxGoalPick(true), 260); };   // 73차: 안내를 마치면(건너뛰기 포함) 목표 커리어 고르기
  const to = n => { i = Math.max(0, Math.min(items.length - 1, n)); draw(); };
  const key = e => { if (!document.getElementById('gxIntro')) return removeEventListener('keydown', key); if (e.key === 'ArrowRight') to(i + 1); else if (e.key === 'ArrowLeft') to(i - 1); else if (e.key === 'Escape') close(); };
  addEventListener('keydown', key);
  el.addEventListener('click', e => { const b = e.target.closest('[data-gi]'); if (!b) return; const v = b.dataset.gi;
    if (v === 'skip' || v === 'done') close(); else if (v === 'prev') to(i - 1); else if (v === 'next') { if (i === items.length - 1) close(); else to(i + 1); } else to(+v); });
  let x0 = null; const vw = el.querySelector('.gi-view');   // 좌우로 밀어 넘기기
  vw.addEventListener('pointerdown', e => { x0 = e.clientX; });
  vw.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) to(i + (d < 0 ? 1 : -1)); });
  draw();
}
/* 70차: 로그인 전 갤럭시 화면 — 이용 안내가 끝나면(아무것도 고르지 않은 상태) 갤럭시 오른쪽 패널 자리에 처음 온 사람이 할 일 안내 +
   '지금 시작하기 좋은 커리어' · '요즘 많이 보는 스킬'(로그인 전 홈에서 옮겨 옴). 항목을 누르면 그 커리어 · 스킬 상세. 갤럭시 가운데 안내 문구는 패널만큼 왼쪽으로 */
const GX_COLD_CR = ['팀장', '데이터 분석가', '서비스 기획자', '퍼포먼스 마케터', 'HRD 담당자', 'UX 디자이너', 'AI 기획자', '프로젝트 매니저'];
function gxCold(show) {
  const box = document.getElementById('gx'); let el = document.getElementById('gxCold');
  try { const d = box.querySelector('iframe').contentDocument; d.documentElement.classList.toggle('hu-gpanel', !!show); } catch (e) {}
  if (!show) { if (el) gxLastSave(); if (el) el.remove(); box.classList.remove('gx-exon'); ['gxGoal', 'gxLt'].forEach(x => { const y = document.getElementById(x); if (y) y.remove(); }); try { box.querySelector('iframe').contentDocument.documentElement.classList.remove('hu-ex'); } catch (e) {} return; }
  if (el) return;
  const crs = careersTo(GX_COLD_CR, 8), sks = guestSkills().slice(0, 8);
  const row = (go, ico, nm, why) => `<button class="gc-it" data-gcgo="${go}"><span class="gc-ic">${ico}</span><span class="gc-tx"><b>${nm}</b><small>${why}</small></span>${I.right}</button>`;
  box.insertAdjacentHTML('beforeend', `<aside class="gx-cold" id="gxCold" aria-label="처음 시작하기 안내">
    <div class="gc-h"><span class="gc-eb">처음 오셨나요?</span><h2>갤럭시를 이렇게 시작해 보세요</h2></div>
    <ol class="gc-steps"><li><b>목표 커리어 고르기</b><span>관심 있는 커리어를 눌러 필요한 스킬을 확인해요</span></li><li><b>스킬 살펴보기</b><span>많이 보는 스킬에서 바로 배울 콘텐츠를 찾아요</span></li><li><b>로그인하고 내 갤럭시 만들기</b><span>목표를 정하면 내 스킬이 갤럭시에 쌓여요</span></li></ol>
    <button class="btn gc-login" data-gcgo="login">로그인하고 시작하기 ${I.right}</button>
    <section class="gc-sec"><h3>지금 시작하기 좋은 커리어</h3>${crs.map(c => row('careers/' + encodeURIComponent(c.k), CIM(22), esc(c.k), `${esc(c.fam)} 직군 · 필요 스킬 ${c.pool.length}개`)).join('')}</section>
    <section class="gc-sec"><h3>요즘 많이 보는 스킬</h3>${sks.map(k => row('skills/' + encodeURIComponent(k.k), FI(k.g, 22), esc(k.k), `${esc(k.fam)} 스킬`)).join('')}</section>
  </aside>`);
  el = document.getElementById('gxCold');
  el.addEventListener('click', e => { const b = e.target.closest('[data-gcgo]'); if (!b) return; const r = b.dataset.gcgo;
    const m = r.match(/^(careers|skills)\/(.+)$/); if (!m) return go(r);
    el.querySelectorAll('.gc-it.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
    gxStart(m[1] === 'careers' ? 'career' : 'skill', decodeURIComponent(m[2]), r); });   // 72차: 커리어 · 스킬을 누르면 상세로 가지 않고, 고른 것이 갤럭시 가운데 + 스킬 5개가 뻗어 나감
  gxRzSync();
}
/* 72차: 로그인 전 갤럭시 화면 — 오른쪽 패널에서 고른 커리어 · 스킬 하나만 갤럭시 한가운데에 두고, 나타나자마자 스킬 5개가 뻗어 나간다.
   그 뒤로는 갤럭시 그대로(노드를 누르면 세 갈래 → 고른 갈래로 그 자리에서 뻗어 나감, 휠 · 끌기 · 돋보기 등). 갤럭시에 넣은 연결(HU_GX)로 시작만 바꾼다.
   이름이 갤럭시에 없으면 대응표(GX_NEAR)를 거꾸로 → 그래도 없으면 그 이름으로 노드를 넣고(gxAddNode) → 커리어는 핵심 스킬 순으로 찾고 안내, 끝내 없으면 안내 토스트(V5: 예전 상세로 가지 않음) */
/* V5 4차(사용자 지정 2026-12-04): 갤럭시에 같은 이름 노드가 없으면 예전 스킬 · 커리어 상세(#skills · #careers — V5에서 안 쓰는 화면)로 보내던 것을 없앰.
   대신 그 이름 그대로 갤럭시에 노드를 넣어(HU_GX.add — 태그 = 스킬은 같은 분야 스킬 · 그 스킬을 쓰는 커리어, 커리어는 필요 스킬) 가운데에 둔다 */
function gxAddNode(api, d, name) {
  const gf = k => api.find('skill', k) || ((Object.entries(GX_NEAR.skill).find(([, v]) => v === k) || [])[0] ? api.find('skill', Object.entries(GX_NEAR.skill).find(([, v]) => v === k)[0]) : null);
  let like = [];
  if (d === 'skill') { const s = skillOf(name); if (s) like = [...SKILLS.filter(x => x.g === s.g && x.k !== name).map(x => gf(x.k)), ...CAREERS.filter(c => c.pool.includes(name)).map(c => api.find('career', c.k))]; }
  else if (d === 'career') { const c = careerOf(name); if (c) like = c.pool.map(gf); }
  like = [...new Set(like.filter(Boolean))].slice(0, 8);
  return like.length ? api.add(d, name, like) : null;
}
function gxStart(d, name, fallback) {
  const f = document.querySelector('#gxF iframe'); let api; try { api = f.contentWindow.HU_GX; } catch (e) {}
  if (!api) { S.gxFocus = { t: d === 'career' ? 'careers' : 'skills', a: name }; return; }   // 갤럭시를 불러오는 중 — 다 불러오면(gxBridge → gxResume) 다시. 예전 상세로 가지 않음
  if (document.getElementById('gxIntro')) { S.gxIntroDone = true; gxIntro(false); }   // 이용 안내 중에 골랐으면 안내를 닫고 바로
  gxGoalPick(false);
  let nm = name, id = api.find(d, name);
  if (!id) { const near = Object.entries((GX_NEAR || {})[d] || {}).find(([, v]) => v === name); if (near) { id = api.find(d, near[0]); nm = near[0]; } }
  if (!id) id = gxAddNode(api, d, name);   // 갤럭시에 없으면 그 이름 그대로 노드를 넣음(가장 가까운 다른 이름으로 바꾸지 않음)
  if (!id && d === 'career') { const c = careerOf(name); for (const k of c ? c.pool : []) { id = api.find('skill', k); if (id) { nm = k; break; } } }
  if (!id) { toast(`‘${name}’${josa(name, '은', '는')} 갤럭시에서 아직 찾을 수 없어요`); return; }
  gxBegin(id);
  if (nm !== name) toast(`‘${name}’${josa(name, '과', '와')} 가장 가까운 ‘${nm}’${josa(nm, '을', '를')} 갤럭시 가운데에 놓았어요`);
}
/* 갤럭시를 그 노드 하나에서 시작(가운데 + 스킬 5개). 로그인 전에는 펼치기 5번 제한, 지금 노드를 기억 */
function gxBegin(id) {
  const f = document.querySelector('#gxF iframe'); let api; try { api = f.contentWindow.HU_GX; } catch (e) {} if (!api) return;
  if (!S.auth) api.limit(GX_FREE, gxLimitToast, 0);   // 79차: 시작할 때마다 0부터 — 시작 노드에서 바깥으로 5단계까지(이전 탐색에서 쓴 단계를 이어 세면 다시 들어오자마자 막혀 버림)
  try { f.contentDocument.documentElement.classList.add('hu-ex'); } catch (e) {}
  api.start(id, { domains: ['skill'], k: 10 });   // 110차: 시작 노드에서도 10개씩
  [1000, 1700].forEach(t => setTimeout(() => { try { api.center(); } catch (e) {} }, t));   // 기울어진 시점이라 가운데 노드가 아래로 내려 보이는 만큼 올려 화면 한가운데에
  if (!S.auth) { S.gxIntroDone = true; gxLastSave(id); document.getElementById('gx').classList.add('gx-exon'); }   // 81차: 로그인 전에도 탐색을 시작하면 오른쪽은 고른 노드 정보(로그인 후와 같음)
}
/* 75차: 로그인 전 갤럭시에서 노드를 펼쳤다면 그 자리를 기억 — 다음에 갤럭시 화면에 들어오면 이용 안내 · 커리어 고르기 없이 그 노드에서 시작.
   기억하는 것 = 떠날 때 갤럭시 가운데에 있던 노드(마지막으로 옮겨 가 펼친 노드) + 펼친 횟수(localStorage hu-v5-gxlast) */
const GX_LAST_K = 'hu-v5-gxlast';
function gxLastSave(id) {
  if (S.auth) return;
  const f = document.querySelector('#gxF iframe'); let api, ex = false; try { api = f.contentWindow.HU_GX; ex = f.contentDocument.documentElement.classList.contains('hu-ex'); } catch (e) {}
  if (!api || !(id || ex)) return;   // 아직 아무 노드도 펼치지 않았으면 기억하지 않는다
  const cur = id || api.current(); if (!cur || cur === 'me') return;   // '나'(로그인 전 기본 첫 화면)는 기억하지 않는다
  try { localStorage.setItem(GX_LAST_K, JSON.stringify({ id: cur })); } catch (e) {}   // 79차: 기억하는 것은 노드 자리만(단계는 시작할 때마다 0부터)
}
function gxResume() {   // 갤럭시 화면(로그인 전)에 들어올 때: 기억한 노드가 있으면 거기서 시작
  if (S.gxFocus && current[0] === 'galaxy') return gxFocusRun();   // 101차: 정보 패널 '갤럭시에서 보기'로 들어왔으면 그 콘텐츠부터(로그인 전 · 후 모두)
  if (S.auth || current[0] !== 'galaxy') return false;
  if (!S.auth) { try { localStorage.removeItem(GX_LAST_K); } catch (e) {} return false; }   // 110차: 로그인 전에는 기억한 노드에서 시작하지 않고 늘 이용 안내(온보딩)부터 — 기억(브라우저 저장)이 남아 온보딩이 안 나오던 것
  let last = null; try { last = JSON.parse(localStorage.getItem(GX_LAST_K) || 'null'); } catch (e) {}
  if (!last || !last.id) return false;
  const f = document.querySelector('#gxF iframe'); let api, ex = false; try { api = f.contentWindow.HU_GX; ex = f.contentDocument.documentElement.classList.contains('hu-ex'); } catch (e) {}
  S.gxIntroDone = true; if (!S.gxGoal) S.gxGoal = '-'; gxIntro(false); gxGoalPick(false);
  if (!api) return true;   // 갤럭시가 아직 불러오는 중 — 다 불러오면(gxBridge) 다시
  if (!api.has(last.id)) { try { localStorage.removeItem(GX_LAST_K); } catch (e) {} return false; }
  if (ex && api.current() === last.id) return true;   // 같은 화면 안에서 돌아왔으면 그대로
  gxBegin(last.id); return true;
}
addEventListener('beforeunload', () => { if (current[0] === 'galaxy') gxLastSave(); });
/* 101차: 정보 패널 왼쪽 위 갤럭시 버튼 — 갤럭시 화면으로 가서 그 콘텐츠(스킬 · 커리어)를 가운데에 두고 기본 모양(스킬 5개가 뻗어 나감)으로 시작.
   콘텐츠는 갤럭시에 같은 이름 노드가 없으면 그 강의 스킬들의 태그로 콘텐츠 노드를 하나 넣어(HU_GX.add) 가운데에 둔다 */
function gxFocus(key) {
  const [t, ...r] = key.split('/'); S.gxFocus = { t, a: decodeURIComponent(r.join('/')) };
  if (current[0] === 'galaxy') return gxFocusRun();
  go('galaxy'); [400, 900].forEach(ms => setTimeout(() => { if (S.gxFocus) gxResume(); }, ms));
}
function gxFocusRun() {
  const f = document.querySelector('#gxF iframe'); let api; try { api = f.contentWindow.HU_GX; } catch (e) {}
  if (!api || !f.offsetWidth) return true;   // 102차: 미리 불러 둔(숨긴) 갤럭시가 아직 화면에 나오기 전이면 기다림 — 크기 0에서 시작하면 노드 자리가 어긋남   // 갤럭시를 불러오는 중 — 다 불러오면(gxBridge) 다시
  const { t, a } = S.gxFocus; S.gxFocus = null;
  S.gxIntroDone = true; if (!S.gxGoal) S.gxGoal = '-'; gxIntro(false); gxGoalPick(false);
  if (t === 'skills' || t === 'careers') { gxStart(t === 'careers' ? 'career' : 'skill', a, t + '/' + encodeURIComponent(a)); return true; }
  if (t !== 'c' || !META.has(a)) return true;
  const ex = ALL.find(x => x.cd === a), nm = ex ? ex.name : course(a).title, inf = info(a);
  const like = inf.sks.map(k => api.find('skill', k) || api.find('skill', GX_NEAR.skill[k] || '') || (Object.entries(GX_NEAR.skill).find(([, v]) => v === k) || [])[0] && api.find('skill', Object.entries(GX_NEAR.skill).find(([, v]) => v === k)[0])).filter(Boolean);
  const id = api.find('content', nm) || api.add('content', nm, like, inf.mins);
  if (id) gxBegin(id); else if (like[0]) { gxBegin(like[0]); toast(`이 강의의 스킬 ‘${inf.sks[0]}’${josa(inf.sks[0], '을', '를')} 갤럭시 가운데에 놓았어요`); }
  return true;
}
/* 102차: 정보 패널 '갤럭시에서 보기' ↔ 갤럭시 화면. 104차: 뒤집기 · 바탕 전환 없이 그냥 화면 이동(사용자 지시)
   갤럭시는 정보 패널을 열 때 숨긴 채 미리 불러 둠(gxWarm) — 이동하자마자 그 항목이 가운데에 놓인 갤럭시가 보이게(빈 화면 · '처음 오셨나요?' 패널이 잠깐 보이지 않게).
   갤럭시 패널 왼쪽 위(가는 버튼과 같은 자리) '목록' 버튼 → 목록(보던 스크롤 위치)으로 돌아가 같은 항목의 정보 패널을 다시 연다 */
function gxWarm() { if (!document.querySelector('#gxF iframe')) mountGalaxy(false, true); }
let gxWarmT; const gxWarmSoon = () => { clearTimeout(gxWarmT); gxWarmT = setTimeout(gxWarm, 700); };
document.addEventListener('pointerover', e => { if (e.target.closest && e.target.closest('.pk-gx')) gxWarm(); }, { passive: true });   // 버튼에 마우스를 올리면 바로
/* V5 4차(사용자 지정 2026-12-04): 갤럭시 패널 왼쪽 위 돌아가기 버튼 글자 = 어디서 왔든 '보던 화면으로'(전에는 들어온 곳 이름 — 홈 · 마이클래스에서 와도 '콘텐츠 목록'으로 보여 콘텐츠에서만 오는 것처럼 보였음).
   갤럭시 안에서 아래 탭 · 다른 항목을 눌러 정보가 바뀌어도 늘 처음 들어온 화면 · 항목으로 돌아감(S.gxFrom). 실제로 돌아갈 곳은 마우스 오버 툴팁('검색 결과로 돌아가기' 등) */
const GXW_FROM = { c: '콘텐츠 상세', contents: '콘텐츠 목록', search: '검색 결과', premium: '프리미엄 목록', myskills: '마이 스킬', mycourses: '나의 학습', srskills: '스킬 전체보기', srcareers: '커리어 전체보기', dashboard: '마이클래스', myclass: '마이클래스', home: '홈', guest: '홈', skills: '스킬 목록', careers: '커리어 목록' };
const gxwFromLabel = h => GXW_FROM[(h || '').split('/')[0]] || '보던 화면';
function gxWarp(key, peek = true) {   // peek: 정보 패널에서 눌렀는지(107차: 상세 화면에서 누르면 false)
  S.gxFrom = { hash: location.hash.slice(1) || current[0], key, top: mainEl.scrollTop, peek };   // 갤럭시 패널의 '목록' 버튼으로 돌아올 곳
  gxWarm(); gxFocus(key);
}
function gxWarpBack() { const f = S.gxFrom; if (!f) return; S.gxFrom = null;
  if (!f.peek) { go(f.hash); setTimeout(() => { mainEl.scrollTop = f.top || 0; }, 0); return; }   // 107차: 상세 화면에서 왔으면 그 상세(보던 위치)로
  S.reopen = { key: f.key, top: f.top }; document.body.classList.add('pk-instant'); go(f.hash); const t0 = Date.now(), off = () => (document.querySelector('.sec.peeking > .peek') || Date.now() - t0 > 3000) ? setTimeout(() => document.body.classList.remove('pk-instant'), 120) : setTimeout(off, 50); off(); }   // 105차: 돌아올 때도 정보 패널은 미끄러져 들어오지 않고 그 크기 그대로 그 자리에
/* 110차: 갤럭시 왼쪽 위 기능 버튼에 '라이트로 보기' ↔ '다크로 보기'(갤럭시 원본의 배경 설정 light/space를 그대로 씀) — 갤럭시 화면에서만, 다른 화면(홈 배너 등)은 늘 다크.
   '보기 설정' 버튼은 숨김(V3 주입 CSS) */
function gxTheme() {
  const f = document.querySelector('#gxF iframe'); let d; try { d = f && f.contentDocument; } catch (e) { return; }
  if (!d || !d.getElementById('ptop')) return;
  const light = gxPg(current[0]) && !!S.gxLight;
  const b = d.querySelector(`.seg button[data-bg="${light ? 'light' : 'space'}"]`); if (b && b.getAttribute('aria-checked') !== 'true') b.click();
  document.getElementById('gx').classList.toggle('gx-light', light);   // 클래스 gx-lt는 펼치기 제한 토스트가 쓰고 있어 gx-light
  let t = d.getElementById('huLt'); const acts = d.querySelector('.trail-actions');
  if (!t && acts) { acts.insertAdjacentHTML('afterbegin', '<button class="icon-btn hu-lt" id="huLt" type="button"></button>'); t = d.getElementById('huLt'); t.addEventListener('click', () => { S.gxLight = !S.gxLight; gxTheme(); }); }
  if (t) { t.innerHTML = light ? `${ic('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', 16)}<span class="lbl">다크로 보기</span>` : `${ic('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>', 16)}<span class="lbl">라이트로 보기</span>`; t.title = light ? '다크로 보기' : '라이트로 보기'; t.setAttribute('aria-pressed', light); }
}
function gxBackBtn() {   // 갤럭시 오른쪽 패널 왼쪽 위 '보던 화면으로'(V5 4차 — 전에는 '콘텐츠 목록' 등 들어온 곳 이름 + 목록 아이콘)(정보 패널의 '갤럭시에서 보기'와 같은 자리) — 정보 패널에서 들어왔을 때만, 모바일 빼고
  const f = document.querySelector('#gxF iframe'); let d; try { d = f && f.contentDocument; } catch (e) { return; }
  const p = d && d.getElementById('panel'); if (!p) return;
  const mine = current[0] === 'mygalaxy', on = (mine || (current[0] === 'galaxy' && !!S.gxFrom)) && vp() !== 'mo';   // 나의 갤럭시 = 마이클래스로 돌아가기
  d.documentElement.classList.toggle('hu-back', on);
  let b = d.getElementById('huBack');
  if (!on) { if (b) b.remove(); return; }
  if (!b) { p.insertAdjacentHTML('afterbegin', `<button class="hu-back-btn" id="huBack" type="button">${I.left}<span>보던 화면으로</span></button>`); b = d.getElementById('huBack'); b.addEventListener('click', () => current[0] === 'mygalaxy' ? go('dashboard') : gxWarpBack()); }   // 아이콘 = 목록(≡) → 돌아가기 화살표(글자가 '목록'이 아니게 돼서)
  { const w = mine ? '마이클래스' : gxwFromLabel(S.gxFrom.hash), t = `${w}${josa(w, '으로', '로')} 돌아가기`; b.title = t; b.setAttribute('aria-label', t); }
}
/* 73차: 로그인 전 갤럭시 — 이용 안내를 마치면 목표 커리어 고르기(로그인 흐름의 마이커리어 고르기를 다크로, 하나만).
   고르면 그 커리어가 갤럭시 가운데 + 스킬 5개로 시작. 노드 펼치기는 5번까지, 그 뒤로는 아래 토스트로 로그인 안내 */
const GX_FREE = 5;
let gxGq = '';
function gxGoalPick(show) {
  const box = document.getElementById('gx'); let el = document.getElementById('gxGoal');
  if (!show) { if (el) { el.classList.add('out'); setTimeout(() => el.remove(), 260); } return; }
  if (el) return;
  box.insertAdjacentHTML('beforeend', `<div class="gx-goal" id="gxGoal" role="dialog" aria-label="목표 커리어 고르기"><div class="gg-card">
    <span class="gg-eb">시작하기 · 1단계</span><h2>목표로 할 커리어를<br>하나 골라 주세요</h2><p class="gg-sub">고른 커리어를 갤럭시 가운데에 두고, 필요한 스킬부터 뻗어 나가요</p>
    <label class="gg-srch">${I.search}<input id="ggq" placeholder="커리어·직무·스킬로 검색" autocomplete="off" value="${esc(gxGq)}"></label><div class="gg-list" id="ggList"></div>
    <div class="gg-row"><button class="gg-later" data-gg="later">나중에 고를게요</button><button class="btn gg-go" data-gg="go" disabled>이 커리어로 시작하기 ${I.right}</button></div></div></div>`);
  el = document.getElementById('gxGoal'); let pick = '';
  const draw = () => {
    const q = gxGq.trim(), list = q ? CAREERS.filter(c => c.k.includes(q) || c.fam.includes(q) || c.pool.some(k => k.includes(q))).slice(0, 12) : SUGGEST.map(careerOf).filter(Boolean);
    document.getElementById('ggList').innerHTML = list.length ? list.map(c => `<button class="${pick === c.k ? 'on' : ''}" data-k="${esc(c.k)}" aria-pressed="${pick === c.k}">${CI(c.tags[0], 18)}${esc(c.k)}<i>${esc(c.fam)}</i></button>`).join('') : NORES('sm dk');
    el.querySelector('[data-gg="go"]').disabled = !pick;
  };
  const inp = document.getElementById('ggq'); inp.oninput = () => { gxGq = inp.value; draw(); };
  el.addEventListener('click', e => {
    const k = e.target.closest('[data-k]'); if (k) { pick = pick === k.dataset.k ? '' : k.dataset.k; draw(); return; }   // 하나만 — 다른 것을 누르면 바뀌고, 같은 것을 다시 누르면 풀림
    const b = e.target.closest('[data-gg]'); if (!b) return;
    if (b.dataset.gg === 'later') { S.gxGoal = '-'; gxGoalPick(false); return; }
    if (pick) { S.gxGoal = pick; document.querySelectorAll('#gxCold .gc-it').forEach(x => x.classList.toggle('on', decodeURIComponent(x.dataset.gcgo) === 'careers/' + pick)); gxStart('career', pick, 'careers/' + encodeURIComponent(pick)); }
  });
  draw(); setTimeout(() => inp.focus({ preventScroll: true }), 300);
}
let gxLtT;
function gxLimitToast() {   // 펼치기 5번을 넘으면: 짧은 마케팅 문구 + 로그인 버튼(아래 토스트, 몇 초 뒤 사라짐)
  const box = document.getElementById('gx'); let el = document.getElementById('gxLt');
  if (!el) { box.insertAdjacentHTML('beforeend', `<div class="gx-lt" id="gxLt" role="status"><span class="gl-tx"><b>로그인하면 갤럭시를 끝까지 펼쳐 볼 수 있어요</b><small>배운 스킬이 내 갤럭시에 쌓이고, 다음에 배울 스킬까지 추천해 드려요</small></span><button class="gl-go" data-gl="login">로그인</button><button class="gl-x" data-gl="x" aria-label="닫기">${I.close}</button></div>`);
    el = document.getElementById('gxLt'); el.addEventListener('click', e => { const b = e.target.closest('[data-gl]'); if (!b) return; el.classList.remove('on'); if (b.dataset.gl === 'login') go('login'); }); }
  requestAnimationFrame(() => el.classList.add('on')); clearTimeout(gxLtT); gxLtT = setTimeout(() => el.classList.remove('on'), 5200);
}
/* 72차: 갤럭시 ↔ 오른쪽 패널 경계 손잡이 — 목록 정보 패널의 너비 조절 손잡이와 같은 모양. 마우스를 올리면 나타나고, 끌면 패널 너비(300 ~ 전체의 절반)가 바뀐다.
   로그인 후 = 갤럭시 안 오른쪽 패널, 로그인 전 갤럭시 화면 = '처음 오셨나요?' 패널. 조절한 너비는 콘텐츠 정보 패널과 함께 씀(88차, 저장 안 함), 두 번 누르면 기본 너비 */
const gpwDef = () => Math.round(Math.min(600, Math.max(380, (innerWidth - ((document.getElementById('lnb') || {}).offsetWidth || 0)) * .42)));   // 93차: 콘텐츠 정보 패널과 같은 기본 너비(CSS --pkd) — 넓은 화면 600px, 좁아질수록 380px까지
function gpwApply() {
  const w = S.pkw || gpwDef(), box = document.getElementById('gx'); box.style.setProperty('--gpw', w + 'px');   // 88차: 콘텐츠 정보 패널과 같은 너비 값(S.pkw)을 함께 씀
  try { const h = box.querySelector('#gxF iframe').contentDocument.documentElement; h.style.setProperty('--hu-pw', w + 'px'); h.classList.add('hu-pwset'); h.classList.toggle('hu-gpanel', !!document.getElementById('gxCold')); h.classList.toggle('hu-gpage', document.body.classList.contains('gx-page')); } catch (e) {}   // 갤럭시가 처음 뜰 때 html 클래스를 다시 쓰므로 여기서 다시 맞춘다
}
function gxRzSync() {
  const box = document.getElementById('gx'), fr = document.getElementById('gxF'); if (!box || !fr) return;
  const on = !box.hidden && vp() !== 'mo' && !box.classList.contains('gx-mini') && fr.clientWidth > 760 && (S.auth || !!document.getElementById('gxCold'));
  box.classList.toggle('gx-rzon', on); gpwApply();
}
(function gxRz() {
  const fr = document.getElementById('gxF'); if (!fr) return;
  fr.insertAdjacentHTML('beforeend', '<div class="gx-rz" id="gxRz" title="끌어서 갤럭시 · 패널 너비 조절 (두 번 누르면 기본)"><i></i></div>');
  const rz = document.getElementById('gxRz'); let on = false, raf = 0;
  const doc = () => { try { return fr.querySelector('iframe').contentDocument.documentElement; } catch (e) { return null; } };
  const nudge = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { try { fr.querySelector('iframe').contentWindow.dispatchEvent(new Event('resize')); } catch (e) {} }); };
  rz.addEventListener('pointerdown', e => { on = true; rz.setPointerCapture(e.pointerId); document.getElementById('gx').classList.add('rz'); const h = doc(); if (h) h.classList.add('hu-rz'); e.preventDefault(); });
  rz.addEventListener('pointermove', e => { if (!on) return; const r = fr.getBoundingClientRect(), max = Math.max(300, r.width * .5);   // 73차: 최대 = 전체의 가운데(절반)까지
    S.pkw = Math.round(Math.max(320, Math.min(max, r.right - e.clientX - 16))); document.documentElement.style.setProperty('--pkw', S.pkw + 'px'); gpwApply(); nudge(); });   // 88차: 갤럭시에서 넓혀도 콘텐츠 패널 너비와 같은 값(상자 오른쪽 16px 띄움 반영)
  const end = () => { if (!on) return; on = false; document.getElementById('gx').classList.remove('rz'); const h = doc(); if (h) h.classList.remove('hu-rz'); nudge(); };
  rz.addEventListener('pointerup', end); rz.addEventListener('pointercancel', end);
  rz.addEventListener('dblclick', () => { S.pkw = 0; document.documentElement.style.removeProperty('--pkw'); gpwApply(); nudge(); });
  new ResizeObserver(() => gxRzSync()).observe(fr);
})();
function bindIntro() { const x = document.getElementById('introX'); if (x) x.onclick = () => { S.introOff = true; x.closest('.intro').remove(); }; }

/* ---------- 위쪽 바 · 왼쪽 메뉴 ---------- */
const SECTION = { mygalaxy: 'me', galaxy: 'galaxy', guest: 'home', home: 'home', contents: 'contents', c: 'contents', skills: 'skills', careers: 'careers', premium: 'premium', myclass: 'me', dashboard: 'me', profile: 'me', settings: 'me', noti: 'me', myskills: 'me', mycourses: 'me', purchases: 'me' };   // me = 모바일 아래 메뉴 「프로필」 칸(2026-12-07)
/* V5 3차: 위쪽 바 'HU Plus' = 오른쪽 아래 화살표로 펼치는 메뉴 — HU+ 구독 서비스 2개(휴넷CEO · 리더십저니, PLUS)를 새 창으로. 항목 오른쪽 ↗ = 새 창 */
const tplusHTML = () => `<div class="pc tplus"><button type="button" class="tplus-b" data-tplus aria-haspopup="true" aria-expanded="false">HU Plus${I.down}</button><div class="tplus-pop" role="menu" hidden><p class="tplus-h">HU+ 구독 서비스</p>${PLUS.map(p => `<a class="tplus-i hp-${p.k}" role="menuitem" href="${p.url}" target="_blank" rel="noopener noreferrer" title="${p.name}(새 창)"><span class="hp-logo">${HUNET_MARK}</span><span class="tplus-t"><b>${p.name}</b><small>${p.tag}</small></span><span class="tplus-o">${I.out}</span></a>`).join('')}</div></div>`;
const tplusSet = (w, open) => { w.classList.toggle('on', open); w.querySelector('.tplus-pop').hidden = !open; w.querySelector('[data-tplus]').setAttribute('aria-expanded', open); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-tplus]'); const w = document.querySelector('.tplus');
  if (b) { tplusSet(b.parentElement, !b.parentElement.classList.contains('on')); return; }
  if (w && w.classList.contains('on') && (!w.contains(e.target) || e.target.closest('.tplus-i'))) tplusSet(w, false);
});
document.addEventListener('keydown', e => { const w = document.querySelector('.tplus.on'); if (e.key === 'Escape' && w) { tplusSet(w, false); w.querySelector('[data-tplus]').focus(); } });

function renderChrome(page) {
  const authed = S.auth, on = SECTION[page] || '';
  const now = new Date(), hhmm = now.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
  document.getElementById('top').innerHTML = `<button type="button" class="tmenu" data-mnav aria-label="${mnavLbl()}" aria-haspopup="dialog" aria-expanded="false" aria-controls="mnav">${I.menu}<i class="tmenu-dot" aria-hidden="true" ${authed && unread() ? '' : 'hidden'}></i></button><a class="brand" href="#${authed ? 'home' : 'guest'}" aria-label="휴넷 유니버시티 홈">${HU_LOGO}${HU_MARK}</a>
    <label class="tsearch">${I.search}<input id="gq" placeholder="원하는 콘텐츠를 검색해 보세요" autocomplete="off" value="${page === 'search' || page === 'srskills' || page === 'srcareers' ? esc(S.q) : ''}"><button type="button" class="tclr" data-gclr aria-label="검색어 지우기" title="검색어 지우기">${LG_CLR}</button><div class="ac-box" id="acBox"></div></label><button class="tcancel" data-mcancel>취소</button>
    <div class="tright">${tplusHTML()}<a class="pc tbiz" href="javascript:void 0">${ic('<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16"/><path d="M15 9h4a1 1 0 0 1 1 1v11"/><path d="M3 21h18"/><path d="M8 8h3M8 12h3M8 16h3"/>', 16)}<span>기업교육</span></a><button class="tm" data-msearch aria-label="검색">${I.search}</button>${authed ? `<button class="tm" data-mpanel="noti" aria-label="${ntLbl()}">${navIco('bell')}<em class="nbadge" ${unread() ? '' : 'hidden'}>${unread()}</em><i class="tm-dot" aria-hidden="true" ${unread() ? '' : 'hidden'}></i></button><button class="tm tm-av" data-mdash aria-label="마이클래스"><img src="${AV}" alt=""></button>` : `<a class="btn ink sm" href="#login">로그인</a>`}</div><button type="button" class="tcat" id="tcat" aria-label="콘텐츠 카테고리 바꾸기" aria-haspopup="dialog"></button><button type="button" class="tcat-f" id="tcatF" aria-label="필터" aria-haspopup="dialog" hidden>${I.filter}<em hidden></em></button>`;   // 비로그인: 로그인 버튼이 맨 오른쪽
  // 63차: 왼쪽 메뉴(모바일 아래 메뉴)에서 커리어 · 스킬을 뺌 — 스킬 · 커리어 상세는 스킬 갤럭시 패널 · 홈 · 검색 · 상세 페이지 안 링크로 들어감(목록 화면 #skills · #careers는 그대로 있음)
  // 64차: 홈을 빼고(로고가 홈) 맨 위에 '갤럭시'(#galaxy — 콘텐츠 칸을 스킬 갤럭시로 채운 화면). 마이클래스는 왼쪽 메뉴에서 빼고(맨 위 프로필이 마이클래스) 모바일 아래 메뉴에만(.mo)
  const nav = [['home', '#' + (authed ? 'home' : 'guest'), 'home', '홈'], ['galaxy', '#galaxy', 'orbit', '스킬갤럭시'], ['contents', '#contents', 'play', '콘텐츠'], ['premium', '#premium', 'premium', '프리미엄'], ['find', '#contents', 'fnd', '찾기']];
  // 2026-12-07(사용자 지정 — 모바일 아래 메뉴): 홈 · 스킬갤럭시 · 콘텐츠 · 프리미엄 · 찾기 · 프로필(+ 오른쪽 끝 바로 가기는 임시). 홈 · 찾기 · 프로필은 모바일만(.mo), 프리미엄은 모바일에도. 마이클래스 칸은 뺌(프로필 → 마이 대시보드 서랍)
  document.getElementById('lnb').innerHTML = `<div class="lp on ${lpCur() ? 'cur' : ''}"><button class="lp-btn" id="lpBtn" aria-label="${authed ? '마이클래스' : '로그인'}"><img class="lp-av" src="${authed ? AV : AV_DEF}" alt=""><span>${authed ? '마이클래스' : '로그인'}</span></button>${authed ? `<button type="button" class="lp-nt nbadge" data-panel="noti" aria-label="안 읽은 알림 보기" title="안 읽은 알림" ${unread() ? '' : 'hidden'}>${unread()}</button>` : ''}</div>` + nav.map(([k, h, icn, l], i) => { const d = NAVDOM[k]; return `<a href="${h}" class="${on === k ? 'on' : ''} ${k === 'home' || k === 'find' ? 'mo' : ''}" ${k === 'find' ? 'data-fnd' : ''} ${d ? `data-dom="${d}"` : ''}>${d ? navSym(d) : navIco(icn)}<span>${l}</span></a>`; }).join('') + `<a class="mo lnb-pf ${on === 'me' ? 'on' : ''}" href="#${authed ? 'dashboard' : 'login'}"><img class="lnb-av" src="${authed ? AV : AV_DEF}" alt=""><span>${authed ? `프로필${unread() ? ` · 안 읽은 알림 ${unread()}개` : ''}` : '로그인'}</span><i class="lnb-dot" aria-hidden="true" ${authed && unread() ? '' : 'hidden'}></i></a>`   // 프로필: 로그인 전이면 로그인 화면, 로그인했으면 마이클래스 화면(2026-12-07 — 서랍 아님). 안 읽은 알림이 있으면 사진 오른쪽 위 빨간 점(위쪽 바 알림 대신)
    + (authed ? `<a class="pc lnb-set ${page === 'settings' ? 'on' : ''}" href="#settings" data-panel="set">${navIco('gear')}<span>설정</span></a>` : '')   // 2026-12-04 사용자 지정: 알림 = 프로필 사진 오른쪽 아래 작은 종(.lp-nt), 설정 = 맨 아래 고객행복센터 바로 위   // 104차: 알림 · 설정은 로그인한 뒤에만
    + `<a class="pc lnb-cs" href="https://www.hunet.co.kr/CustomerCenter/Index" target="_blank" rel="noopener noreferrer" title="고객행복센터(새 창)">${navIco('cs')}<span>고객<br>행복센터</span></a>`   // 108차: 맨 아래 고정 고객행복센터
    + `<button type="button" class="lnb-dn" data-dnopen aria-label="바로 가기 열기" title="바로 가기" aria-expanded="${document.getElementById('dn')?.classList.contains('show') ? 'true' : 'false'}">${DN_ICO}</button>`;   // 2026-12-07(사용자 지정): 모바일 아래 메뉴 오른쪽 구석 = 다이렉트 네비 열기(모바일에서만 보임)
  document.querySelectorAll('.lnb [data-panel]').forEach(a => a.onclick = e => { e.preventDefault(); openPanel(a.dataset.panel); });
  document.querySelectorAll('.lnb [data-fnd]').forEach(a => a.onclick = e => { e.preventDefault(); fndGo(); });   // 모바일 아래 메뉴 「찾기」 = 콘텐츠 목록 + 전체 화면 찾기
  if (gxPg(page) && vp() !== 'mo') {   // 71차: 갤럭시 화면에서는 왼쪽 메뉴 뒤에도 갤럭시와 같은 흘러가는 별(밀도는 넓이에 맞춰, 큰 구 윤곽선 없이) — 메뉴까지 갤럭시의 한 영역처럼
    const lnb = document.getElementById('lnb'); lnb.insertAdjacentHTML('afterbegin', '<canvas class="au-sky lnb-sky" aria-hidden="true"></canvas>');
    skyRun(lnb.querySelector('.lnb-sky'), { net: false, n: Math.max(16, Math.round(300 * lnb.clientWidth * innerHeight / (1600 * 1000))) });
  }
  const top = document.getElementById('top');   // 모바일 위쪽 바: 검색(누르면 바 전체가 검색 칸) · 알림 · 프로필(마이 대시보드 서랍)
  top.querySelector('[data-mnav]').onclick = mnavOpen;   // 2026-12-07: 햄버거 = 전체 메뉴
  top.querySelector('#tcatF').onclick = () => openFinder();   // 2026-12-09(사용자 지정): 떠 있는 카테고리 알약 오른쪽 끝 필터 = 목록 위 필터 버튼과 같은 창
  top.querySelector('#tcat').onclick = () => current[0] === 'search' ? top.querySelector('[data-msearch]').click() : mnavOpen();   // 2026-12-09(사용자 지정): 검색 결과에서 떠 있는 제목을 누르면 = 검색 칸(검색어가 든 채로 — 바로 고쳐 찾기)   // 2026-12-09(사용자 지정): 모바일 콘텐츠 목록 떠 있는 가운데 카테고리를 누르면 = 글로벌 메뉴(콘텐츠 화면이라 카테고리 칸을 펼친 채로 · 고른 카테고리가 보이게)
  top.querySelector('[data-msearch]').onclick = () => { topHide(false); document.body.classList.add('m-search'); document.getElementById('gq').focus({ preventScroll: true }); if (scrollX) scrollTo(0, scrollY); };   // 2026-12-07: 검색 칸으로 화면이 가로로 밀리지 않게
  top.querySelector('[data-mcancel]').onclick = () => { document.body.classList.remove('m-search'); document.getElementById('acBox').classList.remove('on'); };
  top.querySelectorAll('[data-mpanel]').forEach(b => b.onclick = () => openPanel(b.dataset.mpanel));
  top.querySelectorAll('[data-mdash]').forEach(b => b.onclick = () => { if (S.dov && S.panel === 'dash') return dovSet(false); S.panel = 'dash'; renderDash(); dovSet(true); });
  syncTopM();
  document.getElementById('lpBtn').onclick = () => { if (!S.auth) return go('login'); S.panel = 'dash'; go('dashboard'); };   // 67차: 펼치는 동작 없이 마이 대시보드 화면으로 이동(PC · 태블릿)   // 66차: 왼쪽 맨 위 프로필 = 마이 대시보드를 크게 펼친 화면(#dashboard, 태블릿은 대시보드 서랍). 회원정보는 대시보드 이름 옆 연필
  const gq = document.getElementById('gq'), box = document.getElementById('acBox');
  const mark = (t, q) => { const i = t.indexOf(q); return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<mark>' + esc(q) + '</mark>' + esc(t.slice(i + q.length)); };
  /* 32차: 검색창을 누르면(비어 있을 때) 최근 검색어(지우기·전체 삭제) + (V5 4차) 추천 검색어 + 인기 검색어 1~8. 글자를 치면 기존 자동완성 */
  const ts = gq.closest('.tsearch'), saveRecent = () => { try { localStorage.setItem('hu-v5-recent', JSON.stringify(S.recent)); } catch (e) {} };
  const doSearch = (q, tab = '전체', pk = null) => { q = (q || '').trim(); if (!q) return; S.recent = [q, ...S.recent.filter(x => x !== q)].slice(0, 10); saveRecent(); S.srTab = tab; S.srTy = '전체'; S.srPk = pk; gq.blur(); go('search/' + encodeURIComponent(q)); };   // 새로 검색하면 전체 탭부터(정책서 §4-13) · 추천 검색어는 그 탭 + 정보 패널(pk)
  const focusPanel = () => {
    box.innerHTML = `<div class="sp-sec"><div class="sp-h"><b>최근 검색어</b>${S.recent.length ? '<button type="button" data-rclear>전체 삭제</button>' : ''}</div>${S.recent.length ? `<div class="sp-chips">${S.recent.map(q => `<span class="sp-chip"><button type="button" data-q="${esc(q)}">${esc(q)}</button><button type="button" class="x" data-rdel="${esc(q)}" aria-label="${esc(q)} 지우기">${I.x}</button></span>`).join('')}</div>` : '<p class="sp-empty">최근 검색어가 없어요</p>'}</div>
      ${(R => `<div class="sp-sec sp-rc"><div class="sp-h"><b>${R.mine ? '추천 검색어' : '요즘 많이 보는'}</b>${R.mine ? `<span>${esc(R.mine.k)} 커리어 기준</span>` : ''}</div><div class="sp-chips">${R.items.map(x => `<button type="button" class="sp-rq" data-rq="${esc(x.q)}" data-rk="${esc(x.k)}" data-rt="${x.t}" title="${esc(x.q)}">${SYM(x.d)}<span>${esc(x.q)}</span></button>`).join('')}</div></div>`)(recoQ())}
      <div class="sp-sec"><div class="sp-h"><b>인기 검색어</b></div><ol class="sp-pop">${POP_Q.map((q, i) => `<li><button type="button" data-q="${esc(q)}"><em class="${i < 4 ? 'hot' : ''}">${i + 1}</em>${esc(q)}</button></li>`).join('')}</ol></div>`;
    box.classList.add('on', 'focus'); ts.classList.add('open'); acFit();
  };
  gq.onfocus = () => { if (!gq.value.trim()) focusPanel(); };
  /* V5 4차(사용자 지정 2026-12-04): 검색창에 포커스가 있고 글자가 있으면 맨 오른쪽 지우기(x) — 누르면 비우고 포커스 그대로 최근 · 인기 검색어 */
  const hasV = () => ts.classList.toggle('has-v', !!gq.value); hasV();
  const clr = ts.querySelector('[data-gclr]'); clr.onmousedown = e => e.preventDefault();   // 눌러도 검색창 포커스가 풀리지 않게
  clr.onclick = e => { e.preventDefault(); e.stopPropagation(); gq.value = ''; hasV(); gq.focus(); focusPanel(); };
  box.onmousedown = e => e.preventDefault();   // 패널 안을 눌러도 검색창 포커스가 풀리지 않게
  box.onclick = e => {
    const del = e.target.closest('[data-rdel]'); if (del) { S.recent = S.recent.filter(x => x !== del.dataset.rdel); saveRecent(); focusPanel(); return; }
    if (e.target.closest('[data-rclear]')) { S.recent = []; saveRecent(); focusPanel(); return; }
    const rq = e.target.closest('[data-rq]'); if (rq) { doSearch(rq.dataset.rq, rq.dataset.rt, rq.dataset.rk); return; }   // 추천 검색어 = 검색 + 결과 화면에서 그 항목 정보 패널
    const q = e.target.closest('[data-q]'); if (q) { doSearch(q.dataset.q); return; }
    const ap = e.target.closest('[data-acpk]'); if (ap) { const k = ap.dataset.acpk, d = pkDock(); box.classList.remove('on'); document.body.classList.remove('m-search'); gq.blur(); if (!(PK && PK.sec === d && PK.key === k && d.classList.contains('peeking'))) openPeek(d, k); return; }   // 스킬 · 커리어 → 그 자리 오른쪽 정보 패널(이미 열린 것이면 그대로)
    const all = e.target.closest('a[href^="#search/"]'); if (all) { e.preventDefault(); doSearch(decodeURIComponent(all.getAttribute('href').slice(8))); }
  };
  gq.oninput = () => {
    hasV(); const q = gq.value.trim(); if (!q) { focusPanel(); return; } box.classList.remove('focus'); ts.classList.remove('open');
    const sk = SKILLS.filter(s => s.k.includes(q)).slice(0, 3), cr = CAREERS.filter(c => c.k.includes(q)).slice(0, 2), ct = ALL.filter(c => c.name.includes(q)).slice(0, 4);
    if (!ALL.some(c => c.name.includes(q)) && !SKILLS.some(s => s.k.includes(q) || s.fam.includes(q)) && !CAREERS.some(c => c.k.includes(q) || c.fam.includes(q) || c.pool.some(k => k.includes(q)))) { box.innerHTML = NORES('sm'); box.classList.add('on'); return; }   // V5 4차: 통합검색 결과도 없으면 '전체 결과 보기' 대신 같은 안내
    /* 2026-12-08(사용자 지정 — PC · 모바일): 앞 아이콘 = 스킬은 그 스킬 그룹 대표 아이콘(FI — 통합검색 스킬 줄과 같음), 직무는 커리어 아이콘(산 + 깃발, 정보 패널과 같음),
       콘텐츠는 콘텐츠 기호(초록 원 + 재생, 갤럭시 · 추천 검색어와 같음). 오른쪽 「스킬」 · 「커리어」 칩은 없앰 */
    box.innerHTML = (sk.length ? '<p>스킬</p>' + sk.map(s => `<button type="button" data-acpk="skills/${encodeURIComponent(s.k)}"><span class="ac-ic">${FI(s.g, 22)}</span><span>${mark(s.k, q)}</span></button>`).join('') : '')   // V5 4차: 스킬 · 커리어 = 상세 화면(쓰지 않음) 대신 오른쪽 정보 패널
      + (cr.length ? '<p>직무</p>' + cr.map(c => `<button type="button" data-acpk="careers/${encodeURIComponent(c.k)}"><span class="ac-ic">${CIM(22)}</span><span>${mark(c.k, q)}</span></button>`).join('') : '')
      + (ct.length ? '<p>콘텐츠</p>' + ct.map(c => `<a href="#c/${c.cd}"><span class="ac-ic">${SYM('content')}</span><span class="clamp1">${mark(c.name, q)}</span></a>`).join('') : '')
      + `<a href="#search/${encodeURIComponent(q)}">${I.search}<span>‘${esc(q)}’ 전체 결과 보기</span></a>`;
    box.classList.add('on'); acFit();
  };
  gq.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing && gq.value.trim()) doSearch(gq.value); else if (e.key === 'Escape') gq.blur(); };
  gq.onblur = () => setTimeout(() => { box.classList.remove('on', 'focus'); ts.classList.remove('open'); }, 150);
}

/* ---------- 2026-12-07(사용자 지정 — 모바일 · 태블릿 세로): 글로벌 메뉴(햄버거로 여는 전체 메뉴, .mnav — 이름은 사용자 지정) ----------
   아래 메뉴(모바일) · 왼쪽 메뉴(태블릿 세로)를 빼고 위쪽 바 왼쪽 햄버거 하나로 모든 화면에 간다(모바일 가로 · 태블릿 가로 · PC는 그대로).
   누르면 화면 전체를 덮는 메뉴: 맨 위 로고 · 닫기 / 프로필 사진 + 마이클래스(로그인 전 = 로그인, 안 읽은 알림 = 오른쪽 빨간 숫자 → 알림 — 왼쪽 메뉴와 같음) · 스킬갤럭시 · 콘텐츠 · 프리미엄 | HU+ 구독 서비스(휴넷CEO · 리더십저니, 새 창) | 기업교육 · 고객센터 · 설정(아이콘 + 글자 가로 줄).
   위쪽 바 HU Plus · 기업교육은 모바일 · 태블릿 세로에서 이 메뉴 안으로(태블릿 가로 · PC는 위쪽 바 그대로).
   콘텐츠 = 이름을 누르면 콘텐츠 목록, 오른쪽 ›를 누르면 왼쪽 칸이 좁아지며 오른쪽 칸에 카테고리 세로 목록 — 고르면 그 카테고리 콘텐츠 목록(지금 콘텐츠 화면)으로 바로 */
function mnavOn() { return matchMedia('(max-width:767px),(max-width:1199px) and (orientation:portrait)').matches; }
function mnavLbl() { const n = S.auth ? unread() : 0; return `전체 메뉴 열기${n ? ` · 안 읽은 알림 ${n}개` : ''}`; }
function mnavDot() { const n = S.auth ? unread() : 0; document.querySelectorAll('.top [data-mnav]').forEach(b => { b.setAttribute('aria-label', mnavLbl()); const d = b.querySelector('.tmenu-dot'); if (d) d.hidden = !n; }); }
function mnavHTML() {
  const a = S.auth, page = current[0] || '', sec = SECTION[page] || '', n = a ? unread() : 0, meOn = sec === 'me' && page !== 'settings' && page !== 'noti';
  const row = (on, href, ico, label, cls = '', extra = '', attrs = '') => `<a class="mn-i ${cls} ${on ? 'on' : ''}" href="${href}" ${on ? 'aria-current="page"' : ''} ${attrs}>${ico}<span class="mn-t">${label}</span>${extra}</a>`;
  return `<div class="mn-h"><a class="mn-brand" href="#${a ? 'home' : 'guest'}" aria-label="휴넷 유니버시티 홈">${HU_MARK}</a><button type="button" class="mn-x" data-mnx aria-label="메뉴 닫기">${I.x}</button></div>
    <div class="mn-cols">
      <nav class="mn-l" aria-label="전체 메뉴">
        <div class="mn-i mn-me ${meOn ? 'on' : ''}"><a href="#${a ? 'dashboard' : 'login'}" ${meOn ? 'aria-current="page"' : ''}><span class="mn-av"><img src="${a ? AV : AV_DEF}" alt="">${n ? '<i class="mn-dot" aria-hidden="true"></i>' : ''}</span><span class="mn-t">${a ? '마이클래스' : '로그인'}</span></a>${n ? `<a class="mn-nt" href="#noti" aria-label="안 읽은 알림 ${n}개 보기" title="안 읽은 알림"><b>${n}</b></a>` : ''}</div>
        ${row(sec === 'galaxy', '#galaxy', navIco('orbit'), '스킬갤럭시')}
        <div class="mn-i mn-ct ${sec === 'contents' ? 'on' : ''}"><a href="#contents" ${sec === 'contents' ? 'aria-current="page"' : ''}>${navSym('content')}<span class="mn-t">콘텐츠</span></a><button type="button" class="mn-sub" data-mnsub aria-expanded="false" aria-controls="mnCat" aria-label="콘텐츠 카테고리 보기">${I.right}</button></div>
        ${row(sec === 'premium', '#premium', navIco('premium'), '프리미엄')}
        <hr>
        <p class="mn-g">HU+ 구독 서비스</p>
        ${PLUS.map(p => row(false, p.url, `<span class="hp-logo">${HUNET_MARK}</span>`, p.name, `mn-s mn-hp hp-${p.k}`, `<span class="mn-o">${I.out}</span>`, `target="_blank" rel="noopener noreferrer" title="${p.name}(새 창)"`)).join('')}
        <hr>
        ${row(false, 'javascript:void 0', `<span class="ni">${I.biz}</span>`, '기업교육', 'mn-s', `<span class="mn-o">${I.out}</span>`)}
        <div class="mn-end">${a ? row(page === 'settings', '#settings', navIco('gear'), '설정', 'mn-s') : ''}
        ${row(false, 'https://www.hunet.co.kr/CustomerCenter/Index', navIco('cs'), '고객센터', 'mn-s', `<span class="mn-o">${I.out}</span>`, 'target="_blank" rel="noopener noreferrer" title="고객센터(새 창)"')}</div>   <!-- 2026-12-07(사용자 지정): 설정 → 고객센터 순서로 왼쪽 칸 맨 아래 -->
      </nav>
      <div class="mn-r" id="mnCat" role="group" aria-label="콘텐츠 카테고리">${CATS.map(c => {   // 2026-12-07(사용자 지정): 1뎁스 아래 2뎁스(세부 분류)까지 모두 — 둘 다 누르면 그 카테고리 콘텐츠 목록으로
        const ct = page === 'contents' && S.cat === c, on = ct && S.cat2 === '전체', subs = SUBS[c] ? SUBS[c].o : [];
        return `<div class="mn-cg"><button type="button" class="mn-c ${on ? 'on' : ''}" data-gocat="${esc(c)}" ${on ? 'aria-current="true"' : ''}><span>${esc(c)}</span>${on ? I.check : ''}</button>${subs.map(t => { const o2 = ct && S.cat2 === t; return `<button type="button" class="mn-c2 ${o2 ? 'on' : ''}" data-gocat="${esc(c)}" data-gosub="${esc(t)}" ${o2 ? 'aria-current="true"' : ''}><span>${esc(t)}</span>${o2 ? I.check : ''}</button>`; }).join('')}</div>`; }).join('')}</div>
    </div>`;
}
function mnavEl() {
  let m = document.getElementById('mnav'); if (m) return m;
  m = document.createElement('div'); m.className = 'mnav'; m.id = 'mnav'; m.hidden = true;
  m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', '전체 메뉴');
  document.body.appendChild(m);
  const back = () => { mnavClose(); const b = document.querySelector('.top [data-mnav]'); if (b) b.focus({ preventScroll: true }); };
  m.addEventListener('click', e => {
    if (e.target.closest('[data-mnx]')) return back();
    const sb = e.target.closest('[data-mnsub]');
    if (sb) { const on = m.classList.toggle('sub'); sb.setAttribute('aria-expanded', on); sb.setAttribute('aria-label', on ? '콘텐츠 카테고리 닫기' : '콘텐츠 카테고리 보기'); return; }
    if (e.target.closest('a[href]')) mnavClose();   // 같은 화면 링크를 눌러도 닫힘(다른 화면은 render()가 닫음) · 카테고리(data-gocat)는 콘텐츠 목록을 그리며 닫힘
  });
  m.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); return back(); }
    if (e.key !== 'Tab') return;
    const f = [...m.querySelectorAll('a[href], button')].filter(x => x.offsetParent !== null); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  return m;
}
function mnavOpen() {
  if (!mnavOn()) return;
  const m = mnavEl(), ct = current[0] === 'contents'; clearTimeout(m._t); m.innerHTML = mnavHTML(); m.classList.toggle('sub', ct); m.hidden = false;   // 콘텐츠 화면에서 열면 카테고리를 펼친 채로
  if (ct) { const sb = m.querySelector('[data-mnsub]'); sb.setAttribute('aria-expanded', 'true'); sb.setAttribute('aria-label', '콘텐츠 카테고리 닫기'); }
  const cr = m.querySelector('.mn-r'), co = cr && cr.querySelector('.on'); if (co) requestAnimationFrame(() => { cr.scrollTop = Math.max(0, co.offsetTop - cr.clientHeight / 3); });   // 고른 카테고리(2뎁스 포함)가 보이게
  const b = document.body; b.classList.remove('m-search', 'top-hide'); document.getElementById('acBox')?.classList.remove('on');
  void m.offsetWidth; m.classList.add('on'); b.classList.add('mnav-open');
  document.querySelectorAll('.top [data-mnav]').forEach(x => x.setAttribute('aria-expanded', 'true'));
  m.querySelector('[data-mnx]').focus({ preventScroll: true });
}
function mnavClose(now) {
  const m = document.getElementById('mnav'); if (!m || m.hidden) return;
  m.classList.remove('on'); document.body.classList.remove('mnav-open');
  document.querySelectorAll('.top [data-mnav]').forEach(x => x.setAttribute('aria-expanded', 'false'));
  clearTimeout(m._t); if (now) m.hidden = true; else m._t = setTimeout(() => { if (!m.classList.contains('on')) m.hidden = true; }, 300);
}
addEventListener('resize', () => { if (!mnavOn()) mnavClose(true); });
/* 2026-12-07(사용자 지정 — 모바일): 아래로 내리면 위쪽 바(바탕 · 로고)는 위로 올라가고 햄버거 · 검색만 그 자리에 유리처럼 떠 있음(뒤 화면이 흐리게 비침).
   위로 올리면 바가 다시 내려와 그 자리에 붙음. 맨 위 근처 · 검색 중 · 메뉴 · 시트가 열린 동안은 바 그대로 */
/* 2026-12-09(사용자 지정): 모바일 통합검색 키보드 방어 — 검색 입력칸을 누르면 키보드가 올라와 아래 인기 검색어가 키보드 뒤에 가려 끝까지 볼 수 없던 것.
   키보드가 올라와 있는 동안 펼친 검색 상자(#acBox) 높이 = 상자 위 끝 ~ 키보드 위(보이는 영역 visualViewport 아래 끝)로 줄여 상자 안에서 끝까지 스크롤. 키보드가 내려가면 원래대로 */
const acFit = () => {
  const box = document.getElementById('acBox'), vv = window.visualViewport; if (!box || !vv) return;
  const kb = vp() === 'mo' && box.classList.contains('on') && innerHeight - vv.height > 120;
  box.style.maxHeight = kb ? `${Math.max(120, Math.round(vv.offsetTop + vv.height - box.getBoundingClientRect().top))}px` : '';
};
window.visualViewport?.addEventListener('resize', acFit); window.visualViewport?.addEventListener('scroll', acFit);
function topHide(on) { document.body.classList.toggle('top-hide', !!on); }
let tbY = 0;
addEventListener('scroll', () => {
  const y = Math.max(0, scrollY), b = document.body;
  if (vp() !== 'mo' || y < 8 || b.classList.contains('bare') || b.classList.contains('m-search') || b.classList.contains('mnav-open') || document.documentElement.classList.contains('lock')) { if (y < 8 || vp() !== 'mo') topHide(false); tbY = y; return; }
  if (b.classList.contains('top-hide')) { if (y > tbY) tbY = y; else if (y < tbY - 8) { topHide(false); tbY = y; } }
  else { if (y < tbY) tbY = y; else if (y > tbY + 8 && y > 56) { topHide(true); tbY = y; } }
}, { passive: true });

/* ---------- 두 번째 패널: 마이 대시보드 (모든 페이지에서 고정) ---------- */
const fold = (key, label, body, extra = '') => `<section class="ds ${S.open[key] ? '' : 'closed'} ${extra}"><div class="lbl fold" data-fold="${key}">${label}${S.open[key] ? I.up : I.chev}</div><div class="bd">${body}</div></section>`;
/* 화면 폭: PC(1200~) = 지금 틀 그대로 · 태블릿(768~1199) = 왼쪽 메뉴 + 서랍형 마이 대시보드 · 모바일(~767) = 아래 탭 + 전체 화면 서랍 */
const vp = () => innerWidth >= 1200 ? 'pc' : innerWidth >= 768 ? 'tab' : 'mo';
const tabP = () => vp() === 'tab' && matchMedia('(orientation:portrait)').matches;   // 태블릿 세로(768~1199 · 세로) — 2026-12-09(사용자 지정): 마이클래스 = 모바일 구성을 넓혀 씀
const wide = () => vp() === 'pc';   // 접기·크게 보기는 PC에서만(태블릿·모바일은 서랍으로 연다)
const dclose = `<button class="dtog dx" data-dclose aria-label="마이클래스 닫기">${I.close}</button>`;
function dovSet(on) {   // 태블릿·모바일: 마이 대시보드 서랍 열기·닫기
  if (on && !S.dov && S.skView === 'radar') { S.skView = 'list'; renderDash(); }   // 서랍 마이클래스도 열 때마다 마이 스킬 = 목록 보기(사용자 지정 2026-12-04)
  S.dov = !!on; const b = document.body;
  if (!b.classList.contains('dov-anim')) { b.classList.add('dov-anim'); void document.getElementById('dash').offsetWidth; }
  b.classList.toggle('dov-open', S.dov && b.classList.contains('dash-ov'));
  if (S.dov) document.getElementById('dash').scrollTop = 0;
  syncLnbPanel(); syncTopM(); lockSync();
}
const lockSync = () => { const b = document.body; document.documentElement.classList.toggle('lock', vp() === 'mo' && (b.classList.contains('pk-open') || b.classList.contains('dov-open') || b.classList.contains('gx-big'))); };   // 모바일: 시트·서랍·갤럭시 전체 화면이 열리면 뒤 페이지는 멈춘다
/* 2026-12-09(사용자 지정 — 모바일 위쪽 바 알림 종 + 새 알림 점): 종 = 로그인했을 때만, 안 읽은 알림이 있으면 오른쪽 위 빨간 점(.tm-dot — 모바일은 숫자 대신 점, 태블릿 · PC는 숫자 그대로) */
const ntLbl = () => { const k = S.auth ? unread() : 0; return k ? `알림 — 안 읽은 알림 ${k}개` : '알림'; };
function syncTopM() { document.querySelectorAll('.top [data-mpanel]').forEach(b => b.classList.toggle('on', !!S.dov && S.panel === b.dataset.mpanel)); const n = document.querySelector('.top .nbadge'); if (n) { const k = unread(); n.textContent = k; n.hidden = !k; } const nb = document.querySelector('.top [data-mpanel="noti"]'); if (nb) { nb.setAttribute('aria-label', ntLbl()); const d = nb.querySelector('.tm-dot'); if (d) d.hidden = !unread(); } }
/* 프로필 아래 '지금 수준' — 레벨·포인트·상위 % + 스킬 갤럭시의 목표 커리어·가진 스킬(갤럭시와 연동) */
const crNew = k => !!(S.crNew && S.crNew.has(k));   // 마이커리어 추가 창에서 막 담은 커리어 = 아직 학습 기록 없음 → 목표 커리어 구역 · 마이 스킬이 0부터(사용자 지정 2026-12-04)
function levelHTML() {   // 레벨은 없애고 '나의 스킬 포인트' + 같은 커리어 학습자 중 상위 % · 32차: 목표 커리어 = 고른(대표) 마이커리어
  const k = S.careers[0] || '서비스 기획자', fresh = crNew(k), f = hsF(), pt = fresh ? 0 : Math.round(4740 * f / 10) * 10, rk = f === 1 ? 18 : 20 + hash(k) % 35, c = careerOf(k), n = c ? c.pool.length : 0, own = fresh ? 0 : Math.min(3, n);   // 포인트 · 상위 %도 커리어마다(학습 현황과 같은 배율), 보유 스킬은 마이 스킬과 같게
  return `<dl class="lv2"><div><dt>목표 커리어</dt><dd class="lv2-cr"><span class="cr-ic" aria-hidden="true">${CI((c || { tags: ['pm'] }).tags[0], 20)}</span><span class="t">${esc(k)}</span></dd></div><div class="r"><dt>보유 스킬</dt><dd class="num"><span data-cnt="${own}">${own}</span><small class="lv2-of"><i>/</i>${n}</small></dd></div></dl>
    <div class="lv-bar thin"><i style="width:${n ? Math.round(own / n * 100) : 0}%"></i></div>
    <div class="lv-pt-box"><dl class="lv2"><div><dt>나의 스킬 포인트</dt><dd class="num"><span data-cnt="${pt}">${pt.toLocaleString()}</span><small>pt</small></dd></div>${fresh ? '' : `<div class="r"><dt>같은 커리어 학습자 중</dt><dd class="lv2-rk">상위 <span class="num">${rk}%</span></dd></div>`}</dl>${fresh ? '<p class="lv-note">첫 학습을 마치면 포인트가 쌓이기 시작해요</p>' : ''}
    <button type="button" class="lv-cert" data-certgo>${ic('<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4 7.5 21l4.5-2.4 4.5 2.4-1.1-7.6"/>', 18)}<span>받은 증명서</span><b class="num">${mcData('증명서', false).length}개</b>${I.right}</button></div>`;   // 2026-12-04 정리(사용자 지정): 두 줄 같은 틀(위 이름 14 회색 · 아래 값 20 볼드, 왼쪽 · 오른쪽 끝) — 가진 스킬 · 목표까지(같은 숫자)를 '보유 스킬 3/13' 하나로, 상위 %는 오른쪽 칸   // 106차: 목표 커리어 구역 ↔ 나의 스킬 포인트 위아래 바꿈 · 108차: 그 아래 증명서 개수(누르면 나의 학습 '증명서' 탭)
}
function lvCount(root) {
  const D = 1000, WAIT = 160, t0 = performance.now() + WAIT, ease = p => 1 - Math.pow(1 - p, 3);   // 프로필에서 커리어를 바꾸면 목표 커리어 구역 = 보유 스킬 · 막대 · 나의 스킬 포인트가 0으로 돌아갔다가 다시 올라감(사용자 지정 2026-12-04)
  const nums = [...root.querySelectorAll('.lv [data-cnt], .hs-tl [data-cnt]')], bars = [...root.querySelectorAll('.lv .lv-bar i')];   // + 학습 현황 네 칸 숫자
  if (!nums.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll('[data-hs]').forEach(h => {   // 학습 현황 그래프 = 바닥에서 다시 차오름(막대는 왼쪽부터 차례로) · 학습일 달력은 학습한 날이 톡톡
    h.classList.add('hs-grow'); const fl = h.querySelectorAll('.hs-fl, .hs-cd.y .hs-mk'), gap = Math.min(40, 420 / Math.max(1, fl.length));
    fl.forEach((x, i) => { x.style.animationDelay = `${WAIT + i * gap}ms`; });
    setTimeout(() => { h.classList.remove('hs-grow'); fl.forEach(x => { x.style.animationDelay = ''; }); }, WAIT + D + 600);
  });
  nums.forEach(x => { x.textContent = x.dataset.hk ? hsFmt(x.dataset.hk, 0) : '0'; });
  bars.forEach(b => { b.dataset.w = b.style.width; b.style.transition = 'none'; b.style.width = '0%'; });
  requestAnimationFrame(() => bars.forEach(b => { void b.offsetWidth; b.style.transition = `width ${D}ms cubic-bezier(.22,.9,.25,1) ${WAIT}ms`; b.style.width = b.dataset.w; }));
  const step = now => { const p = Math.min(1, Math.max(0, (now - t0) / D)); nums.forEach(x => { const v = +x.dataset.cnt * ease(p), hk = x.dataset.hk; x.textContent = hk ? hsFmt(hk, hk === 't' ? Math.round(v * 10) / 10 : Math.round(v)) : Math.round(v).toLocaleString(); }); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
/* 스킬 갤럭시에서 지금 고른 노드 — 홈에서는 갤럭시를 누를 때마다 바뀌고, 다른 화면에서는 마지막으로 본 곳 */
const GX_DOM = { skill: '스킬', career: '커리어', content: '콘텐츠', me: '나 · 목표' };
const idDom = id => id === 'me' ? 'me' : { s: 'skill', c: 'career', k: 'content' }[String(id).replace(/^x/, '')[0]] || 'skill';   // 갤럭시 노드 id: s·c·k(확장 노드는 앞에 x)
const domIco = (dom, sz = 20) => { const k = dom === 'me' ? 'career' : dom; if (k === 'career') return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" aria-hidden="true">${CR_G(DOMC.career)}</svg>`; return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" aria-hidden="true"><path d="${NAV_D[k]}" fill="${DOMC[k]}" stroke="${DOMC[k]}" stroke-width="1.4" stroke-linejoin="round"/></svg>`; };   // 콘텐츠 = 재생 · 커리어 = 산 + 깃발(V5 4차) · 스킬 = 번개
function gxNowHTML() {
  const c = GX.cur, live = (current[0] === 'home' || current[0] === 'guest') && !!document.querySelector('#gx iframe');
  const head = `<div class="lbl">스킬 갤럭시${live ? '<em class="live">연동 중</em>' : `<a class="lk" href="#${S.auth ? 'home' : 'guest'}">홈에서 열기 ›</a>`}</div>`;
  if (!c || (!S.auth && c.dom === 'me')) return `${head}<div class="bd"><p class="note">홈의 스킬 갤럭시에서 노드를 고르면 여기에 그 정보가 나와요</p></div>`;
  const list = (c.list || []).slice(0, 4);
  return `${head}<div class="bd"><div class="gx-now d-${c.dom}"><span class="gi">${domIco(c.dom, 22)}</span>
    <div><small>${live ? '지금 보는 곳' : '마지막으로 본 곳'} · ${GX_DOM[c.dom]}</small><b>${esc(c.name)}</b>${c.sub ? `<p>${esc(c.sub)}</p>` : ''}</div></div>
    ${c.stats.length ? `<div class="tiles">${c.stats.map(([t, v]) => `<div>${esc(t)}<b>${esc(v)}</b></div>`).join('')}</div>` : ''}
    ${list.length ? `<div class="gx-links"><p>${esc(c.note || '이어진 항목')}</p>${list.map(x => `<button class="gx-li" data-gxgo="${esc(x.id)}" ${live ? '' : 'data-gxhome'}><span class="gli">${domIco(idDom(x.id), 16)}</span><span class="gln">${esc(x.name)}</span>${I.right}</button>`).join('')}</div>` : ''}</div>`;
}
function syncGxDash() {
  if (document.getElementById('gx').classList.contains('gx-mini') && gxAdI % 3 === 0) gxAdDraw();   // 갤럭시가 바뀌면 대시보드의 두 곳만 다시 그린다(나머지는 그대로)
  const a = document.getElementById('gxNow'), b = document.getElementById('gxLv');
  if (a) a.innerHTML = gxNowHTML();
  if (b) b.innerHTML = levelHTML();
}
/* 마이 대시보드 상태: open(기본 패널) · full(콘텐츠 영역까지 넓게) · closed(접어서 왼쪽 메뉴 위 프로필로) — 로그인 전에는 열리지 않는다 */
/* ---------- 왼쪽 메뉴 알림 · 설정 — 마이 대시보드 자리(두 번째 패널)에서 연다 ---------- */
const NOTI = [
  { id: 'n1', type: '학습', title: '오늘의 학습을 아직 시작하지 않았어요', time: '오늘 09:00', cd: 'HLSP91107', read: false,
    body: ['어제까지 5일 연속으로 학습했어요. 오늘 10분만 이어 가면 연속 학습 6일이 돼요.', '이어서 볼 강의를 아래에 담아 두었어요. 지난번 멈춘 45% 지점부터 다시 시작해요.'] },
  { id: 'n2', type: '추천', title: '서비스 기획자에게 맞는 새 추천 강의가 도착했어요', time: '오늘 08:10', cd: 'HLAP21002', read: false,
    body: ['마이커리어 서비스 기획자에 필요한 스킬 중 아직 채우지 못한 요구사항 정의·로드맵 수립을 키우는 강의를 골랐어요.', '홈의 맞춤 커리어 추천 구역에서도 볼 수 있어요.'] },
  { id: 'n3', type: '스킬', title: '스킬 포인트 +24pt를 받았어요 — 요구사항 정의', time: '어제 21:40', read: false,
    body: ['「요구사항 정의」 스킬에 24pt가 쌓였어요. 이제 Lv.4까지 1,260pt 남았어요.', '스킬 갤럭시에서 이 스킬과 이어진 콘텐츠·커리어를 확인해 보세요.'] },
  { id: 'n4', type: '수강', title: '수강 신청이 완료됐어요', time: '11.25', cd: 'HLAP21002', read: true,
    body: ['신청한 강의를 마이클래스 > 학습 중에서 바로 시작할 수 있어요.', '학습 기간은 신청일부터 90일이에요.'] },
  { id: 'n5', type: '커리어', title: '프로덕트 오너 커리어와 스킬 6개가 겹쳐요', time: '11.24', read: true,
    body: ['지금 가진 스킬로 프로덕트 오너 커리어의 필요 스킬 중 6개를 채우고 있어요.', '마이커리어에 담으면 맞춤 추천에 함께 반영돼요.'] },
  { id: 'n6', type: '결제', title: 'HU 연간 멤버십 결제가 완료됐어요', time: '11.20', read: true,
    body: ['등록한 카드로 HU 연간 멤버십 결제를 마쳤어요. 오늘부터 1년 동안 멤버십 콘텐츠를 모두 볼 수 있어요.', '결제 금액과 영수증은 회원정보 > 멤버십 · 구독의 결제내역에서 확인할 수 있어요.'] },
  { id: 'n7', type: '멤버십', title: '멤버십 무료체험이 3일 뒤 끝나요', time: '11.18', read: true,
    body: ['무료체험이 끝나면 고른 멤버십으로 정기결제가 시작돼요.', '결제를 원하지 않으면 회원정보 > 멤버십 · 구독에서 끝나기 전에 해지할 수 있어요.'] },
];
const NOTI_IC = { 학습: 'time', 추천: 'star', 스킬: 'skill', 수강: 'myclass', 커리어: 'career', 결제: 'bell', 멤버십: 'premium', 계정: 'bell' };
/* 알림 분류(2026-12-05 사용자 지정): 전체 · 학습 · 스킬 · 결제 · 멤버십 · 계정 + 오른쪽 끝 '안 읽음' 토글(분류와 함께 걸림). 글 종류(type) → 분류 */
const NOTI_CAT = { 학습: '학습', 수강: '학습', 추천: '학습', 스킬: '스킬', 커리어: '스킬', 결제: '결제', 멤버십: '멤버십', 계정: '계정' };   // 2026-12-05: 멤버십 · 계정 나눔(정책서 6탭). 예시 알림에 계정은 없음 = 빈 분류 보기
const notiCat = n => NOTI_CAT[n.type] || '학습';
/* 105차: 알림 목록 페이지네이션을 보여 주려고 지난 알림(모두 읽음) 16개를 더함 — 예시 데이터, 11.16부터 이틀씩 거슬러 감 */
(() => {
  const OLD = [
    ['학습', '이번 주 학습 목표의 80%를 채웠어요', ['이번 주 목표 학습 시간 3시간 중 2시간 24분을 학습했어요.', '주말까지 36분만 더 하면 목표를 채워요.']],
    ['추천', '요즘 많이 보는 AI 강의를 모아 봤어요', ['이번 주 학습자가 가장 많이 늘어난 AI 강의예요.', '관심 목록에 담아 두면 나중에 이어서 볼 수 있어요.'], 'HLAP01419'],
    ['스킬', '「데이터 시각화」 스킬이 Lv.3이 됐어요', ['「데이터 시각화」 스킬 포인트가 600pt를 넘었어요.', '스킬 갤럭시에서 이 스킬과 이어진 커리어를 확인해 보세요.']],
    ['수강', '수강 기간이 7일 남은 강의가 있어요', ['학습 기간이 끝나기 전에 남은 차시를 들어 보세요.', '기간이 끝나도 학습 기록은 남아요.'], 'HLSP88622'],
    ['멤버십', '멤버십 다음 결제일이 7일 남았어요', ['다음 결제일에 등록한 카드로 멤버십 요금이 결제돼요.', '결제 수단과 결제일은 회원정보 > 멤버십 · 구독에서 확인할 수 있어요.']],
    ['커리어', '서비스 기획자 커리어에 새 필요 스킬이 추가됐어요', ['서비스 기획자 커리어에 「프롬프트 엔지니어링」이 필요 스킬로 추가됐어요.', '마이커리어에서 바뀐 목표 스킬을 확인해 보세요.']],
    ['결제', '환불이 완료됐어요', ['신청한 환불을 마쳤어요. 카드사에 따라 3~5영업일 안에 결제 취소가 반영돼요.', '자세한 내용은 회원정보 > 멤버십 · 구독의 결제내역에서 확인할 수 있어요.']],
    ['학습', '어제 학습한 강의를 이어서 들어 보세요', ['어제 4차시까지 학습했어요. 오늘 5차시부터 이어서 들을 수 있어요.', '하루 10분이면 이번 주 안에 마칠 수 있어요.'], 'HLAP00417'],
  ];
  const d0 = new Date(2026, 10, 16);
  for (let i = 0; i < 16; i++) {
    const [type, title, body, cd] = OLD[i % OLD.length], d = new Date(d0); d.setDate(d0.getDate() - i * 2);
    NOTI.push({ id: 'o' + (i + 1), type, title, time: `${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`, read: true, body, ...(cd ? { cd } : {}) });
  }
})();
/* 2026-12-08(사용자 지정 「앱은 앱처럼, 웹은 웹처럼」): 앱 화면 = 폰 틀. 바깥 페이지는 앱 상태면 폰 틀 + iframe(index.html?inapp=1…)을 그리고(appHost),
   iframe 안(INAPP)은 웹 위쪽 바 · 왼쪽 메뉴 · 푸터 · 다이렉트 네비 없이 같은 화면을 375 폭으로 — 설정 · 회원정보 밖으로 가면 바깥 주소를 바꿔 틀을 닫음 */
const INAPP = new URLSearchParams(location.search).has('inapp') && window.parent !== window;
if (INAPP) document.body.classList.add('inapp');
const VPF = !INAPP && new URLSearchParams(location.search).has('vp') && window.parent !== window;   // 2026-12-13: 해상도 미리보기 틀 안(?vp=1) — 다이렉트 네비는 바깥 것이 이 화면을 움직임(아래 「해상도 미리보기」)
if (VPF) document.body.classList.add('vpf');
S.app = INAPP; S.appDn = null; S.pk = 'not'; S.pkErr = ''; S.pkSim = ''; S.pwFrom = null;   // 2026-12-07: 앱 보안설정(#settings/security)
S.panel = 'dash'; S.nf = '전체'; S.set = { remind: true, rec: true, point: true, mkt: false, daily: '30분', autoplay: true, caption: false, theme: '라이트', font: '보통', open: true, mailLearn: true, mailMb: true, mailMkt: false, quiet: true, qFrom: 21, qTo: 8, auto: (() => { try { return localStorage.getItem('hu-v5-autologin') === '1'; } catch (e) { return false; } })() };   // auto = 이 기기에서 자동 로그인(기기마다 따로 — 이 브라우저에 저장)
const unread = () => NOTI.filter(n => !n.read).length;
function openPanel(p) {   // 104차: 알림 · 설정은 옆 칸(목록을 밀어내는 패널) · 서랍을 쓰지 않고 화면으로 — 알림 = 가운데 알림 목록(#noti), 설정 = 회원정보(#profile, 계정 아래 설정 항목)
  if (!S.auth) return go('login');
  S.panel = 'dash';
  if (p === 'noti') go('noti'); else go('settings');   // 109차: 설정 = 별도 화면
}
function syncLnbPanel() { mnavDot(); const lp = document.querySelector('.lp'); if (lp) lp.classList.toggle('cur', lpCur()); document.querySelectorAll('.lnb [data-panel]').forEach(a => a.classList.toggle('on', S.auth && current[0] === (a.dataset.panel === 'noti' ? 'noti' : 'settings'))); const b = document.querySelector('.lnb .nbadge'); if (b) { const n = unread(); b.textContent = n; b.hidden = !n || !S.auth; } const dt = document.querySelector('.lnb-dot'); if (dt) { const n = S.auth ? unread() : 0; dt.hidden = !n; dt.previousElementSibling.textContent = S.auth ? `프로필${n ? ` · 안 읽은 알림 ${n}개` : ''}` : '로그인'; } }   // 모바일 아래 메뉴 프로필 빨간 점
const panelHead = (t, right = '') => `${S.pfrom ? `<button class="pback" data-panel-go="dash">${I.left}<span>마이클래스</span></button>` : ''}<div class="dh"><div class="dh-l"><h2>${t}</h2></div><span class="dh-r">${right}${wide() ? `<button class="dtog" data-dmode="closed" title="접기" aria-label="패널 접기">${I.left}</button>` : dclose}</span></div>`;
function notiPanel() {
  const F = NL_F, cur = current[0] === 'noti' ? (current[1] || NOTI[0].id) : '';
  const list = notiOf(S.nf);
  return `${panelHead(`알림 <em class="cnt-b">${unread() || ''}</em>`, unread() ? '<button class="lk" data-readall>모두 읽음</button>' : '')}
    <div class="nfilter">${pills(F, S.nf, 'data-nf')}</div>
    <div class="nlist">${list.map(n => `<button class="nt ${n.read ? '' : 'unread'} ${n.id === cur ? 'on' : ''}" data-noti="${n.id}"><span class="nt-b"><b>${esc(n.title)}</b><small>${notiCat(n)} · ${n.time}</small></span>${n.read ? '' : '<i class="dot"></i>'}</button>`).join('') || NORES('sm')}</div>`;
}
const srow = (k, t, d = '') => `<div class="srow"><span>${t}${d ? `<small>${d}</small>` : ''}</span><span class="sw ${S.set[k] ? 'on' : ''}" role="switch" aria-checked="${!!S.set[k]}" data-set="${k}"></span></div>`;
function setPanel() {
  return `${panelHead('설정')}
    <section class="ds"><div class="lbl">계정</div><div class="bd"><div class="prof" style="margin-top:0"><div><b>${NAME}</b><small>${mbMem() ? 'HU 멤버 · ' : ''}휴넷 통합 계정</small></div></div>
      <div class="kvl"><div><span>아이디</span><b>hunet1234</b></div><div><span>이메일</span><b>kim.hunet@example.com</b></div><div><span>소속</span><b>개인 회원</b></div></div><button class="lk" type="button">계정 정보 수정 ›</button></div></section>
    <section class="ds"><div class="lbl">알림 받기</div><div class="bd">${srow('remind', '학습 리마인드', '정해 둔 시간에 오늘의 학습을 알려 줘요')}${srow('rec', '새 추천 강의')}${srow('point', '스킬 포인트·레벨 변화')}${srow('mkt', '이벤트·혜택 소식', '선택 · 마케팅 정보 수신 동의')}</div></section>
    <section class="ds"><div class="lbl">학습</div><div class="bd"><div class="srow col"><span>하루 목표 학습 시간</span>${pills(['10분', '30분', '60분'], S.set.daily, 'data-daily')}</div>${srow('autoplay', '다음 차시 자동 재생')}${srow('caption', '자막 기본으로 켜기')}</div></section>
    <section class="ds"><div class="lbl">화면</div><div class="bd"><div class="srow col"><span>테마</span>${pills(['라이트', '다크', '시스템'], S.set.theme, 'data-theme')}</div><div class="srow col"><span>글자 크기</span>${pills(['보통', '크게'], S.set.font, 'data-font')}</div></div></section>
    <section class="ds"><div class="lbl">개인정보</div><div class="bd">${srow('open', '학습 기록 공개', '같은 커리어 학습자에게 내 스킬 순위를 보여 줘요')}<button class="lk" type="button">개인정보 처리방침 ›</button></div></section>
    <div class="logout-row">${logoutBtn}<p class="note">HU 프로토타입 · 버전 3</p></div>`;
}
function bindPanel(el) {
  el.querySelectorAll('[data-panel-go]').forEach(b => b.onclick = () => { S.panel = 'dash'; if (vp() !== 'mo') go('dashboard'); else { renderDash(); syncLnbPanel(); } });   // 67차: 마이 대시보드 화면으로
  el.querySelectorAll('[data-nf]').forEach(b => b.onclick = () => { S.nf = b.dataset.nf; renderDash(); });
  el.querySelectorAll('[data-noti]').forEach(b => b.onclick = () => { const n = NOTI.find(x => x.id === b.dataset.noti); n.read = true; go('noti/' + n.id); });
  el.querySelectorAll('[data-readall]').forEach(b => b.onclick = () => { NOTI.forEach(n => n.read = true); renderDash(); syncLnbPanel(); toast('알림을 모두 읽음으로 표시했어요'); });
  el.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { const k = b.dataset.set; S.set[k] = !S.set[k]; renderDash(); });
  [['daily', 'data-daily'], ['theme', 'data-theme'], ['font', 'data-font']].forEach(([k, a]) => el.querySelectorAll(`[${a}]`).forEach(b => b.onclick = () => { S.set[k] = b.getAttribute(a); renderDash(); toast('설정을 바꿨어요'); }));
}
const NL_F = ['전체', '학습', '스킬', '결제', '멤버십', '계정'];
const notiOf = f => NOTI.filter(n => (!NL_F.includes(f) || f === '전체' || notiCat(n) === f) && (!S.nUr || !n.read));   // S.nUr = 안 읽음만(분류와 함께)
const NL_N = 10;   // 105차: 한 페이지에 알림 10개
function renderNotiList() {   // 104차: 알림 목록 = 가운데 콘텐츠 구역(옆 칸 패널 대신). 항목을 누르면 그 글로. 105차: 줄로 나뉜 목록 + 아래 페이지네이션
  const all = notiOf(S.nf), k = unread(), pages = Math.max(1, Math.ceil(all.length / NL_N)), p = S.nlPage = Math.min(Math.max(1, S.nlPage || 1), pages);
  const list = all.slice((p - 1) * NL_N, p * NL_N);
  const pager = `<nav class="nl-pg" aria-label="알림 페이지"><button data-nlpg="${p - 1}" ${p === 1 ? 'disabled' : ''} aria-label="이전 페이지">${I.left}</button>${Array.from({ length: pages }, (_, i) => i + 1).map(i => `<button class="${i === p ? 'on' : ''}" data-nlpg="${i}" ${i === p ? 'aria-current="page"' : ''}>${i}</button>`).join('')}<button data-nlpg="${p + 1}" ${p === pages ? 'disabled' : ''} aria-label="다음 페이지">${I.right}</button></nav>`;
  view.innerHTML = `<article class="msg nl">${mcBack('noti')}<div class="nl-h"><span class="nl-hl"><h1>알림${k ? `<em class="nl-cnt">${k}</em>` : ''}</h1>${k ? '<button type="button" class="nl-gb" data-nlread>모두 읽음</button>' : ''}</span><a class="nl-gb nl-set" href="#settings" aria-label="알림 설정">${I.gear}<span>설정</span></a></div>
    <div class="nl-f">${pills(NL_F, S.nf, 'data-nlf', ' role="group" aria-label="알림 분류"', 'ut')}<button type="button" class="nl-ur st-sw" data-nlur role="switch" aria-checked="${!!S.nUr}"><span>안 읽음</span><span class="sw ${S.nUr ? 'on' : ''}" aria-hidden="true"></span></button></div>
    ${list.length ? `<div class="nl-box">${list.map(n => `<a class="nl-it ${n.read ? '' : 'unread'}" href="#noti/${n.id}"><span class="nl-b"><b>${esc(n.title)}</b><small>${notiCat(n)} · ${n.time}</small></span>${n.read ? '' : '<i class="dot" aria-label="안 읽음"></i>'}${I.right}</a>`).join('')}</div>${pager}` : `<div class="nores nl-none" role="status"><span class="nores-ic">${I.bell}</span><b>알림이 없어요</b><p>새 알림이 오면 여기에 보여 드릴게요</p></div>`}</article>`;   // 비었을 때 = 분류 · 안 읽음 관계없이 같은 안내 하나
}
document.addEventListener('click', e => { const b = e.target.closest('[data-dtgx]'); if (b) gxWarp(b.dataset.dtgx, false); });
document.addEventListener('click', e => { if (e.target.closest('[data-cs]')) { e.preventDefault(); toast('고객행복센터는 준비 중이에요'); } });   // 108차
document.addEventListener('click', e => {   // 108차: 마이 스킬 목록 ↔ 스파이더 차트, 증명서 개수 → 나의 학습 '증명서' 탭
  const stKeep = () => { const st = document.querySelector('.fd2:not(.sk-rd) .fd-st'); if (st) S.stH = Math.round(st.getBoundingClientRect().height); };
  if (e.target.closest('[data-skview]')) { stKeep(); S.skView = S.skView === 'radar' ? 'list' : 'radar'; renderDash(); return; }
  { const tb = e.target.closest('[data-skt]'); if (tb) { stKeep(); S.skT = tb.dataset.skt === 'etc' ? 'etc' : ''; renderDash(); if (!e.detail) document.querySelector(`[data-skt="${tb.dataset.skt}"]`)?.focus(); return; } }   // 내 커리어 · 그 외 스킬 — 펼쳐보기는 탭을 옮겨도 그대로(사용자 지정 2026-12-04), 포커스 되돌림은 키보드로 누를 때만(마우스로 누르면 검정 포커스 링이 남아 선택이 세 보였음)
  if (e.target.closest('[data-mskopen]')) { stKeep(); S.mskOpen = !S.mskOpen; renderDash(); document.querySelector('[data-mskopen]')?.focus(); return; }   // 마이 스킬 펼쳐보기 · 접기   // 스파이더로 볼 때 학습 현황은 목록일 때 높이 그대로(그 높이를 재 둠)
  if (!e.target.closest('[data-certgo]')) return;
  S.mcTab = '증명서'; S.cvT = 'pdf'; S.cvPg = 1; S.dov = false; go('mycourses');   // 2026-12-04(사용자 지정): 받은 증명서 → 나의 학습 전체 증명서 목록(수강증)
});   // 107차: 상세 화면 오른쪽 위 '갤럭시에서 보기'
document.addEventListener('click', e => {   // 프로필 줄 오른쪽 아이콘: 기본 정보 = 회원정보 '기본 정보' 탭, 설정 = 설정 화면
  if (e.target.closest('[data-goinfo]')) { S.pfTab = 'info'; S.pfEdit = null; S.dov = false; S.mcFrom = 'profile'; return go('profile'); }   // 2026-12-07(사용자 지정): 마이클래스에서 들어오면 위에 「‹ 마이클래스」(구매내역과 같게)
  if (e.target.closest('[data-goset]')) { S.dov = false; S.mcFrom = 'settings'; return go('settings'); }
  if (e.target.closest('.nl-set')) S.setFrom = { mc: S.mcFrom === 'noti' };   // 2026-12-09(사용자 지정): 알림 「설정」으로 들어가면 설정 위에 「‹ 알림」(마이클래스에서 온 알림이면 돌아가도 「‹ 마이클래스」 그대로)
  if (e.target.closest('[data-mcnoti]')) { S.mcFrom = 'noti'; S.nlPage = 1; }   // 2026-12-09(사용자 지정): 마이클래스 「읽지 않은 알림」에서 알림 목록으로 = 위에 「‹ 마이클래스」(기본 정보 · 설정 · 구매내역과 같게), 알림 글을 열었다 돌아와도 그대로
  if (e.target.closest('[data-gobuy]')) { S.dov = false; return go('purchases'); }   // 2026-12-06: 구매내역 = 마이클래스 프로필 상자 아이콘(기본 정보 · 구매내역 · 설정)
});
document.addEventListener('click', e => {   // 106차: 마이클래스 이름 아래 멤버십 칩 → 회원정보 '멤버십 · 구독' 탭
  if (!e.target.closest('[data-goms]')) return;
  const h = location.hash.slice(1), pk = PK && PK.sec.isConnected && PK.sec.classList.contains('peeking') && PK.key.startsWith('c/') ? PK.key : null;   // 2026-12-08(검토 댓글): 콘텐츠(정보 패널 · 크게 보기)에서 가입하러 가면 보던 자리를 기억 → 가입 완료 상자 [이어서 학습하기]로 돌아옴
  S.mbFrom = pk || h.startsWith('c/') ? { from: h || 'home', key: pk, top: mainEl.scrollTop, cd: (pk || h).slice(2) } : null;
  S.pfTab = 'ms'; S.pfEdit = null; S.dov = false; S.mcFrom = 'profile'; go('profile');
});
document.addEventListener('click', e => {
  if (current[0] !== 'noti' || current[1]) return;
  const f = e.target.closest('[data-nlf]'); if (f) { S.nf = f.dataset.nlf; S.nlPage = 1; renderNotiList(); return; }
  if (e.target.closest('[data-nlur]')) { S.nUr = !S.nUr; S.nlPage = 1; renderNotiList(); document.querySelector('[data-nlur]')?.focus(); return; }
  const g = e.target.closest('[data-nlpg]'); if (g && !g.disabled) { S.nlPage = +g.dataset.nlpg; renderNotiList(); mainEl.scrollTop = 0; window.scrollTo(0, 0); return; }
  if (e.target.closest('[data-nlread]')) { NOTI.forEach(n => n.read = true); renderNotiList(); syncLnbPanel(); syncTopM(); toast('알림을 모두 읽음으로 표시했어요'); }
});
function renderNoti(id) {   // 고른 알림 글(이전과 같은 모양) — 104차: 왼쪽 위 '← 알림 목록'으로 가운데 알림 목록에. 글 번호가 없으면 목록
  if (!S.auth) return go('login');
  if (!id) return renderNotiList();
  const n = NOTI.find(x => x.id === id) || NOTI[0]; n.read = true; syncLnbPanel();
  const c = n.cd && course(n.cd);
  view.innerHTML = `<article class="msg"><a class="msg-back" href="#noti">${I.left}<span>알림 목록</span></a><div class="msg-h"><span class="chip">${notiCat(n)}</span><span class="msg-t">${n.time}</span></div>
    <h1>${esc(n.title)}</h1><div class="msg-body">${n.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    ${c ? `<div class="msg-c">${card(c)}</div>` : ''}
    <div class="msg-act">${c ? `<a class="btn ink" href="#c/${n.cd}">강의 보러 가기</a>` : n.type === '스킬' ? '<a class="btn ink" href="#home">스킬갤럭시에서 보기</a>' : n.type === '커리어' ? '<a class="btn ink" href="#careers/프로덕트 오너">커리어 보기</a>' : n.type === '계정' ? '<a class="btn ink" href="#profile" data-goinfo>회원정보 보기</a>' : n.type === '결제' || n.type === '멤버십' ? '<a class="btn ink" href="#profile" data-goms>멤버십 · 구독 보기</a>' : ''}<a class="btn line" href="#home">홈으로</a></div></article>`;
}
/* 안 읽은 알림이 있으면, 로그인 직후가 아니라 잠시 뒤 레벨 아래에서 펼쳐지며 눈길을 끈다 — 누르면 알림 패널로 */
let nudgeT;
/* 마이클래스 화면 프로필 아래 '읽지 않은 알림' 칸(사용자 지정 2026-12-03) — 안 읽은 개수 + 가장 최근 안 읽은 알림 제목, 누르면 알림 목록(#noti — 2026-12-04 사용자 지정, 전에는 그 알림 글). 없으면 '읽지 않은 알림이 없어요' → 알림함 */
function notiBox() {
  const n = unread(), last = NOTI.find(x => !x.read);
  // 다 읽었으면 한 줄(사용자 지정 2026-12-04 — '지난 알림은 알림함에서 …'은 정보 중복): 종 · '읽지 않은 알림이 없어요' · 오른쪽 '알림함 ›'(누르면 알림함)
  if (!n) return `<a class="pn none" href="#noti" data-mcnoti><span class="pn-ic">${I.bell}</span><span class="pn-b"><b>읽지 않은 알림이 없어요</b></span><span class="pn-go">알림함</span>${I.right}</a>`;
  return `<a class="pn" href="#noti" data-mcnoti><span class="pn-ic">${I.bell}<i></i></span><span class="pn-b"><b>읽지 않은 알림 <em>${n}</em></b><small>${esc(last.title)}</small></span>${I.right}</a>`;
}
function nudgeHTML() {
  const n = unread(); if (!n) return '';
  const last = NOTI.find(x => !x.read);
  return `<div class="nudge-n ${S.nudged ? 'show' : ''}" id="nudgeN"><button data-open-noti><span class="nn-ic">${I.bell}<i></i></span><span class="nn-b"><b>안 읽은 알림 ${n}개가 있어요</b><small>${esc(last.title)}</small></span>${I.right}</button></div>`;
}
function nudgeRun() {
  const el = document.getElementById('nudgeN'); if (!el) return;
  el.querySelector('[data-open-noti]').onclick = () => openPanel('noti', true);
  if (!S.nudged) { clearTimeout(nudgeT); nudgeT = setTimeout(() => { const e = document.getElementById('nudgeN'); if (e) { e.classList.add('show'); S.nudged = true; } }, 1400); }
}
const logoutBtn = `<button class="logout" data-logout>${I.logout}로그아웃</button>`;
const dashCtl = () => `<span class="dh-r">${S.dash === 'full'
  ? `<button class="dtog" data-dmode="open" title="기본 크기로" aria-label="마이클래스 기본 크기로">${I.shrink}</button>`
  : `<button class="dtog" data-dmode="full" title="크게 보기" aria-label="마이클래스 크게 보기">${I.expand}</button>`}<button class="dtog" data-dmode="closed" title="접기" aria-label="마이클래스 접기">${I.left}</button></span>`;
/* 학습 현황 네 칸(사용자 지정 2026-12-04): 학습일 · 학습 시간 · 획득 스킬포인트 · 완료 콘텐츠(최장 연속 · 연속 학습 없앰).
   칸을 누르면 아래 그래프가 그 항목으로 바뀜(처음 = 학습 시간). 칸 숫자 = 그 기간(이번 주 · 이번 달 · 올해) 날마다 기록의 합 — 그래프 오른쪽 합과 같음 */
const HS_M = { d: ['학습일', '일'], t: ['학습 시간', '시간'], p: ['획득 스킬포인트', 'pt'], c: ['완료 콘텐츠', '개'] };
const hsMk = () => HS_M[S.hsM] ? S.hsM : 't';
const hsFmt = (k, v) => k === 't' ? (!v ? '0' : v >= 100 ? String(Math.round(v)) : (Math.round(v * 10) / 10).toFixed(1)) : Math.round(v).toLocaleString();
const hsLbl = () => HS_M[hsMk()][0] + ' 분포';
const tilesHTML = (anim) => { const per = S.period || '이번 주', on = hsMk();
  return `<div class="tiles hs-tl${anim ? ' tl-in' : ''}" role="group" aria-label="그래프로 볼 항목">${Object.entries(HS_M).map(([k, [nm, u]]) => `<button type="button" class="${k === on ? 'on' : ''}" data-hsm="${k}" aria-pressed="${k === on}">${nm}<b>${((v) => `<span data-cnt="${v}" data-hk="${k}">${hsFmt(k, v)}</span>`)(hsSum(hsView(per, 0, k).cells.map(c => c.v || 0)))}<small>${u}</small></b></button>`).join('')}</div>`; };
/* 학습 시간 분포(사용자 지정 2026-12-04): 기간 탭마다 그 기간 막대 — 이번 주 = 요일 7개 · 이번 달 = 날짜 · 올해 = 월 12개,
   ‹ › 로 앞뒤 기간(지난주 · 지난달 · 작년 …, 가입일 앞 · 오늘 뒤로는 못 감). 오른쪽 = 그 기간 합. 막대는 많이 한 날일수록 진하게(--p), 안 한 날 · 아직 안 온 날은 회색 낮은 막대.
   대시보드 '오늘' = 2026.11.27(금) · 가입 = 2025.03.10. 지금 기간 합 = 위 네 칸(이번 주 6.4 · 이번 달 23.5 · 올해 142시간)과 같게 */
const HS_TODAY = new Date(2026, 10, 27), HS_JOIN = new Date(2025, 2, 10);
const HS_NOV = [0.6, 0, 0.8, 0.5, 0, 0.9, 1.1, 0.4, 0.7, 1.2, 0.6, 0.8, 1.0, 0.5, 0.9, 1.3, 0.7, 0, 1.6, 1.8, 1.7, 0, 1.0, 1.4, 0.9, 1.6, 1.5];   // 2026년 11월 1~27일(최장 연속 12일 · 연속 학습 5일)
const HS_MT = { 2026: [9.5, 11.2, 14.8, 12.6, 10.4, 8.9, 13.7, 15.1, 11.8, 10.5], 2025: [0, 0, 4.2, 7.6, 9.1, 6.8, 8.4, 10.3, 7.9, 9.6, 8.8, 11.4] };   // 달 합 — 2026년 1~10월(11월 23.5와 더해 142) · 2025년(가입 3월부터)
const hsMemo = {};
function hsMonth(y, m) {   // 그 달 날마다 학습 시간(시간, 소수 한 자리) — null = 가입 전 · 오늘 뒤
  const k = y + '-' + m; if (hsMemo[k]) return hsMemo[k];
  const n = new Date(y, m + 1, 0).getDate(), out = [];
  for (let d = 1; d <= n; d++) {
    const t = new Date(y, m, d);
    if (t > HS_TODAY || t < HS_JOIN) { out.push(null); continue; }
    if (y === 2026 && m === 10) { out.push(HS_NOV[d - 1]); continue; }
    let h = hash('hs' + k + '-' + d); h ^= h >>> 16; h = Math.imul(h, 0x7feb352d) >>> 0; h ^= h >>> 15; h = Math.imul(h, 0x846ca68b) >>> 0; h = (h ^ h >>> 16) >>> 0;   // 비트를 섞어 날마다 고르게
    out.push(h % 100 < 30 ? 0 : 0.3 + (h >>> 8) % 1000 / 1000 * 1.7);   // 안 한 날 약 30%
  }
  const goal = HS_MT[y] && HS_MT[y][m];
  if (goal) {   // 달 합을 HS_MT와 같게 맞춤(반올림 차이는 가장 많이 한 날에)
    const raw = out.reduce((a, v) => a + (v || 0), 0), f = goal / raw;
    for (let i = 0; i < n; i++) if (out[i]) out[i] = Math.round(out[i] * f * 10) / 10;
    const diff = Math.round((goal - out.reduce((a, v) => a + (v || 0), 0)) * 10) / 10, top = out.indexOf(Math.max(...out.map(v => v || 0)));
    out[top] = Math.round((out[top] + diff) * 10) / 10;
  } else for (let i = 0; i < n; i++) if (out[i]) out[i] = Math.round(out[i] * 10) / 10;
  return (hsMemo[k] = out);
}
/* 커리어별 학습 기록(사용자 지정 2026-12-04): 목표 커리어를 바꾸면 학습 현황도 그 커리어 콘텐츠 기준으로 — 기본 커리어(서비스 기획자) = 위 예시 그대로,
   다른 커리어 = 그 커리어 콘텐츠만큼(배율 0.45~0.84 — 배율이 낮을수록 학습한 날이 빠지고 시간도 줄어듦), 마이커리어 추가 창에서 막 담은 커리어 = 0 */
const hsCk = () => S.careers[0] || '서비스 기획자';
const hsF = () => { const k = hsCk(); return crNew(k) ? 0 : k === '서비스 기획자' ? 1 : .45 + hash(k) % 40 / 100; };
function hsMonthF(y, m) {
  const f = hsF(), T = hsMonth(y, m); if (f === 1) return T;
  const ck = hsCk(), mk = `f:${ck}:${y}-${m}`; if (hsMemo[mk]) return hsMemo[mk];
  return (hsMemo[mk] = T.map((v, i) => v === null ? null : !f || !v || hsR(`hf${ck}${y}-${m}-${i}`) % 100 < (1 - f) * 70 ? 0 : Math.max(.1, Math.round(v * (.6 + .4 * f) * 10) / 10)));
}
const hsR = s => { let h = hash(s); h ^= h >>> 16; h = Math.imul(h, 0x7feb352d) >>> 0; h ^= h >>> 15; h = Math.imul(h, 0x846ca68b) >>> 0; return (h ^ h >>> 16) >>> 0; };
function hsMonthM(k, y, m) {   // 그 달 날마다 항목 값 — d = 학습한 날 1 · t = 시간 · c = 완료 콘텐츠 수(오래 한 날일수록 자주) · p = 획득 스킬포인트(시간 + 완료 보너스, 10pt 단위) · null = 가입 전 · 오늘 뒤
  const T = hsMonthF(y, m); if (k === 't') return T;
  const mk = k + ':' + hsCk() + ':' + y + '-' + m; if (hsMemo[mk]) return hsMemo[mk];
  const C = T.map((v, i) => { if (!v) return v; const r = hsR(`hc${y}-${m}-${i}`); return (r % 100 < v * 30 ? 1 : 0) + (v >= 1.5 && (r >>> 8) % 100 < 30 ? 1 : 0); });
  const out = k === 'd' ? T.map(v => v === null ? null : v > 0 ? 1 : 0) : k === 'c' ? C : T.map((v, i) => !v ? v : Math.round((v * 90 + C[i] * 60 + hsR(`hp${y}-${m}-${i}`) % 6 * 10) / 10) * 10);
  return (hsMemo[mk] = out);
}
const hsDay = (k, t) => hsMonthM(k, t.getFullYear(), t.getMonth())[t.getDate() - 1];
const hsSum = a => Math.round(a.reduce((x, v) => x + (v || 0), 0) * 10) / 10;
const hsMD = (t, yr) => `${yr || t.getFullYear() !== 2026 ? t.getFullYear() + '.' : ''}${String(t.getMonth() + 1).padStart(2, '0')}.${String(t.getDate()).padStart(2, '0')}`;
function hsView(per, off, k = hsMk()) {   // 기간 하나 = { lb: 가운데 글, cells: [{ v, t: 막대 설명, ax: 아래 글 }], prev: 앞 기간이 있는지 }
  const T = HS_TODAY, same = (a, b) => a.getTime() === b.getTime();
  if (per === '이번 주') {
    const mon = new Date(T.getFullYear(), T.getMonth(), T.getDate() - (T.getDay() + 6) % 7 + off * 7), sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
    const cells = [...'월화수목금토일'].map((w, i) => { const t = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i), v = hsDay(k, t); return { v, t: `${hsMD(t)}(${w})`, ax: same(t, T) ? '오늘' : w, on: same(t, T) }; });
    return { lb: `${hsMD(mon)} ~ ${hsMD(sun, sun.getFullYear() !== mon.getFullYear())}`, cells, d0: mon, prev: new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() - 1) >= HS_JOIN };
  }
  if (per === '이번 달') {
    const f = new Date(T.getFullYear(), T.getMonth() + off, 1), y = f.getFullYear(), m = f.getMonth();
    const cells = hsMonthM(k, y, m).map((v, i) => { const t = new Date(y, m, i + 1); return { v, t: `${hsMD(t)}(${'일월화수목금토'[t.getDay()]})`, ax: same(t, T) ? '오늘' : [1, 8, 15, 22, 29].includes(i + 1) && !(y === T.getFullYear() && m === T.getMonth() && Math.abs(i + 1 - T.getDate()) < 4) ? `${i + 1}일` : '', on: same(t, T) }; });
    return { lb: `${y}년 ${m + 1}월`, cells, d0: f, prev: new Date(y, m, 0) >= HS_JOIN };
  }
  const y = T.getFullYear() + off;
  const cells = Array.from({ length: 12 }, (_, m) => { const a = hsMonthM(k, y, m), v = a.every(x => x === null) ? null : hsSum(a); return { v, t: `${y}년 ${m + 1}월`, ax: m % 2 ? '' : `${m + 1}월`, on: y === T.getFullYear() && m === T.getMonth() }; });
  return { lb: `${y}년`, cells, prev: new Date(y - 1, 11, 31) >= HS_JOIN };
}
/* 그래프 모양(사용자 지정 2026-12-04, 4안 비교에서 고름): 이번 주 · 이번 달 = 캡슐 트랙(칸마다 옅은 트랙 + 학습한 만큼 채움, 오늘만 진하게 + 말풍선),
   올해 = 라인 · 영역(단조 곡선 + 옅은 그라데이션 면 + 점선 눈금, 오늘 점 + 말풍선). 막대 · 점에 마우스를 올리면 날짜 · 시간 */
let hsCur = null, hsN = 0;
const hsVal = (k, v, yr) => k === 'd' && !yr ? (v ? '학습함' : '학습 안 함') : !v && k === 't' ? '학습 안 함' : hsFmt(k, v) + HS_M[k][1];
const hsTip = c => `${c.t}<b>${c.v === null ? '기록 없음' : hsVal(hsCur.k, c.v, hsCur.yr)}</b>`;
const hsNice = mx => { const e = 10 ** Math.floor(Math.log10(mx || 1)), f = mx / e; return (f <= 2 ? .5 : f <= 5 ? 1 : 2) * e; };   // 눈금 간격(1 · 2 · 5 × 10ⁿ)
function hsMono(P) {   // 단조 3차 곡선(점 사이에서 0 아래로 튀지 않음)
  const n = P.length, dx = [], m = [], t = [], f = v => v.toFixed(1);
  for (let i = 0; i < n - 1; i++) { dx[i] = P[i + 1][0] - P[i][0]; m[i] = (P[i + 1][1] - P[i][1]) / dx[i]; }
  t[0] = m[0]; t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : 3 * (dx[i - 1] + dx[i]) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
  let d = `M${f(P[0][0])},${f(P[0][1])}`;
  for (let i = 0; i < n - 1; i++) { const h = dx[i] / 3; d += `C${f(P[i][0] + h)},${f(P[i][1] + t[i] * h)} ${f(P[i + 1][0] - h)},${f(P[i + 1][1] - t[i + 1] * h)} ${f(P[i + 1][0])},${f(P[i + 1][1])}`; }
  return d;
}
/* 학습일 · 이번 주 / 이번 달 = 달력(사용자 지정 2026-12-04): 월요일 시작 그 달 달력. 이번 주 = 그 주 한 줄만 살리고(옅은 띠) 나머지 날은 흐리게(학습 표시 없음),
   이번 달 = 그 달 전체가 살아 있고 학습한 날 = 옅은 파랑 원 · 오늘 = 진한 파랑 원 · 학습 안 한 날 = 글자만 · 아직 안 온 날 = 옅은 글자. 앞뒤 달 날짜는 흐리게. 올해는 라인 · 영역 그대로 */
function hsCal(V, per) {
  const T = HS_TODAY, wk = per === '이번 주', d0 = V.d0, y = d0.getFullYear(), m = d0.getMonth(), lead = (new Date(y, m, 1).getDay() + 6) % 7, rows = 6;   // 늘 6줄(5줄 · 6줄 달이 바뀌어도 높이 그대로 — 남는 줄은 다음 달 날짜 흐리게)
  const sun = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + 6);
  let h = '';
  for (let i = 0; i < rows * 7; i++) {
    const t = new Date(y, m, 1 - lead + i), on = wk ? t >= d0 && t <= sun : t.getMonth() === m, v = on ? hsDay('d', t) : null, now = t.getTime() === T.getTime();
    const idx = !on || v === null ? -1 : wk ? Math.round((t - d0) / 864e5) : t.getDate() - 1;
    const cls = !on ? ' off' : v === null ? ' na' : v ? ' y' : ' n';
    h += `<div class="hs-col hs-cd${cls}${on && now ? ' now' : ''}${wk && on ? ' wk' + (t.getTime() === d0.getTime() ? ' ws' : t.getTime() === sun.getTime() ? ' we' : '') : ''}"${idx < 0 ? '' : ` data-hsi="${idx}"`}><span class="hs-mk">${t.getDate()}</span></div>`;
  }
  return `<div class="hs-cal" role="img" aria-label="${V.lb} 학습일 ${hsSum(V.cells.map(c => c.v || 0))}일"><div class="hs-cwd" aria-hidden="true">${[...'월화수목금토일'].map(w => `<span>${w}</span>`).join('')}</div><div class="hs-cg" aria-hidden="true">${h}</div></div>
    <div class="hs-lg" aria-hidden="true"><span><i class="y"></i>학습한 날</span><span><i class="now"></i>오늘</span></div>`;
}
function histBlock() {
  const per = S.period || '이번 주', off = S.hsOff || 0, k = hsMk(), [nm, u] = HS_M[k], V = hsView(per, off, k), n = V.cells.length, vals = V.cells.map(c => c.v || 0), yr = per === '올해';
  const tot = hsSum(vals), totS = hsFmt(k, tot), mx = Math.max(...vals);
  const step = k === 'p' ? hsNice(mx) : k === 'c' && yr ? 5 : yr ? 10 : 1, top = k === 'd' && !yr ? 1 : Math.max(step * 2, Math.ceil(mx / step) * step), pc = v => v / top * 100, x = i => (i + .5) / n * 100;
  hsCur = Object.assign(V, { k, yr });
  let plot;
  if (!yr) plot = `<div class="hs-cols">${V.cells.map((c, i) => `<div class="hs-col" data-hsi="${i}"><div class="hs-tr${c.v === null ? ' na' : ''}${c.v ? '' : ' hs-mk'}">${c.v ? `<i class="hs-fl hs-mk${c.on ? ' now' : ''}" style="height:${Math.min(100, pc(c.v)).toFixed(1)}%"></i>` : ''}${c.on && c.v ? `<b class="hs-bub">${hsVal(k, c.v)}</b>` : ''}</div></div>`).join('')}</div>`;
  else {
    let grid = '', line = '', area = '', seg = null; const segs = [], id = 'hsGr' + (++hsN);
    for (let t = 0; t <= top; t += step) grid += `<div class="hs-gl${t ? '' : ' base'}" style="bottom:${pc(t)}%"><span>${t ? t.toLocaleString() + u : '0'}</span></div>`;
    V.cells.forEach((c, i) => { if (c.v === null) { seg = null; return; } if (!seg) segs.push(seg = []); seg.push([x(i) * 10, 1000 - pc(c.v) * 10]); });
    segs.forEach(g => { if (g.length < 2) return; const d = hsMono(g); line += d; area += `${d}L${g[g.length - 1][0].toFixed(1)},1000L${g[0][0].toFixed(1)},1000Z`; });
    const j = V.cells.findIndex(c => c.on && c.v !== null), now = j < 0 ? '' : `<i class="hs-dt" style="left:${x(j)}%;bottom:${pc(V.cells[j].v)}%"></i><b class="hs-bub" style="left:${x(j)}%;top:${100 - pc(V.cells[j].v)}%">${hsVal(k, V.cells[j].v, 1)}</b>`;
    plot = `${grid}<svg class="hs-lc" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-opacity=".22"/><stop offset="1" stop-opacity="0"/></linearGradient></defs><path class="ar" fill="url(#${id})" d="${area}"/><path class="ln" d="${line}"/></svg>`
      + V.cells.map((c, i) => c.v === null || c.on ? '' : `<i class="hs-pt" style="left:${x(i)}%;bottom:${pc(c.v)}%"></i>`).join('') + now
      + `<div class="hs-cols">${V.cells.map((c, i) => `<div class="hs-col" data-hsi="${i}">${c.v === null ? '' : `<i class="hs-mk" style="bottom:${pc(c.v)}%"></i>`}</div>`).join('')}</div>`;
  }
  const cal = k === 'd' && !yr;
  return `<div class="hsd hsd-${yr ? 'y' : per === '이번 달' ? 'm' : 'w'} hsm-${k}${cal ? ' hsd-cal' : ''}" data-hs><div class="hs-nav"><button type="button" class="hs-arw" data-hsnav="-1" aria-label="이전 기간"${V.prev ? '' : ' disabled'}>${I.left}</button><b class="hs-lb" aria-live="polite">${V.lb}</b><button type="button" class="hs-arw" data-hsnav="1" aria-label="다음 기간"${off < 0 ? '' : ' disabled'}>${I.right}</button></div>
    <div class="hs-bd">${cal ? `<div class="hs-cw">${hsCal(V, per)}</div>` : `<div class="hs-pl" role="img" aria-label="${V.lb} ${nm} ${totS}${u}"><div class="hs-in2">${plot}</div></div>
    <div class="hs-ax" aria-hidden="true">${V.cells.map(c => `<span class="${c.on ? 'on' : ''}">${c.ax}</span>`).join('')}</div>`}</div><div class="hs-tip" aria-hidden="true"></div></div>`;
}
document.addEventListener('pointerover', e => {   // 막대 · 점에 마우스 = 날짜 · 시간 말풍선(캡슐은 다른 칸 흐리게, 라인은 세로 점선 + 점)
  const box = e.target.closest('[data-hs]'); if (!box || !hsCur) return;
  const t = e.target.closest('[data-hsi]'), tip = box.querySelector('.hs-tip');
  box.querySelectorAll('.hs-col.on').forEach(c => { if (c !== t) c.classList.remove('on'); });
  if (!t) { box.classList.remove('hv'); tip.classList.remove('show'); return; }
  t.classList.add('on'); box.classList.add('hv'); tip.innerHTML = hsTip(hsCur.cells[+t.dataset.hsi]);
  const a = t.querySelector('.hs-mk') || t, br = box.getBoundingClientRect(), r = a.getBoundingClientRect(), w = tip.offsetWidth;
  tip.style.left = Math.max(w / 2, Math.min(br.width - w / 2, r.left + r.width / 2 - br.left)) + 'px'; tip.style.top = (r.top - br.top) + 'px'; tip.classList.add('show');
});
document.addEventListener('pointerout', e => {
  const box = e.target.closest('[data-hs]'); if (!box || box.contains(e.relatedTarget)) return;
  box.classList.remove('hv'); box.querySelectorAll('.hs-col.on').forEach(c => c.classList.remove('on')); box.querySelector('.hs-tip')?.classList.remove('show');
});
document.addEventListener('click', e => {   // 학습 현황 칸 = 그래프 항목(칸 표시 · 그래프 · 제목만 바꿈)
  const b = e.target.closest('[data-hsm]'); if (!b || S.hsM === b.dataset.hsm) return;
  S.hsM = b.dataset.hsm;
  document.querySelectorAll('[data-hsm]').forEach(x => { const on = x.dataset.hsm === S.hsM; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
  document.querySelectorAll('[data-hs]').forEach(x => { x.outerHTML = histBlock(); });
  document.querySelectorAll('[data-hslbl]').forEach(x => { x.textContent = hsLbl(); });
});
document.addEventListener('click', e => {   // ‹ › = 앞뒤 기간(그래프만 다시 그림)
  const b = e.target.closest('[data-hsnav]'); if (!b || b.disabled) return;
  S.hsOff = Math.min(0, (S.hsOff || 0) + +b.dataset.hsnav);
  document.querySelectorAll('[data-hs]').forEach(x => { x.outerHTML = histBlock(); });
  const nb = document.querySelector(`[data-hs] [data-hsnav="${b.dataset.hsnav}"]`); if (nb && !nb.disabled) nb.focus(); else document.querySelector('[data-hs] .hs-arw:not([disabled])')?.focus();
});
/* 108차: 마이 스킬 — 스킬마다 포인트(시안용 예시: 가진 스킬 420~1,000pt, 아직 없는 스킬 30~210pt) · 스파이더 차트로 보기 */
const skPt = (k, on) => on ? 420 + hash(k) % 580 : 30 + hash(k) % 180;
/* 스킬 평균 포인트 = 정책서대로 전체 평균(그 스킬을 학습해 포인트가 있는 사람들의 평균 — 「(완) 스킬 상세」 §2 · 메타데이터 §4-2, 마이클래스 스킬현황 카드 = 전체 평균 2026-11-02 정정). 2026-12-05 사용자 지정: 같은 커리어 평균 → 전체 평균, 마이커리어 스킬 · 그 외 스킬 모두 */
const skAvg = k => skAllAvg(k);
/* 그 외 스킬(사용자 지정 2026-12-04): 마이커리어와 상관없이 들은 강의로 쌓은 스킬 — 예시 5개, 앞 2개 보유. 마이커리어 스킬에 드는 것은 커리어 스킬로 */
const SK_ETC = ['재무제표 분석', '코칭', '퍼포먼스 마케팅', '시간 관리', '스트레스 관리', '번아웃 예방을 위한 회복 탄력성 관리'];   // 끝 = 이름이 긴 스킬(두 줄 확인용)
const skEtc = pool => SK_ETC.filter(k => skillOf(k) && !pool.includes(k)), skEtcOwn = k => SK_ETC.indexOf(k) < 2;
/* 스킬 줄 오른쪽 값 = '내 포인트 / 평균pt' 한 줄(사용자 지정 2026-12-04 — 두 줄 → 간단하게, 보유 스킬 '3 / 33'과 같은 빗금): 내 것 굵게 · 평균 회색(같은 커리어 학습자, 커리어 스킬만). 두 값의 설명은 누르면 정보 패널 '나의 스킬 포인트' */
const mskV = (p, av) => av == null ? `<b class="msk-pt num">${p.toLocaleString()}pt</b>` : `<span class="msk-v" title="나의 포인트 ${p.toLocaleString()}pt / 전체 평균 ${av.toLocaleString()}pt"><b class="msk-pt num">${p.toLocaleString()}</b><span class="msk-of num"><i>/</i>${av.toLocaleString()}pt</span></span>`;
function skRadar(items, grp = 0, cur = 0, sm = false, avLab = '') {   // avLab = 평균을 낸 커리어 이름(있으면 items[].av · va = 같은 커리어 평균 포인트 · 축 길이 → 점선 다각형 + 범례 + '내 것만 보기')   // items = [{ k: 축 이름, g: 분야 키, pt: 보이는 포인트, v: 축 길이 0~1, on: 가진 스킬(있는 분야), ks: 분야 스킬 [[이름, pt, 보유]] }] · grp = 분야로 묶은 스킬 수(0 = 스킬마다 축) · cur = 오른쪽 목록에 보일 분야
  const n = items.length, W = sm ? 320 : 480, H = sm ? 276 : 336, cx = W / 2, cy = sm ? 138 : H / 2 + 2, R = sm ? 78 : 108, LO = sm ? 14 : 20, ang = i => -Math.PI / 2 + i * 2 * Math.PI / n;   // sm = 서랍용 320(칸 폭 그대로 = 글자 14), 이름 · 포인트 두 줄   // 차트 칸 480 = 글자 14px 그대로(오른쪽에 분야 스킬 목록을 두려고 560 → 480, 반지름 128 → 108)
  const xy = (i, r) => [cx + Math.cos(ang(i)) * r, cy + Math.sin(ang(i)) * r], pt = (i, r) => xy(i, r).map(v => v.toFixed(1)).join(',');
  const rings = [.25, .5, .75, 1].map(f => `<polygon points="${items.map((_, i) => pt(i, R * f)).join(' ')}" class="rd-ring"/>`).join('');
  const axes = items.map((_, i) => { const [x, y] = xy(i, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="rd-ax"/>`; }).join('');
  const vals = items.map(o => Math.min(1, o.v));
  const poly = `<polygon points="${vals.map((v, i) => pt(i, R * Math.max(.04, v))).join(' ')}" class="rd-val"/>`;
  const hasAv = !!avLab && items.every(o => o.av != null), showAv = hasAv;   // 2026-12-04: '내 것만 보기' 없앰(사용자 지정) — 평균 점선은 늘
  const avPoly = showAv ? `<polygon points="${items.map((o, i) => pt(i, R * Math.max(.04, Math.min(1, o.va)))).join(' ')}" class="rd-avg"/>` : '';   // 평균 = 회색 점선(내 것 아래에 깔림)
  const lg = hasAv ? `<div class="rd-lg"><span class="rd-li rd-me"><i aria-hidden="true"></i>나</span><span class="rd-li av"><i aria-hidden="true"></i>${esc(avLab)} 평균</span></div>` : '';   // 범례 줄 윗선 = 오른쪽 목록 머리 윗선(사용자 지정 2026-12-04)
  const dots = vals.map((v, i) => { const [x, y] = xy(i, R * Math.max(.04, v)); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="rd-dot${items[i].on ? ' on' : ''}${grp && i === cur ? ' cur' : ''}"/>`; }).join('');
  const labs = items.map((o, i) => { const a = ang(i), x = cx + Math.cos(a) * (R + LO), y = cy + Math.sin(a) * (R + LO), anc = Math.abs(Math.cos(a)) < .2 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end', up = Math.sin(a) < -.5, dn = Math.sin(a) > .5, dy = dn ? 14 : up ? -4 : 5, cut = sm ? 4 : 8, nm = grp || o.k.length <= cut ? o.k : o.k.slice(0, cut - 1) + '…';
    return `<g class="rd-g${grp && i === cur ? ' cur' : ''}" data-rdi="${i}"${grp ? ` data-g="${esc(o.g)}"` : ` data-pkey="skills/${encodeURIComponent(o.k)}"`} tabindex="0" role="button" aria-label="${esc(o.k)} ${o.pt.toLocaleString()}포인트${o.av != null ? `(평균 ${o.av.toLocaleString()})` : ''} — ${grp ? `스킬 ${o.ks.length}개 보기` : '스킬 정보 보기'}">${sm ? `<text x="${x.toFixed(1)}" y="${(y + (up ? -21 : dn ? 14 : -3)).toFixed(1)}" text-anchor="${anc}" class="rd-lab ${o.on ? 'on' : ''}">${esc(nm)}</text><text x="${x.toFixed(1)}" y="${(y + (up ? -4 : dn ? 31 : 14)).toFixed(1)}" text-anchor="${anc}" class="rd-lab ${o.on ? 'on' : ''}"><tspan class="rd-pt">${o.pt.toLocaleString()}</tspan></text>` : `<text x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anc}" class="rd-lab ${o.on ? 'on' : ''}">${esc(nm)}<tspan class="rd-pt" dx="6">${o.pt.toLocaleString()}</tspan></text>`}</g>`; }).join('');
  const row = ([k, p, on, av]) => `<button type="button" class="msk${on ? ' on' : ''}" data-pkey="skills/${encodeURIComponent(k)}" title="${on ? '가진 스킬' : '아직 없는 스킬'}">${FI((skillOf(k) || {}).g || 'plus', 18)}<span>${esc(k)}</span>${mskV(p, av)}</button>`;
  const side0 = grp ? items.map((o, i) => `<div class="rd-sd" data-rdg="${i}"${i === cur ? '' : ' hidden'}><p class="rd-sh"><b>${esc(o.k)}</b><span>스킬 <span class="num">${o.ks.length}</span>개 · <span class="num">${o.pt.toLocaleString()}</span>pt</span></p><div class="msk-l rd-sl">${o.ks.map(row).join('')}</div></div>`).join('')
    : `<div class="rd-sd"><p class="rd-sh"><b>스킬별 포인트</b><span>스킬 <span class="num">${n}</span>개</span></p><div class="msk-l rd-sl">${items.map(o => [o.k, o.pt, o.on, o.av]).sort((x, y) => y[2] - x[2] || y[1] - x[1]).map(row).join('')}</div></div>`;
  const side = lkRows(side0, true);
  return `<div class="rd-wrap"><div class="rd-c">${lg}<svg class="sk-radar${sm ? ' sm' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="마이 스킬 포인트 스파이더 차트${grp ? ` — 스킬 ${grp}개를 분야 ${n}개로 묶음` : ''}${showAv ? ` · 파란 선 = 나, 회색 점선 = ${esc(avLab)} 학습자 평균` : ''}">${rings}${axes}${avPoly}${poly}${dots}${labs}</svg>${grp ? `<p class="note rd-note">스킬 <span class="num">${grp}</span>개를 분야 <span class="num">${n}</span>개로 묶었어요 · 분야 이름을 눌러 보세요</p>` : ''}</div><div class="rd-side">${side}</div></div>`;
}
/* 마이 스킬 스파이더(사용자 지정 2026-12-04): 스킬이 12개 이하 = 스킬마다 축 · 그보다 많으면(서비스 기획자 33개) 분야(갈래)마다 축 — 축 값 = 그 분야 스킬 포인트 합, 축 길이 = 평균(1,000 기준).
   스킬을 버리지 않고 전부 차트에 넣음. 차트 오른쪽 = 고른 분야의 스킬 1열 목록(분야 이름을 누를 때만 바뀜 — 2026-12-05, 고른 분야는 S.rdG로 기억) → 스킬을 누르면 오른쪽 정보 패널.
   스킬마다 축일 때는 오른쪽 = 전체 스킬 목록, 축 이름을 누르면 바로 정보 패널. 숨긴 스킬은 빠짐 */
const RD_MANY = ['제품 전략', '제품 로드맵 관리', '최소 기능 제품 (MVP)', '제품 요구사항 문서', '요구 사항 우선순위 지정', '제품 지표'];
function skRadarFor(pool, owned, z, sm = false, avLab = '') {   // avLab = '전체' → 전체 평균 점선 · 범례 '전체 평균'(2026-12-05 정책서대로 — 마이커리어 스킬 · 그 외 스킬 모두)
  if (S.rdMany && avLab && S.skT !== 'etc') pool = [...pool, ...RD_MANY.filter(k => skillOf(k) && !pool.includes(k))];   // 다이렉트 네비 '스파이더 · 스킬 많은 분야' 씬만: PM 분야에 아직 없는 스킬 6개를 더해 오른쪽 목록이 넘치게(스크롤 확인용)
  const P = k => z ? 0 : skPt(k, owned.has(k)), A = k => avLab ? skAvg(k) : null;
  if (pool.length < 3) return `<p class="note rd-few">${pool.length ? '스파이더 차트는 스킬이 3개 이상일 때 볼 수 있어요. 목록으로 보기에서 확인해 보세요.' : '아직 이 구분에 쌓은 스킬이 없어요'}</p>`;
  if (pool.length <= 12) return skRadar(pool.map(k => ({ k, pt: P(k), v: P(k) / 1000, on: owned.has(k), av: A(k), va: avLab ? A(k) / 1000 : 0 })), 0, 0, sm, avLab);
  const G = new Map(); pool.forEach(k => { const g = (skillOf(k) || {}).g || 'etc'; if (!G.has(g)) G.set(g, []); G.get(g).push(k); });
  const items = [...G].map(([g, ks]) => { const sum = ks.reduce((a, k) => a + P(k), 0), av = avLab ? ks.reduce((a, k) => a + (skAvg(k) || 0), 0) : null; return { k: TAG[g] || g, g, pt: sum, v: sum / ks.length / 1000, av, va: avLab ? av / ks.length / 1000 : 0, on: ks.some(k => owned.has(k)), ks: ks.map(k => [k, P(k), owned.has(k), A(k)]).sort((x, y) => y[2] - x[2] || y[1] - x[1]) }; });   // 분야 평균 = 그 분야 스킬 평균의 합(축 길이는 내 것과 같은 셈)
  return skRadar(items, pool.length, Math.max(0, items.findIndex(o => o.g === S.rdG)), sm, avLab);
}
/* 스파이더 분야 고르기: 누를 때만(마우스 · 엔터 · 스페이스) 오른쪽 목록이 바뀜(2026-12-05 사용자 지정 — 전에는 마우스를 0.14초 올리면 · 키보드 초점만 와도 바뀜) */
function rdBind(root) {
  root.querySelectorAll('.rd-wrap').forEach(w => {
    const sds = w.querySelectorAll('.rd-sd[data-rdg]');
    const pick = i => { w.querySelectorAll('.rd-g').forEach(g => g.classList.toggle('cur', +g.dataset.rdi === i)); w.querySelectorAll('.rd-dot').forEach((d, j) => d.classList.toggle('cur', j === i));
      sds.forEach(d => d.hidden = +d.dataset.rdg !== i); const g = w.querySelector(`.rd-g[data-rdi="${i}"]`); S.rdG = g && g.dataset.g; const l = w.querySelector(`.rd-sd[data-rdg="${i}"] .rd-sl`); if (l) { l.scrollTop = 0; scrollFade(l); } };
    const hl = (g, on) => { const it = g.dataset.pkey && w.querySelector(`.rd-sl [data-pkey="${CSS.escape(g.dataset.pkey)}"]`); if (!it) return; it.classList.toggle('hl', on); if (on) { const l = it.parentElement, t = it.offsetTop - l.offsetTop; if (t < l.scrollTop || t + it.offsetHeight > l.scrollTop + l.clientHeight) l.scrollTo({ top: t - l.clientHeight / 2 + it.offsetHeight / 2, behavior: 'smooth' }); } };   // 스킬마다 축: 이름에 마우스 = 오른쪽 목록의 그 스킬 표시
    w.querySelectorAll('.rd-g').forEach(g => { const i = +g.dataset.rdi;
      g.addEventListener('mouseenter', () => { if (!sds.length) hl(g, true); });   // 2026-12-05(사용자 지정): 분야 목록은 마우스 오버로 바뀌지 않고 누를 때만
      g.addEventListener('mouseleave', () => { if (!sds.length) hl(g, false); });
      g.addEventListener('click', () => { if (sds.length) pick(i); });
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
    });
    w.querySelectorAll('.rd-sl').forEach(scrollFade);
  });
}
/* 스킬 줄 '0.7초 마우스 오버 → 스크랩(관심 스킬 핀)'(사용자 지정 2026-12-04): 줄에 마우스를 0.7초 올려 두면 포인트가 왼쪽으로 들어오고 오른쪽에 핀 버튼이 나타남.
   이미 담은 스킬은 핀이 늘 보임(빨강 채움). 마이 스킬 전체 · 마이클래스 마이 스킬(목록 · 스파이더 오른쪽 목록) · 통합검색 스킬 · 스킬 전체보기 같음. 숨기기는 정보 패널에서만 */
const lkBtn = k => { const on = S.auth && S.liked.has(k); return `<button type="button" class="lk-b${on ? ' on' : ''}" data-save="s:${esc(k)}" aria-pressed="${on}" aria-label="${esc(k)} ${on ? '관심 스킬에서 빼기' : '관심 스킬로 담기'}" title="${on ? '관심 스킬에서 빼기' : '관심 스킬로 담기'}">${I.heart}</button>`; };
const lkWrap = (btn, k, cls = '', hide = false) => `<div class="lkh${cls}${S.auth && S.liked.has(k) ? ' lk-on' : ''}">${btn.replace('</span>', '</span><i class="lk-ic" aria-hidden="true">' + I.heart + '</i>' + (hide && S.auth ? `<i class="lk-hd" data-lkhide="${esc(k)}" title="숨기기" aria-label="${esc(k)} 숨기기">${LG_EYE[0]}</i>` : ''))}${lkBtn(k)}</div>`;   // 2026-12-05(사용자 지정): 마이 스킬(마이클래스 · 마이 스킬 전체)만 핀 옆에 숨기기(같은 0.7초 오버)   // 2026-12-04: 핀 = 스킬명 바로 오른쪽(.lk-ic, 마우스로 누름) — 줄 오른쪽 .lk-b는 키보드 · 읽어 주기용(눈에 안 보임)
document.addEventListener('click', e => { const hd = e.target.closest('.lk-hd'); if (!hd) return; e.preventDefault(); e.stopImmediatePropagation(); const k = hd.dataset.lkhide; (S.skHide || (S.skHide = new Set())).add(k);   // 마이 스킬 줄 숨기기(정보 패널을 열지 않음)
  if (PK && PK.sec.isConnected) peekDraw(); renderDash(); if (current[0] === 'myskills') { const y = mainEl.scrollTop; renderMySkills(); mainEl.scrollTop = y; } toast(`${k} 스킬을 숨겼어요`); }, true);
document.addEventListener('click', e => { const ic = e.target.closest('.lk-ic'); if (!ic) return; e.preventDefault(); e.stopImmediatePropagation(); ic.closest('.lkh')?.querySelector('.lk-b')?.click(); }, true);   // 이름 옆 핀을 누르면 줄(정보 패널)이 아니라 스크랩만
const lkRows_h = html => lkRows(html, true);   // 마이클래스 마이 스킬 목록 = 핀 + 숨기기
const lkRows = (html, hide = false) => html.replace(/<button type="button" class="msk[^"]*" data-pkey="skills\/([^"]+)"[\s\S]*?<\/button>/g, (m, enc) => lkWrap(m, decodeURIComponent(enc), '', hide));   // 줄 버튼마다 감싸기
function dashParts() {   // 33차: 처음 시작한 상태(S.fresh)여도 대시보드는 기본 예시 데이터(학습 시간·분포·학습 중인 강의·가진 스킬)를 늘 보여 준다
  const fresh = false, cs = S.careers.length ? S.careers : ['서비스 기획자'], c = careerOf(cs[0]), z = crNew(cs[0]);   // z = 막 담은 커리어: 학습 중인 강의 · 학습 현황은 그대로, 그 커리어 스킬만 0부터
  const learning = fresh ? [] : [['HLSP91107', 45], ['HLAP21002', 12], ['HLAP01419', 27], ['HLSP28153', 61]];
  const owned = fresh || z ? new Set() : new Set(c.pool.slice(0, 3)), hid = S.skHide || new Set(), vis = c.pool.filter(k => !hid.has(k));   // vis = 숨기지 않은 스킬(숨김은 마이 스킬 전체 화면에서)
  const etc = skEtc(c.pool).filter(k => !hid.has(k)).sort((a, b) => skEtcOwn(b) - skEtcOwn(a) || skPt(b, skEtcOwn(b)) - skPt(a, skEtcOwn(a))), eOwn = new Set(etc.filter(skEtcOwn)), ET = S.skT === 'etc';   // 그 외 스킬(사용자 지정 2026-12-04) = 마이커리어와 상관없이 쌓은 스킬 — 평균 비교 없음
  return {
    cs, c,
    prof: `<div class="prof"><div class="prof-t"><div class="prof-row"><span class="prof-avw"><img class="prof-av" src="${AV}" alt="${esc(NAME)} 프로필 사진"><a class="prof-gx" href="#mygalaxy" title="나의 갤럭시" aria-label="나의 갤럭시 보기">${I.galaxy}</a></span><div class="prof-id"><div class="prof-nm"><b>${NAME}</b></div><button type="button" class="prof-ms${mbMem() ? '' : ' off'}" data-goms title="멤버십 정보 보기">${mbMem() ? `<i class="dot ${({ pay: 'pay', quit: 'blue', trial: 'trial' })[S.mb.st] || 'on'}" aria-hidden="true"></i>HU 멤버십` : '멤버십 가입하기'}${I.right}</button></div><div class="prof-acts"><button type="button" class="prof-ic" data-goinfo title="기본 정보" aria-label="기본 정보">${I.user}</button><button type="button" class="prof-ic" data-gobuy title="구매내역" aria-label="구매내역">${OD_WON}</button><button type="button" class="prof-ic" data-goset title="설정" aria-label="설정">${I.gear}</button></div></div>
      </div></div>`,   // 2026-12-04: 마이커리어는 늘 한 개(사용자 지정) — 이름 아래 커리어 고르기(팝오버 · '+ 마이커리어 추가') 없앰, 목표 커리어는 오른쪽 '목표 커리어' 구역에만
    tiles: tilesHTML(),
    alarm: `<div class="tog"><span class="lbl" style="flex:1">오늘의 학습 알림</span><span class="sw ${S.alarm ? 'on' : ''}" id="sw" role="switch" aria-checked="${S.alarm}"></span></div>`,
    hist: histBlock(),   // 기간 탭 · ‹ › 앞뒤 기간(사용자 지정 2026-12-04, 전에는 기간과 상관없이 최근 26일)
    tabs: `<div class="pills fd-sk-t" role="group" aria-label="마이 스킬 나눠 보기">${[['cr', c.k, vis.length], ['etc', '그 외', etc.length]].map(([v, t, n]) => `<button type="button" class="pill sm${(v === 'etc') === ET ? ' on' : ''}" data-skt="${v}" aria-pressed="${(v === 'etc') === ET}" title="${v === 'etc' ? '마이커리어와 상관없이 학습해 쌓은 스킬' : `마이커리어 ${esc(c.k)}의 스킬`}">${v === 'cr' ? CI(c.tags[0], 16) : ''}${PT(`${esc(t)} ${n}`)}</button>`).join('')}</div>`,   // 2026-12-04: '커리어 스킬' → 내 커리어 이름 + 커리어 아이콘, 자리 = 제목 '마이 스킬' 옆 작은 알약(사용자 지정)   // 커리어 스킬 · 그 외 스킬 나눠 보기 — 이름 · 숫자 = 통합검색 탭과 같은 색 · 굵기(사용자 지정 2026-12-04)(사용자 지정 2026-12-04) — 마이 스킬 전체와 같은 구분(S.skT 함께 씀)
    skills: lkRows_h(ET ? (etc.length ? `<div class="msk-l${S.mskOpen ? ' open' : ''}">${etc.map(k => { const on = eOwn.has(k); return `<button type="button" class="msk ${on ? 'on' : ''}" data-pkey="skills/${encodeURIComponent(k)}" title="${on ? '가진 스킬' : '아직 없는 스킬'}">${FI((skillOf(k) || {}).g || 'plus', 18)}<span>${esc(k)}</span>${mskV(skPt(k, on), skAvg(k))}</button>`; }).join('')}</div>` : '<p class="note msk-none">아직 마이커리어 밖에서 쌓은 스킬이 없어요</p>') + `<div class="msk-f"><p class="note">${etc.length ? `<span class="num">${eOwn.size}/${etc.length}</span>개 스킬을 갖고 있어요 · ` : ''}마이커리어와 상관없이 학습해 쌓은 스킬이에요</p>${etc.length > 12 ? `<button type="button" class="msk-more" data-mskopen aria-expanded="${!!S.mskOpen}">${S.mskOpen ? '접기' : '펼쳐보기'}${I.down}</button>` : ''}</div>`
    : `<div class="msk-l${S.mskOpen ? ' open' : ''}">${vis.map(k => { const s = skillOf(k), g = s ? s.g : 'plus', on = owned.has(k);   // 33차: 체크박스 대신 스킬 분야 아이콘 — 가진 스킬은 색, 아직 없는 스킬은 회색 · 108차: 스킬마다 포인트
      return `<button type="button" class="msk ${on ? 'on' : ''}" data-pkey="skills/${encodeURIComponent(k)}" title="${on ? '가진 스킬' : '아직 없는 스킬'}">${FI(g, 18)}<span>${esc(k)}</span>${mskV(z ? 0 : skPt(k, on), skAvg(k))}</button>`; }).join('')}</div><div class="msk-f"><p class="note"><span class="num">${owned.size}/${c.pool.length}</span>개 스킬을 갖고 있어요${hid.size && c.pool.some(k => hid.has(k)) ? ` · 숨긴 스킬 <span class="num">${c.pool.filter(k => hid.has(k)).length}</span>개` : ''} · 포인트 = 나 / ${esc(c.k)} 학습자 평균</p>${vis.length > 12 ? `<button type="button" class="msk-more" data-mskopen aria-expanded="${!!S.mskOpen}">${S.mskOpen ? '접기' : '펼쳐보기'}${I.down}</button>` : ''}</div>`),   // 펼쳐보기 = 목록 높이 제한을 풀고 이 상자만 아래로 늘어남(학습 현황 높이는 그대로)
    radar: ET ? skRadarFor(etc, eOwn, false, false, '전체') : skRadarFor(vis, owned, z, false, '전체'),
    radarC: ET ? skRadarFor(etc, eOwn, false, true, '전체') : skRadarFor(vis, owned, z, true, '전체'),   // 서랍(모바일 · 태블릿) = 좁은 칸용 작은 차트(글자 14 그대로, 이름 · 포인트 두 줄)
    learning: `<div class="mblock">${learning.length ? learning.map(([cd, p]) => { const x = course(cd); return `<div class="mini" data-go="c/${cd}">${thumb(x)}<div><b>${esc(x.title)}</b><small><span class="prog"><i style="width:${p}%"></i></span>${p}%</small></div></div>`; }).join('') : '<p class="note">아직 학습 중인 강의가 없어요. 오른쪽 추천에서 첫 강의를 골라 보세요.</p>'}</div>${learning.length ? '<button class="mmore" data-mctab="학습 중">전체 보기 ›</button>' : ''}`,   // 한 블록 안에 가로형 행으로 쌓는다
    saved: `<div class="mblock">${[...S.saved].map(cd => { const x = course(cd); return x ? `<div class="mini" data-go="c/${cd}">${thumb(x)}<div><b>${esc(x.title)}</b><small>${esc(x.cat2)}</small></div></div>` : ''; }).join('') || '<p class="note">카드의 상세에서 관심 목록에 담은 강의가 여기에 모여요</p>'}</div>${S.saved.size ? '<button class="mmore" data-mctab="관심 목록">전체 보기 ›</button>' : ''}`,
  };
}
/* 69차: 마이클래스(#dashboard, 프로필로 여는 화면) 아래 강의 칸 — 예전 마이클래스 화면의 탭 네 개(학습 중 · 학습 완료 · 관심 목록 · 증명서)를 여기서 바꿔 봄 */
const MC_CV_N = 5;   // 마이클래스 상자 증명서 줄 = 최근 5개(나머지는 전체보기)
const mcCvList = () => { const B = S.cvT === 'badge', L = (B ? CERT_BADGE : CERT_PDF).slice().sort((a, b) => (B ? b.at : b.to).replace(/\./g, '') - (B ? a.at : a.to).replace(/\./g, '')).slice(0, B ? MC_CV_N : 7);   // 수강증 카드 = 학습 완료처럼 최대 7개(한 줄에 드는 만큼, 모바일은 가로로 넘김)   // 2026-12-04(사용자 지정): 증명서 탭 = 카드 대신 전체보기와 같은 증명서 줄 목록(수강증 · 오픈배지 고스트 탭)
  return `<div class="cv-hd mc-cvhd">${cvSubTabs(B)}</div>${L.length ? (B ? `<div class="nl-box cv-box">${L.map(cvBdRow).join('')}</div>` : `<div class="cards mc-cards mc-cvcards">${L.map(cvCard).join('')}</div>`) : `<p class="note">${B ? '받은 오픈배지가 없어요' : '발급된 수강증이 없어요'}</p>`}`; };
function mcBoxHTML() {
  const T = MC_TABS.includes(S.mcTab) ? S.mcTab : '학습 중', data = mcData(T, false);
  const row = ([cd, p]) => { const x = course(cd); if (!x) return '';   // 106차: 콘텐츠 카드와 같은 카드 + 아래 진행 막대(학습 중 · 학습 완료)
    return T === '학습 완료' ? mcDoneCard(x, p) : card(x, T === '관심 목록' ? {} : { prog: p }); };
  return `<div class="fd-sk-h mc-h"><h3>나의 학습</h3><div class="pills ut fd-sk-t mc-ut" role="group" aria-label="나의 학습 나눠 보기">${MC_T3.map(t => `<button type="button" class="pill${t === T ? ' on' : ''}" data-mct="${t}" aria-pressed="${t === T}">${PT(t === '증명서' ? t : `${t} ${mcData(t, false).length}`)}</button>`).join('')}</div><div class="fd-sk-r">${mcLkBtn(T, 'data-mct', true)}<a class="fd-sk-all" href="#mycourses">전체보기<span aria-hidden="true">${I.right}</span></a></div></div>
    <div class="bd">${T === '증명서' ? mcCvList() : data.length ? `<div class="cards mc-cards">${data.slice(0, 7).map(row).join('')}</div>` : `<p class="note">아직 ${T} 항목이 없어요</p>`}</div>`;
}
const mcClamp = () => { const g = document.querySelector('#mcBox .mc-cards'); if (!g) return; if (!g._ro && window.ResizeObserver) { g._ro = new ResizeObserver(() => requestAnimationFrame(mcClamp)); g._ro.observe(g); } const cols = getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length || 1, mo = matchMedia('(max-width:767px)').matches; [...g.children].forEach((c, i) => { c.style.display = mo || i < cols ? '' : 'none'; }); };   // 2026-12-07(사용자 지정): 모바일 = 가로 캐러셀(최대 7개 모두, 옆으로 넘겨 봄)   // 2026-12-05(사용자 지정): 마이클래스 나의 학습 = 1줄 · 최대 7개(넓은 화면 7열), 좁아 열이 줄면 1줄에 드는 만큼 · 나머지는 전체보기에서 — 전에는 2줄 · 14개(사용자 지정 2026-12-04 — 넓은 화면 7열 × 2), 좁아 열이 줄면 2줄에 드는 만큼만. 나머지는 전체보기에서
window.addEventListener('resize', () => requestAnimationFrame(mcClamp));
function mcBoxBind(box) {
  mcClamp();
  box.querySelectorAll('[data-cvt]').forEach(b => b.onclick = e => { S.cvT = b.dataset.cvt; S.cvPg = 1; box.innerHTML = mcBoxHTML(); mcBoxBind(box); if (!e.detail) box.querySelector(`[data-cvt="${b.dataset.cvt}"]`)?.focus(); });
  box.querySelectorAll('[data-mct]').forEach(b => b.onclick = e => { mcPick(b.dataset.mct); box.innerHTML = mcBoxHTML(); mcBoxBind(box); if (!e.detail) box.querySelector(`[data-mct="${b.dataset.mct}"]`)?.focus(); });   // 2026-12-04: 탭 = 마이 스킬 탭과 같은 작은 알약(사용자 지정), 포커스 되돌림은 키보드로 누를 때만
  box.querySelectorAll('[data-cert]').forEach(b => b.onclick = e => { e.stopPropagation(); toast('증명서 화면은 준비 중이에요'); });
}
/* 마이 스킬 전체(#myskills — 추가 제안 · 사용자 지정 2026-12-04): 마이클래스 마이 스킬 '전체보기'로 들어옴. 회원정보 · 알림처럼 가운데 960 칸.
   위 = 제목 줄(내 마이커리어 하나 — 커리어 필터는 없앰, 2026-12-04) · 요약(보유 · 숨김) → 스킬 목록 3열(보유 먼저, 포인트 큰 순) → 맨 아래 '숨긴 스킬'(접힘).
   줄에 마우스를 올리면 오른쪽 [숨기기](눈 끔 아이콘, 터치 기기는 늘 보임) → 숨긴 스킬은 마이클래스 마이 스킬 목록 · 스파이더에서도 빠지고, 아래 '숨긴 스킬'에서 [다시 보기] */
const MSA_CS = () => S.careers.length ? S.careers.slice(0, 1) : CR_DEF;   // 마이커리어 한 개
const MSA_ETC = '그 외 스킬';   // 마이커리어와 상관없이 쌓은 스킬(사용자 지정 2026-12-04) — S.skT = 'etc'(마이클래스 마이 스킬 상자와 함께 씀)
const MSA_LK = '관심 스킬';   // 마이 스킬 전체 필터 줄 오른쪽 '관심 스킬' = 커리어와 상관없이 담은 스킬(정보 패널 '관심 스킬로 담기', S.liked) — 사용자 지정 2026-12-04
function msaData(f) {   // 그 필터의 스킬 · 보유 · 포인트(막 담은 커리어만의 스킬 = 0)
  if (f === MSA_ETC) { const D = msaData('전체'), all = D.etc.slice().sort((a, b) => (D.own.has(b) - D.own.has(a)) || D.pt(b) - D.pt(a)); return { ...D, all }; }
  if (f === MSA_LK) { const D = msaData('전체'), all = [...S.liked].filter(k => skillOf(k)), pt = k => D.all.includes(k) || D.etc.includes(k) ? D.pt(k) : skPt(k, false); all.sort((a, b) => (D.own.has(b) - D.own.has(a)) || pt(b) - pt(a)); return { all, own: D.own, pt, etc: D.etc }; }
  const cs = MSA_CS(), pick = f === '전체' ? cs : [f], own = new Set(), live = new Set(), all = [];
  pick.forEach(k => { const c = careerOf(k); if (!c) return; const z = crNew(k); c.pool.forEach((x, i) => { if (!all.includes(x)) all.push(x); if (!z) { live.add(x); if (i < 3) own.add(x); } }); });
  const pt = x => live.has(x) ? skPt(x, own.has(x)) : 0;
  const etc = skEtc(all); etc.forEach(k => { live.add(k); if (skEtcOwn(k)) own.add(k); });   // 그 외 스킬도 보유 · 포인트(통합검색 '보유 스킬'에도 듦)
  all.sort((a, b) => (own.has(b) - own.has(a)) || pt(b) - pt(a));
  return { all, own, pt, etc };
}
function renderMySkills() {
  const cs = MSA_CS(), f = S.mskF === MSA_LK ? MSA_LK : S.skT === 'etc' ? MSA_ETC : '전체', hid = S.skHide || (S.skHide = new Set()), D = msaData(f), lk = f === MSA_LK, et = f === MSA_ETC;
  const CD = msaData('전체'), crSet = new Set(CD.all), nCr = CD.all.filter(k => !hid.has(k)).length, nEt = CD.etc.filter(k => !hid.has(k)).length;
  const vis = D.all.filter(k => !hid.has(k)), off = D.all.filter(k => hid.has(k)), own = D.all.filter(k => D.own.has(k)).length;   // 2026-12-08(검토 댓글): 숨긴 스킬도 보유 스킬 수에 그대로 — 보이지 않게 고른 것일 뿐 쌓인 데이터는 같음
  const row = (k, h) => { const s = skillOf(k), on = D.own.has(k), b = `<button type="button" class="msk ${on ? 'on' : ''}" data-pkey="skills/${encodeURIComponent(k)}" title="${on ? '가진 스킬' : '아직 없는 스킬'}">${FI(s ? s.g : 'plus', 22)}<span>${esc(k)}</span>${mskV(D.pt(k), skAvg(k))}</button>`;
    return h ? `<div class="msa-it hid">${b}<button type="button" class="msa-x" data-msashow="${esc(k)}" aria-label="${esc(k)} 다시 보기" title="다시 보기">${LG_EYE[1]}</button></div>` : lkWrap(b, k, ' msa-it', true); };   // 2026-12-04: 줄 숨기기(마우스 오버 눈) 없앰 → 0.7초 오버 스크랩 · 숨기기는 정보 패널에서만, '숨긴 스킬' 구역 줄은 [다시 보기] 그대로
  const lkb = `<button type="button" class="pill msa-lk${lk ? ' on' : ''}" data-msaf="${lk ? '전체' : MSA_LK}" aria-pressed="${lk}" aria-label="관심 스킬 ${S.liked.size}개" title="관심 스킬(커리어와 상관없이 담은 스킬)">${I.heart}<b class="num">${S.liked.size}</b></button>`;   // 2026-12-06(사용자 지정): 관심(스크랩) = 1뎁스 줄 오른쪽 끝 고스트 버튼(나의 학습과 같은 자리)
  view.innerHTML = `<article class="msg msa"><a class="msg-back" href="#dashboard">${I.left}<span>마이클래스</span></a>
    <h1>마이 스킬</h1>
    <div class="msa-f"><div class="pills" role="group" aria-label="마이 스킬 나눠 보기">${[['cr', cs[0], nCr], ['etc', '그 외', nEt]].map(([v, t, n]) => { const on = !lk && (v === 'etc') === et; return `<button type="button" class="pill${on ? ' on' : ''}" data-mskt="${v}" aria-pressed="${on}" title="${v === 'etc' ? '마이커리어와 상관없이 학습해 쌓은 스킬' : `마이커리어 ${esc(cs[0])}의 스킬`}">${v === 'cr' ? CI((careerOf(cs[0]) || { tags: ['pm'] }).tags[0], 18) : ''}${PT(`${esc(t)} ${n}`)}</button>`; }).join('')}</div>${lkb}</div>
    ${(() => { const sum = `<p class="msa-sum">보유 스킬 <b class="num">${own}</b><span class="num msa-of"><i>/</i>${D.all.length}</span>${off.length ? `<i aria-hidden="true">·</i>숨긴 스킬 <b class="num">${off.length}</b>` : ''}<i aria-hidden="true">·</i><span class="msa-avn">포인트 = 나 / 전체 평균</span></p>`;   /* 2026-12-04: 마이커리어는 늘 한 개(사용자 지정) — 커리어 필터 칩 없앰. 제목 줄 = 내 커리어(아이콘 + 이름) · 요약 · 오른쪽 [갤럭시에서 보기] + 관심 스킬 버튼(핀 + 숫자, 누르면 그 스킬만 — 제목이 '관심 스킬'로) */
      return `<div class="msa-hd${lk ? '' : ' no-t'}">${lk ? `<h2 class="msa-ct msa-ct-lk">${I.heart}<span>관심 스킬</span></h2>` : ''}${sum}<span class="msa-hr">${lk || et ? '' : `<button type="button" class="pk-gx msa-gx" data-msagx="careers/${encodeURIComponent(cs[0])}" aria-label="갤럭시에서 ${esc(cs[0])} 커리어를 가운데에 두고 보기">${I.galaxy}<span>스킬갤럭시에서 보기</span></button>`}</span></div>`; })()}
    ${vis.length ? `<div class="msa-l">${vis.map(k => row(k)).join('')}</div>` : (lk && !off.length ? NORES() : et && !off.length ? '<div class="msa-empty">아직 마이커리어 밖에서 쌓은 스킬이 없어요</div>' : `<div class="msa-empty">모든 스킬을 숨겼어요. 아래 '숨긴 스킬'에서 다시 볼 수 있어요.</div>`)}
    ${off.length ? `<section class="msa-hs"><button type="button" class="msa-ht" data-msahid aria-expanded="${!!S.mskHidOpen}">숨긴 스킬 <b class="num">${off.length}</b>${I.down}</button>${S.mskHidOpen ? `<div class="msa-l">${off.map(k => row(k, true)).join('')}</div>` : ''}</section>` : ''}</article>`;
  pkOnSync();
}
document.addEventListener('click', e => {
  if (current[0] !== 'myskills') return;
  const keepY = () => { const y = mainEl.scrollTop; renderMySkills(); mainEl.scrollTop = y; };
  const gb = e.target.closest('[data-msagx]'); if (gb) { gxWarp(gb.dataset.msagx, false); return; }   // 갤럭시에서 그 커리어를 가운데에 — 갤럭시 패널 '마이 스킬'로 돌아오면 보던 필터 · 위치 그대로
  const tb = e.target.closest('[data-mskt]'); if (tb) { S.skT = tb.dataset.mskt === 'etc' ? 'etc' : ''; S.mskF = '전체'; keepY(); if (!e.detail) document.querySelector(`[data-mskt="${tb.dataset.mskt}"]`)?.focus(); return; }   // 커리어 스킬 · 그 외 스킬(관심 스킬 보기도 풀림)
  const fb = e.target.closest('[data-msaf]'); if (fb) { S.mskF = fb.dataset.msaf; keepY(); document.querySelector('.msa-lk')?.focus(); return; }
  const hb = e.target.closest('[data-msahide]'); if (hb) { const k = hb.dataset.msahide; S.skHide.add(k); keepY(); (document.querySelector('.msa-l .msa-x') || document.querySelector('[data-msahid]'))?.focus(); toast(`${k} 스킬을 숨겼어요`); return; }
  const sb = e.target.closest('[data-msashow]'); if (sb) { const k = sb.dataset.msashow; S.skHide.delete(k); if (!S.skHide.size) S.mskHidOpen = false; keepY(); (document.querySelector('.msa-hs .msa-x') || document.querySelector('[data-msahid]') || document.querySelector('.msa-l .msa-x'))?.focus(); toast(`${k} 스킬을 다시 보여 줘요`); return; }
  if (e.target.closest('[data-msahid]')) { S.mskHidOpen = !S.mskHidOpen; keepY(); document.querySelector('[data-msahid]')?.focus(); }
});
/* 나의 학습 전체(#mycourses — 추가 제안 · 사용자 지정 2026-12-04): 마이클래스 '나의 학습' 전체보기로 들어옴. 마이 스킬 전체(#myskills)와 같은 화면 틀(가운데 960 · 뒤로 · 제목 · 알약 탭 · 요약 줄).
   학습 중 · 학습 완료 · 관심 목록 = 통합검색 콘텐츠와 같은 강의 카드(card(), 누르면 오른쪽 콘텐츠 정보 패널 — 학습 중 · 학습 완료는 마이클래스 상자처럼 진도 막대).
   증명서 = 정책서 「(완) 증명서 관리」(HU1 5308023373) 데이터 기준 · 알림 목록과 같은 줄 목록. 탭 둘(수강증 · 오픈배지, 탭마다 개수 — 전체 합산은 두지 않음 §3) + 발행일 정렬(§4)
   - 수강증 줄 = 과정명 · 완료일(§4 발행일 = 완료일) · [열람하기] → 성명 확인 창(§9) → 수강증 보기(#mycourses/<과정코드>, 알림 글 보기와 같은 틀 · 양식 §8)
   - 오픈배지 줄 = 배지명 · 과정명 · 발행일 · 상태(발행완료 · 수령완료 · 만료) · [상세보기 ↗] = 오픈배지 상세페이지(외부 openbadge.hunet.co.kr, 다운로드 없음) */
const CERT_PDF = [   // 수강증(PDF) — 과정(COURSE · PREMIUM_COURSE) 완료 때 발급. no = 발급번호(제 HU-연도-6자리 호, 수강 한 건에 하나), from ~ to = 교육기간(수강 시작 ~ 종료), to = 완료일
  { cd: 'HLAP20396', no: 'HU-2026-001184', from: '2026.10.13', to: '2026.12.03' },
  { cd: 'HLSP87575', no: 'HU-2026-001027', from: '2026.09.01', to: '2026.11.02' },
  { cd: 'HLSP78181', no: 'HU-2026-000905', from: '2026.09.08', to: '2026.10.28' },
  { cd: 'HLSP38380', no: 'HU-2026-000712', from: '2026.08.03', to: '2026.09.14' },
  { cd: 'HLAP08209', no: 'HU-2026-000533', from: '2026.07.01', to: '2026.08.02' },
  { cd: 'HLAP20505', no: 'HU-2026-000468', from: '2026.06.15', to: '2026.07.20' },
  { cd: 'HLSP63823', no: 'HU-2026-000441', from: '2026.06.01', to: '2026.07.08' },
  { cd: 'HLSP58123', no: 'HU-2026-000397', from: '2026.05.18', to: '2026.06.25' },
  { cd: 'HLSP82050', no: 'HU-2026-000352', from: '2026.05.04', to: '2026.06.11' },
  { cd: 'HLSP59134', no: 'HU-2026-000318', from: '2026.04.20', to: '2026.05.29' },
  { cd: 'HLSP90092', no: 'HU-2026-000276', from: '2026.04.06', to: '2026.05.14' },
  { cd: 'HLSP24062', no: 'HU-2026-000233', from: '2026.03.23', to: '2026.04.30' },
  { cd: 'HLSP91406', no: 'HU-2026-000195', from: '2026.03.09', to: '2026.04.16' },
  { cd: 'HLSP69924', no: 'HU-2026-000151', from: '2026.02.23', to: '2026.03.31' },
  { cd: 'HLSP87152', no: 'HU-2025-000418', from: '2025.03.17', to: '2025.06.20' }];   // 2026-12-04: 더보기 · 페이지네이션이 보이게 15개로 늘림(학습 완료 15 = 수강증 15)
const CERT_BADGE = [   // 오픈배지 — 오픈배지를 발행하는 프리미엄 과정 완료 때 발행(발행대기는 목록에 안 나옴). 발행완료 → 24시간 뒤 수령완료, 유효기간이 지정된 배지만 지나면 만료
  { cd: 'HLAP20396', b: '실무 AI 활용 오픈배지', nm: '휴넷 AI 칼리지', at: '2026.12.03', st: '발행완료' },
  { cd: 'HLSP87575', b: '리더십 플레이북 완성 오픈배지', nm: '마이리더십 플레이북', at: '2026.11.02', st: '수령완료' },
  { cd: 'HLSP87152', b: '팀장 리더십 핵심역량 오픈배지', nm: '터닝포인트 팀장리더십스쿨', at: '2025.06.20', st: '만료', exp: '2026.06.20' }];
const CV_ST = { '발행완료': 'iss', '수령완료': 'got', '만료': 'exp' };
const CV_STT = { '발행완료': '발행', '수령완료': '수령', '만료': '만료' };   // 화면 글자(2026-12-09 사용자 지정 「발행완료 · 수령완료 → 발행 · 수령」, 아이콘 칸 안 아래)
const cvToday = () => { const d = new Date(2026, 11, 4); return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`; };   // PDF 발급일 = 열람(생성) 시점(§2 · §8)
/* 증명서 줄(알림 목록 줄) · 수강증/오픈배지 고스트 탭 — 나의 학습 전체 · 마이클래스 상자 '증명서' 탭이 같이 씀(2026-12-04 · 2026-12-07 사용자 지정: 나의 학습 전체도 오른쪽 「수강증 ▾」 필터 대신 왼쪽 고스트 탭 — 공통) */
const cvSubTabs = B => `<div class="pills fd-sk-t cv-t" role="group" aria-label="증명서 종류">${[['pdf', '수강증', CERT_PDF.length], ['badge', '오픈배지', CERT_BADGE.length]].map(([v, t, n]) => `<button type="button" class="pill sm${(v === 'badge') === B ? ' on' : ''}" data-cvt="${v}" aria-pressed="${(v === 'badge') === B}">${PT(`${t} ${n}`)}</button>`).join('')}</div>`;
const cvPdfRow = x => { const c = course(x.cd); return `<button type="button" class="nl-it cv-it cv-pdf" data-cvgo="${x.cd}" aria-label="${esc(c ? c.title : x.cd)} 수강증 열람하기">${c ? thumb(c, 'cv-th') : ''}<span class="nl-b"><b><span class="cv-n">${esc(c ? c.title : x.cd)}</span></b><small>완료일 <span class="num">${x.to}</span></small></span><span class="cv-go" title="열람하기" aria-hidden="true">${I.docL}</span></button>`; };   // 2026-12-09(사용자 지정): 「열람하기 ›」 → 증명서 문서 아이콘 20(PC · 태블릿 · 모바일 같음, 마이클래스 상자 · 나의 학습 전체 증명서 같은 줄)
const cvCard = x => { const c = course(x.cd); if (!c) return ''; return card(c, { right: '' }).replace('<article class="card ', '<article class="card mc-cvc ').replace(`data-go="c/${x.cd}"`, `data-cvgo="${x.cd}" role="button" tabindex="0" aria-label="${esc(c.title)} 수강증 열람하기"`).replace(/<span class="mt">[\s\S]*?<\/span><\/div>/, `<span class="mt mc-cvd">완료일 <span class="num">${x.to}</span></span></div>`).replace('</h3></div>', `</h3><span class="mc-cvic" title="수강증 열람" aria-hidden="true">${I.docL}</span></div>`); };   // 2026-12-09(사용자 지정): 수강증 = 학습 완료와 같은 카드(마이클래스 상자 · 나의 학습 전체) — 진도 막대 · 시간 · 가격 없이 아래 줄 = 완료일(왼쪽), 강의명 오른쪽 = 수강증 문서 아이콘, 강의명 줄바꿈(말줄임 없음), 썸네일 딤 없음. 누르면 수강증 보기(성명 확인 창)
const cvBdRow = x => `<a class="nl-it cv-it" href="https://openbadge.hunet.co.kr" target="_blank" rel="noopener" aria-label="${esc(x.b)} ${CV_STT[x.st]} · 상세보기(새 창)"><span class="cv-bd ${CV_ST[x.st]}" aria-hidden="true">${ic('<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4 7.5 21l4.5-2.4 4.5 2.4-1.1-7.6"/>', 20)}<span class="cv-bdt">${CV_STT[x.st]}</span></span><span class="nl-b"><b><span class="cv-n">${esc(x.b)}</span></b><small>${esc(x.nm)} · 발행일 <span class="num">${x.at}</span>${x.exp ? ` · 유효기간 <span class="num">${x.exp}</span>까지` : ''}</small></span></a>`;   // 2026-12-09(사용자 지정): 오른쪽 「상세보기 ↗」 숨김(PC · 모바일 모두) — 줄을 누르면 그대로 오픈배지 상세(새 창). 같은 날 사용자 지정(후보 A + 댓글): 상태 = 아이콘 칸 안 아래 「발행 · 수령 · 만료」, 칸 색 = 상태 색(발행 파랑 · 수령 노랑 · 만료 회색), 제목 옆 상태 칩 없앰
/* 2뎁스 필터 · 정렬 = 콘텐츠 목록 [콘텐츠 유형] · [인기순]과 같은 팝오버 버튼(.pill.sm 34, 2026-12-06 사용자 지정) — 나의 학습 · 증명서 · 구매내역이 같이 씀.
   1뎁스(학습 중 · 학습 완료 · 증명서 / 전체 · 과정 · 멤버십 / 알림 분류 / 커리어 스킬 · 그 외 스킬) = .pill 40, 관심(핀) 버튼 = .msa-lk 40 */
const ddPill = (k, label, items, cur, on = false, r = false, so = false) => `<div class="tdd sdd dd2${r ? ' r' : ''}" data-dd="${k}"><button type="button" class="pill sm${on ? ' on' : ''}" data-ddo="${k}" aria-haspopup="true" aria-expanded="false"${so ? ` aria-label="정렬: ${label}">${I_SORT}<span>${label}</span>` : `>${label} ${I.down}`}</button><div class="tdd-m sdd-m" hidden role="menu">${items.map(([v, t, n]) => `<button type="button" class="tdd-i sdd-i ${v === cur ? 'on' : ''}" data-ddv="${k}" data-v="${esc(v)}" role="menuitemradio" aria-checked="${v === cur}"><span>${t}${n != null ? `<small class="num">${n}</small>` : ''}</span>${v === cur ? `<i class="sck">${I.check}</i>` : ''}</button>`).join('')}</div></div>`;
const DD_SET = {};   // 키 → 고른 값을 받아 상태를 바꾸고 다시 그림
const ddClose = () => document.querySelectorAll('.dd2 .tdd-m:not([hidden])').forEach(m => { m.hidden = true; m.previousElementSibling.setAttribute('aria-expanded', 'false'); });
document.addEventListener('click', e => {
  const o = e.target.closest('[data-ddo]');
  if (o) { const m = o.nextElementSibling, was = !m.hidden; ddClose(); if (!was) { m.hidden = false; o.setAttribute('aria-expanded', 'true'); } return; }
  const v = e.target.closest('[data-ddv]');
  if (v) { const k = v.dataset.ddv; ddClose(); if (DD_SET[k]) DD_SET[k](v.dataset.v); requestAnimationFrame(() => document.querySelector(`#view [data-ddo="${k}"]`)?.focus({ preventScroll: true })); return; }
  if (!e.target.closest('.dd2')) ddClose();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.querySelector('.dd2 .tdd-m:not([hidden])')) { const b = document.querySelector('.dd2 .tdd-m:not([hidden])').previousElementSibling; ddClose(); b.focus(); } });
const mcKeep = () => { const y = mainEl.scrollTop; renderMyCourses(); mainEl.scrollTop = y; };
DD_SET.mcty = v => { S.mcTy = v; S.mcShown = MC_N; mcKeep(); };
DD_SET.cvso = v => { S.cvAsc = v === 'old'; S.cvPg = 1; mcKeep(); };
function renderMyCourses(arg) {
  if (arg) return renderCertView(arg);
  const T = MC_TABS.includes(S.mcTab) ? S.mcTab : '학습 중', CT = T === '증명서';
  const tabN = t => t === '증명서' ? '' : ` ${mcData(t, false).length}`;   // 증명서 탭은 개수 없음(수강증 · 오픈배지 합산을 두지 않음 — 정책서 §3)
  let body = '';
  if (!CT) {
    const all = mcData(T, false).filter(([cd]) => course(cd)), tys = TYPES.filter(t => all.some(([cd]) => info(cd).type === t)), ty = tys.includes(S.mcTy) ? S.mcTy : '전체';   // 2026-12-05(사용자 지정): 콘텐츠 유형 필터 + 유형별 개수(두 유형 이상일 때)
    const data = ty === '전체' ? all : all.filter(([cd]) => info(cd).type === ty), n = T === '관심 목록' ? data.length : (S.mcShown || MC_N), avg = T === '학습 중' && data.length ? Math.round(data.reduce((s, [, p]) => s + p, 0) / data.length) : null;
    const cardOf = ([cd, p]) => (T === '학습 완료' ? mcDoneCard(course(cd), p) : card(course(cd), T === '관심 목록' ? {} : { prog: p })).replace(`data-go="c/${cd}"`, `data-pkey="c/${cd}" data-go="c/${cd}"`);   // 통합검색 콘텐츠 카드와 같음(정보 패널)
    body = `<div class="msa-hd${T === '관심 목록' ? '' : ' no-t'}">${T === '관심 목록' ? `<h2 class="msa-ct msa-ct-lk">${I.heart}<span>관심 목록</span></h2>` : ''}<p class="msa-sum">강의 <b class="num">${data.length}</b>${avg != null ? `<i aria-hidden="true">·</i><span class="mcl-nw">평균 진도율</span> <b class="num">${avg}%</b>` : ''}</p>${tys.length > 1 ? `<div class="msa-hr">${ddPill('mcty', ty === '전체' ? '콘텐츠 유형' : ty, [['전체', '전체', all.length], ...tys.map(t => [t, t, all.filter(([cd]) => info(cd).type === t).length])], ty, ty !== '전체', true)}</div>` : ''}</div>
      ${data.length ? `<div class="cards mcl-cards">${data.slice(0, n).map(cardOf).join('')}</div>${data.length > n ? `<div class="more"><button class="btn line" data-mclmore>더보기 <span class="num">${n} / ${data.length}</span></button></div>` : ''}` : `<div class="msa-empty">${T === '관심 목록' ? '콘텐츠에서 관심 목록에 담은 강의가 여기에 모여요' : `아직 ${T} 강의가 없어요`}</div>`}`;
  } else {
    const B = S.cvT === 'badge', asc = !!S.cvAsc, key = x => (B ? x.at : x.to).replace(/\./g, '');
    const L = (B ? CERT_BADGE : CERT_PDF).slice().sort((a, b) => asc ? key(a) - key(b) : key(b) - key(a));
    const pages = Math.max(1, Math.ceil(L.length / NL_N)), pg = S.cvPg = Math.min(Math.max(1, S.cvPg || 1), pages), LP = L.slice((pg - 1) * NL_N, pg * NL_N);   // 증명서 = 알림 목록과 같은 페이지네이션(10개씩, 사용자 지정 2026-12-04)
    const pager = pages > 1 ? `<nav class="nl-pg" aria-label="증명서 페이지"><button data-cvpg="${pg - 1}" ${pg === 1 ? 'disabled' : ''} aria-label="이전 페이지">${I.left}</button>${Array.from({ length: pages }, (_, i) => i + 1).map(i => `<button class="${i === pg ? 'on' : ''}" data-cvpg="${i}" ${i === pg ? 'aria-current="page"' : ''}>${i}</button>`).join('')}<button data-cvpg="${pg + 1}" ${pg === pages ? 'disabled' : ''} aria-label="다음 페이지">${I.right}</button></nav>` : '';
    const pdfRow = cvPdfRow, bdRow = cvBdRow;
    body = `<div class="msa-hd no-t cv-hd">${cvSubTabs(B)}<div class="msa-hr">${L.length ? ddPill('cvso', asc ? '오래된순' : '최신순', [['new', '최신순'], ['old', '오래된순']], asc ? 'old' : 'new', false, true, true) : ''}</div></div>
      ${L.length ? `${B ? `<div class="nl-box cv-box">${LP.map(bdRow).join('')}</div>` : `<div class="cards mcl-cards mc-cvcards">${LP.map(cvCard).join('')}</div>`}${pager}` : `<div class="msa-empty">${B ? '받은 오픈배지가 없어요' : '발급된 수강증이 없어요'}</div>`}
      <p class="cv-note">${B ? '오픈배지를 누르면 배지를 확인하고 받을 수 있어요. 발행 후 24시간이 지나면 수령으로 바뀌어요.' : '수강증은 열람할 때마다 새로 만들어져 발급일이 열람한 날로 표시돼요'}</p>`;
  }
  view.innerHTML = `<article class="msg msa mcl"><a class="msg-back" href="#dashboard">${I.left}<span>마이클래스</span></a>
    <h1>나의 학습</h1>
    <div class="msa-f"><div class="pills ut" role="group" aria-label="나의 학습 나눠 보기">${MC_T3.map(t => `<button type="button" class="pill${t === T ? ' on' : ''}" data-mclt="${t}" aria-pressed="${t === T}">${PT(`${t}${tabN(t)}`)}</button>`).join('')}</div>${mcLkBtn(T, 'data-mclt')}</div>
    ${body}</article>`;
  pkOnSync();
}
/* 수강증 보기(#mycourses/<과정코드>) — 알림 글 보기와 같은 틀(‹ 뒤로 · 머리 칩 · 제목 · 본문 · 아래 버튼). 본문 = 수강증 양식(정책서 §8: 발급번호 · 성명 · 과정명 · 교육기간 · 확인 문구 · 발급일 · 발급 주체) */
function renderCertView(cd) {
  const x = CERT_PDF.find(c => c.cd === cd), c = x && course(cd);
  if (!x || !c) return go('mycourses');
  const ask = S.cvAsk || !S.me.name; S.cvAsk = false;   // 2026-12-04(사용자 지정): 목록 · 학습 완료 문서 아이콘에서는 먼저 이 화면으로 들어오고, 여기서 성명 확인 창(이름이 없으면 늘)
  const back = S.cvFrom && /^#(dashboard|mycourses)/.test(S.cvFrom) && !S.cvFrom.startsWith('#mycourses/') ? S.cvFrom : '#mycourses';
  view.innerHTML = `<article class="msg cv-v"><a class="msg-back" href="${back}">${I.left}<span>${back === '#dashboard' ? '마이클래스' : '나의 학습'}</span></a><div class="msg-h"><span class="chip">수강증</span><span class="msg-t">완료일 ${x.to}</span></div>
    <h1>${esc(c.title)}</h1>
    <div class="msg-body"><div class="cv-doc" role="document" aria-label="수강증">
      <p class="cv-no">제 <span class="num">${x.no}</span> 호</p>
      <h2 class="cv-dt">수강증</h2>
      <dl class="cv-dl"><div><dt>성명</dt><dd>${S.me.name ? esc(S.me.name) : '<span class="cv-none">이름을 입력하면 표시돼요</span>'}</dd></div><div><dt>과정명</dt><dd>${esc(c.title)}</dd></div><div><dt>교육기간</dt><dd class="num">${x.from} ~ ${x.to}</dd></div></dl>
      <p class="cv-msg">상기 수강생은 위와 같이 수강함을 확인합니다.</p>
      <p class="cv-day">${cvToday()}</p>
      <p class="cv-by">주식회사 휴넷 대표이사<span class="cv-seal" aria-label="직인">휴넷<br>대표이사</span></p>
    </div></div>
    <div class="msg-act"><button type="button" class="btn ink" data-cvpdf${S.me.name ? '' : ' disabled'}>PDF 내려받기</button><button type="button" class="btn line" data-cvname="${cd}">${S.me.name ? '이름 바꾸기' : '이름 입력하기'}</button></div></article>`;
  if (ask) setTimeout(() => { if (current[0] === 'mycourses' && current[1] === cd && !document.querySelector('.cvn')) cvName(cd, null, back); }, 0);
}
/* 성명 확인 창(정책서 §9 — 수강증 열람 때만): 회원정보 이름(성명)을 채워 두고 고칠 수 있음(고치면 회원정보에도 저장), 없으면 여기서 받아 저장. 비었거나 규칙에 안 맞으면 버튼 꺼짐 + 칸 아래 안내. PC 가운데 창 · 모바일 아래 시트 */
function cvName(cd, opener, back) {   // back = 이름 없이 취소하면 돌아갈 곳(이름이 없으면 열람 불가 — 정책서 §9)
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt rs-nf cvn" role="dialog" aria-modal="true" aria-labelledby="cvnT" aria-describedby="cvnD">
    <div class="rs-nf-b"><h2 id="cvnT">수강증에 넣을 이름을 확인해 주세요</h2><p id="cvnD">${S.me.name ? '회원정보의 이름(성명)이에요. 바꾸면 회원정보 이름도 함께 바뀌어요.' : '수강증에 표시할 이름(성명)을 입력해 주세요. 입력한 이름은 회원정보에 저장돼요.'}</p>
      <div class="lg-f cur cvn-f"><label class="cvn-l" for="cvnIn">이름</label><div class="lg-nrow"><input id="cvnIn" type="text" maxlength="40" autocomplete="name" value="${esc(S.me.name)}" placeholder="실명을 입력해 주세요" aria-describedby="cvnErr"></div><p class="lg-err" id="cvnErr" role="alert" hidden></p></div></div>
    <footer class="flt-f"><button type="button" class="btn line" data-cvnno>취소</button><button type="button" class="btn ink" data-cvnok>수강증 열람</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const inp = o.querySelector('#cvnIn'), ok = o.querySelector('[data-cvnok]'), err = o.querySelector('#cvnErr');
  const chk = show => { const r = pfRule('name', inp.value); ok.disabled = !!r; if (r && (show || r[1])) { err.textContent = r[0]; err.hidden = false; } else err.hidden = true; return !r; };
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); cancel(); } };
  const cancel = () => { close(); if (!S.me.name && back) location.hash = back; };
  const close = () => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); if (opener && opener.isConnected) opener.focus(); };
  inp.oninput = () => chk(false); inp.onblur = () => chk(true);
  inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ok.click(); } };
  o.onclick = e => { if (e.target === o) cancel(); };
  o.querySelector('[data-cvnno]').onclick = cancel;
  ok.onclick = () => { if (!chk(true)) return; const v = inp.value.trim().replace(/\s+/g, ' '), was = S.me.name; S.me.name = v; opener = null; close(); if (was && was !== v) toast('회원정보 이름도 바꿨어요'); else if (!was) toast('이름을 회원정보에 저장했어요'); if (current[0] === 'mycourses' && current[1] === cd) renderCertView(cd); else cvGo(cd); };
  chk(false); document.addEventListener('keydown', key); requestAnimationFrame(() => { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-cvgo]'); if (!b) return; e.preventDefault(); e.stopPropagation(); cvGo(b.dataset.cvgo); }, true);
document.addEventListener('keydown', e => { const b = e.target.closest && e.target.closest('article[data-cvgo]'); if (!b || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); cvGo(b.dataset.cvgo); });   // 수강증 카드(article) 키보드 열기   // 학습 완료 카드 문서 아이콘(카드 누름 · 정보 패널보다 먼저)
document.addEventListener('click', e => {
  if (current[0] !== 'mycourses') return;
  const keepY = () => { const y = mainEl.scrollTop; renderMyCourses(); mainEl.scrollTop = y; };
  const tb = e.target.closest('[data-mclt]'); if (tb) { mcPick(tb.dataset.mclt); keepY(); if (!e.detail) document.querySelector(`[data-mclt="${tb.dataset.mclt}"]`)?.focus(); return; }
  const yb = e.target.closest('[data-mcty]'); if (yb) { S.mcTy = yb.dataset.mcty; S.mcShown = MC_N; keepY(); return; }
  const mb = e.target.closest('[data-mclmore]'); if (mb) { S.mcShown = (S.mcShown || MC_N) + MC_N; keepY(); return; }
  const pb = e.target.closest('[data-cvpg]'); if (pb && !pb.disabled) { S.cvPg = +pb.dataset.cvpg; renderMyCourses(); mainEl.scrollTop = 0; window.scrollTo(0, 0); return; }
  const ct = e.target.closest('[data-cvt]'); if (ct) { S.cvT = ct.dataset.cvt; S.cvPg = 1; keepY(); if (!e.detail) document.querySelector(`[data-cvt="${ct.dataset.cvt}"]`)?.focus(); return; }
  if (e.target.closest('[data-cvsort]')) { S.cvAsc = !S.cvAsc; S.cvPg = 1; keepY(); document.querySelector('[data-cvsort]')?.focus(); return; }
  const ob = e.target.closest('[data-cvopen]'); if (ob) { cvGo(ob.dataset.cvopen); return; }   // 2026-12-04: 목록에서는 바로 수강증 보기로(성명 확인 창은 그 안에서)
  const nb = e.target.closest('[data-cvname]'); if (nb) { cvName(nb.dataset.cvname, nb); return; }
  if (e.target.closest('[data-cvpdf]')) toast('수강증 PDF를 내려받았어요');
});
const CR_DEF = ['서비스 기획자'];   // 최초 로그인 마이커리어 — 마이커리어는 늘 한 개(사용자 지정 2026-12-04, 여러 개 담기 · 마이커리어 추가 창 없앰)
function renderDash(syncLp = true) {
  const el = document.getElementById('dash'), body = document.body, desk = wide();
  const mode = !S.auth ? 'none' : current[0] === 'dashboard' ? 'full' : desk ? (S.panel !== 'dash' ? 'open' : 'closed') : 'drawer';   // 67차: 옆 칸 마이 대시보드는 쓰지 않음 — PC 옆 칸은 알림 · 설정 패널을 열 때만, 마이 대시보드는 #dashboard 화면(PC · 태블릿)
  const toFull = mode === 'full', wasFull = body.classList.contains('dash-full');
  if (toFull !== wasFull) { body.classList.add('dash-snap'); requestAnimationFrame(() => requestAnimationFrame(() => body.classList.remove('dash-snap'))); if (toFull) el.scrollTop = 0; }   // 67차: 화면이 바뀌듯 바로(칸이 벌어지는 움직임 없이)
  body.classList.toggle('no-dash', mode === 'none');
  body.classList.toggle('dash-ov', mode === 'drawer'); body.classList.toggle('dov-open', mode === 'drawer' && !!S.dov);
  body.classList.toggle('dash-off', mode === 'closed');
  body.classList.toggle('dash-full', mode === 'full');
  const lp = document.querySelector('.lp'); if (lp) lp.classList.toggle('cur', lpCur());
  if (mode === 'none' || mode === 'closed') { el.innerHTML = ''; el.dataset.pv = ''; return; }   // PC 옆 칸(줄어든 마이 대시보드)은 쓰지 않음 — 접힌 칸에 그리지 않음(사용자 지정 2026-12-03, 브라우저 크기를 바꿀 때 비치던 것)
  const keepY = el.dataset.pv === S.panel ? el.scrollTop : 0; el.dataset.pv = mode !== 'full' ? S.panel : '';   // 같은 패널을 다시 그리면(알림을 누름 등) 스크롤 위치 유지
  if (S.panel !== 'dash' && mode !== 'full') { el.innerHTML = S.panel === 'noti' ? notiPanel() : setPanel(); bindPanel(el); el.querySelectorAll('[data-dclose]').forEach(b => b.onclick = () => dovSet(false)); el.querySelectorAll('[data-dmode]').forEach(b => b.onclick = () => setDash(b.dataset.dmode)); el.querySelectorAll('[data-logout]').forEach(b => b.onclick = () => { S.auth = false; S.panel = 'dash'; S.nudged = false; S.careers = []; S.fresh = false; S.later = false; S.joined = false; toast('로그아웃했어요'); go('guest'); }); el.scrollTop = keepY; return; }
  const P = dashParts();
  /* 마이클래스 = PC · 태블릿 화면(#dashboard)과 모바일 서랍이 같은 부품 · 배치(사용자 지정 2026-12-04 — 모바일 서랍은 예전 대시보드 모양(프로필 줄 · 회색 레벨 상자 · 알림 말풍선 · 접는 마이 스킬)을 쓰고 있었음).
     서랍 = 한 줄 배치(위 상자 → 마이 스킬 → 학습 현황), 머리에 '마이클래스' + 닫기, 아래 강의 칸(나의 학습)은 서랍 뒤 화면(#myclass)에 있어 뺌 */
  const mpg = mode === 'full' && (vp() === 'mo' || tabP());   // 2026-12-09(사용자 지정): 태블릿 세로 마이클래스도 모바일 구성(프로필 상자 · 마이 스킬 · 학습 현황을 한 줄로 쌓아 가로만 넓힘, 나의 학습 카드는 태블릿 그대로 — CSS 「태블릿 세로 마이클래스」)   // 2026-12-07(사용자 지정): 모바일 마이클래스 = 화면 전환(서랍 아님) — 서랍과 같은 한 줄 배치 + 맨 아래 나의 학습, 닫기 X 없음
  const dr = mode !== 'full' || mpg;
  const hero = `<section class="fbox fd-hero">${P.prof.replace(/<\/div>$/, notiBox() + '</div>')}<div class="lv" id="gxLv">${levelHTML()}</div></section>`;
  const skBox = `<section class="fbox fd-sk"><div class="fd-sk-h"><h3>마이 스킬</h3>${P.tabs}<div class="fd-sk-r"><button type="button" class="fd-sk-v" data-skview${dr ? ` aria-label="${S.skView === 'radar' ? '목록으로 보기' : '스파이더 차트로 보기'}" title="${S.skView === 'radar' ? '목록으로 보기' : '스파이더 차트로 보기'}"` : ''}>${S.skView === 'radar' ? `${ic('<path d="M8 6h12M8 12h12M8 18h12"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01" stroke-width="2.6"/>', 16)}<span class="fd-sk-vt">목록으로 보기</span>` : `${ic('<path d="M12 3 20.5 9.2 17.3 19.2H6.7L3.5 9.2Z"/><path d="M12 8 15.6 10.6 14.2 15H9.8L8.4 10.6Z"/>', 16)}<span class="fd-sk-vt">스파이더 차트로 보기</span>`}</button><a class="fd-sk-all" href="#myskills">전체보기<span aria-hidden="true">${I.right}</span></a></div></div><div class="bd">${S.skView === 'radar' ? (dr ? P.radarC : P.radar) : P.skills}</div></section>`;
  const stBox = `<section class="fbox fd-st"><div class="lbl">학습 현황</div>${pills(['이번 주', '이번 달', '올해'], S.period, 'data-period', ' role="group" aria-label="학습 현황 기간"', 'ut')}${P.tiles}
        <div class="fd-hist">${P.hist}</div></section>`;
  const rdCls = S.skView === 'radar' || S.mskOpen ? ' sk-rd' : '';
  if (!dr) {
    el.innerHTML = `<div class="fd fd2${rdCls}"${S.stH ? ` style="--st-h:${S.stH}px"` : ''}>${''/* 106차: 학습 현황을 오른쪽 따로 된 정사각형 상자로(학습 시간 분포 포함), 왼쪽은 프로필 · 목표 커리어 상자와 마이 스킬 */}
      <div class="fd-main">${hero}
        <section class="fbox" id="gxNow">${gxNowHTML()}</section>
        ${skBox}</div>
      ${stBox}
      <section class="fbox mc-box" id="mcBox">${mcBoxHTML()}</section>
      <div class="logout-row">${logoutBtn}</div></div>`;
  } else {
    el.innerHTML = `${mpg ? '' /* 2026-12-09(사용자 지정): 모바일 마이클래스 맨 위 「마이클래스」 타이틀 없음 — 프로필 상자부터 */ : `<div class="dh fd-dh"><b>마이클래스</b><span class="dh-r">${dclose}</span></div>`}
      <div class="fd fd2 one fd-dr${mpg ? ' fd-mp' : ''}${rdCls}"><div class="fd-main">${hero}${skBox}</div>${stBox}${mpg ? `<section class="fbox mc-box" id="mcBox">${mcBoxHTML()}</section>` : ''}
      <div class="logout-row">${logoutBtn}</div></div>`;
  }
  const sw = document.getElementById('sw'); if (sw) sw.onclick = () => { S.alarm = !S.alarm; renderDash(); };
  const mcb = document.getElementById('mcBox'); if (mcb) mcBoxBind(mcb);   // 69차
  el.querySelectorAll('[data-period]').forEach(b => b.onclick = () => {   // 60차: 대시보드 전체를 다시 그리지 않고 탭 표시와 네 칸만 바꿈
    if (S.period === b.dataset.period) return; S.period = b.dataset.period;
    const box = b.closest('.pills').parentElement; box.querySelectorAll('[data-period]').forEach(x => x.classList.toggle('on', x === b));
    const t = box.querySelector('.tiles'); if (t) t.outerHTML = tilesHTML(true);
    S.hsOff = 0; el.querySelectorAll('[data-hs]').forEach(x => { x.outerHTML = histBlock(); });   // 학습 시간 분포도 그 기간으로
  });
  el.querySelectorAll('[data-dmode]').forEach(b => b.onclick = () => setDash(b.dataset.dmode));
  el.querySelectorAll('[data-dclose]').forEach(b => b.onclick = () => dovSet(false));
  el.querySelectorAll('[data-dpanel]').forEach(b => b.onclick = () => openPanel(b.dataset.dpanel, true));   // 모바일: 설정은 서랍 머리에서
  nudgeRun();
  rdBind(el); fdFit(); pkOnSync(); el.querySelectorAll('.msk-l').forEach(scrollFade);   // 마이 스킬이 길면 목록 안 스크롤 + 위아래 흐림
  if (S.lvCount) { S.lvCount = false; lvCount(el); }
  if (S.dashRise) { S.dashRise = false; [...el.children].filter(x => !x.classList.contains('dh')).forEach((x, i) => { x.style.animationDelay = `${i * 55}ms`; x.classList.add('rise'); }); }   // 커리어를 바꾸면 아래 내용이 한 줄씩 차례로 올라옴
  el.querySelectorAll('[data-logout]').forEach(b => b.onclick = () => { S.auth = false; S.panel = 'dash'; S.nudged = false; S.careers = []; S.fresh = false; S.later = false; S.joined = false; toast('로그아웃했어요'); go('guest'); });
  el.querySelectorAll('[data-fold]').forEach(b => b.onclick = () => { S.open[b.dataset.fold] = !S.open[b.dataset.fold]; renderDash(); });
}
const saveDash = () => { try { localStorage.setItem('hu-v5-dash', S.dash); } catch (e) {} };
let dashT;
const lpCur = () => S.auth && (current[0] === 'dashboard' || current[0] === 'myskills' || current[0] === 'mycourses' || current[0] === 'mygalaxy' || current[0] === 'purchases');   // 마이 스킬 전체도 마이클래스 안   // 66차: 왼쪽 메뉴 프로필 = 마이 대시보드 화면(그 화면이면 선택 표시, 태블릿은 서랍이 열려 있으면)
function setDash(mode) {
  if (!wide()) { dovSet(mode !== 'closed'); return; }
  if (mode === 'full') { S.panel = 'dash'; go('dashboard'); return; }   // 66차: 크게 보기 = 마이 대시보드 화면(#dashboard)
  if (mode === 'closed') S.panel = 'dash';   // 67차: 옆 칸은 알림 · 설정 패널뿐이라 접기 = 패널 닫기
  S.dash = mode; saveDash(); renderDash(); syncLnbPanel();
}
let wasWide = wide();
let wasVp = vp(), wasTP = tabP();
addEventListener('resize', () => { if (tabP() !== wasTP) { wasTP = tabP(); if (current[0] === 'dashboard' && vp() === 'tab') renderDash(); } });   // 태블릿을 돌리면(세로 ↔ 가로) 마이클래스 구성도 바꿈
addEventListener('resize', () => { if (vp() !== wasVp) { wasVp = vp(); wasWide = wide(); S.dov = false; document.body.classList.remove('m-search'); if (!document.body.classList.contains('bare')) { renderChrome(current[0]); renderDash(); } if (PK && PK.sec.isConnected) closePeek(PK.sec); gxSync(); if (current[0] === 'dashboard' && vp() === 'mo') renderDashPage(); if (current[0] === 'myclass' && vp() !== 'mo' && S.auth) location.replace('#dashboard'); } });   // 2026-12-04: 모바일에서 #myclass(옛 강의 목록 + 서랍)로 바뀐 뒤 다시 넓히면 마이클래스 화면으로(옛 화면이 남던 것 고침)   // 66차: 마이 대시보드 화면에서 태블릿 폭으로 줄면 마이클래스 + 서랍

/* ---------- 스킬 갤럭시(iframe) — skill-galaxy-v2/index.html#me 를 그대로 넣고, 갤럭시 패널의 변화를 대시보드로 받아 온다 ---------- */
const GX_SRC = '../../skill-galaxy-v2/index.html?v=3#me', GX_SKEY = 'skill-galaxy-settings-v1';
const GX = { cur: null, me: null };
try { Object.assign(GX, JSON.parse(localStorage.getItem('hu-v5-gx') || '{}')); } catch (e) {}
let gxMode = null;
function gxPreset(member) {   // 갤럭시는 자기 설정(localStorage)을 읽고 시작한다 → 열기 전에 로그인 여부·목표를 맞춰 둔다
  let v = {}; try { v = JSON.parse(localStorage.getItem(GX_SKEY) || 'null') || {}; } catch (e) {}
  v.auth = member;
  v.per = 10;   // 110차: 노드가 펼쳐질 때 기본 10개씩(갤럭시 기본 5개 · 모바일 3개)
  v.bg = current && gxPg(current[0]) && S.gxLight ? 'light' : 'space';   // 110차: 라이트 보기는 갤럭시 화면에서만
  if (member) { if (!v.goal) v.goal = 'c3'; if (!Array.isArray(v.owned) || !v.owned.length) v.owned = S.fresh ? [] : ['s23', 's20', 's22']; if (!v.avatar || v.avatar === 'default') v.avatar = 'photo'; }
  else { v.goal = null; v.owned = []; }
  try { localStorage.setItem(GX_SKEY, JSON.stringify(v)); } catch (e) {}
}
function mountGalaxy(show, warm) {   // warm: 숨긴 채로 갤럭시만 미리 불러 둔다(102차 gxWarm)
  const box = document.getElementById('gx');
  box.hidden = !show;
  if (!show && !warm) { if (GXV.fs || GXV.tall) { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); if (GXV.tall) document.getElementById('gxF').style.height = gxPrevH; GXV.fs = GXV.tall = false; gxSync(); } return; }
  const mode = S.auth ? (current[0] === 'mygalaxy' ? 'mine' : 'member') : 'guest';   // 나의 갤럭시는 같은 갤럭시 칸을 '나 + 가진 스킬 + 학습한 강의'로 다시 불러옴(갤럭시 화면 · 홈으로 가면 다시 원래대로)
  if (gxMode === mode && box.querySelector('iframe')) return;   // 같은 상태면 다시 불러오지 않는다(탐색 위치 유지)
  gxMode = mode; gxPreset(S.auth); box.classList.toggle('gx-guest', !S.auth);
  document.getElementById('gxF').style.height = GX_BAN + 'px';   // 94차: 배너 높이 300 → 350 · 72차: 로그인 전 · 후 모두 홈 위는 배너(로그인 후 오른쪽 그림 = '나' 가운데의 작은 갤럭시). 크게 보는 것은 왼쪽 메뉴 '갤럭시' 화면
  { const fr = document.getElementById('gxF'), old = fr.querySelector('iframe'); if (old) old.remove(); fr.insertAdjacentHTML('afterbegin', `<iframe src="${GX_SRC}" title="스킬 갤럭시"></iframe>`); }
  gxAdI = 0; gxAdDraw();
  const f = box.querySelector('iframe');
  f.addEventListener('load', () => gxBridge(f));
}
/* 갤럭시 크기: 기본은 화면 절반 높이 → 손잡이로 끌어 조절 · 크게 보기 · 전체 화면(Esc로 닫기) */
const GXV = { tall: false, fs: false };
/* 높이가 400px 아래로 내려가면(손잡이로 줄이면) 갤럭시는 배너로 바뀐다 — 최소 300px */
const GX_MIN = 300, GX_AD = 400, GX_BAN = 320;   // 100차: 홈 위 갤럭시 배너 높이 350 → 320 · 94차: 300 → 350(400 아래라 배너 모양 그대로)
function gxSync() {
  const box = document.getElementById('gx');
  box.classList.toggle('tall', GXV.tall); box.classList.toggle('fs', GXV.fs); document.body.classList.toggle('gx-big', GXV.tall || GXV.fs); lockSync();
  const mini = box.classList.contains('gx-mini'), bt = box.querySelector('[data-gx="tall"]'), bf = box.querySelector('[data-gx="fs"]');
  bt.innerHTML = GXV.tall ? `${I.shrink}작게 보기` : `${I.expand}크게 보기`; bt.hidden = GXV.fs || mini;
  bf.innerHTML = GXV.fs ? `${I.close}${vp() === 'mo' ? '닫기' : '전체 화면 닫기'}` : `${I.galaxy}${vp() === 'mo' ? '탐색하기' : '전체 화면'}`;
  const prev = vp() === 'mo' && !GXV.fs; box.classList.toggle('gx-prev', prev);
  try { const d = box.querySelector('iframe').contentDocument; d.documentElement.classList.toggle('hu-prev', prev); d.documentElement.classList.toggle('hu-mo', vp() === 'mo'); } catch (e) {}
  if (typeof gxRzSync === 'function') gxRzSync();   // 배너 ↔ 펼침이 바뀌면 너비 손잡이도 다시
}
let gxPrevH = '';
function gxFit() {   // 크게 보기: 콘텐츠 영역(main)의 아래 끝까지 정확히 — 여백이 줄어드는 애니메이션이 끝난 뒤의 위치로 계산
  if (!GXV.tall) return;
  const box = document.getElementById('gx'), fr = document.getElementById('gxF'), bar = box.querySelector('.gx-bar');
  const padTop = 12, barH = bar.offsetHeight + parseFloat(getComputedStyle(bar).marginBottom || 0);
  fr.style.height = Math.max(GX_MIN, mainEl.clientHeight - padTop - barH - 50) + 'px';   // 아래 50px 여유 — 갤럭시 밖을 잡고 페이지를 스크롤할 수 있게
}
addEventListener('resize', () => { if (GXV.tall) gxFit(); });
function gxOpen(node) {   // 배너에서 펼치기 — 고른 갤럭시(노드)가 있으면 그곳을 가운데로
  const fr = document.getElementById('gxF'); fr.style.height = ''; gxSync();
  if (node && node !== 'me') { const f = fr.querySelector('iframe'); try { setTimeout(() => { f.contentWindow.location.hash = node; }, 380); } catch (e) {} }
}
let gxAdI = 0, gxAdT;
function gxAdSlides() {   // 로그인 전에는 갤럭시 첫 화면(히어로)과 같은 문구 한 장
  if (!S.auth) return [{ eb: '스킬이 쌓이는 방식', t: '배운 만큼 성장이 눈에 보이는 새로운 경험을 만듭니다', d: '목표를 정하고, 경로를 따라 학습하고, 실습으로 확인합니다. 확인된 스킬은 나의 스킬 기록에 쌓여 성장의 진척을 보여줍니다.', cta: '나의 갤럭시 보기', login: true }];
  const m = GX.me;
  return [{ eb: '내 스킬 갤럭시', t: m && m.goal && m.goal !== '-' ? `${m.goal}까지 스킬 ${m.to}` : '나만의 스킬 갤럭시가 준비됐어요', d: m ? `가진 스킬 ${m.own} · 다음에 채울 스킬을 갤럭시에서 찾아보세요` : '목표 커리어를 정하면 필요한 스킬이 이어져요', cta: '나의 갤럭시 보기', node: 'me' },
    { eb: '이번 주 주목할 갤럭시', t: '프롬프트 엔지니어링', d: '이번 주 학습자가 가장 많이 늘어난 스킬이에요. 이어진 콘텐츠와 커리어를 따라가 보세요', cta: '이 갤럭시 보기', node: 's20' },
    { eb: '함께 보면 좋은 갤럭시', t: '데이터 시각화', d: '숫자로 말하는 콘텐츠부터 데이터 저널리스트까지, 연결된 길을 확인해 보세요', cta: '이 갤럭시 보기', node: 's21' }];
}
let gaN = 0;
function gxGuestArt() {   // 같은 그림이 한 화면에 두 번 들어가도(숨은 배너 + 로그인) 그라데이션 id가 겹치지 않게 고유 id
  const u = 'ga' + (++gaN) + '-';   // 로그인 전 배너 그림: 프로필 자리 없이 스킬·콘텐츠·커리어 허브와 주변 노드가 서로 이어진 관계도
  const H = { skill: [118, 150, 22], content: [252, 60, 20], career: [338, 166, 20] };
  const sats = { skill: [[56, 118], [70, 196], [150, 212], [96, 92]], content: [[196, 28], [306, 24], [208, 102], [318, 92]], career: [[392, 128], [404, 206], [292, 214], [370, 104]] };
  const links = [['skill', 'content'], ['content', 'career'], ['career', 'skill']];
  const cx = (H.skill[0] + H.content[0] + H.career[0]) / 3, cy = (H.skill[1] + H.content[1] + H.career[1]) / 3;
  const grad = (a, b) => `<linearGradient id="${u}gl-${a}-${b}" gradientUnits="userSpaceOnUse" x1="${H[a][0]}" y1="${H[a][1]}" x2="${H[b][0]}" y2="${H[b][1]}"><stop offset="0" stop-color="${DOMC[a]}"/><stop offset="1" stop-color="${DOMC[b]}"/></linearGradient>`;
  const path = (a, b) => `M${H[a][0]} ${H[a][1]}L${H[b][0]} ${H[b][1]}`;
  return `<svg class="ad-art" viewBox="0 0 440 240" aria-hidden="true"><defs>${links.map(([a, b]) => grad(a, b)).join('')}
    ${Object.keys(H).map(k => `<radialGradient id="${u}gh-${k}"><stop offset="0" stop-color="${DOMC[k]}" stop-opacity=".6"/><stop offset="1" stop-color="${DOMC[k]}" stop-opacity="0"/></radialGradient>`).join('')}
    <radialGradient id="${u}core"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="#C9D3FF" stop-opacity=".35"/><stop offset="1" stop-color="#7C93FF" stop-opacity="0"/></radialGradient>
    <filter id="${u}blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>
    <g fill="none" stroke="#fff" stroke-opacity=".08"><ellipse cx="${cx}" cy="${cy}" rx="128" ry="70" stroke-dasharray="2 6"/></g>
    ${Object.keys(H).map(k => `<circle cx="${H[k][0]}" cy="${H[k][1]}" r="${H[k][2] * 3}" fill="url(#${u}gh-${k})"/>`).join('')}
    <circle cx="${cx}" cy="${cy}" r="34" fill="url(#${u}core)"/>
    ${Object.keys(H).map(k => `<path d="M${cx} ${cy}L${H[k][0]} ${H[k][1]}" stroke="${DOMC[k]}" stroke-opacity=".35" stroke-dasharray="2 4"/>`).join('')}
    ${links.map(([a, b]) => `<path d="${path(a, b)}" stroke="url(#${u}gl-${a}-${b})" stroke-width="5" stroke-opacity=".25" filter="url(#${u}blur)"/><path d="${path(a, b)}" stroke="url(#${u}gl-${a}-${b})" stroke-width="1.6" stroke-opacity=".9"/>`).join('')}
    ${Object.keys(sats).map(k => sats[k].map(([x, y]) => `<path d="M${H[k][0]} ${H[k][1]}L${x} ${y}" stroke="#fff" stroke-opacity=".16"/>`).join('')).join('')}
    <path d="M${sats.skill[3].join(' ')}L${sats.content[2].join(' ')}M${sats.content[3].join(' ')}L${sats.career[3].join(' ')}M${sats.career[2].join(' ')}L${sats.skill[2].join(' ')}" stroke="#fff" stroke-opacity=".08"/>
    ${Object.keys(sats).map(k => sats[k].map(([x, y], i) => `<g opacity="${i % 2 ? .6 : .9}">${symShape(k, x, y, 7, DOMC[k])}</g>`).join('')).join('')}
    ${links.map(([a, b], i) => `<circle r="2.4" fill="#fff" opacity="0"><animateMotion dur="${2.6 + i * .4}s" begin="${i * .6}s" repeatCount="indefinite" path="${path(a, b)}"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="${2.6 + i * .4}s" begin="${i * .6}s" repeatCount="indefinite"/></circle>`).join('')}
    ${Object.keys(H).map(k => `<circle cx="${H[k][0]}" cy="${H[k][1]}" r="${H[k][2] + 6}" fill="none" stroke="${DOMC[k]}" stroke-opacity=".45"/>${symShape(k, H[k][0], H[k][1], H[k][2], DOMC[k])}`).join('')}
    <circle cx="${cx}" cy="${cy}" r="3" fill="#fff"/></svg>`;
}
function gxAdArt() {
  if (!S.auth) return gxGuestArt();
  const u = 'ad' + (++gaN) + '-';   // 배너 오른쪽: 갤럭시 첫 화면처럼 가운데 '나' + 스킬·콘텐츠·커리어 노드가 궤도 위에
  const N = [['skill', 120, 52], ['content', 300, 44], ['career', 318, 150], ['skill', 96, 156], ['content', 210, 196]];
  return `<svg class="ad-art ad-me" viewBox="44 10 332 216" aria-hidden="true"><defs><clipPath id="${u}c"><circle cx="210" cy="112" r="34"/></clipPath>
    <filter id="${u}sh" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".55"/></filter>
    <linearGradient id="${u}hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>
    <radialGradient id="${u}h"><stop offset="0" stop-color="#7C93FF" stop-opacity=".22"/><stop offset="1" stop-color="#7C93FF" stop-opacity="0"/></radialGradient></defs>
    <circle cx="210" cy="112" r="64" fill="url(#${u}h)"/><g fill="none" stroke="#fff" stroke-opacity=".12"><ellipse cx="210" cy="112" rx="150" ry="92"/><ellipse cx="210" cy="112" rx="100" ry="62" stroke-dasharray="2 5"/></g>
    ${N.map(([, x, y]) => `<path d="M210 112L${x} ${y}" stroke="#fff" stroke-opacity=".22"/>`).join('')}
    ${N.map(([k, x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="${DOMC[k]}" fill-opacity=".14"/><g filter="url(#${u}sh)">${symShape(k, x, y, 12, DOMC[k])}</g>`).join('')}
    <circle cx="210" cy="112" r="42" fill="#fff" fill-opacity=".08"/><circle cx="210" cy="112" r="36" fill="#1B2034" stroke="url(#${u}hl)" stroke-width="2.4" filter="url(#${u}sh)"/>
    <image href="${S.auth ? AV : AV_DEF}" x="176" y="78" width="68" height="68" clip-path="url(#${u}c)" preserveAspectRatio="xMidYMid slice"/></svg>`;
}
function gxAdDraw() {
  const el = document.getElementById('gxAd'); if (!el) return;
  const L = gxAdSlides(), x = L[gxAdI % L.length];
  el.innerHTML = `<div class="ad-in"><span class="ad-eb">${esc(x.eb)}</span><b class="ad-t">${esc(x.t)}</b><p class="ad-d">${esc(x.d)}</p>
    <div class="ad-row"><button class="ad-cta ${x.login ? 'text' : ''}" data-gxopen="${x.node || ''}" ${x.login ? 'data-login' : ''}>${esc(x.cta)} ${I.right}</button>${L.length > 1 ? `<span class="ad-dots">${L.map((_, i) => `<i class="${i === gxAdI % L.length ? 'on' : ''}" data-gxad="${i}"></i>`).join('')}</span>` : ''}</div></div>${gxAdArt()}`;
  el.querySelector('.ad-cta').onclick = e => { e.stopPropagation(); gxToPage(e.currentTarget.dataset.gxopen); };   // 72차: 배너 버튼 = 왼쪽 메뉴 '갤럭시'와 같은 화면(로그인 후에는 고른 노드를 가운데로)
  el.querySelectorAll('[data-gxad]').forEach(d => d.onclick = e => { e.stopPropagation(); gxAdI = +d.dataset.gxad; gxAdDraw(); gxAdRun(); });
}
function gxToPage(node) {   // 홈 배너 → 갤럭시 화면. 로그인 후 배너가 가리키는 노드(이번 주 주목할 스킬 등)가 있으면 갤럭시에서 그 노드로
  go('galaxy');
  if (S.auth && node && node !== 'me') setTimeout(() => { const f = document.querySelector('#gxF iframe'); try { f.contentWindow.location.hash = node; } catch (e) {} }, 450);
}
function gxAdRun() { clearInterval(gxAdT); if (document.getElementById('gx').classList.contains('gx-mini') && gxAdSlides().length > 1) gxAdT = setInterval(() => { if (!document.getElementById('gxAd').matches(':hover')) { gxAdI++; gxAdDraw(); } }, 5000); }
(function gxAdSky() {   // 78차: 홈 배너 바탕 = 갤럭시와 같은 흘러가는 별 + 큰 구 곡선(skyRun). 장이 바뀌어도 이어서 흐르게 배너 글 밖(#gxF)에 한 번만 둔다
  const fr = document.getElementById('gxF'); if (!fr) return;
  fr.insertAdjacentHTML('afterbegin', '<canvas class="au-sky gx-ad-sky" aria-hidden="true"></canvas><canvas class="au-sky gx-pg-sky" aria-hidden="true"></canvas>');
  skyRun(fr.querySelector('.gx-ad-sky')); skyRun(fr.querySelector('.gx-pg-sky'));   // 89차: 갤럭시 화면 전체(오른쪽 패널 둘레까지) 별 바탕 — 패널이 별 위에 떠 있게
})();
(function gxControls() {
  const box = document.getElementById('gx'), fr = document.getElementById('gxF'), grip = document.getElementById('gxGrip');
  // 전체 화면: PC·태블릿은 브라우저 전체 화면, 모바일은 화면을 덮는 층으로(iOS 지원·주소창 유지)
  const setFs = on => { GXV.fs = on; if (on && vp() !== 'mo' && box.requestFullscreen && !document.fullscreenElement) box.requestFullscreen().catch(() => {}); if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {}); gxSync(); };
  box.querySelectorAll('[data-gx]').forEach(b => b.onclick = () => {
    const k = b.dataset.gx;
    if (k === 'fs') return setFs(!GXV.fs);
    if (!GXV.tall) { gxPrevH = fr.style.height; GXV.tall = true; mainEl.scrollTop = 0; gxSync(); gxFit(); }
    else { GXV.tall = false; fr.style.height = gxPrevH; gxSync(); }   // 크게 보기 = 위쪽 바 아래를 브라우저 가로·세로 전체로
  });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && GXV.fs) { GXV.fs = false; gxSync(); } });
  document.getElementById('gxAd').onclick = () => { if (vp() === 'mo') { gxOpen(); setFs(true); return; } const b = document.querySelector('#gxAd .ad-cta'); gxToPage(b && b.dataset.gxopen); };   // 모바일은 배너를 누르면 바로 전체 화면 탐색, PC · 태블릿은 갤럭시 화면으로
  document.getElementById('gxTap').onclick = () => { if (box.classList.contains('gx-mini')) gxOpen(); setFs(true); };   // 모바일: 페이지 안 갤럭시는 미리보기 → 누르면 전체 화면에서 탐색
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (GXV.fs) setFs(false); else if (GXV.tall) { GXV.tall = false; fr.style.height = gxPrevH; gxSync(); } });
  let rz; const nudge = () => { clearTimeout(rz); rz = setTimeout(() => { const f = fr.querySelector('iframe'); try { f.contentWindow.dispatchEvent(new Event('resize')); } catch (e) {} }, 140); };   // 크기가 바뀐 뒤 갤럭시가 다시 재도록(별 배경·지도 깨짐 방지)
  new ResizeObserver(() => { nudge(); const mini = !GXV.fs && !GXV.tall && fr.getBoundingClientRect().height < GX_AD; if (mini !== box.classList.contains('gx-mini')) { box.classList.toggle('gx-mini', mini); if (mini) gxAdDraw(); try { fr.querySelector('iframe').contentDocument.documentElement.classList.toggle('hu-mini', mini); } catch (e) {} gxSync(); gxAdRun(); } }).observe(fr);
  let sy = null, sh = 0;
  grip.addEventListener('pointerdown', e => { sy = e.clientY; sh = fr.getBoundingClientRect().height; grip.setPointerCapture(e.pointerId); box.classList.add('dragging'); });
  grip.addEventListener('pointermove', e => { if (sy === null) return; const h = Math.max(GX_MIN, Math.min(innerHeight - 140, sh + e.clientY - sy)); fr.style.height = h + 'px'; });
  const end = () => { if (sy === null) return; sy = null; box.classList.remove('dragging'); gxSync(); };
  grip.addEventListener('pointerup', end); grip.addEventListener('pointercancel', end);
  // 41차: 손잡이를 두 번 누르면 최소 높이(300px → 배너)로 접고, 접힌 상태에서 다시 두 번 누르면 접기 전 높이로 펼침
  let foldH = null;
  grip.addEventListener('dblclick', () => {
    if (GXV.fs) return;
    if (GXV.tall) { GXV.tall = false; fr.style.height = gxPrevH; gxSync(); }
    const h = fr.getBoundingClientRect().height, folded = h <= GX_BAN + 2;
    fr.classList.add('gx-anim'); setTimeout(() => fr.classList.remove('gx-anim'), 420);
    if (!folded) { foldH = fr.style.height; fr.style.height = GX_BAN + 'px'; }
    else { fr.style.height = foldH && parseFloat(foldH) > GX_BAN + 2 ? foldH : ''; foldH = null; }
    gxSync();
  });
  grip.title = '끌어서 높이 조절 · 두 번 눌러 접기/펼치기';
  gxSync();
})();
/* 63차: 스킬 갤럭시 오른쪽 패널 → V3 상세 페이지 연동. 갤럭시는 자체 샘플 데이터(언론 · 콘텐츠 분야)라
   이름이 V3에 있으면 그 상세로, 없으면 가장 가까운 V3 스킬 · 커리어 · 실제 강의(과정코드)로 보낸다(이름이 다르면 토스트로 알림) */
const GX_NEAR = {
  skill: { '뉴스 취재': '뉴스 보도', '뉴스 작성': '특집 기사 작성', '뉴스 편집': '콘텐츠 큐레이션', '저널리즘': '뉴스 보도', '뉴스 분석': '데이터 분석', '탐사 보도': '데이터 검증', '기사 글쓰기': '특집 기사 작성', '방송 뉴스': '뉴스 보도',
    '언론 보도 대응': '홍보', '미디어 홍보': '홍보', '콘텐츠 재가공': '소셜 미디어 콘텐츠 제작', '팩트체크': '사실 확인', '인터뷰': '질문 기술', 'SEO 글쓰기': '키워드 리서치', '뉴스 앵커링': '비즈니스 발표',
    '피드백 주고받기': '건설적 피드백', '대시보드 설계': '데이터 시각화', '영상 촬영': '촬영 기술', '팟캐스트 제작': '콘텐츠 제작' },   // 65차: 갤럭시 확장 데이터(xs) 중 V3에 없는 것
  career: { '기자·에디터': '콘텐츠 기획자', '아나운서·앵커': '콘텐츠 기획자', '콘텐츠 마케터': '그로스 마케터', '방송 PD': '콘텐츠 기획자', '데이터 저널리스트': '데이터 분석가', '홍보 담당자': '콘텐츠 기획자', 'AI 콘텐츠 크리에이터': 'AI 기획자', '영상 PD': '콘텐츠 기획자' },
  content: { 'Chat GPT는 우리의 미래를 어떻게 바꿀까?': 'HLSP77592', '[트렌드] AI 글로벌 콘텐츠 혁신': 'HLAP22059', 'AI를 활용한 마케팅 실행 전략': 'HLAP20397', '콘텐츠 비즈니스와 생성형 AI': 'HLSP88145',
    '[ChatGPT] 콘텐츠 생성을 위한 프롬프트': 'HLSP91792', '실시간 정보 수집 및 관리 시스템': 'HLAP09371', '‘미장센’이 아니라 ‘날것’을 기록하라': 'HLSP67988', '[텍스트+이미지] SNS 콘텐츠 제작': 'HLAP00114',
    'ChatGPT의 기본 개념 및 핵심 스킬': 'HLSP91588', 'Generative AI가 만드는 마케팅 대전환': 'HLAP12799', '기사 한 줄로 독자를 붙잡는 리드 쓰기': 'HLSP88032', '탐사보도는 어떻게 시작되는가': 'HLAP05017',
    '숫자로 말하는 기사, 데이터 저널리즘 입문': 'HLSP88953', '카메라 앞에서 전달력 높이기': 'HLSP58803', '보도자료, 기자가 읽게 쓰는 법': 'HLSP48568', '숏폼 영상 편집 실무': 'HLAP21005',
    '브랜드 스토리텔링의 기술': 'HLSP69677', '팩트체크 실전, 가짜뉴스 가려내기': 'HLSP59277', '인터뷰 질문 설계법': 'HLSP85294', '검색에 걸리는 글쓰기': 'HLAP00052' },
};
function gxTarget(dom, name) {   // → { route, note }
  if (dom === 'skill') { const v = skillOf(name) ? name : GX_NEAR.skill[name]; if (v && skillOf(v)) return { route: 'skills/' + encodeURIComponent(v), note: v !== name ? `‘${name}’${josa(name, '과', '와')} 가장 가까운 ‘${v}’ 스킬을 보여 드려요` : '' }; }
  if (dom === 'career') { const v = careerOf(name) ? name : GX_NEAR.career[name]; if (v && careerOf(v)) return { route: 'careers/' + encodeURIComponent(v), note: v !== name ? `‘${name}’${josa(name, '과', '와')} 가장 가까운 ‘${v}’ 커리어를 보여 드려요` : '' }; }
  if (dom === 'content') { const ex = ALL.find(c => c.name === name), cd = ex ? ex.cd : GX_NEAR.content[name]; if (cd && META.has(cd)) return { route: 'c/' + cd, note: ex ? '' : `‘${name}’${josa(name, '과', '와')} 가장 가까운 강의를 보여 드려요` };
    // 65차: 갤럭시 확장 데이터 콘텐츠('{스킬} 실무 입문' · '사례로 배우는 {스킬}' 등)는 그 스킬의 V3 추천 강의 첫째로
    const sk0 = name.replace(/사례로 배우는|실무 입문|한 번에 정리|체크리스트|실전 워크숍/g, '').trim(), sk = skillOf(sk0) ? sk0 : GX_NEAR.skill[sk0] || sk0, c = sk && skillContents(sk, 1)[0];
    if (c && META.has(c.cd)) return { route: 'c/' + c.cd, note: `‘${sk0}’ 스킬의 추천 강의를 보여 드려요` }; }
  return name ? { route: 'search/' + encodeURIComponent(name), note: '' } : null;   // 대응이 없으면 검색 결과로
}
/* 76차: 갤럭시 오른쪽 패널(고른 노드 정보) 다듬기 — 갤럭시가 패널 윗부분을 그릴 때마다 V3가 덧붙인다.
   스킬 · 커리어 = 이름 아래 설명 한 문단(더미) + 숫자 칸 크게 + '… 상세 보기' 버튼 없앰.
   콘텐츠 = 콘텐츠 페이지 윗부분(썸네일 · 종류 칩 · 강의명 · 설명 · 차시 · 학습 시간 · 평점 · 학습자)을 그대로 + '상세 보기' → 그 콘텐츠 페이지 */
function gxDesc(dom, name) {
  const h = [...name].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  if (dom === 'career') {
    const c = careerOf(name) || careerOf(GX_NEAR.career[name] || ''), sk = c ? c.pool.slice(0, 3).join(' · ') : '';
    return c ? `${name}${josa(name, '은', '는')} ${c.fam} 직군의 커리어예요. ${sk} 같은 스킬을 중심으로 일하고, 같은 목표의 학습자들이 많이 듣는 콘텐츠로 차근차근 준비할 수 있어요.`
      : `${name}${josa(name, '은', '는')} 여러 스킬을 엮어 성과를 내는 커리어예요. 필요한 스킬을 하나씩 채우며, 같은 목표의 학습자들이 많이 듣는 콘텐츠로 준비해 보세요.`;
  }
  const s = skillOf(name) || skillOf(GX_NEAR.skill[name] || ''), fam = s ? s.fam : '';
  const tail = ['업무에서 쓰면 판단이 빨라지고, 팀과 결과를 맞추기 쉬워져요.', '작은 실습부터 시작해 실제 업무 장면에 바로 적용해 볼 수 있어요.', '이 스킬을 쓰는 커리어와 연관 콘텐츠를 따라가며 단계적으로 익혀 보세요.'][h % 3];
  return `${name}${josa(name, '은', '는')} ${fam ? fam + ' 영역의 ' : '실무에서 자주 쓰는 '}스킬이에요. ${tail}`;
}
function gxListX(d) {   // 80차: 오른쪽 패널 아래 목록의 스킬 항목 = 각 스킬의 V3 아이콘(스킬 화면 · '요즘 많이 보는 스킬'과 같은 입체 아이콘). V3에 없는 이름은 갤럭시 기본 아이콘 그대로
  d.querySelectorAll('#list .item[data-id]').forEach(it => {
    if (it.dataset.hui || !/^x?s\d+$/.test(it.dataset.id)) return; it.dataset.hui = '1';
    const nm = ((it.querySelector('.nm') || {}).textContent || '').trim(), sk = skillOf(nm) || skillOf(GX_NEAR.skill[nm] || ''), ti = it.querySelector('.ti');
    if (sk && ti) { ti.innerHTML = FI(sk.g, 22); it.classList.add('hu-ski'); }
  });
}
const GX_TABI = {   // 82차: 패널 탭 앞 = 갤럭시 대표 아이콘(박스 없이 아이콘만 갈래 색) — 콘텐츠 재생 · 커리어 산 위 깃발 · 스킬 번개
  content: '<svg viewBox="7 5 16 16" aria-hidden="true"><path fill="currentColor" d="M9.4 8.3c0-1.1 1.2-1.8 2.2-1.2l8.4 5.1c.9.6.9 1.9 0 2.4l-8.4 5.1c-1 .6-2.2-.1-2.2-1.2z"/></svg>',
  career: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" opacity=".45" d="M11.2 20.6 16.9 12.4 22.2 20.6z"/><path fill="currentColor" d="M1.8 20.6 9.4 9l7.7 11.6z"/><rect fill="currentColor" x="8.85" y="2.5" width="1.25" height="7" rx=".62"/><path fill="currentColor" d="M10 2.8 15.1 4.8 10 6.8z"/></svg>',
  skill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.2 2.5 4.8 13.4h6.1l-1.1 8.1 8.4-10.9h-6.1z"/></svg>'
};
function gxTabsX(d) { d.querySelectorAll('#tabs .tab[data-d]').forEach(t => { if (t.querySelector('.hu-ti') || !GX_TABI[t.dataset.d]) return; t.insertAdjacentHTML('afterbegin', `<span class="hu-ti">${GX_TABI[t.dataset.d]}</span>`); }); }
function gxCurOf(d) {   // 패널에 지금 그려진 노드(이름 · 종류)를 바로 읽는다
  const pt = d.getElementById('ptop'), h2 = pt && pt.querySelector('h2'); if (!h2) return null;
  const lab = [...pt.querySelectorAll('.stat dt')].map(x => x.textContent).join(' ');
  return { name: h2.textContent.trim(), dom: /커리어 보유자/.test(lab) ? 'career' : /스킬 보유자/.test(lab) ? 'skill' : /연관 커리어/.test(lab) ? 'content' : 'me' };
}
function gxPanelX(d) {
  const pt = d.getElementById('ptop'), cur = gxCurOf(d); if (!pt || !cur || !cur.name) return;
  const dom = cur.dom, key = dom + ':' + cur.name;
  if (pt.dataset.hux === key && pt.querySelector('.hu-x')) return;   // 이미 덧붙였으면 그대로(덧붙이며 생긴 변화로 다시 불리는 것 막기)
  pt.querySelectorAll('.hu-x').forEach(x => x.remove()); pt.classList.remove('hu-sx', 'hu-cx'); pt.dataset.hux = key;
  if (!S.auth && current[0] === 'galaxy') { let ex = false; try { ex = d.documentElement.classList.contains('hu-ex'); } catch (e) {} if (ex) document.getElementById('gx').classList.add('gx-exon'); }   // 81차: 로그인 전 — 갤럭시에서 다른 노드를 고르면 오른쪽도 그 노드 정보로
  if (dom === 'skill' || dom === 'career') {
    pt.classList.add('hu-sx'); const hd = pt.querySelector('.p-head');
    if (dom === 'skill') { const sk = skillOf(cur.name) || skillOf(GX_NEAR.skill[cur.name] || ''), ic = pt.querySelector('.p-ico'); if (sk && ic) { ic.innerHTML = FI(sk.g, 28); ic.classList.add('hu-skico'); } }   // 83차: 스킬 제목 아이콘 = 그 스킬의 고유 아이콘(스킬 화면 · 목록과 같은 입체 아이콘)
    if (hd) hd.insertAdjacentHTML('afterend', `<p class="hu-x hu-desc">${esc(gxDesc(dom, cur.name))}</p>`);
  } else if (dom === 'content') {
    const t = gxTarget('content', cur.name), cd = t && t.route.startsWith('c/') ? t.route.slice(2) : null, c = cd && course(cd); if (!c) return;
    const f = info(cd); pt.classList.add('hu-cx');
    const pn = d.getElementById('panel'); if (pn) pn.classList.remove('hu-dv'); const ob = d.getElementById('huDvBack'); if (ob) ob.remove();   // 110차: 다른 노드로 바뀌면 패널 안 상세는 닫힘
    const bk = pt.querySelector('.hu-back'); (bk || pt)[bk ? 'insertAdjacentHTML' : 'insertAdjacentHTML'](bk ? 'afterend' : 'afterbegin', `<div class="hu-x hu-c"><div class="hu-thw"><img class="hu-th" src="https://hunetdown.cdn.hunet.co.kr/cms/thumbnail/elearning/${cd}.png" alt=""><button type="button" class="hu-thb" data-hucv="c/${cd}">${I.right.replace('class="ic"', 'class="ic" style="transform:scaleX(-1)"')}콘텐츠에서 보기</button></div>
      <div class="hu-chips"><span class="hu-chip dom">콘텐츠</span><span class="hu-chip">${esc(f.cat)}</span><span class="hu-chip">${esc(c.cat3)}</span></div>
      <h3>${esc(c.title)}</h3><p class="hu-cd">${esc(c.cat2)} 분야에서 바로 쓰는 ${esc(c.cat3)} 역량을 ${f.chap}차시로 정리한 과정이에요</p>
      <dl class="hu-kv"><div><dt>차시</dt><dd>${f.chap}차시</dd></div><div><dt>학습 시간</dt><dd>약 ${f.dur}</dd></div>${f.showRate ? `<div><dt>평점</dt><dd>★ ${f.rate}</dd></div>` : ''}</dl>
      <button class="btn primary hu-go" data-hudv="${cd}">상세 보기</button></div>`);   // 110차: 상세 보기 = 패널 안에서 콘텐츠 정보 패널 내용 그대로(화면 이동 없음)
  }
}
/* 110차: 갤럭시 콘텐츠 패널 '상세 보기' → 패널 자리가 콘텐츠 상세(콘텐츠 정보 패널과 같은 내용 — 스킬 · 과정 소개 · 커리큘럼 · 함께 학습 · 강사 · 리뷰 · 비슷한 콘텐츠)로 바뀜.
   썸네일 왼쪽 위 '← 뒤로'로 원래 패널로. 비슷한 콘텐츠를 누르면 그 콘텐츠 상세로(뒤로 = 원래 패널) */
function gxDetailHTML(cd) {
  const c = course(cd); if (!c) return '';
  const f = info(cd), h = META.get(cd).h, rel = match([c.cat3, ...f.sks], 3, new Set([cd]));
  const chapters = [['오리엔테이션', 1], ['핵심 개념 이해하기', Math.max(2, Math.round(f.chap * .35))], ['현업 사례로 적용하기', Math.max(2, Math.round(f.chap * .4))], ['정리와 실천 계획', 1]];
  const tag = k => { const sk = skillOf(k), g = sk ? sk.g : 'plus'; return `<span class="hu-tag" style="--c:${FAM_COLOR[g] || '#8E94A0'}"><i></i>${esc(k)}<small>+${f.pt}pt</small></span>`; };
  const sec = (t, body, sm = '') => `<section class="hu-ds"><h4>${t}${sm ? `<small>${sm}</small>` : ''}</h4>${body}</section>`;
  return `<div class="hu-x hu-dvw"><div class="hu-thw"><img class="hu-th" src="https://hunetdown.cdn.hunet.co.kr/cms/thumbnail/elearning/${cd}.png" alt=""></div>
    <div class="hu-chips"><span class="hu-chip dom">콘텐츠</span><span class="hu-chip">${esc(f.cat)}</span><span class="hu-chip">${esc(c.cat3)}</span></div>
    <h3>${esc(c.title)}</h3><p class="hu-cd">${esc(c.cat2)} 분야에서 바로 쓰는 ${esc(c.cat3)} 역량을 ${f.chap}차시로 정리한 과정이에요</p>
    <dl class="hu-kv"><div><dt>차시</dt><dd>${f.chap}차시</dd></div><div><dt>학습 시간</dt><dd>약 ${f.dur}</dd></div>${f.showRate ? `<div><dt>평점</dt><dd>★ ${f.rate}</dd></div>` : ''}</dl>
    <div class="hu-price">${f.pr.t === 'free' ? '무료' : f.pr.t === 'mem' ? '멤버십 전용' : f.pr.off ? `${won(f.pr.now)}<s>${won(f.pr.was)}</s><em>${f.pr.off}%</em>` : won(f.pr.now)}</div>
    ${sec('이 과정으로 얻는 스킬', `<div class="hu-tags">${f.sks.map(tag).join('')}</div>`)}
    ${sec('과정 소개', `<p class="hu-txt">「${esc(c.title)}」은(는) ${esc(c.cat3)} 영역에서 자주 부딪히는 문제를 단계별로 풀어 보는 과정이에요. 개념을 짧게 익히고, 실제 업무 장면에 대입해 보는 실습으로 이어져요.</p>`)}
    ${sec('커리큘럼', `<ol class="hu-cur">${chapters.map(([t, n]) => `<li><span>${t}</span><small>${n}차시</small></li>`).join('')}</ol>`, `${f.chap}차시`)}
    ${sec('이런 분들이 함께 학습해요', `<div class="hu-hb">${[[S.careers[0] || '팀장', 34], ['HRD 담당자', 21], ['서비스 기획자', 14], ['기타', 31]].map(([k, v], i) => `<div><span>${esc(k)}</span><span class="hu-bar"><i style="width:${v * 2}%" class="${i ? '' : 'on'}"></i></span><b>${v}%</b></div>`).join('')}</div>`)}
    ${sec('강사 정보', `<div class="hu-tc"><span>${esc(c.cp)[0]}</span><div><b>${esc(c.cp)} 전문 강사진</b><small>${esc(c.cat2)} 분야 현업 경력 10년 이상</small></div></div>`)}
    ${sec(rvHead(f).t, rvItems(f, 'hu-rv', ''), rvHead(f).s)}
    ${sec('이런 콘텐츠는 어때요?', rel.map(x => `<button type="button" class="hu-rel" data-hudv="${x.cd}" data-hurel><img src="https://hunetdown.cdn.hunet.co.kr/cms/thumbnail/elearning/${x.cd}.png" alt=""><span><b>${esc(x.title)}</b><small>${esc(x.cat2)}</small></span></button>`).join(''))}
    <div class="hu-dact"><button type="button" class="hu-pin" data-hupin aria-label="관심 목록">${I.heart}</button><button type="button" class="btn primary hu-apply" data-huapply>${S.auth ? '수강 신청하기' : '로그인하고 신청하기'}</button></div></div>`;
}
function gxDetail(d, cd) {   // 패널 안 상세 열기(cd) · 닫기(null)
  const pt = d.getElementById('ptop'), pn = d.getElementById('panel'); if (!pt || !pn) return;
  pt.querySelectorAll('.hu-dvw').forEach(x => x.remove());
  const ob = d.getElementById('huDvBack'); if (ob) ob.remove();
  if (!cd) { pn.classList.remove('hu-dv'); pt.scrollTop = 0; return; }
  pt.insertAdjacentHTML('beforeend', gxDetailHTML(cd)); pn.classList.add('hu-dv'); pt.scrollTop = 0;
  pn.insertAdjacentHTML('afterbegin', `<button class="hu-back-btn" id="huDvBack" type="button" data-hudback>${I.left}<span>뒤로</span></button>`);   // 111차: '뒤로'는 패널 왼쪽 위 — '콘텐츠 목록' 버튼 자리(상세 동안 그 버튼은 숨김)
}
function gxBridge(f) {
  let d; try { d = f.contentDocument; } catch (e) { return; }
  if (!d || !d.getElementById('ptop')) return;
  const st = d.createElement('style');   // HU 틀 안에서는 겹치는 것(갤럭시 로고·검색·달라진 점·로그인·내 프로필 카드)을 숨긴다 — 프로필은 대시보드로 옮김
  st.textContent = '.top,#meCard{display:none!important}.app{position:relative;grid-template-rows:minmax(0,1fr)!important}html.hu-guest .app,html.hu-mini .app{grid-template-rows:minmax(0,1fr)!important}'   // 머리 줄을 빼면 격자 행이 밀려 지도 아래가 비던 문제 → 행을 다시 지정
    + '.trail-label,#trail{display:none!important}'   // 37차: 위 '지나온 길' 줄은 뺌(갤럭시 원본은 그대로)
    + '.trailbar{position:absolute!important;left:0;top:0;z-index:7;padding:18px 18px 0!important;background:none!important;border:0!important;pointer-events:none}.trail-actions{pointer-events:auto}.setwrap .pop{left:0!important;right:auto!important}.gauge{top:66px!important}@media (max-width:880px){.trail-actions .icon-btn{font-size:0!important;gap:0!important;width:32px;padding:0!important;justify-content:center}}'   // 38차: 위 줄을 없애고 보기 설정·이전·출발점·초기화를 지도 왼쪽 위(정리하기·갤럭시/트리와 같은 높이)로 올림 → 지도가 맨 위까지, 오른쪽 패널 구분선도 맨 위까지. 깊이 표시는 그 아래로
    + '.tidybtn{display:none!important}'   // 48차: 정리하기 버튼 뺌
    + 'html.hu-gpage .main,html.hu-gpage .panel{transition:none!important}'   // 105차: 갤럭시 화면에서는 오른쪽 패널 칸이 늘어나며(0.56초) 나타나지 않고 처음부터 정해진 너비로 — 정보 패널과 같은 크기 그대로 이어지게
    + 'html.hu-back .panel{position:relative}html.hu-back .p-top{padding-top:60px!important}.hu-back-btn{position:absolute;left:12px;top:12px;z-index:5;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px 0 10px;border:0;border-radius:10px;background:rgba(255,255,255,.08);color:#ECEDEF;font:inherit;font-size:14px;font-weight:700;letter-spacing:-.01em;cursor:pointer;transition:background .15s}.hu-back-btn:hover{background:rgba(255,255,255,.14)}.hu-back-btn svg{width:18px;height:18px}'   // 103차: 갤럭시 패널 왼쪽 위 \'← 콘텐츠 목록\'(정보 패널에서 들어왔을 때)
    + (() => { const pin = f => 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${f ? 'black' : 'none'}" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.2 3.5h5.6l-.9 5.6 3.6 3.4v1.8H6.5v-1.8l3.6-3.4z"/><path d="M12 14.3V21"/></svg>`) + '")';
        return `.heart svg{display:none!important}.heart::before{content:"";width:19px;height:19px;background:currentColor;-webkit-mask:${pin(0)} center/contain no-repeat;mask:${pin(0)} center/contain no-repeat}.heart[aria-pressed="true"]::before{-webkit-mask-image:${pin(1)};mask-image:${pin(1)}}`; })()   // 102차: 갤럭시 패널의 관심(하트) 버튼도 핀 아이콘으로 — V3 안에서만(갤럭시 원본은 그대로)
    + '.node.center:not([data-id="me"]) .lab{font-size:15px!important;font-weight:700!important;padding:3px 10px!important;max-width:200px!important}.stage:not(.treeview) .node.center:not([data-id="me"]) .lab{top:calc(var(--s) / 2 + 12px)!important}'   // 50차: 고른 노드 제목 22 → 15px(너무 커서 주변 노드를 가리던 것), 노드와 사이도 좁힘
    + '.p-top{padding:22px 20px 16px!important}.p-head{gap:10px;align-items:center}.p-ico{width:34px;height:34px;border-radius:10px}.p-ico svg{width:18px;height:18px}.p-name h2{font-size:16px}.p-name .sub{font-size:12px;margin-top:1px}'
    + '.stats{display:flex!important;gap:6px;margin:10px 0!important}.stat{flex:1;display:flex;align-items:baseline;justify-content:space-between;gap:6px;padding:7px 10px;border-radius:9px}.stat dd{margin:0!important;font-size:14px}.cta{height:36px;font-size:13px;border-radius:9px}.tabs{padding:10px 16px 0!important}'   // 오른쪽 패널 윗부분을 낮게
    + 'html.hu-mini .top,html.hu-mini .trailbar,html.hu-mini #panel,html.hu-mini .legend,html.hu-mini .hint,html.hu-mini .viewseg,html.hu-mini .tidybtn,html.hu-mini .gauge,html.hu-mini .nudge,html.hu-mini .resume,html.hu-mini .hero,html.hu-mini .tiltbadge{display:none!important}'
    + 'html.hu-prev #panel,html.hu-prev .trailbar,html.hu-prev .hint,html.hu-prev .viewseg,html.hu-prev .tidybtn,html.hu-prev .nudge,html.hu-prev .resume,html.hu-prev .tip{display:none!important}html.hu-prev .app{grid-template-rows:minmax(0,1fr)!important}html.hu-prev .stage{height:100%!important}html.hu-prev .legend{pointer-events:none}'   // 모바일 미리보기: 패널·도구 없이 지도와 범례만(누르면 전체 화면)
    + 'html.hu-mo .hint{top:100px!important;bottom:auto!important;left:50%!important;transform:translateX(-50%)!important;max-width:calc(100% - 24px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html.hu-mo .legend{left:12px!important;right:12px!important}html.hu-mo .chip{height:28px!important;padding:0 10px!important;font-size:12px!important}html.hu-mo .trailbar{padding:8px 12px!important}html.hu-mo .panel{height:min(78dvh,calc(100% - 56px))!important}';   // 모바일 전체 화면: 안내 문구는 정리하기 줄 아래로(노드를 가리지 않게), 범례 칩은 작게
  st.textContent += 'html.hu-intro .app.guest .hero{opacity:0!important;pointer-events:none}'   // 71차: 이용 가이드가 떠 있는 동안 가운데 로그인 문구 숨김
    + 'html.hu-gpanel .app.guest .hero{display:none!important}'   // 74차: 갤럭시 화면(로그인 전)에서는 갤럭시 자체 안내 문구(스킬이 쌓이는 방식 · 로그인하고 시작하기)를 아예 없앰 — 이용 안내 → 커리어 고르기 사이에 잠깐 비치던 것
    + '.node,.node *,.gnode,.gnode *,.stage,.scene{outline:none!important;-webkit-tap-highlight-color:transparent}'   // 72차: 갤럭시 노드를 눌러 펼칠 때 생기던 사각형 테두리(포커스 표시) 없앰
    + 'html.hu-ex .app.guest .hero{display:none!important}html.hu-gpanel.hu-ex .app.guest .main{grid-template-columns:minmax(0,1fr) var(--hu-pw,360px)!important}'   // 72차: 오른쪽 패널에서 고른 장면(V3가 그림)이 떠 있는 동안 가운데 로그인 문구는 숨김
    + 'html.hu-ex .main{grid-template-columns:minmax(0,1fr) var(--hu-pw,360px)!important}'   // 81차: 로그인 전 탐색 중에도 오른쪽 패널 자리 · 안내로 돌아가기
    + '@keyframes huUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}#ptop:not(.hu-still)>*{animation:huUp .26s cubic-bezier(.22,.9,.25,1) both}#ptop>*:nth-child(2){animation-delay:.025s}#ptop>*:nth-child(3){animation-delay:.05s}#ptop>*:nth-child(4){animation-delay:.075s}#ptop>*:nth-child(5){animation-delay:.1s}#list:not(.hu-still){animation:huUp .26s cubic-bezier(.22,.9,.25,1) .08s both}@media (prefers-reduced-motion:reduce){#ptop>*,#list{animation:none!important}}'   // 81차: 패널이 바뀔 때 안의 요소가 아래에서 위로 살짝씩 차례로 새로 들어옴
    + '@media (min-width:761px){html.hu-gpage.hu-pwset:not(.hu-guest) .main,html.hu-gpage.hu-ex .main{grid-template-columns:minmax(0,1fr) calc(var(--hu-pw,384px) + 24px)!important}html.hu-gpage,html.hu-gpage body,html.hu-gpage .app,html.hu-gpage .main,html.hu-gpage .stage{background:transparent!important}html.hu-gpage #sky{visibility:hidden}html.hu-gpage .panel{margin:12px 12px 12px 12px;min-height:0;border:1px solid rgba(255,255,255,.08)!important;border-radius:16px;overflow:hidden;box-shadow:0 24px 60px -24px rgba(0,0,0,.75)}}'   // 87차: 갤럭시 화면 오른쪽 패널 = 콘텐츠 화면 정보 패널과 같은 모양(위 · 아래 12 · 오른쪽 16 띄운 높이 꽉 찬 둥근 상자)
    + '.panel,.panel *{scrollbar-width:thin;scrollbar-color:transparent transparent}.panel:hover,.panel:hover *{scrollbar-color:rgba(255,255,255,.22) transparent}.panel ::-webkit-scrollbar{width:8px}.panel ::-webkit-scrollbar-thumb{border-radius:4px;background:transparent}.panel:hover ::-webkit-scrollbar-thumb{background:rgba(255,255,255,.22)}'   // 87차: 갤럭시 오른쪽 패널 스크롤바는 마우스를 올렸을 때만(콘텐츠 정보 패널과 같게)
    + '.item.hu-ski .ti{background:rgba(255,255,255,.035)}.item.hu-ski .ti svg{width:22px;height:22px}'   // 80차: 스킬 항목 아이콘 박스는 옅게(입체 아이콘이 보이게)
    + '.hu-sx .p-ico{width:56px!important;height:56px!important;border-radius:16px!important}.hu-sx .p-ico svg{width:28px!important;height:28px!important}.hu-sx .p-head{align-items:center!important;gap:14px!important}'   // 90차: 제목 왼쪽 아이콘 44 → 56px — 오른쪽 제목(24px) + 보조 글 두 줄 높이와 맞게
    + '#clearTrail{display:none!important}'   // 100차: 갤럭시 안 '초기화' 버튼 숨김
    + '.hu-sx .p-ico.hu-skico{background:rgba(255,255,255,.06)!important}.hu-sx .p-ico.hu-skico svg{width:34px!important;height:34px!important}'   // 83차: 스킬 고유 아이콘은 옅은 박스 위에(아이콘 색이 보이게)
    + '.hu-sx .p-ico{background:var(--c)!important;color:#fff!important}.p-name h2{font-size:24px!important;line-height:1.3}.p-name .sub{margin-top:6px!important}.tab .sw{display:none!important}.hu-ti{display:inline-flex;width:16px;height:16px;margin-right:6px;color:var(--c);flex:none}.hu-ti svg{width:100%;height:100%}'   // 82차: 제목 아이콘 반전(갈래 색 바탕 · 흰 아이콘) · 제목 24px · 보조 글과 간격 · 탭 앞 점 → 대표 아이콘
    + '.p-name h2{line-height:1.3}.hu-desc{margin:10px 0 0;font-size:14px;line-height:1.65;color:var(--text-2)}'   // 76차: 패널 제목 크게 · 이름 아래 설명 한 문단
    + '.hu-sx .stats{gap:8px!important;margin:14px 0 4px!important}.hu-sx .stat{flex-direction:column;align-items:flex-start!important;justify-content:flex-start!important;gap:6px!important;padding:14px 16px!important;border-radius:12px!important}.hu-sx .stat dt{font-size:13px}.hu-sx .stat dd{font-size:22px!important;font-weight:700;line-height:1.1}.hu-sx #ctaBtn,.hu-cx #ctaBtn,.hu-cx .stats,.hu-cx .p-head{display:none!important}'   // 76차: 숫자 칸 크게 · 상세 보기 버튼 없앰(콘텐츠는 V3 정보로 바꿈)
    + '.hu-c{display:grid;gap:10px}.hu-th{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;background:var(--surface-2)}.hu-chips{display:flex;flex-wrap:wrap;gap:6px}.hu-chip{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:7px;background:var(--surface-2);font-size:12px;color:var(--text-2)}.hu-chip.dom{color:var(--content);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--content) 45%,transparent);background:none;font-weight:600}.hu-c h3{font-size:20px;font-weight:700;line-height:1.35;color:var(--text)}.hu-cd{font-size:14px;line-height:1.6;color:var(--text-2)}.hu-kv{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:2px 0 0}.hu-kv div{display:flex;justify-content:space-between;align-items:baseline;padding:9px 12px;border-radius:9px;background:var(--surface-2)}.hu-kv dt{font-size:13px;color:var(--text-3)}.hu-kv dd{margin:0;font-size:14px;font-weight:700;color:var(--text)}.hu-go{height:40px;margin-top:2px;font-size:14px;border-radius:10px}'   // 76차: 콘텐츠 = 콘텐츠 페이지 윗부분
    + '.setwrap{display:none!important}.hu-lt svg{flex:none}'   // 110차: 보기 설정 버튼 숨김 · 라이트 보기 버튼
    + 'html.hu-gpage:not(.dark) .panel{border-color:rgba(17,20,28,.08)!important;box-shadow:0 12px 36px -16px rgba(17,17,26,.18)!important}html:not(.dark) .hu-back-btn{background:var(--surface-2);color:var(--text)}html:not(.dark) .hu-back-btn:hover{background:var(--surface-3)}html:not(.dark) .hu-bar i{background:#C9CCD3}html:not(.dark) .hu-tag{color:color-mix(in srgb,var(--c) 60%,#1A1B1F)}'   // 110차: 라이트 보기일 때 V3가 덧붙인 것도 밝게
    + '.hu-thw{position:relative}.hu-thb{position:absolute;left:10px;top:10px;display:inline-flex;align-items:center;gap:4px;height:32px;padding:0 12px 0 8px;border:0;border-radius:9px;background:rgba(18,18,20,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;font:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:background .15s}.hu-thb:hover{background:rgba(18,18,20,.9)}.hu-thb svg{width:16px;height:16px}'   // 110차: 썸네일 왼쪽 위 '콘텐츠에서 보기' · '뒤로'
    + '.panel.hu-dv .tabs,.panel.hu-dv .list-note,.panel.hu-dv .list,.panel.hu-dv .more{display:none!important}.panel.hu-dv .p-top{flex:1 1 auto;min-height:0;overflow-y:auto;border-bottom:0!important;scrollbar-width:thin}.panel.hu-dv .hu-c{display:none!important}.panel.hu-dv{position:relative}.panel.hu-dv .p-top{margin-top:60px;padding-top:1px!important}.panel.hu-dv #huBack{display:none!important}html.hu-back .hu-c .hu-thb{display:none!important}'   // 111차: 상세 '뒤로' = 패널 왼쪽 위(콘텐츠 목록 자리), 위에 '콘텐츠 목록' 버튼이 있으면 썸네일 위 '콘텐츠에서 보기'는 숨김
    + '.hu-dvw{display:grid;gap:10px;padding-bottom:20px}.hu-price{font-size:20px;font-weight:700;color:var(--text)}.hu-price s{margin-left:8px;font-size:14px;font-weight:400;color:var(--text-3)}.hu-price em{margin-left:6px;font-style:normal;font-size:16px;color:#FF6B5E}.hu-ds{margin-top:14px}.hu-ds h4{margin:0 0 10px;font-size:15px;font-weight:700;color:var(--text)}.hu-ds h4 small{margin-left:6px;font-size:13px;font-weight:400;color:var(--text-3)}'
    + '.hu-tags{display:flex;flex-wrap:wrap;gap:6px}.hu-tag{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:8px;background:color-mix(in srgb,var(--c) 16%,transparent);color:color-mix(in srgb,var(--c) 55%,#fff);font-size:14px;font-weight:600}.hu-tag i{width:8px;height:8px;border-radius:50%;background:var(--c)}.hu-tag small{font-size:12px;font-weight:400;opacity:.75}'
    + '.hu-txt{margin:0;font-size:14px;line-height:1.65;color:var(--text-2)}.hu-cur{margin:0;padding:0;list-style:none;counter-reset:c}.hu-cur li{counter-increment:c;display:flex;align-items:center;gap:12px;min-height:46px;border-bottom:1px solid var(--line);font-size:14px;color:var(--text)}.hu-cur li:last-child{border-bottom:0}.hu-cur li::before{content:counter(c,decimal-leading-zero);flex:none;display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:var(--surface-2);font-size:12px;color:var(--text-2)}.hu-cur li span{flex:1}.hu-cur li small{font-size:13px;color:var(--text-3)}'
    + '.hu-hb{display:grid;gap:8px}.hu-hb div{display:grid;grid-template-columns:96px minmax(0,1fr) 40px;gap:10px;align-items:center;font-size:14px;color:var(--text-2)}.hu-hb b{text-align:right;color:var(--text)}.hu-bar{height:8px;border-radius:4px;background:var(--surface-2);overflow:hidden}.hu-bar i{display:block;height:100%;border-radius:4px;background:#4A4B52}.hu-bar i.on{background:#2F7BFF}'
    + '.hu-tc{display:flex;align-items:center;gap:12px}.hu-tc>span{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--surface-2);font-weight:700;color:var(--text)}.hu-tc b{display:block;font-size:15px;color:var(--text)}.hu-tc small{font-size:13px;color:var(--text-3)}'
    + '.hu-rv{padding:12px 0;border-top:1px solid var(--line)}.hu-rv:first-of-type{border-top:0;padding-top:0}.hu-rv div{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-3)}.hu-rv b{font-size:14px;color:var(--text)}.hu-rv div span{color:#F5B400}.hu-rv p{margin:4px 0 0;font-size:14px;color:var(--text-2)}'
    + '.hu-rel{display:grid;grid-template-columns:96px minmax(0,1fr);gap:12px;align-items:center;width:100%;margin:0 -6px;padding:6px;border:0;border-radius:10px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.hu-rel:hover{background:var(--surface-2)}.hu-rel img{width:96px;aspect-ratio:16/9;object-fit:cover;border-radius:6px}.hu-rel b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:14px;font-weight:500;line-height:1.45;color:var(--text)}.hu-rel small{display:block;margin-top:2px;font-size:13px;color:var(--text-3)}'
    + '.hu-dact{position:sticky;bottom:-20px;display:flex;gap:8px;margin:14px -20px -20px;padding:14px 20px 20px;background:linear-gradient(transparent,var(--surface) 18px)}.hu-pin{flex:none;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border:0;border-radius:10px;background:var(--surface-2);color:var(--text);cursor:pointer}.hu-pin svg{width:18px;height:18px}.hu-apply{flex:1;height:44px;font-size:14px;border-radius:10px}'
    + 'html.hu-pwset:not(.hu-guest) .main{grid-template-columns:minmax(0,1fr) var(--hu-pw,384px)!important}html.hu-rz .main{transition:none!important}'   // 72차: 손잡이로 정한 오른쪽 패널 너비   // 70차: 오른쪽 처음 시작하기 패널(360px)만큼 가운데 안내 문구를 왼쪽으로
    + 'html.hu-guest:not(.hu-ex) .scene,html.hu-guest:not(.hu-ex) #sEdges,html.hu-guest:not(.hu-ex) .legend,html.hu-guest:not(.hu-ex) .picker,html.hu-guest:not(.hu-ex) .uilayer,html.hu-guest:not(.hu-ex) .gauge,html.hu-guest:not(.hu-ex) .tiltbadge,html.hu-guest:not(.hu-ex) .lens,html.hu-guest:not(.hu-ex) .tip,html.hu-guest:not(.hu-ex) .trailbar{display:none!important}'
    + 'html.hu-guest .app.guest .hero{top:50%!important;transform:translate(-50%,-50%)!important;text-align:center;animation:none!important}html.hu-guest .hero-h{font-size:clamp(22px,2.4vw,30px)!important}html.hu-guest .hero-cta{background:none!important;color:#fff!important;height:auto!important;padding:6px 2px!important;border-radius:0!important;text-decoration:underline;text-underline-offset:6px;text-decoration-color:rgba(255,255,255,.45)}html.hu-guest .hero-cta::after{content:" →"}html.hu-guest .hero-cta:hover{text-decoration-color:#fff}'
    + 'html.hu-guest .hero-eyebrow{display:inline-flex;align-items:center;height:28px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,.1);font-size:14px;font-weight:700;letter-spacing:0;color:#C9D3FF}html.hu-guest .hero-h{margin-top:14px;font-weight:700!important;letter-spacing:-.01em}html.hu-guest .hero-sub{color:rgba(255,255,255,.72)}html.hu-guest .hero-cta{font-weight:700!important;letter-spacing:0}html.hu-guest .hero-cta::after{content:"›";display:inline-block;margin-left:12px;font-size:1.25em;line-height:1;vertical-align:-1px;text-decoration:none}';   // 32차: 펼친 갤럭시 안내 문구 = 접힌 배너와 같은 스타일(알약 머리말 · 굵게 700 제목 · 72% 흰 설명 · 밑줄 글자 + ›), 크기는 그대로   // 로그인 전: 흐르는 우주 배경 + 가운데 안내 문구·흰 버튼만
  d.documentElement.classList.toggle('hu-guest', !S.auth);
  [60, 400].forEach(t => setTimeout(() => { try { f.contentWindow.dispatchEvent(new Event('resize')); } catch (e) {} }, t));   // 머리 줄을 숨긴 뒤 별 배경을 칸 높이에 맞춰 다시 그리게
  d.documentElement.classList.toggle('hu-mini', document.getElementById('gx').classList.contains('gx-mini'));
  d.head.appendChild(st); gxSync(); gxRzSync(); gxBackBtn(); gxTheme(); try { f.contentWindow.HU_GX.live(true); } catch (e) {}   // 76차: 노드를 누르는 순간 오른쪽 패널에 그 노드 정보
  if (current[0] === 'galaxy') [300, 1600].forEach(t => setTimeout(gxResume, t));
  if (current[0] === 'mygalaxy') mgxApply(f);   // 나의 갤럭시: 갤럭시 화면 그대로 두고 데이터만 '나 + 가진 스킬 + 학습한 강의'로   // 75차: 갤럭시가 다 불러와진 뒤 기억한 노드에서 시작(갤럭시 자체 시작 움직임이 덮어쓰면 한 번 더) — 102차: 한 줄에 붙어 주석 안에 들어가 실행되지 않던 것을 되살림
  d.documentElement.classList.toggle('hu-gpanel', !!document.getElementById('gxCold')); d.documentElement.classList.toggle('hu-intro', !!document.getElementById('gxIntro'));
  d.querySelectorAll('.trail-actions .icon-btn').forEach(b => { if (!b.title) b.title = (b.textContent.trim() || b.getAttribute('aria-label') || '').split(' — ')[0]; });   // 38차: 지도가 좁으면 아이콘만 보이므로 이름을 말풍선으로
  // 로그인은 HU 흐름(#login → 온보딩)으로 보낸다
  d.addEventListener('click', e => { if (e.target.closest('#heroGo,#loginBtn')) { e.preventDefault(); e.stopImmediatePropagation(); go('login'); } }, true);
  // 63차 → 65차: 오른쪽 패널의 '스킬 상세 보기' · '커리어 상세 보기' · '학습하기' 버튼만 V3 그 항목의 상세로(이름이 다르면 가장 가까운 항목).
  // 패널 목록 항목은 갤럭시 원래대로 — 누른 노드가 가운데(중심)로 오며 갤럭시 안에서 이어서 탐색(63차에 상세로 보내던 것을 되돌림)
  d.addEventListener('click', e => {
    const hd = e.target.closest('[data-hudt]'); if (hd) { e.preventDefault(); e.stopImmediatePropagation(); go(hd.dataset.hudt); return; }   // 76차: 콘텐츠 '상세 보기' → V3 콘텐츠 페이지
    const dv = e.target.closest('[data-hudv]'); if (dv) { e.preventDefault(); e.stopImmediatePropagation(); gxDetail(d, dv.dataset.hudv); return; }   // 110차: 패널 안 상세
    if (e.target.closest('[data-hudback]')) { e.preventDefault(); e.stopImmediatePropagation(); gxDetail(d, null); return; }
    const cv = e.target.closest('[data-hucv]'); if (cv) { e.preventDefault(); e.stopImmediatePropagation(); S.reopen = { key: cv.dataset.hucv, top: 0 }; go('contents'); return; }   // 110차: 콘텐츠에서 보기 → 콘텐츠 목록 + 그 콘텐츠 정보 패널
    if (e.target.closest('[data-hupin]')) { e.preventDefault(); if (S.auth) toast('관심 목록에 담았어요'); else lgGate(); return; }
    if (e.target.closest('[data-huapply]')) { e.preventDefault(); if (S.auth) toast('학습 화면으로 이어져요'); else lgGate(); return; }
    const cta = e.target.closest('#ctaBtn'); if (!cta) return;
    const k = cta.textContent, dom = /스킬 상세/.test(k) ? 'skill' : /커리어 상세/.test(k) ? 'career' : /학습하기/.test(k) ? 'content' : '';
    if (dom === 'skill' || dom === 'career') { e.preventDefault(); e.stopImmediatePropagation(); return; }   // V5: 스킬 · 커리어 상세(이전 버전 화면)로 가지 않음 — 정보는 갤럭시 패널에 이미 있음(버튼도 숨김)
    const t = dom && gxTarget(dom, ((d.querySelector('#ptop h2') || {}).textContent || '').trim()); if (!t) return;
    e.preventDefault(); e.stopImmediatePropagation();
    go(t.route); if (t.note) setTimeout(() => toast(t.note), 250);
  }, true);
  const lg = d.getElementById('login');
  if (lg) new MutationObserver(() => { if (!lg.hidden) { lg.hidden = true; lgGate(); } }).observe(lg, { attributes: true, attributeFilter: ['hidden'] });
  const read = () => {
    const pt = d.getElementById('ptop'), mc = d.getElementById('meCard'), h2 = pt && pt.querySelector('h2');
    const stats = pt ? [...pt.querySelectorAll('.stat')].map(s => [(s.querySelector('dt') || {}).textContent || '', (s.querySelector('dd') || {}).textContent || '']) : [];
    const lab = stats.map(s => s[0]).join(' ');
    const dom = /커리어 보유자/.test(lab) ? 'career' : /스킬 보유자/.test(lab) ? 'skill' : /연관 커리어/.test(lab) ? 'content' : 'me';
    const items = [...d.querySelectorAll('#list .item')].slice(0, 4).map(it => ({ id: it.dataset.id, name: ((it.querySelector('.nm') || {}).textContent || '').trim() }));
    if (h2) GX.cur = { name: h2.textContent.trim(), sub: ((pt.querySelector('.sub') || {}).textContent || '').trim(), stats, dom, list: items, note: ((d.getElementById('listNote') || {}).textContent || '').trim() };
    const dd = mc ? [...mc.querySelectorAll('.mc-info dd')].map(x => x.textContent.trim()) : [];
    if (S.auth && dd.length === 3) { const bar = mc.querySelector('.mc-bar i'); GX.me = { goal: dd[0], own: dd[1], to: dd[2], need: dd[2] !== '0/0', pct: bar ? parseInt(bar.style.width, 10) || 0 : 0 }; }
    try { localStorage.setItem('hu-v5-gx', JSON.stringify({ cur: GX.cur, me: GX.me })); } catch (e) {}
    syncGxDash(); gxPanelX(d); gxListX(d);
  };
  let t; const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(read, 80); });
  { // 81차: 패널 다듬기(설명 · 아이콘 · 버튼 숨김)는 갤럭시가 그린 직후 화면에 그려지기 전에 바로 — 기본 번개 아이콘이 잠깐 보였다 바뀌며 튀던 것 없앰.
    // 아래에서 위로 들어오는 움직임은 고른 노드가 바뀔 때(또는 탭을 바꿀 때) 한 번만 — 같은 노드를 여러 번 다시 그려도 다시 움직이지 않게(.hu-still)
    const pt = d.getElementById('ptop'), ls = d.getElementById('list'), tb = d.getElementById('tabs'); let last = '', stT;
    const still = (els, on) => els.forEach(x => x && x.classList.toggle('hu-still', on));
    const settle = els => { clearTimeout(stT); still(els, false); stT = setTimeout(() => still([pt, ls], true), 450); };
    const fast = new MutationObserver(() => { const c = gxCurOf(d), k = c ? c.dom + ':' + c.name : ''; if (k !== last) { last = k; settle([pt, ls]); } gxPanelX(d); gxListX(d); gxTabsX(d); });
    [pt, ls, tb].forEach(x => x && fast.observe(x, { childList: true, subtree: true }));
    if (tb) tb.addEventListener('click', () => settle([ls]), true);
    still([pt, ls], true);
  }
  GX.doc = d;
  ['ptop', 'meCard', 'list'].forEach(id => { const x = d.getElementById(id); if (x) mo.observe(x, { childList: true, subtree: true, characterData: true }); });
  read();
}
function hist(n, a, b, empty) {
  let sd = 11; const r = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
  const hs = Array.from({ length: n }, (_, i) => empty ? 6 : Math.round(20 + Math.sin(i / 3) * 18 + r() * 50));
  const inR = i => !empty && i >= a && i <= b, vin = hs.filter((h, i) => inR(i)), lo = Math.min(...vin), hi = Math.max(...vin);   // 60차: 고른 기간 안 막대는 많이 한 날일수록 진하게(--p: 옅은 색 → 진한 색 섞는 비율)
  return `<div class="hist">${hs.map((h, i) => `<i class="${inR(i) ? 'in' : ''}" style="height:${h}%${inR(i) ? `;--p:${Math.round(12 + (hi > lo ? (h - lo) / (hi - lo) : 1) * 88)}%` : ''}" ${empty ? '' : `title="${(h / 100 * 3).toFixed(1)}시간"`}></i>`).join('')}${empty ? '' : `<span class="rng" style="left:${a / n * 100}%;right:${100 - (b + 1) / n * 100}%"></span><span class="h" style="left:${a / n * 100}%"></span><span class="h" style="left:${(b + 1) / n * 100}%"></span>`}</div>`;
}

/* ---------- 오른쪽: 홈 ---------- */
/* 102차: 홈 아래 목록 = 로그인 전 · 후 같은 구역(지금 뜨고 있는 콘텐츠 · 무료 콘텐츠 · 프리미엄 과정 · HU+ 구독서비스).
   로그인 후에는 맨 위에 내 커리어 맞춤 큐레이션 하나만 더함(forMeSec) — 앞 구역에 나온 강의는 뒤 구역에서 빼서 겹치지 않게(used) */
function homeBase(used) {
  const trend = upto(courses('HLAP01419', 'HLSP88622', 'HLAP00417', 'HLSP76039').filter(c => !used.has(c.cd)), 8, ['AI', 'ChatGPT', '생성형', '업무 자동화'], used);
  const free = freeList(courses('HLSP28153', 'HLAP00612', 'HLSP20337', 'HLAP08209'), 8, used);
  return `<section class="sec">${secR('지금 뜨고 있는 콘텐츠', '이번 주 학습자가 가장 많이 늘어난 콘텐츠', 'contents')}${rail(trend.map(c => card(c)))}</section>
    <section class="sec">${secR('무료 콘텐츠', '로그인 없이 바로 볼 수 있어요', 'contents')}${rail(free.map(c => card(c)))}</section>
    ${premSec()}
    ${plusSec()}`;
}
/* V5 4차(사용자 지정 2026-12-03): 홈 프리미엄 과정 — 위 큐레이션 가로 목록과 다른 요소 · 다른 배치.
   요소 = 「프리미엄 과정」 정책서 목록 카드 정보: 썸네일 + 유형(온라인 · 온·오프) · 카테고리 · 학습 기간 · 총 강수 · 과정명 · 설명(2줄) · 모집 기간 · 개강일 · 정가 취소선 · 할인율 N%↓ · 판매가 · 상태 배지
   (마감 임박 D-N 배지 · 정원 마감 = 썸네일 딤만 — 2026-12-08 「정원 마감」 칩 없앰). 카드에 버튼 없음(카드 전체 = 상세). 강사 · 평점 · 학습자 수 · 커리큘럼 · 기수 번호 · 교재 · 찜은 넣지 않음.
   배치 = 개강이 가까운 4개(모집중 → 정원 마감 순)를 왼쪽 큰 카드 1 + 오른쪽 가로 카드 3으로. 일정 · 가격 값은 예시 */
const PREM_HOME = [   // 홈 프리미엄 과정(개강이 가까운 순) 6개 — 사용자가 준 세로 썸네일(글자 없음, img/premium/<과정코드>.webp 540×960)과 배너 문구(2026-12-03). 과정코드 = courses.js에서 가장 가까운 과정(누르면 그 상세로). nm 과정명(읽어 주기) · eb 위 작은 글 · tt 제목(썸네일 위 코드 글자) · lt 밝은 사진(글자 검정) · ds 오버 소개. 유형 · 분류 · 학습 기간 · 총 강수 · 모집 기간 · 개강일 · 모집 상태(soon 마감 임박 · open 모집 중 · full 정원 마감) · 정가 · 판매가는 예시 값
  { cd: 'HLSP87152', nm: '터닝포인트 팀장리더십스쿨', eb: '터닝포인트', tt: '팀장<br>리더십스쿨', ds: '수십 개의 역할을 해내야 하는 팀장을 위해 생각 · 관계 · 성과 · 조직관리 네 축으로 리더십을 단계별로 키우는 팀장 교육이에요', type: '온라인', cat: '리더십', months: 3, lect: 24, rec: ['2026.11.10', '12.08'], open: '12.15', st: 'soon', dday: 5, was: 990000, now: 792000 },
  { cd: 'HLAP20396', nm: '휴넷 AI 칼리지', lt: 1, eb: '야근은 줄고 연봉은 오르는', tt: '휴넷<br>AI 칼리지', ds: '챗GPT · 코파일럿 · 파이썬으로 업무 자동화부터 데이터 분석까지, 학계 · 업계 전문가가 다듬은 실무 AI 과정이에요', type: '온라인', cat: 'AI', months: 2, lect: 16, rec: ['2026.11.17', '12.10'], open: '12.17', st: 'open', was: 590000, now: 472000 },
  { cd: 'HLSP88916', nm: '미래역량스쿨', eb: 'AI 시대 핵심인재 양성', tt: '미래역량<br>스쿨', ds: 'AI 시대에 살아남는 인재를 위한 미래형 비즈니스 핵심인재 양성 패키지로, 문제 해결 · 데이터 · 협업 역량을 함께 키워요', type: '온·오프', cat: '미래역량', months: 3, lect: 20, rec: ['2026.11.20', '12.12'], open: '12.19', st: 'soon', dday: 1, was: 1200000, now: 960000 },
  { cd: 'HLSP82939', nm: 'Executive MBA', eb: '최고에게 배우다', tt: 'Executive<br>MBA', ds: '25인의 탑티어 교수진에게 전략 · 마케팅 · 인사조직 · 회계재무를 배우는, 비즈니스 성공을 위한 임원 교육의 새로운 장르예요', type: '온·오프', cat: 'MBA', months: 6, lect: 48, rec: ['2026.11.24', '12.14'], open: '12.21', st: 'full', was: 4800000, now: 4320000 },
  { cd: 'HLSP87575', nm: '마이리더십 플레이북', eb: 'New 리더십 학습 솔루션', tt: '마이리더십<br>플레이북', ds: '세계 최고 리더들의 리더십 철학을 Key-Question으로 따라가며 Action-Plan을 적다 보면 나만의 리더십 플레이북이 완성돼요', type: '온라인', cat: '리더십', months: 2, lect: 12, rec: ['2026.11.24', '12.15'], open: '12.22', st: 'soon', dday: 7, was: 450000, now: 450000 },
  { cd: 'HLAP01992', nm: '휴넷 AX 칼리지', lt: 1, eb: 'AX 시대의 인재 육성 솔루션', tt: '휴넷<br>AX 칼리지', ds: 'AI를 아는 데서 그치지 않고 AI로 비즈니스를 키우는 힘을 기르는, 우리 기업에 꼭 맞춘 하이브리드 러닝 AX 인재 육성 과정이에요', type: '온·오프', cat: 'AX', months: 3, lect: 24, rec: ['2026.12.01', '12.21'], open: '12.28', st: 'open', was: 1500000, now: 1050000 },
];
const pmOff = p => p.was > p.now ? Math.floor((p.was - p.now) * 100 / p.was) : 0;   // 할인율은 정수로 내림
/* 홈 프리미엄 과정 카드(세로 9:16) — 홈 가로 목록 · 프리미엄 화면 목록이 같이 씀(2026-12-05) */
const pvCard = p => { const full = p.st === 'full', off = pmOff(p);
    return `<article class="pv${full ? ' full' : ''}${p.lt ? ' lt' : ''}" data-go="c/${p.cd}" aria-label="${esc(p.nm)}">
      <div class="pv-th"><img src="img/premium/${p.cd}.webp" alt="" loading="lazy" decoding="async"><div class="pv-tt" aria-hidden="true"><span>${p.eb}</span><strong>${p.tt}</strong></div>
        <span class="pv-bd"><span>${p.type}</span>${p.st === 'soon' ? `<span class="hot">마감 D-${p.dday}</span>` : ''}</span>   <!-- 2026-12-08(사용자 지정): 「정원 마감」 칩 없음 — 정원 마감은 사진 딤 · 맨 뒤 순서만. 2026-12-09(사용자 지정): 썸네일 위 칩 「마감 임박 D-N」 → 「마감 D-N」(정보 패널 모집 상태 글자는 그대로) -->
        <div class="pv-ov"><span class="pv-eb">${p.eb}</span><strong class="pv-ot">${p.tt}</strong><p class="pv-ds">${p.ds}</p></div></div>
      <div class="pv-cb"><p class="pv-mt"><b>${p.open} 개강</b><b class="ms">·</b>${p.rec[1]}까지 모집</p><div class="pv-cf"><span class="pv-mt">${p.cat}<b class="ms">·</b>${p.months}개월<b class="ms">·</b>총 ${p.lect}강</span><span class="pv-pr">${off ? `<s>${p.was.toLocaleString()}</s><em>${off}%</em>` : ''}<span>${p.now.toLocaleString()}<small>원</small></span></span></div></div></article>`; };
function premSec() {   // V5 4차: 쇼츠 비율(9:16) 세로 썸네일 가로 목록(위 큐레이션과 같은 넘김) — 제목은 썸네일 안에만, 아래엔 개강일 · 0.00까지 모집 / 분류 · 학습 기간 · 총 강수 / 할인율 · 판매가, 마우스 오버 때는 딤 위에 시리즈명 · 강의명 · 간략 소개(ds)
  const ord = [...PREM_HOME.filter(p => p.st !== 'full'), ...PREM_HOME.filter(p => p.st === 'full')];   // 모집중(마감 임박 포함) → 정원 마감 순, 같은 상태 안에서는 개강이 가까운 순(사용자 지정 2026-12-03)
  return `<section class="sec pm">${secR('프리미엄 과정', '기수제로 모집하는 휴넷 대표 종합과정', 'premium')}${rail(ord.map(pvCard))}</section>`;
}
function renderGuest() {
  view.innerHTML = `${''/* 70차: 로그인 전 홈 — '7,368개 콘텐츠로 시작하는 HU' 머리말과 세 가지 안내(스킬 · 콘텐츠 · 커리어) 칸을 없앰. 이 안내는 왼쪽 메뉴 '갤럭시' 화면에 들어갈 때 이용 안내로(gxIntro) */}${homeBase(new Set())}`;
  bindIntro(); railsSync();
}
function guestSkills() {   // 로그인 전 '요즘 많이 보는 스킬': 갈래 8개를 무작위로 골라 갈래마다 스킬 하나(새로 불러올 때마다 바뀌고, 한 번 방문하는 동안은 그대로)
  if (!S.gSk) { const rnd = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]); S.gSk = rnd(Object.keys(SK)).slice(0, 8).map(g => rnd(SK[g])[0]); }
  return S.gSk.map(skillOf).filter(Boolean);
}
function mySkills(n = 8) {   // 로그인 후: 마이커리어(없으면 기본 커리어) 스킬 중 아직 갖지 않은 것(대시보드 '가진 스킬' = 앞 3개 제외) → 모자라면 같은 갈래 커리어 스킬로
  const cs = (S.careers.length ? S.careers : ['서비스 기획자']).map(careerOf).filter(Boolean), own = S.fresh || crNew(cs[0].k) ? new Set() : new Set(cs[0].pool.slice(0, 3));
  const near = CAREERS.filter(c => !cs.includes(c) && c.tags.some(t => cs[0].tags.includes(t)));
  return [...new Set([...cs, ...near].flatMap(c => c.pool))].filter(k => !own.has(k)).slice(0, n).map(skillOf).filter(Boolean);
}
const whySub = k => `<span class="why">${esc(k)}</span> 스킬을 키워요`;   // 추천 카드 아래 회색 줄: 고른 이유
function forMeSec(used) {   // 로그인하면 생기는 나만의 구역 — 마이커리어(없으면 기본 커리어)에 맞춘 강의 8개
  const c = careerOf(S.careers[0] || '서비스 기획자'); if (!c) return '';
  const core = c.pool.slice(0, 5), list = recFor(core, 8, used);   // 커리어 핵심 스킬을 번갈아 돌며 고름
  return `<section class="sec forme"><div class="fm-box"><div class="sec-h"><div class="fm-h"><img class="fm-av" src="${AV}" alt="${NAME} 프로필"><div><h2>${NAME}님의 맞춤 커리어<span class="fm-ck"> <b>${esc(c.k)}</b>${josa(c.k, '으로', '로')}</span><span class="fm-ck-mo">로</span> 추천드려요</h2><p>${esc(c.k)}의 핵심 스킬 ${core.slice(0, 3).map(esc).join(' · ')}${josa(core[2], '을', '를')} 키우는 강의를 골랐어요</p></div></div>
    <div class="sec-r"><span class="rail-nav"><button data-rail="-1" aria-label="이전">${I.left}</button><button data-rail="1" aria-label="다음">${I.right}</button></span></div></div>${rail(list.map(r => card(r.c, { sub: whySub(r.why) })))}</div></section>`;
}
// 온보딩에서 '나중에 하기'로 커리어 없이 들어온 홈 — 맞춤 큐레이션 자리에 "커리어를 정하면 여기에 추천이 떠요" 문구 + [커리어 선택하기](빈 카드는 없음) → 온보딩 커리어 고르기(사용자 지정)
const homeLater = () => S.auth && S.later && !S.careers.length;
function laterSec() {
  return `<section class="sec forme fm-later"><div class="fm-box"><div class="sec-h"><div class="fm-h"><img class="fm-av" src="${AV}" alt="${NAME} 프로필"><div><h2>향해 갈 커리어를 정하면<br>여기에 <b>${NAME}님 맞춤 추천</b>이 바로 떠요</h2><p>필요한 스킬을 키우는 강의를 골라 이 자리에 모아 드려요</p></div></div>
    <div class="sec-r"><a class="btn ink fm-go" href="#pickcareer">커리어 선택하기</a></div></div></div></section>`;
}
function renderHome() {   // 102차: 로그인 전 홈과 같은 구역 + 내 커리어 맞춤 큐레이션 하나(맨 위). 전에 있던 Weekly Top Pick · 부족한 스킬 보완하기 · 스킬 연관성 높은 콘텐츠 · ○○ 인기 콘텐츠 구역은 뺌(비슷한 추천이 겹쳐 보이던 것)
  const used = new Set();
  view.innerHTML = `${homeLater() ? laterSec() : forMeSec(used)}${homeBase(used)}`;
  bindIntro(); railsSync();
}
/* 위즈덤스프링 썸네일(직접 그린 일러스트) — 다른 HU+ AI 썸네일처럼 16:9 · 왼쪽 큰 제목 · 오른쪽 그림(펼친 책에서 돋아나는 새싹, 떠다니는 꽃잎, 옅은 물음표 = 오늘의 질문) */
function wisdomArt() {
  const petals = [[560, 92, 18, .9], [700, 70, -24, .75], [742, 168, 40, .6], [508, 150, -10, .5], [640, 40, 12, .55], [770, 250, -30, .45]];
  return `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="위즈덤스프링 인문학 구독"><defs>
    <linearGradient id="wsBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0E2621"/><stop offset=".55" stop-color="#173F34"/><stop offset="1" stop-color="#245A49"/></linearGradient>
    <radialGradient id="wsSun" cx="78%" cy="18%" r="60%"><stop offset="0" stop-color="#FBE3B4" stop-opacity=".55"/><stop offset=".45" stop-color="#F2C98A" stop-opacity=".16"/><stop offset="1" stop-color="#F2C98A" stop-opacity="0"/></radialGradient>
    <linearGradient id="wsPage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF4E6"/><stop offset="1" stop-color="#E6D6B8"/></linearGradient>
    <linearGradient id="wsLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B7E38D"/><stop offset="1" stop-color="#3F9E5A"/></linearGradient>
    <linearGradient id="wsStem" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3F8A4F"/><stop offset="1" stop-color="#8FD07A"/></linearGradient>
    <filter id="wsSoft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter></defs>
    <rect width="800" height="450" fill="url(#wsBg)"/><rect width="800" height="450" fill="url(#wsSun)"/>
    <text x="640" y="250" text-anchor="middle" font-size="300" font-weight="800" fill="#FBE3B4" fill-opacity=".07" font-family="Pretendard Variable, Pretendard, sans-serif">?</text>
    <ellipse cx="628" cy="372" rx="190" ry="26" fill="#071612" fill-opacity=".55" filter="url(#wsSoft)"/>
    <path d="M628 352C582 332 528 328 470 338V250C528 240 582 244 628 266Z" fill="url(#wsPage)"/><path d="M628 352C674 332 728 328 786 338V250C728 240 674 244 628 266Z" fill="url(#wsPage)"/>
    <path d="M628 266V352" stroke="#C9B48E" stroke-width="2"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${490 + i * 2} ${276 + i * 14}C${530} ${266 + i * 14} ${570} ${270 + i * 14} ${612} ${288 + i * 13}" fill="none" stroke="#C9B48E" stroke-opacity=".7" stroke-width="2"/><path d="M${644} ${288 + i * 13}C${684} ${270 + i * 14} ${728} ${266 + i * 14} ${768 - i * 2} ${276 + i * 14}" fill="none" stroke="#C9B48E" stroke-opacity=".7" stroke-width="2"/>`).join('')}
    <circle cx="628" cy="170" r="70" fill="#FBE3B4" fill-opacity=".18" filter="url(#wsSoft)"/>
    <path d="M628 266C626 226 630 196 640 168" fill="none" stroke="url(#wsStem)" stroke-width="7" stroke-linecap="round"/>
    <path d="M636 196C600 196 572 176 566 146C600 142 630 160 636 196Z" fill="url(#wsLeaf)"/><path d="M636 196C612 186 592 168 572 150" fill="none" stroke="#2F7A45" stroke-opacity=".5" stroke-width="2"/>
    <path d="M640 170C664 140 700 132 726 146C708 176 672 186 640 170Z" fill="url(#wsLeaf)"/><path d="M640 170C664 160 690 152 718 148" fill="none" stroke="#2F7A45" stroke-opacity=".5" stroke-width="2"/>
    <circle cx="641" cy="160" r="9" fill="#F7B6C8"/><circle cx="641" cy="160" r="4" fill="#FBE3B4"/>
    ${petals.map(([x, y, r, o]) => `<path d="M${x} ${y}c6-10 18-10 22 0c-4 10-16 12-22 0z" fill="#F7B6C8" fill-opacity="${o}" transform="rotate(${r} ${x + 11} ${y})"/>`).join('')}
    <g font-family="Pretendard Variable, Pretendard, sans-serif">
      <text x="56" y="118" font-size="22" font-weight="600" fill="#CFE8C9" letter-spacing="-.3">AI 시대, 질문하는 힘을 기르는</text>
      <text x="52" y="196" font-size="70" font-weight="800" fill="#FFFFFF" letter-spacing="-2">위즈덤스프링</text>
      <text x="54" y="270" font-size="58" font-weight="800" fill="#FBE3B4" letter-spacing="-1.5">인문학 구독</text>
      <rect x="56" y="306" width="262" height="48" rx="24" fill="#FBE3B4"/><text x="187" y="338" text-anchor="middle" font-size="22" font-weight="700" fill="#173F34">매주 하나의 인문학 주제</text>
    </g></svg>`;
}
/* ---------- 31차: HU+ 구독서비스 = 휴넷CEO · 리더십저니 좌우 반반 ----------
   두 칸 모두 같은 틀: 로고(휴넷 육각형 마크 + 서비스 이름) · 한 줄 소개 · 서비스 메뉴 글자 링크 4개(각 페이지로) · 오늘의 콘텐츠(사진 왼쪽 · 내용 오른쪽, 글이 흐려지며 끊김). 누르면 그 서비스 사이트로 이동(궁금증만 남기는 미끼).
   특징 출처: 컨플루언스 AHS '휴넷CEO'·'리더십저니' 소개 페이지, '[정책] HU fam 멤버십 소개'(카드 등록 없이 1개월 무료 체험). 오늘의 콘텐츠는 두 서비스의 실제 아티클 화면(사용자 제공)에서 가져옴.
   2026-12-09(사용자 지정): 오늘의 콘텐츠 = 사용자가 준 두 서비스의 실제 영상 페이지 — 휴넷CEO 인사이트 클립 Y00408047 · 리더십저니 리더십 라이브러리 영상 Y00406982(제목 · 분류 · 소개 · 재생 수 · 좋아요 · 썸네일 그대로, 썸네일은 그 페이지의 img.hunet.co.kr 주소).
   영상이면(plays) 썸네일 가운데 재생 표시 + 「재생 N」, 누르면 그 영상 페이지로(새 창) */
Object.assign(I, {
  eye: ic('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 16),
  thumb: ic('<path d="M7 10v10H4V10zM7 10l4-7a2 2 0 0 1 3 2l-1 5h5.5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.3 20H7"/>', 16),
  lock: ic('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 16),
  audio: ic('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>', 16),
  vplay: ic('<path d="M7 4.8v14.4L19 12z"/>', 16),
});
const HUNET_MARK = '<svg viewBox="0 0 26 28" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="M25.55 9.783a5.37 5.37 0 0 0-2.708-4.656L15.483.909a5.45 5.45 0 0 0-5.416 0L2.708 5.127A5.37 5.37 0 0 0 0 9.783v8.434a5.37 5.37 0 0 0 2.708 4.656l7.359 4.217c1.676.96 3.74.96 5.416 0l7.359-4.217a5.37 5.37 0 0 0 2.708-4.656z"/><path fill="#131415" fill-rule="evenodd" d="M18.557 21.64h-2.554V14l-6.478 7.64H6.971V6.36h2.554v12.733l6.478-7.64h2.554zM15.928 8.858h2.525V6.36h-2.525z"/></svg>';   // 휴넷 육각형 마크 — ceo.hunet.co.kr · leadership.hunet.co.kr 머리글과 같은 모양
const PLUS = [
  { k: 'ceo', name: '휴넷CEO', tag: '경영자를 위한 구독형 싱크탱크', url: 'https://ceo.hunet.co.kr/',
    feats: [['비즈니스 리뷰', 'https://ceo.hunet.co.kr/membership/business-review'], ['인사이트 클립', 'https://ceo.hunet.co.kr/membership/insight-clip'], ['CEO 리포트', 'https://ceo.hunet.co.kr/membership/report'], ['북클럽', 'https://ceo.hunet.co.kr/membership/book-club']],
    today: { img: 'https://img.hunet.co.kr/Files/mall/imagine/261013155452619.jpg', u: 'https://ceo.hunet.co.kr/membership/insight-clip/Y00408047', eb: '인사이트 클립 · 인문', t: '니체, 무너진 가치 속에서 나만의 의미를 세우다',
      d: '급변하는 시대일수록 기존의 가치관을 돌아보고 새로운 삶의 기준을 세우는 능력이 중요해진다. 니체는 \'신은 죽었다\'라는 선언을 통해 절대적인 가치 체계의 붕괴를 이야기하며, 이를 새로운 가치를 창조할 기회로 바라보았다. 그가 강조한 건강성은 단순한 신체적 건강이 아니라 삶을 긍정하고 주체적으로 살아가는 힘을 의미한다.', plays: 477, like: 5 } },
  { k: 'lj', name: '리더십저니', tag: '팀장 전용 리더십 성장 솔루션', url: 'https://leadership.hunet.co.kr/journey/intro',
    feats: [['리더십 라이브러리', 'https://leadership.hunet.co.kr/journey/library'], ['리더스 라운지', 'https://leadership.hunet.co.kr/journey/lounge'], ['리더십 코칭', 'https://leadership.hunet.co.kr/journey/coaching?pageIndex=1'], ['리더십 북클럽', 'https://leadership.hunet.co.kr/journey/book-club']],
    today: { img: 'https://img.hunet.co.kr/Files/mall/imagine/260923062145017_6ec40d97bcc547b38bc8031f00dc31f0.jpg', u: 'https://leadership.hunet.co.kr/journey/library/video/Y00406982', eb: '리더십 라이브러리 · 관계', t: '팀원들 간의 관계가 \'팀 다이나믹\'을 만든다',
      d: '팀 분위기가 겉으로 평온하다고 해서 팀원들 사이의 관계까지 건강하다고 볼 수는 없다. 리더가 놓치기 쉬운 건 조직도에 드러나지 않는 미묘한 거리감과 영향력, 협업의 흐름이며, 이런 관계의 조합이 팀의 에너지와 성과를 좌우한다.', plays: 288, like: 10 } },
];
const plusPanel = ({ k, name, tag, url, feats, today: o }) => `<article class="hp hp-${k}">
  <header class="hp-h"><span class="hp-logo">${HUNET_MARK}</span><div><b>${name}</b><small>${tag}</small></div><a class="hp-more" href="${url}" target="_blank" rel="noopener" aria-label="${name} 서비스 소개"><span>서비스 소개</span>${I.out}</a></header>
  <nav class="hp-links" aria-label="${name} 바로 가기">${feats.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</nav>
  <a class="hp-today" href="${o.u || url}" target="_blank" rel="noopener" aria-label="${esc(o.t)} — ${name}에서 보기(새 창)">
    <div class="hp-media"><img src="${o.img}" alt="" loading="lazy" decoding="async">${o.plays ? `<span class="hp-play" aria-hidden="true">${I.vplay}</span>` : ''}${o.credit ? `<small class="hp-credit">${o.credit}</small>` : ''}</div>
    <div class="hp-c"><span class="hp-eb">${o.eb}</span><h3>${esc(o.t)}</h3><p>${esc(o.d)}</p>
      <div class="hp-meta">${o.plays ? `<span>${I.vplay}재생 ${o.plays.toLocaleString()}</span>` : `<span>${I.eye}${o.views.toLocaleString()}</span>`}<span>${I.thumb}${o.like}</span>${o.audio ? `<span class="hp-au">${I.audio}팟캐스트</span>` : ''}</div></div>
  </a>
</article>`;
const plusSec = () => `<section class="sec">${secH('HU+ 구독서비스', '오늘 올라온 콘텐츠를 미리 보고, 각 서비스에서 이어서 보세요')}<div class="plus2">${PLUS.map(plusPanel).join('')}</div></section>
  <section class="sec hm-mb" aria-labelledby="hmMbT"><div class="hm-mb-in">${''/* 2026-12-09(사용자 지정): 홈 맨 아래 멤버십 안내 — 처음 파스텔 상자 · 반짝 아이콘 · 혜택 칩 → 「더 심플하게, 배경은 쓰지 말고」(바탕 없이 제목 · 설명 · 버튼만) →
      같은 날 「UI볼 멤버십 스타일 + 배경에 갤럭시 우주 별이 지나가는 효과」 → 「스킬갤럭시 영역 참고해서 동일하게, 상단 구 형태 디자인은 제거」 = 홈 갤럭시 배너(.gx-ad-sky)와 같은 차콜 바탕 + 같은 흘러가는 별(skyRun) 위에 가운데 정렬 흰 제목 · 옅은 설명 · 흰 버튼 */}
    <canvas class="au-sky hm-sky" aria-hidden="true"></canvas>
    <h2 id="hmMbT">HU 멤버십으로 모든 스킬을 무제한으로</h2><p>멤버십 전용 콘텐츠와<br>HU+ 구독 서비스를 함께 볼 수 있어요</p>
    <a class="btn hm-mb-go" href="javascript:void 0">멤버십 가입하기</a></div></section>`;
/* 2026-12-09(사용자 지정): 홈 멤버십 안내 뒤 별 = 홈 갤럭시 배너와 같은 skyRun(흘러가는 별 + 큰 구 곡선 · 반짝임). 홈을 다시 그릴 때마다 새 캔버스가 생기므로 #view 변화를 보고 처음 보는 캔버스만 시작(화면에서 빠지면 skyRun이 스스로 멈춤) */
new MutationObserver(() => view.querySelectorAll('canvas.hm-sky:not([data-on])').forEach(cv => skyRun(cv))).observe(view, { childList: true, subtree: true });

/* ---------- 오른쪽: 콘텐츠 목록 · 상세 ---------- */
/* ---------- 31차: 콘텐츠 목록 = 인기 콘텐츠(관리자 배치) → 카테고리 · 필터 · 콘텐츠 유형 · 정렬 → 목록 ---------- */
const POP_PICKS = ['HLAP01419', 'HLSP91107', 'HLAP21002', 'HLSP88622', 'HLSP34860', 'HLAP07272', 'HLSP69003', 'HLSP76039'];   // 관리자가 순서대로 배치(운영 화면에서 바꾸는 값이라고 가정)
const FLT = {
  pay: [['free', '무료'], ['mem', '멤버십'], ['paid', '유료']],
  time: [['t1', '15분 이하', m => m <= 15], ['t2', '15~30분', m => m > 15 && m <= 30], ['t3', '30~60분', m => m > 30 && m < 60], ['t4', '1~3시간', m => m >= 60 && m <= 180], ['t5', '3시간 이상', m => m > 180]],
  price: [['p1', '3만원 이하', w => w <= 30000], ['p2', '3~5만원', w => w > 30000 && w <= 50000], ['p3', '5~10만원', w => w > 50000 && w <= 100000], ['p4', '10만원 이상', w => w > 100000]],
};
const fltNew = () => ({ type: new Set(), pay: new Set(), time: new Set(), price: new Set(), level: new Set(), fam: '', job: '', sk: new Set(), lk: false });   // lk = 관심 목록만(2026-12-09)   // 2026-12-07(사용자 지정): 평점 필터 뺌
const fltCopy = F => ({ ...F, type: new Set(F.type), pay: new Set(F.pay), time: new Set(F.time), price: new Set(F.price), level: new Set(F.level), sk: new Set(F.sk) });
S.flt = fltNew(); S.sort = '인기순';
const SORTS = ['인기순', '최신순', '가격 낮은순', '가격 높은순'];   // 2026-12-05(사용자 지정): 정책서 §5 정렬에서 평점만 뺌 — 누르면 팝오버에서 골라 바꿈
const POP_Q = ['리더십', '보고서 작성', '엑셀', '커뮤니케이션', '데이터 분석', 'AI 활용', '기획', '마케팅'];   // 인기 검색어(운영에서 바꾸는 값이라고 가정)
/* V5 4차(사용자 지정 2026-12-04, 정책서 통합검색 §4-10): 추천 검색어 — 검색창을 열고 입력이 없을 때 최근 · 인기 검색어 사이에 커리어 3 · 스킬 3 · 콘텐츠 3(앞 = 갤럭시 기호 SYM 회색, 마우스를 올리면 그 색 — 사용자 지정 2026-12-04).
   로그인 + 마이커리어 있음 = 개인화 「추천 검색어」(마이커리어와 같은 직군 커리어 · 그 커리어의 아직 없는 필요 스킬 · 그 스킬 콘텐츠),
   그 외 = 공통 디폴트 「요즘 많이 보는」(커리어 · 스킬 보유자 수, 콘텐츠 학습자 수 순). 누르면 그 이름으로 검색 + 결과 화면에서 정보 패널(콘텐츠 = 전체 탭, 스킬 · 커리어 = 각 탭) */
const crHold = c => hash(c.k) % 5000 + 800, skHold = s => hash(s.k) % 900 + 120;
function recoQ() {
  const mine = S.auth && S.careers.length ? careerOf(S.careers[0]) : null;
  let cr, sk, ct;
  if (mine) {
    const share = c => c.pool.filter(k => mine.pool.includes(k)).length;
    cr = CAREERS.filter(c => c.k !== mine.k).sort((a, b) => (b.fam === mine.fam) - (a.fam === mine.fam) || share(b) - share(a) || crHold(b) - crHold(a)).slice(0, 3);
    sk = mine.pool.slice(crNew(mine.k) ? 0 : 3).map(skillOf).filter(Boolean).slice(0, 3);   // 마이 스킬에 이미 있는 앞 3개는 빼고(새로 담은 커리어는 처음부터)
    const seen = new Set(); ct = [...sk.flatMap(s => skillContents(s.k, 4)), ...match(mine.pool, 8)].filter(c => !/안전|보건|법정|필수|성희롱|장애인|괴롭힘/.test(c.title || c.name) && !seen.has(c.cd) && seen.add(c.cd)).slice(0, 3);   // 법정 · 필수 교육은 빼고
  } else {
    cr = CAREERS.slice().sort((a, b) => crHold(b) - crHold(a)).slice(0, 3);
    sk = SKILLS_BASE.slice().sort((a, b) => skHold(b) - skHold(a)).slice(0, 3);
    ct = POOL.filter(c => !/안전|보건|법정|필수|성희롱|장애인|괴롭힘/.test(c.name)).sort((a, b) => a.h - b.h).slice(0, 3);   // 학습자 수 대신 예시 값(휴넷 강의 · 법정 · 필수 교육 뺌)
  }
  return { mine, items: [...cr.map(c => ({ q: c.k, k: 'careers/' + encodeURIComponent(c.k), t: '커리어', d: 'career' })), ...sk.map(s => ({ q: s.k, k: 'skills/' + encodeURIComponent(s.k), t: '스킬', d: 'skill' })), ...ct.map(c => ({ q: c.name || c.title, k: 'c/' + c.cd, t: '전체', d: 'content' }))] };
}
S.recent = (() => { try { const v = JSON.parse(localStorage.getItem('hu-v5-recent')); if (Array.isArray(v)) return v; } catch (e) {} return ['리더십', '보고서 작성']; })();
const SKSET = new Map();
function jobSet(job, sk) {   // 직무만 고르면 그 직무 스킬 전체, 스킬을 고르면 고른 스킬에 맞는 강의(skillRank)
  const ks = sk.size ? [...sk] : careerOf(job).pool, key = ks.join('|');
  if (!SKSET.has(key)) SKSET.set(key, new Set(ks.flatMap(k => skillRank(k).map(x => x.cd))));
  return SKSET.get(key);
}
function fltPass(x, F = S.flt) {
  const f = info(x.cd), won = f.pr.t === 'paid' ? f.pr.now : 0;
  return (!F.type.size || F.type.has(f.type)) && (!F.pay.size || F.pay.has(f.pr.t)) && (!F.level.size || F.level.has(f.level))
    && (!F.time.size || FLT.time.some(([k, , ok]) => F.time.has(k) && ok(f.mins))) && (!F.price.size || FLT.price.some(([k, , ok]) => F.price.has(k) && ok(won)))
    && ((!F.job && !F.sk.size) || jobSet(F.job, F.sk).has(x.cd))   // 2026-12-05: 직무 없이 스킬만 골라도 걸림
    && (!F.lk || !S.auth || S.saved.has(x.cd));   // 2026-12-09: 관심 목록만 = 핀으로 담은 콘텐츠만(로그인 회원)
}
const fltCount = F => F.type.size + F.pay.size + F.time.size + F.price.size + F.level.size + (F.job ? 1 : 0) + F.sk.size + (F.lk && S.auth ? 1 : 0);   // 필터 버튼 숫자(유형 포함)
const baseList = (C = S) => { const q = C.lq.trim(); return ALL.filter(c => (C.cat === '전체' || c.cat === C.cat) && (C.cat2 === '전체' || c.sub === C.cat2) && (!q || c.name.includes(q))); };   // C = 찾기 화면 임시 값(DC)도 받음
const typeLabel = () => { const t = [...S.flt.type]; return !t.length ? '콘텐츠 유형' : t.length === 1 ? t[0] : `${t[0]} 외 ${t.length - 1}`; };
/* V5 4차(추가 제안): 이번 주 인기 콘텐츠 닫기 — X = 이번 방문 동안 숨김(새로 고치면 다시), 오늘 하루 안 보기 = 오늘 날짜를 기억해 오늘은 숨김(내일 다시) */
const POP_OFF_K = 'hu-v5-pop-off', dayKey = () => new Date().toLocaleDateString('sv');
const popOff = () => { if (S.popOff) return true; try { return localStorage.getItem(POP_OFF_K) === dayKey(); } catch (e) { return false; } };
function popClose(day) {
  S.popOff = true; if (day) { try { localStorage.setItem(POP_OFF_K, dayKey()); } catch (e) {} }
  const sec = view.querySelector('.sec.pop'); if (!sec) return;
  if (PK && PK.sec === sec) closePeek(sec);
  const cs = getComputedStyle(sec); sec.style.overflow = 'hidden'; sec.style.pointerEvents = 'none';
  sec.animate([{ height: sec.offsetHeight + 'px', opacity: 1, marginBottom: cs.marginBottom, paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom }, { height: '0px', opacity: 0, marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => { sec.remove(); lheadSync(); };
  if (day) toast('인기 콘텐츠는 내일 다시 보여 드릴게요');
}
function renderContents() {
  S.lq = '';   // 2026-12-09(사용자 지정 「콘텐츠 목록에서 검색 제거」): 목록 안 검색(「이 목록에서 검색」) 칸 없앰 — 정책서 §4-1 「목록 안 검색은 제공하지 않는다」와 같아짐. 검색은 위쪽 통합검색으로
  const pop = courses(...POP_PICKS);
  view.innerHTML = `${''/* 2026-12-09(사용자 지정): 맨 위 제목 「N개 콘텐츠」 → 카테고리 · 필터 줄(.lhead) 맨 앞(.lh-n) — PC = 카테고리 앞(붙으면 감춤), 모바일 = 필터 · 정렬 버튼 왼쪽 */}
    ${popOff() ? '' : `<section class="sec forme pop"><div class="fm-box"><div class="sec-h"><div class="fm-h"><div><h2>이번 주 <b>인기 콘텐츠</b></h2><p>HU가 직접 고른 이번 주 가장 많이 보는 콘텐츠예요</p></div></div>
      <div class="sec-r"><span class="rail-nav"><button data-rail="-1" aria-label="이전">${I.left}</button><button data-rail="1" aria-label="다음">${I.right}</button></span><span class="pop-x"><button type="button" class="pop-day" data-popday>오늘 하루 안 보기</button><button type="button" class="pop-cls" data-popx aria-label="닫기" title="닫기">${I.x}</button></span></div></div>
      ${rail(pop.map((c, i) => card(c, { rank: i + 1, sub: esc(c.cat2) })))}</div></section>`}
    <section class="sec list"><div class="lhead" id="lhead"><h1 class="lh-n" aria-live="polite"><span class="mh-cat" id="cntC"></span><span class="lh-c"><b id="cntN"></b> 콘텐츠</span></h1><button type="button" class="fnd-btn" data-fndopen aria-label="필터" title="필터">${I.filter}<em hidden></em></button><div class="fnd-so" id="fndSo"></div><div class="bar-f">${pills(CATS, S.cat, 'data-cat')}<div class="pills flt-bar" id="fltBar"></div></div><div class="cat2" id="cat2" hidden></div></div><div class="flt-on" id="fltOn"></div>
    <div id="clist"></div></section>`;
  view.querySelectorAll('[data-cat]').forEach(a => a.onclick = () => { const ch = S.cat !== a.dataset.cat; S.cat = a.dataset.cat; if (ch) S.cat2 = '전체'; S.shown = 24; view.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('on', b === a)); if (ch) cat2Part(true); listPart(); barTop(); });
  view.querySelector('[data-popday]')?.addEventListener('click', () => popClose(true));
  view.querySelector('[data-popx]')?.addEventListener('click', () => popClose(false));
  view.querySelector('[data-fndopen]').onclick = openFinder;   // 모바일: 카테고리 · 필터 줄 대신 찾기 버튼 하나
  railsSync(); cat2Part(); listPart(); lheadSync();
  if (S.fndOpen) { S.fndOpen = false; openFinder(); }   // 아래 메뉴 「찾기」로 들어왔으면 바로 찾기 화면
}
/* 45차: 콘텐츠 목록을 내리면 카테고리 · 2뎁스 · 필터 줄(.lhead)이 위에 붙어 따라옴(sticky). 붙은 동안은 흐린 반투명 바탕 + 옅은 그림자로 떠 있게(.stuck) */
function lheadSync() {
  const h = document.getElementById('lhead');
  /* 2026-12-09(사용자 지정 — 모바일): 위쪽 바 가운데 떠 있는 카테고리(#tcat) = 화면의 카테고리 · 수 줄(.lhead)이 위쪽 바 아래로 지나간 뒤에만(.tcat-on).
     양옆 햄버거 · 검색은 전처럼 내리자마자 — 이번 주 인기 콘텐츠가 있으면 가운데가 한참 늦게, 닫았으면 거의 바로 나옴 */
  /* 2026-12-09(사용자 지정 — 모바일): 통합검색 결과(#search)도 같게 — 가운데 = 「‘검색어’ 검색 결과」 제목, 화면의 제목(h1)이 위쪽 바 아래로 지나간 뒤에만 */
  const hh = h || (current[0] === 'search' ? view.querySelector('.srpg>h1') : null);
  document.body.classList.toggle('tcat-on', !!hh && vp() === 'mo' && hh.getBoundingClientRect().bottom <= (document.getElementById('top')?.offsetHeight || 56));
  if (!h) return;
  const mo = vp() === 'mo', top = parseFloat(getComputedStyle(h).top) || 0, base = mo ? 0 : mainEl.getBoundingClientRect().top + (parseFloat(getComputedStyle(mainEl).paddingTop) || 0);   // sticky 기준은 main 안쪽 여백 안쪽
  h.classList.toggle('stuck', (mo ? scrollY : mainEl.scrollTop) > 0 && h.getBoundingClientRect().top - base <= top + .5);
}
mainEl.addEventListener('scroll', lheadSync, { passive: true }); addEventListener('scroll', lheadSync, { passive: true }); addEventListener('resize', lheadSync); addEventListener('hashchange', () => setTimeout(lheadSync, 0));
function barTop() {   // 33차: 분류·필터를 고르면 메뉴 줄이 보이는 영역 맨 위로 오게(데스크톱은 main이, 모바일은 창이 스크롤된다)
  const b = view.querySelector('.sec.list'), m = document.getElementById('main'); if (!b) return;   // 45차: 메뉴 줄이 따라붙으므로 목록 칸(.sec.list)의 맨 위를 기준으로
  if (m.scrollHeight > m.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(m).overflowY)) m.scrollTo({ top: m.scrollTop + b.getBoundingClientRect().top - m.getBoundingClientRect().top - 16, behavior: 'smooth' });
  else window.scrollTo({ top: scrollY + b.getBoundingClientRect().top - document.getElementById('top').offsetHeight - 12, behavior: 'smooth' });
}
function cat2Part(fresh) {   // 33차: 1뎁스를 고르면 그 아래 세부 분류(2뎁스)가 열린다 — 하나만 고름, 기본은 '전체'. 숫자 = 그 분류의 콘텐츠 수
  const el = document.getElementById('cat2'), m = SUBS[S.cat]; if (!el) return;
  if (!m) { el.hidden = true; el.innerHTML = ''; return; }
  const items = ['전체', ...m.o.filter(t => SUBN[`${S.cat}>${t}`])];
  el.innerHTML = `<div class="cat2-in" role="group" aria-label="${esc(S.cat)} 세부 분류">${items.map(t => { const on = t === S.cat2, n = t === '전체' ? SUBN[S.cat] : SUBN[`${S.cat}>${t}`];
    return `<button class="c2 ${on ? 'on' : ''}" data-c2="${esc(t)}" aria-pressed="${on}">${PT(esc(t))}<small>${n.toLocaleString()}</small></button>`; }).join('')}</div>`;
  el.hidden = false;
  if (fresh) { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); }
  el.querySelectorAll('[data-c2]').forEach(b => b.onclick = () => { S.cat2 = b.dataset.c2; S.shown = 24;
    el.querySelectorAll('[data-c2]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); listPart(); barTop(); });
}
/* 2026-12-09(추가 제안 · 사용자 지정): 콘텐츠 목록 「관심 목록만」 — 핀으로 담은 콘텐츠(S.saved)만 보기. 처음에는 목록 위 버튼(PC 필터 줄 맨 오른쪽 · 모바일 필터 · 정렬 옆)이었다가,
   같은 날 사용자 지정으로 바깥 버튼은 없애고 필터 창(PC 상세 필터 · 모바일 필터 화면) 맨 마지막 줄 「관심 목록」으로 옮김 — 값 = S.flt.lk, 다른 필터와 함께 걸림(AND) · 필터 버튼 숫자에 1 · 로그인 회원만 줄이 보임.
   켠 채로 정보 패널에서 핀을 빼면 카드는 목록에 그대로 두고(바로 다시 담을 수 있게) 다음에 목록을 다시 그릴 때 빠짐 */
const lkOn = () => S.auth && !!S.flt.lk;
function fltBar() {   // 필터 버튼 | 콘텐츠 유형(바로 여러 개 선택) · 정렬
  const n = fltCount(S.flt), el = document.getElementById('fltBar'); if (!el) return;
  const cnt = {}; baseList().forEach(x => cnt[x.type] = (cnt[x.type] || 0) + 1);
  el.innerHTML = `<button class="pill sm flt-btn ${n ? 'on' : ''}" data-fopen>${I.filter}필터${n ? `<em>${n}</em>` : ''}</button>
    <div class="tdd"><button class="pill sm ${S.flt.type.size ? 'on' : ''}" data-tdd aria-haspopup="true" aria-expanded="${!!S.tdd}">${typeLabel()} ${I.down}</button>
      <div class="tdd-m" ${S.tdd ? '' : 'hidden'} role="menu">${['전체', ...TYPES].map(t => { const on = t === '전체' ? !S.flt.type.size : S.flt.type.has(t); return `<button class="tdd-i ${on ? 'on' : ''}" data-ty="${t}" role="menuitemcheckbox" aria-checked="${on}"><span>${t}${t === '전체' ? '' : `<small>${(cnt[t] || 0).toLocaleString()}</small>`}</span><i class="tck">${I.check}</i></button>`; }).join('')}</div></div>
    <div class="tdd sdd"><button class="pill sm" data-sdd aria-haspopup="true" aria-expanded="${!!S.sdd}" aria-label="정렬: ${S.sort}">${I_SORT}<span>${S.sort}</span></button>
      <div class="tdd-m sdd-m" ${S.sdd ? '' : 'hidden'} role="menu">${SORTS.map(t => `<button class="tdd-i sdd-i ${S.sort === t ? 'on' : ''}" data-so="${t}" role="menuitemradio" aria-checked="${S.sort === t}"><span>${t}</span>${S.sort === t ? `<i class="sck">${I.check}</i>` : ''}</button>`).join('')}</div></div>`;
  el.querySelector('[data-fopen]').onclick = () => { S.tdd = false; openFilter(); };
  el.querySelector('[data-tdd]').onclick = e => { e.stopPropagation(); S.sdd = false; S.tdd = !S.tdd; fltBar(); };
  el.querySelectorAll('[data-ty]').forEach(b => b.onclick = e => { e.stopPropagation(); const t = b.dataset.ty, T = S.flt.type;
    if (t === '전체') T.clear(); else { T.has(t) ? T.delete(t) : T.add(t); if (T.size === TYPES.length) T.clear(); }
    S.shown = 24; listPart(); });
  el.querySelector('[data-sdd]').onclick = e => { e.stopPropagation(); S.tdd = false; S.sdd = !S.sdd; fltBar(); };
  el.querySelectorAll('[data-so]').forEach(b => b.onclick = e => { e.stopPropagation(); S.sort = b.dataset.so; S.sdd = false; S.shown = 24; listPart(); });
}
function fltOn() {   // 적용한 필터를 칩으로 — 누르면 하나씩 뺀다
  const F = S.flt, el = document.getElementById('fltOn'); if (!el) return;
  el.innerHTML = ''; return;   // 2026-12-05(사용자 지정): 목록 위 활성 칩 줄은 두지 않음 — 걸린 조건은 필터 창 안에서만, 필터 버튼에 개수 숫자
  const lab = (arr, k) => arr.find(a => a[0] === k)[1], chips = [
    ...[...F.type].map(v => ['type', v, v]), ...[...F.pay].map(v => ['pay', v, lab(FLT.pay, v)]), ...[...F.time].map(v => ['time', v, lab(FLT.time, v)]),
    ...[...F.price].map(v => ['price', v, lab(FLT.price, v)]), ...[...F.level].map(v => ['level', v, v]),
    ...(F.job ? [['job', F.job, F.job]] : []), ...[...F.sk].map(v => ['sk', v, v])];
  el.innerHTML = chips.length ? `${chips.map(([g, v, t]) => `<button class="fon" data-off="${g}" data-v="${esc(v)}">${esc(t)}${I.x}</button>`).join('')}<button class="fon-reset" data-offall>${I.reset}초기화</button>` : '';
  el.querySelectorAll('[data-off]').forEach(b => b.onclick = () => { const g = b.dataset.off, v = b.dataset.v;
    if (g === 'job') { F.job = ''; F.fam = ''; } else F[g].delete(v); S.shown = 24; listPart(); });
  const all = el.querySelector('[data-offall]'); if (all) all.onclick = () => { S.flt = fltNew(); S.shown = 24; listPart(); };
}
function listPart() {
  const list = baseList().filter(x => fltPass(x));   // 「관심 목록만」(S.flt.lk)도 fltPass 안에서
  const pk = x => { const f = info(x.cd); return f.type === '시리즈' || f.pr.t === 'mem' ? null : f.pr.t === 'free' ? 0 : f.pr.now; }, pop = (a, b) => info(b.cd).users - info(a.cd).users;   // 가격순: 무료 = 0원, 가격이 안 보이는 멤버십 전용 · 시리즈는 낮은순 · 높은순 모두 맨 뒤(그 안은 인기순)
  const by = S.sort === '가격 낮은순' ? (a, b) => { const x = pk(a), y = pk(b); return (x === null) - (y === null) || (x ?? 0) - (y ?? 0) || pop(a, b); } : S.sort === '가격 높은순' ? (a, b) => { const x = pk(a), y = pk(b); return (x === null) - (y === null) || (y ?? 0) - (x ?? 0) || pop(a, b); } : S.sort === '최신순' ? (a, b) => b.cd.localeCompare(a.cd) : (a, b) => (a.cat2 === '필수교육') - (b.cat2 === '필수교육') || info(b.cd).users - info(a.cd).users;   // 인기순: 법정 필수교육은 뒤로
  list.sort(by);
  /* 2026-12-05(사용자 지정): 예시 데이터는 과정이 대부분이라, 인기순 · 유형 필터 없음일 때는 유형을 섞어 보여 줌(과정 · 영상 · 과정 · 아티클 · 과정 · 카드뉴스 · 과정 · 시리즈 …, 같은 유형 안에서는 인기순) — 유형마다 카드 모양 확인용 */
  if (S.sort === '인기순' && !S.flt.type.size) { const Q = {}; list.forEach(x => (Q[info(x.cd).type] = Q[info(x.cd).type] || []).push(x)); const P = ['과정', '영상', '과정', '아티클', '과정', '카드뉴스', '과정', '시리즈'], out = []; let k = 0;
    while (out.length < list.length) { const t = P[k++ % P.length], q = Q[t]; if (q && q.length) out.push(q.shift()); else { const any = P.map(p => Q[p]).find(q2 => q2 && q2.length) || Object.values(Q).find(q2 => q2.length); if (!any) break; out.push(any.shift()); } }
    list.splice(0, list.length, ...out); }
  document.getElementById('cntN').innerHTML = `<span class="num">${list.length.toLocaleString()}</span>개`;   // 2026-12-09(사용자 지정): 결과 수 숫자 = HDS 숫자 글꼴(SUIT)
  const tf = document.getElementById('tcatF'); if (tf) tf.hidden = false;   // 2026-12-09(사용자 지정): 떠 있는 카테고리 알약 안 필터 = 콘텐츠 목록에서만(검색 결과 제목일 때는 없음)
  const tc = document.getElementById('tcat'); if (tc) tc.innerHTML = `<span>${esc(S.cat)}</span>${S.cat !== '전체' && S.cat2 !== '전체' ? `<i aria-hidden="true">${I.right}</i><span>${esc(S.cat2)}</span>` : ''}`;   // 2026-12-09(사용자 지정): 모바일 위쪽 바가 올라가 햄버거 · 검색이 떠 있을 때 가운데 = 지금 카테고리(같은 높이 44 · 같은 유리 모양)
  const cc = document.getElementById('cntC'); if (cc) { cc.innerHTML = S.cat !== '전체' ? `<span>${esc(S.cat)}</span>${S.cat2 !== '전체' ? `<i class="mh-sep" aria-hidden="true">${I.right}</i><span>${esc(S.cat2)}</span>` : ''}` : ''; cc.parentElement.classList.toggle('has-cat', S.cat !== '전체'); }   // 2026-12-07(모바일): 고른 카테고리 이름 = 제목(1뎁스 › 2뎁스, 개수는 그 아래 작게)
  fltBar(); fltOn(); fndBtnSync(); fndSo();
  document.getElementById('clist').innerHTML = list.length ? `<div class="cards">${list.slice(0, S.shown).map(x => card(course(x.cd))).join('')}</div>${list.length > S.shown ? `<div class="more"><button class="btn line" id="more">더보기 <span class="num">${S.shown} / ${list.length.toLocaleString()}</span></button></div>` : ''}`
    : lkOn() && !S.saved.size ? `<div class="nores" role="status"><span class="nores-ic">${I.heart}</span><b>관심 목록에 담은 콘텐츠가 없어요</b><p>정보 패널의 핀을 누르면 여기에 모여요</p></div>` : NORES();
  const m = document.getElementById('more'); if (m) m.onclick = () => { S.shown += 24; listPart(); };
  lheadSync();   // 목록 길이가 바뀌면 따라붙는 줄 상태도 다시
}
document.addEventListener('click', e => { if ((S.tdd || S.sdd) && !e.target.closest('.tdd')) { S.tdd = false; S.sdd = false; fltBar(); } });

/* 상세 필터 — 고르는 동안은 임시 값(D)에 담고 'N개 콘텐츠 보기'로 적용. 직군 → 직무 → 그 직무 스킬(여러 개)을 차례로 연다(스킬 검색 대신)
   33차: 창(.flt)은 열 때 한 번만 만들고, 고를 때마다 본문(.flt-b)과 적용 버튼 글자만 바꾼다 — 전에는 창을 통째로 다시 만들어 열림 효과가 매번 되풀이돼 화면이 튀었다.
   모양: 둥근 알약 버튼·체크박스 없이 글자만 있는 칸(1뎁스 메뉴와 같은 톤) — 고르면 회색 면 + 오른쪽 X(다시 누르면 해제). 칸 너비가 고정이라 X가 붙어도 옆 칸이 밀리지 않음 */
let D = null;
function openFilter() {
  D = fltCopy(S.flt); if (!D.fam && D.job) D.fam = careerOf(D.job).fam;
  const o = document.createElement('div'); o.id = 'fltOv'; o.className = 'flt-ov';
  o.innerHTML = `<div class="flt" role="dialog" aria-modal="true" aria-label="상세 필터">
    <header class="flt-h"><b>상세 필터</b><button class="flt-x" data-fclose aria-label="닫기">${I.x}</button></header>
    <div class="flt-b"></div>
    <footer class="flt-f"><button class="flt-reset" data-freset>${I.reset}초기화</button><button class="btn ink" data-fapply></button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  o.onclick = e => { if (e.target === o) closeFilter(); };
  o.querySelector('[data-fclose]').onclick = closeFilter;
  o.querySelector('[data-freset]').onclick = () => { D = fltNew(); drawFilter(); };
  o.querySelector('[data-fapply]').onclick = () => { S.flt = D; S.shown = 24; closeFilter(); listPart(); barTop(); };
  o.querySelector('.flt-b').onclick = e => { const t = e.target.closest('button'); if (t && fltPick(t)) drawFilter(); };   // 본문 안 선택은 한 곳에서 받는다(다시 그려도 그대로) — 찾기 화면과 같은 처리(fltPick)
  drawFilter(); document.addEventListener('keydown', fltKey);
}
function closeFilter() { const o = document.getElementById('fltOv'); if (o) o.remove(); D = null; document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', fltKey); }
const fltKey = e => { if (e.key === 'Escape') closeFilter(); };
function fltPick(t) {   // 상세 필터 · 찾기 화면 본문 안 선택 → 임시 값 D에 반영(반영했으면 true)
  const d = t.dataset;
  if (d.g) { const g = D[d.g]; g.has(d.v) ? g.delete(d.v) : g.add(d.v); }
  else if (d.fam) { D.fam = D.fam === d.fam ? '' : d.fam; D.job = ''; }
  else if (d.job) { D.job = D.job === d.job ? '' : d.job; }   // 2026-12-05: 스킬은 직무와 따로 고르는 축 — 직무를 바꿔도 고른 스킬은 남음
  else if (d.sk) { D.sk.has(d.sk) ? D.sk.delete(d.sk) : D.sk.add(d.sk); }   // 고른 스킬 칩(✕) = 빼기
  else if ('lk' in d) { D.lk = !D.lk; }
  else if ('mine' in d) { const m = S.careers[0] || '서비스 기획자'; D.job = m; D.fam = careerOf(m).fam; }
  else return false;
  return true;
}
/* 상세 필터 줄 만들기(2026-12-07: 모바일 찾기 화면과 같이 쓰려고 drawFilter 밖으로 뺌 — 모양 · 동작은 그대로) */
const fOpt = (data, t, on) => `<button type="button" class="fo ${on ? 'on' : ''}" ${data} aria-pressed="${on}"${on ? ' title="누르면 해제"' : ''}><span>${t}</span>${on ? `<i class="fo-x" aria-hidden="true">${I.x}</i>` : ''}</button>`;
const fMulti = (g, opts) => opts.map(([v, t]) => fOpt(`data-g="${g}" data-v="${esc(v)}"`, esc(t), D[g].has(v))).join('');
const fRow = (lab, body, sub = '') => `<div class="ft-r"><div class="ft-l">${lab}${sub ? `<small>${sub}</small>` : ''}</div><div class="ft-o">${body}</div></div>`;
const fltTypeRow = () => fRow('콘텐츠 유형', fMulti('type', TYPES.map(t => [t, t])));   // 2026-12-05(사용자 지정): 맨 위 = 콘텐츠 유형 — 필터바 '콘텐츠 유형' 드롭다운과 같은 값(S.flt.type)
function fltRows(noType) {   // noType = 찾기 화면(콘텐츠 유형 줄을 카테고리 아래에 따로 둠)
  const famCareers = D.fam ? CAREERS.filter(c => c.fam === D.fam) : [];
  const mine = S.auth && (S.careers[0] || '서비스 기획자');
  return (noType ? '' : fltTypeRow())
    + fRow('결제', fMulti('pay', FLT.pay))
    + fRow('학습시간', fMulti('time', FLT.time))
    + fRow('가격대', fMulti('price', FLT.price))
    + fRow('난이도', fMulti('level', LEVELS.map(l => [l, l])))
    + fRow('직군 · 직무', `<div class="ft-w ft-fj">${FAMS.map(f => fOpt(`data-fam="${esc(f)}"`, CI('', 16) + `<em>${esc(f)}</em>`, D.fam === f)).join('')}</div>${D.fam ? `<div class="ft-job"><p class="ft-jh"><b>${esc(D.fam)}</b>${I.right}<span>직무</span></p><div class="ft-w ft-fj">${famCareers.map(c => fOpt(`data-job="${esc(c.k)}"`, CI('', 16) + `<em>${esc(c.k)}</em>`, D.job === c.k)).join('')}</div></div>` : ''}`, mine && D.job !== mine ? `<button type="button" class="flt-mine" data-mine>마이커리어</button>` : '')   // 2026-12-06(사용자 지정): 버튼 이름 '마이커리어로 채우기' → '마이커리어' · 2026-12-05: 직무 = 고른 직군 아래 옅은 상자(머리 '직군 › 직무') — 위계가 보이게
    + fRow('스킬', `<div id="fltSkO">${fltSkOpts()}</div>`)
    + (S.auth ? fRow('관심 목록', fOpt('data-lk', `<i class="fo-ic" aria-hidden="true">${I.heart}</i>관심 목록만 보기<small class="num">${S.saved.size.toLocaleString()}</small>`, !!D.lk)) : '');   // 2026-12-09(사용자 지정): 맨 마지막 = 관심 목록만(핀으로 담은 콘텐츠) — 숫자 = 담은 수 · 앞에 관심 아이콘(나의 학습 관심 버튼과 같은 것, 2026-12-09 사용자 지정)   // 2026-12-07(사용자 지정): 평점 줄 뺌 · 2026-12-05: 축 이름 아래 보조 글('하나만' · '판매가 · 무료 제외') 없앰(사용자 지정)
}
function drawFilter() {   // 2026-12-05(사용자 지정 — 스타일 A안 · 표 형태): 왼쪽 축 이름 열 + 오른쪽 옵션 줄. 옵션 = 고스트 버튼 16px(평소 테두리 · 면 없음, 오버 = 옅은 면, 고르면 면 + 굵게 + 그때만 ✕). 아래 '고른 조건' 줄은 두지 않음. 맨 위 콘텐츠 유형(필터바 드롭다운과 같은 값)
  const o = document.getElementById('fltOv'); if (!o) return;
  const b = o.querySelector('.flt-b'), y = b.scrollTop;
  b.style.paddingBottom = ''; b._skAdd = 0;
  b.innerHTML = fltRows();
  b.scrollTop = y;
  fltSkBind(); fltNSync();
}
function fltNSync() {   // 아래 버튼 개수 = 지금 고른 조건에 맞는 콘텐츠 수(상세 필터 창 · 모바일 찾기 화면)
  const o = document.getElementById('fltOv'), f = document.getElementById('fnd');
  if (o && D) { const n = baseList().filter(x => fltPass(x, D)).length, ap = o.querySelector('[data-fapply]'); ap.disabled = !n; ap.textContent = n ? `${n.toLocaleString()}개 콘텐츠 보기` : '맞는 콘텐츠가 없어요'; }
  if (f && D && DC) { const n = baseList(DC).filter(x => fltPass(x, D)).length, ap = f.querySelector('[data-fndapply]'); ap.disabled = !n; ap.innerHTML = n ? `적용하기<small class="num">${n.toLocaleString()}개</small>` : '맞는 콘텐츠가 없어요'; }
}
/* 2026-12-07(사용자 지정 — 모바일): 콘텐츠 「찾기」 = 전체 화면(모달 · 팝오버 아님 — 어두운 막 없이 화면에 꽉 차게, 오른쪽 위 X로 닫음).
   목록 위 카테고리 · 필터 · 콘텐츠 유형 · 정렬 줄은 모바일에서 빼고(내리면 위에 붙어 목록을 많이 가렸음) 여기 한 화면에 모음 — 검색어 · 카테고리(1 · 2뎁스) · 콘텐츠 유형 · 정렬 · 상세 필터.
   고르는 동안은 임시 값(D · DC)에 담고 「적용하기」로 목록에 반영 → 목록 맨 위로. 아래 메뉴 「찾기」 · 목록 위 찾기 버튼으로 열림. 태블릿 · PC는 그대로(상세 필터 창) */
let DC = null;
function fndGo() { if (current[0] === 'contents') openFinder(); else { S.fndOpen = true; go('contents'); } }
const fndN = () => fltCount(S.flt);   // 필터 버튼 숫자 = 걸린 필터 수(유형 포함 · 정렬 빼고) — 2026-12-07: 카테고리 · 검색은 필터에서 뺌(카테고리 = 햄버거 메뉴)
/* 2026-12-07(사용자 지정 — 모바일 콘텐츠 목록): 필터 버튼 오른쪽 정렬 버튼(필터와 같은 40 아이콘 버튼) — 누르면 아래로 정렬 목록(인기순 · 최신순 · 가격 낮은순 · 가격 높은순), 고른 것 = 체크 */
/* 2026-12-07(사용자 지정 — B안): 정렬 버튼 = 앞에 정렬 아이콘 + 고른 정렬(뒤 ▾ 없음) — 콘텐츠 목록 · 프리미엄 · (옛) 나의 학습 목록. 모바일 콘텐츠 = 아이콘만 그대로 */
const I_SORT = ic('<path d="M8 4v16M4.5 16.5 8 20l3.5-3.5M16 20V4M12.5 7.5 16 4l3.5 3.5"/>', 20);
function fndSo() { const el = document.getElementById('fndSo'); if (!el) return;
  el.innerHTML = `<button type="button" class="fnd-btn fnd-sob" data-msdd aria-haspopup="true" aria-expanded="${!!S.msdd}" aria-label="정렬: ${S.sort}" title="정렬">${I_SORT}</button><div class="tdd-m sdd-m" ${S.msdd ? '' : 'hidden'} role="menu" aria-label="정렬">${SORTS.map(t => `<button type="button" class="tdd-i sdd-i ${S.sort === t ? 'on' : ''}" data-mso="${t}" role="menuitemradio" aria-checked="${S.sort === t}"><span>${t}</span>${S.sort === t ? `<i class="sck">${I.check}</i>` : ''}</button>`).join('')}</div>`;
  el.querySelector('[data-msdd]').onclick = e => { e.stopPropagation(); S.msdd = !S.msdd; fndSo(); };
  el.querySelectorAll('[data-mso]').forEach(b => b.onclick = e => { e.stopPropagation(); S.sort = b.dataset.mso; S.msdd = false; S.shown = 24; listPart(); document.querySelector('[data-msdd]')?.focus(); });
}
document.addEventListener('click', e => { if (S.msdd && !e.target.closest('#fndSo')) { S.msdd = false; fndSo(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.msdd) { S.msdd = false; fndSo(); document.querySelector('[data-msdd]')?.focus(); } });
function fndBtnSync() { const n = fndN(); document.querySelectorAll('[data-fndopen],#tcatF').forEach(b => { const em = b.querySelector('em'); em.hidden = !n; em.textContent = n; b.classList.toggle('on', !!n); }); }   // 2026-12-09: 떠 있는 카테고리 알약 안 필터(#tcatF)도 같은 수
function openFinder() {
  if (vp() !== 'mo') return openFilter();
  closeFinder();
  D = fltCopy(S.flt); if (!D.fam && D.job) D.fam = careerOf(D.job).fam;
  DC = { cat: S.cat, cat2: S.cat2, sort: S.sort, lq: S.lq };
  const o = document.createElement('div'); o.id = 'fnd'; o.className = 'fnd'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'fndT');
  o.innerHTML = `<header class="fnd-h"><b id="fndT">필터</b><button type="button" class="flt-x" data-fndx aria-label="닫기">${I.x}</button></header>
    <div class="fnd-b"><div class="fnd-rows"></div></div>
    <footer class="fnd-f"><button type="button" class="flt-reset" data-fndreset>${I.reset}초기화</button><button type="button" class="btn ink" data-fndapply></button></footer>`;
  document.body.appendChild(o); document.body.classList.add('fnd-lock'); vvFit(o);
  o.querySelector('[data-fndx]').onclick = closeFinder;
  o.querySelector('[data-fndreset]').onclick = () => { D = fltNew(); DC.sort = SORTS[0]; drawFinder(); };   // 초기화 = 필터 · 정렬만(카테고리 · 목록 검색은 그대로)
  o.querySelector('[data-fndapply]').onclick = applyFinder;
  o.querySelector('.fnd-rows').onclick = e => { const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.fcat) { if (DC.cat !== d.fcat) { DC.cat = d.fcat; DC.cat2 = '전체'; } }
    else if (d.fc2) DC.cat2 = d.fc2;
    else if (d.fso) DC.sort = d.fso;
    else if (!fltPick(t)) return;
    drawFinder(); };
  drawFinder(); document.addEventListener('keydown', fndKey);
}
/* 2026-12-09(사용자 지정): 모바일 키보드 방어 — 화면 전체 창(콘텐츠 필터)에서 입력칸을 누르면 키보드가 올라오며 보이는 영역이 줄고 밀려, 맨 아래 스킬 입력칸이 화면 밖으로 사라지던 것.
   키보드가 올라와 있는 동안 창을 보이는 영역(visualViewport)에 맞춰 줄이고(위치 · 높이), 아래 버튼 줄은 숨기고(.kb), 포커스된 입력칸을 스크롤 칸 안 보이는 곳으로 올림(스킬 칸 = 결과 목록 자리까지 room()) */
function vvFit(o) {
  const vv = window.visualViewport; if (!vv || !o) return;
  const fit = () => {
    if (!o.isConnected) { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); return; }
    const kb = innerHeight - vv.height > 120;   // 키보드(또는 그만큼 가리는 것)가 올라옴
    if (kb) { o.style.top = `${Math.round(vv.offsetTop)}px`; o.style.bottom = 'auto'; o.style.height = `${Math.round(vv.height)}px`; } else o.style.top = o.style.bottom = o.style.height = '';
    o.classList.toggle('kb', kb);
    const ae = document.activeElement;
    if (kb && ae && o.contains(ae) && /^(INPUT|TEXTAREA)$/.test(ae.tagName)) requestAnimationFrame(() => { if (ae._room) ae._room(true); else ae.scrollIntoView({ block: 'nearest' }); });
  };
  vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit();
}
function closeFinder() { const o = document.getElementById('fnd'); document.body.classList.remove('fnd-lock'); if (!o) return; o.remove(); D = null; DC = null; document.removeEventListener('keydown', fndKey); }
const fndKey = e => { if (e.key === 'Escape') closeFinder(); };
function applyFinder() {
  S.cat = DC.cat; S.cat2 = DC.cat2; S.sort = DC.sort; S.lq = DC.lq.trim() ? DC.lq : ''; S.flt = D; S.shown = 24; closeFinder();
  if (current[0] !== 'contents') return go('contents');
  view.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('on', b.dataset.cat === S.cat));
  const lq = document.getElementById('lq'); if (lq) { lq.value = S.lq; lq.closest('.tsearch').classList.toggle('has-v', !!S.lq); }
  cat2Part(); listPart(); barTop();
}
function drawFinder() {
  const o = document.getElementById('fnd'); if (!o) return;
  const b = o.querySelector('.fnd-b'), y = b.scrollTop;
  b.style.paddingBottom = ''; b._skAdd = 0;
  const one = (data, t, on) => `<button type="button" class="fo ${on ? 'on' : ''}" ${data} aria-pressed="${on}"><span>${t}</span></button>`;   // 하나만 고르는 줄(카테고리 · 세부 분류 · 정렬) — X 없음
  o.querySelector('.fnd-rows').innerHTML = fltTypeRow()   // 2026-12-07(사용자 지정): 필터 = 필터만 — 검색 칸 · 카테고리 · 세부 분류 줄 뺌(카테고리는 햄버거 메뉴 콘텐츠 ›)
    + fRow('정렬', SORTS.map(t => one(`data-fso="${t}"`, t, DC.sort === t)).join(''))
    + fltRows(true);
  b.scrollTop = y;
  fltSkBind(); fltNSync();
}
/* 스킬 줄(2026-12-07 사용자 지정 — 전체 화면): 직군 · 직무를 고르면 그 스킬을 보여 주던 추천은 뺌 → 스킬은 스킬대로 이름으로 찾음.
   검색 칸에 글자를 칠 때마다 바로 맞는 스킬 목록(분야 아이콘 · 맞는 글자 굵게 · 고른 것 = 굵게 + 오른쪽 체크) — 눌러 여러 개 고름(목록은 닫히지 않음, 다시 누르면 빠짐).
   고른 스킬 = 검색 칸 아래 칩(✕로 빼기). 스킬 줄이 창 아래쪽이라 결과가 가려지지 않게, 칸을 누르면 스킬 줄을 스크롤 칸 위쪽으로 올림(모자란 만큼 아래 여백을 잠깐 더함).
   ↑ ↓로 고르고 Enter = 고르기/빼기, Esc = 목록만 닫기 */
const fltSkChip = k => { const sk = skillOf(k), g = sk ? sk.g : 'plus'; return `<button type="button" class="sk-tag ft-skc on" style="--c:${FAM_COLOR[g] || '#6B7280'}" data-sk="${esc(k)}" aria-pressed="true" title="누르면 해제">${FI(g, 18)}<span>${esc(k)}</span><i class="fo-x" aria-hidden="true">${I.x}</i></button>`; };
const fltSkSel = () => D.sk.size ? `<div class="ft-w ft-sks">${[...D.sk].map(fltSkChip).join('')}</div>` : '';
function fltSkOpts() {
  return `<div class="ft-skq${D.skq ? ' has-v' : ''}">${I.search}<input id="fltSkQ" type="text" inputmode="search" enterkeyhint="search" value="${esc(D.skq || '')}" placeholder="스킬 이름으로 찾기" autocomplete="off" spellcheck="false" role="combobox" aria-label="스킬 찾기" aria-autocomplete="list" aria-controls="fltSkL" aria-expanded="false"><button type="button" class="ft-skqx" data-skqx aria-label="검색어 지우기">${I.x}</button></div>`
    + `<div class="ft-skl" id="fltSkL" role="listbox" aria-label="스킬 검색 결과" aria-multiselectable="true" hidden></div><div id="fltSkSel">${fltSkSel()}</div>`;
}
function fltSkBind() {
  const q = document.getElementById('fltSkQ'); if (!q) return;
  const L = document.getElementById('fltSkL'), sel = document.getElementById('fltSkSel'), wrap = q.closest('.ft-skq'), sc = q.closest('.flt-b, .fnd-b'), row = q.closest('.ft-r');
  let act = -1;
  const its = () => [...L.querySelectorAll('[data-sko]')];
  const mk = (t, v) => { const i = t.toLowerCase().indexOf(v.toLowerCase()); return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<mark>' + esc(t.slice(i, i + v.length)) + '</mark>' + esc(t.slice(i + v.length)); };
  const room = go => {   // 결과가 보이게: 칸 아래 자리가 모자라면 스킬 줄을 스크롤 칸 위쪽으로(맨 아래 줄이라 못 올라가면 아래 여백을 그만큼 더함)
    if (!sc) return;
    const on = document.activeElement === q || !L.hidden;
    if (!on) { sc.style.paddingBottom = ''; sc._skAdd = 0; return; }
    const R = sc.getBoundingClientRect(), top = row.getBoundingClientRect().top - R.top + sc.scrollTop;
    const pb0 = parseFloat(sc.style.paddingBottom) ? parseFloat(sc.style.paddingBottom) - (sc._skAdd || 0) : parseFloat(getComputedStyle(sc).paddingBottom) || 0;
    const add = Math.max(0, sc.clientHeight - (sc.scrollHeight - (sc._skAdd || 0) - top));
    sc._skAdd = add; sc.style.paddingBottom = add ? `${pb0 + add}px` : '';
    if (go && sc.clientHeight - (q.getBoundingClientRect().bottom - R.top) < Math.min(320, sc.clientHeight * .6)) sc.scrollTo({ top: Math.max(0, top - 4), behavior: 'smooth' });
  };
  const close = () => { L.hidden = true; L.innerHTML = ''; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); act = -1; room(false); };
  const draw = () => {
    D.skq = q.value; const v = q.value.trim(), lo = v.toLowerCase(); wrap.classList.toggle('has-v', !!q.value);
    if (!v) { close(); return; }
    const hits = SKILLS.filter(x => x.k.toLowerCase().includes(lo)).sort((a, b) => b.k.toLowerCase().startsWith(lo) - a.k.toLowerCase().startsWith(lo) || a.k.length - b.k.length || a.k.localeCompare(b.k, 'ko'));
    L.innerHTML = hits.length ? hits.slice(0, 40).map((x, i) => { const on = D.sk.has(x.k); return `<button type="button" class="ft-sko${on ? ' on' : ''}" id="fltSkO${i}" role="option" aria-selected="${on}" tabindex="-1" data-sko="${esc(x.k)}" style="--c:${FAM_COLOR[x.g] || '#6B7280'}">${FI(x.g, 18)}<span class="ft-skn">${mk(x.k, v)}</span><i class="ft-skck" aria-hidden="true">${on ? I.check : ''}</i></button>`; }).join('') : `<p class="ft-skno">‘${esc(v)}’에 맞는 스킬이 없어요</p>`;
    const was = L.hidden; L.hidden = false; q.setAttribute('aria-expanded', 'true'); q.removeAttribute('aria-activedescendant'); act = -1; L.scrollTop = 0;
    room(was);
  };
  const pick = b => {
    const k = b.dataset.sko; D.sk.has(k) ? D.sk.delete(k) : D.sk.add(k); const on = D.sk.has(k);
    b.classList.toggle('on', on); b.setAttribute('aria-selected', on); b.querySelector('.ft-skck').innerHTML = on ? I.check : '';
    sel.innerHTML = fltSkSel(); fltNSync(); room(false);
  };
  q.oninput = draw; q._room = room;   // 키보드가 올라온 뒤(vvFit) 다시 자리 잡기
  q.onfocus = () => { room(true); if (q.value.trim() && L.hidden) draw(); };
  q.onblur = () => setTimeout(() => { if (document.activeElement !== q && q.isConnected) close(); }, 150);
  q.onkeydown = e => {
    if (e.isComposing) return;
    const I2 = its();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (L.hidden || !I2.length) return; e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : -1) + I2.length) % I2.length; I2.forEach((b, i) => b.classList.toggle('act', i === act)); q.setAttribute('aria-activedescendant', I2[act].id); I2[act].scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter') { e.preventDefault(); const b = I2[act] || I2[0]; if (b && !L.hidden) pick(b); }
    else if (e.key === 'Escape' && !L.hidden) { e.stopPropagation(); close(); }
  };
  L.onmousedown = e => e.preventDefault();   // 목록을 눌러도 검색 칸 포커스 그대로(이어서 고르기)
  L.onclick = e => { const b = e.target.closest('[data-sko]'); if (b) { e.stopPropagation(); pick(b); } };
  const x = wrap.querySelector('[data-skqx]'); x.onmousedown = e => e.preventDefault();
  x.onclick = e => { e.stopPropagation(); q.value = ''; draw(); q.focus(); };
}
/* 리뷰 전체보기(#reviews/과정코드 — 사용자 지정 2026-12-05): 알림 목록과 같은 줄 목록(.msg.nl · .nl-box), 줄마다 이름 · 별점 · 날짜 + 리뷰 글 전부(접지 않음).
   맨 위 = 이 콘텐츠 간단 정보(썸네일 · 이름 · 평점 · 리뷰 수), 정렬 = 최신순 · 평점 높은순 · 평점 낮은순(리뷰 정책 §5), 20개씩 더보기 */
const RV_POOL = ['실무에 바로 쓸 수 있는 내용이라 좋았어요.', '사례가 많아 이해가 쉬웠어요. 팀 회의에서 바로 적용해 봤는데 반응이 좋았어요.', '차시가 짧아서 출퇴근길에 듣기 좋았어요.', '처음 듣는 개념도 순서대로 설명해 줘서 따라가기 편했어요. 실습 자료가 조금 더 있으면 좋겠어요.', '강사님 설명이 명확하고 군더더기가 없어요.', '기대보다 기본 내용이 많았지만 정리용으로는 좋아요.', '업무에 막혔던 부분이 풀렸어요. 동료에게도 추천했어요.', '중간중간 퀴즈가 있어서 집중이 잘 됐어요.'];
function renderReviews(cd) {
  const c = course(cd); if (!c) return go('contents');
  const f = info(cd), N = Math.max(f.revN, 1), so = S.rvSort || '최신순', shown = S.rvShown || 20;
  let L = Array.from({ length: N }, (_, i) => { const h = hash(cd + i); return { n: ['박**', '이**', '최**', '김**', '정**', '학습자_' + (h % 9000 + 1000)][h % 6], r: [5, 5, 4, 5, 3, 4, 5, 4][h % 8], t: RV_POOL[h % RV_POOL.length], d: `2026.${String(11 - (i >> 3)).padStart(2, '0')}.${String(28 - (i * 3) % 27).padStart(2, '0')}`, i }; });
  if (so === '평점 높은순') L.sort((a, b) => b.r - a.r || a.i - b.i); else if (so === '평점 낮은순') L.sort((a, b) => a.r - b.r || a.i - b.i);
  view.innerHTML = `<article class="msg nl rvl"><a class="msg-back" href="#c/${cd}">${I.left}<span>콘텐츠 상세</span></a>
    <div class="rvl-hd">${thumb(c)}<div><b>${esc(c.title)}</b><p>${f.showRate ? `${rvStarH()}<strong>${f.rate}</strong>` : ''}<span>리뷰 ${f.revN}개</span></p></div></div>
    <div class="nl-h"><h1>리뷰</h1><div class="pills">${['최신순', '평점 높은순', '평점 낮은순'].map(t => `<button class="pill sm ${so === t ? 'on' : ''}" data-rvso="${t}">${t}</button>`).join('')}</div></div>
    <div class="nl-box rvl-box">${L.slice(0, shown).map(x => `<div class="nl-it rvl-it"><div class="rvl-h"><b>${x.n}</b>${rvStars(x.r)}<small>${x.d}</small></div><p>${esc(x.t)}</p></div>`).join('')}</div>
    ${L.length > shown ? `<div class="more"><button class="btn line" data-rvmore>더보기 <span class="num">${shown} / ${L.length}</span></button></div>` : ''}</article>`;
  view.querySelectorAll('[data-rvso]').forEach(b => b.onclick = () => { S.rvSort = b.dataset.rvso; S.rvShown = 20; renderReviews(cd); });
  view.querySelector('[data-rvmore]')?.addEventListener('click', () => { S.rvShown = shown + 20; const y = mainEl.scrollTop; renderReviews(cd); mainEl.scrollTop = y; });
}
/* 크게 보기(콘텐츠 상세 #c/…) = 정보 패널과 같은 유형별 구성(사용자 지정 2026-12-05 — 전에는 유형과 관계없는 예전 공통 틀이라 핵심 요약이 없고 영상에도 커리큘럼이 나왔음).
   peekContent(cd)를 그대로 쓰고, 머리만 넓게: 썸네일(또는 카드뉴스 뷰어) 왼쪽 · 오른쪽 칸 = 유형 칩 · 제목 · 메타 · 가격 등 + 찜 · 공유 · 학습 버튼이 썸네일 아래 끝. 그 아래 구역은 패널과 같은 순서 */
/* 크게 보기 카드뉴스 · 아티클(2026-12-06 사용자 지정): 스크랩 · 공유 = 제목 위 칩 줄 오른쪽 끝의 작은 아이콘(흰 바탕 + 회색 테두리, 정보 패널 아래 버튼과 같은 모양) */
/* 2026-12-06(사용자 지정): 찜(스크랩) · 공유 = 정보 패널 · 크게 보기 모든 콘텐츠 유형에서 카테고리 칩 줄 오른쪽 끝 작은 아이콘. 아래 막대에는 주 버튼만 남기고, 남는 버튼이 없으면 막대째 없앰(본문이 아래까지) */
function dtpActIcons(box, act) { if (!act) return null; const hb = act.querySelectorAll('.btn.hb');
  if (hb.length) { const row = box.querySelector('.pk-cps'), w = document.createElement('span'); w.className = 'pk-cps-act'; hb.forEach(b => w.append(b)); if (row) row.append(w); else box.prepend(w); }
  if (!act.querySelector('.btn')) { act.remove(); return null; } return act; }
/* 2026-12-08(사용자 지정): 크게 보기 요약 바 — 위쪽 종합 정보(썸네일 + 오른쪽 칸)가 화면 위로 지나가면 아래에서 살짝 올라오는 간략 정보.
   썸네일 · 강의명 / 유형 + 요약 칩(온라인 · 기간 제한 없음 · 총 N시간 · 난이도 · 이수증) · 가격 · 주 버튼(위쪽과 같은 버튼) · [닫기 X].
   닫으면 이 콘텐츠를 보는 동안 다시 나오지 않음(다른 콘텐츠로 가면 다시). PC · 태블릿만 — 모바일 크게 보기는 아래 고정 버튼 바가 이미 있음 */
let DT_SB_IO = null, DT_SB_RO = null;
function dtSumBar(cd, A) {
  if (DT_SB_IO) DT_SB_IO.disconnect(); if (DT_SB_RO) DT_SB_RO.disconnect(); DT_SB_IO = DT_SB_RO = null;
  if (S.dtSbX && S.dtSbX !== cd) S.dtSbX = null;
  const hero = A.querySelector(':scope > .dtp-h'), side = hero && hero.querySelector('.dtp-hs'); if (!side || S.dtSbX === cd) return;
  const q = sel => side.querySelector(sel), c = course(cd), ty = q('.pk-cps .pk-ty'), sum = q('.pk-sum'), meta = q('.pk-meta'), pr = q('.pk-price'), btn = q('.pk-act .btn.ink');
  const bar = document.createElement('aside'); bar.className = 'dt-sb'; bar.setAttribute('aria-label', '콘텐츠 요약'); bar.inert = true;
  bar.innerHTML = `<div class="dt-sb-th">${thumb(c)}</div><div class="dt-sb-m"><b class="dt-sb-t">${esc((q('.pk-t') || {}).textContent || c.title)}</b><div class="dt-sb-c">${ty ? ty.outerHTML : ''}${sum ? sum.innerHTML : meta ? `<span class="dt-sb-mt">${meta.innerHTML}</span>` : ''}</div></div>${pr ? `<div class="dt-sb-p${/\d/.test(pr.textContent) ? '' : ' tx'}">${pr.innerHTML}</div>` : ''}<button type="button" class="dt-sb-x" data-dtsbx aria-label="요약 닫기">${I.close}</button>`;
  if (btn) bar.querySelector('.dt-sb-x').before(btn.cloneNode(true));
  view.appendChild(bar);
  const chips = [...bar.querySelectorAll('.dt-sb-c>span:not(.pk-ty)')], cw = bar.querySelector('.dt-sb-c');
  const place = () => { if (!A.isConnected) return; const r = A.getBoundingClientRect(); bar.style.left = r.left + 'px'; bar.style.width = r.width + 'px'; chips.forEach(s => s.classList.remove('off')); for (let i = chips.length - 1; i >= 0 && cw.scrollWidth > cw.clientWidth + 1; i--) chips[i].classList.add('off'); };
  place(); if (window.ResizeObserver) { DT_SB_RO = new ResizeObserver(place); DT_SB_RO.observe(A); }
  DT_SB_IO = new IntersectionObserver(([e]) => { const on = !e.isIntersecting && e.boundingClientRect.top < innerHeight / 2; if (on) place(); bar.classList.toggle('on', on); bar.inert = !on; }, { threshold: 0 });
  DT_SB_IO.observe(hero);
}
function renderContent(cd) {
  const c = course(cd); if (!c) return go('contents');
  gxWarmSoon();   // 107차: '갤럭시에서 보기'를 누르면 바로 보이게 미리 불러 둠
  const pmB = pmOf(cd);   // 프리미엄 과정 = 프리미엄 목록으로 돌아감 · 스킬갤럭시에서 보기 없음(2026-12-06 — 갤럭시 정책서: 과정 자체는 노드 아님, 프리미엄 정책서에 갤럭시 진입 없음)
  view.innerHTML = `<div class="dt-top"><a class="back" href="#${pmB ? 'premium' : 'contents'}">${I.left}${pmB ? '프리미엄 목록' : '콘텐츠 목록'}</a><span class="dt-r">${noGx(cd) ? '' : `<button class="pk-gx" data-dtgx="c/${cd}" aria-label="갤럭시에서 이 콘텐츠를 가운데에 두고 보기">${I.galaxy}<span>스킬갤럭시에서 보기</span></button>`}</span></div>
    <article class="dtp" data-dtp="${cd}">${peekContent(cd)}</article>`;
  const A = view.querySelector('.dtp'), m0 = A.firstElementChild, act = A.querySelector(':scope > .pk-act');
  /* 2026-12-06(사용자 지정): 카드뉴스 크게 보기 = 위쪽은 검은 무대에 카드 + 좌우 넘김 · 쪽 표시만, 그 아래에 정보(칩 · 제목 · 총 N장 · 찜 · 공유)를 지금 모양 그대로 */
  if (m0 && m0.matches('.cnv')) { const stage = document.createElement('section'), info2 = document.createElement('div'), take = []; stage.className = 'dtp-cnv'; info2.className = 'dtp-hs dtp-ci';
    for (let n = m0.nextElementSibling; n && !n.matches('.pk-s, .ar-body, .pk-act'); n = n.nextElementSibling) take.push(n);
    m0.before(stage); stage.append(m0); stage.after(info2); info2.append(...take); dtpActIcons(info2, act); }
  /* 2026-12-06(사용자 지정): 아티클 크게 보기 = 게시판(알림 목록 · 알림 글)과 같은 가로폭 960 가운데. 찜 · 공유는 패널 아래 고정 막대 모양으로 맨 끝에 남던 것(깨져 보임)을 제목 · 메타 · 리더 도구 묶음 끝으로 */
  if (A.querySelector(':scope > .ar-body')) { A.classList.add('dtp-ar'); view.querySelector('.dt-top')?.classList.add('dtp-ar');
    const head = document.createElement('div'), take = []; head.className = 'dtp-hs dtp-ci';
    for (let n = A.firstElementChild; n && !n.matches('.pk-sumbox, .pk-media, .ar-body, .pk-s, .pk-act'); n = n.nextElementSibling) take.push(n);
    A.prepend(head); head.append(...take); dtpActIcons(head, act); }
  /* 2026-12-06(사용자 지정): 프리미엄 크게 보기 = 카드뉴스처럼 위쪽은 16:9 가로 썸네일만 넓게, 종합정보(칩 · 제목 · 요약 · 모집/개강 · 가격 · 버튼)는 그 아래로. 큰 가로 이미지는 추후 받으면 교체(지금은 세로 이미지를 16:9로 잘라 씀) */
  else if (m0 && m0.matches('.pm-media')) { const info2 = document.createElement('div'), take = []; info2.className = 'dtp-hs dtp-ci dtp-pmi'; m0.classList.add('dtp-pm');
    for (let n = m0.nextElementSibling; n && !n.matches('.pk-s, .ar-body, .pk-act'); n = n.nextElementSibling) take.push(n);
    m0.after(info2); info2.append(...take); const a2 = dtpActIcons(info2, act); if (a2) info2.append(a2); }
  else if (m0 && m0.matches('.pk-media')) { const hero = document.createElement('section'), side = document.createElement('div'), take = []; hero.className = 'dtp-h'; side.className = 'dtp-hs';
    const pg = m0.nextElementSibling && m0.nextElementSibling.matches('.pk-pg') ? m0.nextElementSibling : null;   // 2026-12-08: 진도 게이지 = 썸네일 묶음(.dtp-hm) 안 썸네일 바로 아래 — 오른쪽 칸 높이 · 버튼 위치는 그대로
    for (let n = (pg || m0).nextElementSibling; n && !n.matches('.pk-s, .ar-body, .pk-act'); n = n.nextElementSibling) take.push(n);
    m0.before(hero); if (pg) { const hm = document.createElement('div'); hm.className = 'dtp-hm'; hm.append(m0, pg); hero.append(hm, side); } else hero.append(m0, side); side.append(...take); const a2 = dtpActIcons(side, act); if (a2) side.append(a2); }
  /* 2026-12-05(사용자 지정): 구역마다 예전 상세처럼 흰 상자 + 옅은 테두리 · 제목 20, 글자 16 이상 · 여백 넓게(CSS .dtp), '이런 콘텐츠는 어때요?' = 콘텐츠 목록과 같은 카드 격자 */
  A.querySelectorAll(':scope > .pk-s, :scope > .ar-body').forEach(x => x.classList.add('dtp-box'));
  const rs = A.querySelector(':scope > [data-recs]'); if (rs) { const f = info(cd), rel = match([c.cat3 || c.cat2, ...f.sks], 8, new Set([cd]));   // 정책서 §2-6: 연관 콘텐츠 4~8개 — 크게 보기는 8개(한 줄 레일)
    rs.classList.remove('dtp-box'); rs.classList.add('dtp-recs'); rs.innerHTML = secR('이런 콘텐츠는 어때요?') + rail(rel.map(x => card(x).replace(`data-go="c/${x.cd}"`, `data-pkey="c/${x.cd}" data-go="c/${x.cd}"`))); railsSync(); }   // 2026-12-06(사용자 지정): 격자 2줄 → 홈과 같은 한 줄 가로 레일(좌우 넘김 버튼), 개수는 정책서 §2-6 최대 8개 그대로   // 2026-12-05(사용자 지정): 추천 카드 = 페이지 이동 대신 오른쪽 정보 패널(#pkDock)
  /* 2026-12-06(사용자 지정): 크게 보기의 '이 콘텐츠가 포함된 과정' = 추천과 같은 카드 한 줄 레일 + 오른쪽 넘김 버튼(정보 패널은 세로 목록 5개 + 더보기 그대로) */
  const ib = A.querySelector(':scope > #pkInc'); if (ib) { const cds = [...ib.querySelectorAll('.pk-mini[data-peek]')].map(b => b.dataset.peek.slice(2)), list = cds.map(course).filter(Boolean);
    ib.className = 'pk-s dtp-recs dtp-inc'; ib.innerHTML = secR(`이 콘텐츠가 포함된 과정 <small class="num">${list.length}</small>`) + rail(list.map(x => card(x).replace(`data-go="c/${x.cd}"`, `data-pkey="c/${x.cd}" data-go="c/${x.cd}"`))); railsSync(); }
  dtSumBar(cd, A);   // 2026-12-08: 크게 보기 요약 바(위쪽 종합 정보가 지나가면 아래에서 올라옴)
  requestAnimationFrame(() => { tagClamp(A); vsrScroll(A); }); if (TTS.on) ttsStop();   // 스킬 · 커리어 태그 3줄 + 더 보기
}

/* ---------- 오른쪽: 스킬 · 커리어 ---------- */
function renderSkills(sel) {
  const doms = ['전체', ...[...new Set(SKILLS.map(s => s.fam))].sort((a, b) => (a === '기타') - (b === '기타'))], s = sel && skillOf(sel);
  if (s) {
    const cs = skillContents(s.k, 6), crs = CAREERS.filter(c => c.pool.includes(s.k));
    view.innerHTML = `<a class="back" href="#skills">${I.left}스킬 목록</a>
      <section class="dt"><div class="big-ic tint" style="--c:${FAM_COLOR[s.g] || '#6B7280'}">${FI(s.g, 96)}<span>${esc(s.fam)} 스킬</span></div><div>
        <div class="chips"><span class="chip dom d-skill">${domIco('skill', 16)}스킬</span><span class="chip">${esc(s.fam)}</span></div><h1>${esc(s.k)}</h1>
        <p class="desc">${esc(s.k)}${josa(s.k, '은', '는')} ${esc(s.fam)} 영역의 스킬이에요. 업무에서 쓰면 판단이 빨라지고, 팀과 결과를 맞추기 쉬워져요.</p>
        <div class="kv"><div>평균 포인트<b>${hash(s.k) % 600 + 400}pt</b></div><div>콘텐츠<b>${countFor(s.k).toLocaleString()}개</b></div><div>쓰는 커리어<b>${crs.length}개</b></div><div>내 상태<b>${S.liked.has(s.k) ? '관심 스킬' : '-'}</b></div></div>
        <div class="act"><button class="btn ink" data-save="s:${esc(s.k)}">${S.liked.has(s.k) ? '관심 스킬에서 빼기' : '관심 스킬로 담기'}</button></div></div></section>
      ${crs.length ? `<section class="box"><h2>이 스킬을 쓰는 커리어</h2><div class="chips">${crs.map(c => `<a class="pill sm" href="#careers/${encodeURIComponent(c.k)}">${esc(c.k)}</a>`).join('')}</div></section>` : ''}
      <section class="sec">${secH('이 스킬을 학습할 수 있는 콘텐츠', '', `search/${encodeURIComponent(s.k)}`)}<div class="cards">${cs.map(c => card(c, { right: `<span class="pr">+${info(c.cd).pt}<small>pt</small></span>` })).join('')}</div></section>`;
    return;
  }
  const list = SKILLS.filter(x => S.skDom === '전체' || x.fam === S.skDom).sort((a, b) => countFor(b.k) - countFor(a.k));
  const n = S.skShown || 60;
  view.innerHTML = `${mh(`${list.length.toLocaleString()}개 스킬`, '스킬을 누르면 배울 수 있는 콘텐츠와 이 스킬을 쓰는 커리어를 보여 드려요', `<button class="btn line">${I.galaxy}갤럭시맵 열기</button>`)}
    <section class="sec list"><div class="bar-f">${pills(doms, S.skDom, 'data-dom')}</div>
    <div class="cards skc-g">${list.slice(0, n).map(x => skillCard(x)).join('')}</div>${list.length > n ? `<div class="more"><button class="btn line" id="skMore">더보기 <span class="num">${n} / ${list.length.toLocaleString()}</span></button></div>` : ''}</section>`;
  view.querySelectorAll('[data-dom]').forEach(a => a.onclick = () => { S.skDom = a.dataset.dom; S.skShown = 60; renderSkills(); });
  const more = document.getElementById('skMore'); if (more) more.onclick = () => { const y = mainEl.scrollTop; S.skShown = n + 60; renderSkills(); mainEl.scrollTop = y; };
}
function crSet(k) {   // 마이커리어 정하기 · 바꾸기(늘 한 개, 사용자 지정 2026-12-04) — 새 커리어는 학습 기록이 없어 목표 커리어 구역 · 학습 현황 · 마이 스킬이 0부터
  const had = S.careers.length; if (!S.crNew) S.crNew = new Set(); if (had) S.crNew.add(k);
  S.careers = [k]; S.lvCount = !!had; S.dashRise = true;
  toast(had ? `마이커리어를 ${k}${josa(k, '으로', '로')} 바꿨어요` : `${k}${josa(k, '을', '를')} 마이커리어로 정했어요`);
}
function crAsk(k, opener, after) {   // 마이커리어 정하기 · 바꾸기 — 이미 있으면 되물음(정책 마이커리어: 하나, 바꿀 때는 되물음)
  const cur = S.careers[0];
  const done = () => { crSet(k); if (PK && PK.sec.isConnected) peekDraw(); renderDash(); const y = mainEl.scrollTop; if (current[0] === 'myskills') renderMySkills(); else if (current[0] === 'home') ROUTES.home(); mainEl.scrollTop = y; if (after) after(); };
  if (!cur) return done();
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt rs-nf" role="alertdialog" aria-modal="true" aria-labelledby="crxT" aria-describedby="crxD">
    <div class="rs-nf-b"><h2 id="crxT">마이커리어를 바꿀까요?</h2><p id="crxD">마이커리어는 하나만 정할 수 있어요. <b>${esc(cur)}</b>에서 <b>${esc(k)}</b>${josa(k, '으로', '로')} 바꾸면 목표 커리어 · 마이 스킬 · 맞춤 추천이 ${esc(k)} 기준으로 바뀌어요.</p></div>
    <footer class="flt-f"><button type="button" class="btn line" data-crxno>취소</button><button type="button" class="btn ink" data-crxok>바꾸기</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(false); } };   // Esc = 이 창만 닫힘(뒤 정보 패널은 그대로)
  const close = ok => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); if (ok) done(); else if (opener && opener.isConnected) opener.focus(); };
  o.onclick = e => { if (e.target === o) close(false); };
  o.querySelector('[data-crxno]').onclick = () => close(false);
  o.querySelector('[data-crxok]').onclick = () => close(true);
  document.addEventListener('keydown', key); requestAnimationFrame(() => o.querySelector('[data-crxno]').focus());
}
function renderCareers(sel) {
  const c = sel && careerOf(sel);
  if (c) {
    const cs = match([c.k, ...c.pool.slice(0, 4)], 6), mine = S.careers.includes(c.k);
    view.innerHTML = `<a class="back" href="#careers">${I.left}커리어 목록</a>
      <section class="dt"><div class="big-ic">${CI(c.tags[0], 96)}<span>${esc(c.fam)} 커리어</span></div><div>
        <div class="chips"><span class="chip dom d-career">${domIco('career', 16)}커리어</span><span class="chip">${esc(c.fam)}</span></div><h1>${esc(c.k)}</h1>
        <p class="desc">${c.pool.slice(0, 3).map(esc).join(', ')} 같은 스킬로 ${esc(c.fam)} 업무를 이끄는 커리어예요</p>
        <div class="kv"><div>필요 스킬<b>${c.pool.length}개</b></div><div>보유자<b>${(hash(c.k) % 5000 + 800).toLocaleString()}명</b></div><div>콘텐츠<b>${(countFor(c.pool[0]) + countFor(c.pool[1])).toLocaleString()}개</b></div><div>직무군<b>${esc(c.fam)}</b></div></div>
        <div class="act"><button class="btn ${mine ? 'line' : 'ink'}" id="myc"${mine ? ' disabled' : ''}>${mine ? '나의 마이커리어예요' : S.auth && S.careers.length ? '마이커리어로 바꾸기' : '마이커리어로 정하기'}</button></div></div></section>
      <section class="box"><h2>필요 스킬</h2><div class="msk-l pk-msk dt-msk">${c.pool.map(k => skLink(k)).join('')}</div></section>
      <section class="sec">${secH('이 커리어에서 많이 학습하는 콘텐츠', '', 'contents')}<div class="cards">${cs.map(x => card(x)).join('')}</div></section>`;
    document.getElementById('myc').onclick = e => { if (!S.auth) return lgGate({ sel: '#myc' }); if (!mine) crAsk(c.k, e.currentTarget, renderAll); };
    return;
  }
  const list = CAREERS.filter(x => S.fam === '전체' || x.fam === S.fam);
  view.innerHTML = `${mh(`${list.length}개 커리어`, '커리어를 누르면 필요한 스킬과 많이 학습하는 콘텐츠를 보여 드려요')}
    <section class="sec list"><div class="bar-f">${pills(['전체', ...FAMS], S.fam, 'data-fam')}</div>
    <div class="cards crc-g">${list.map(x => careerCard(x)).join('')}</div></section>`;
  view.querySelectorAll('[data-fam]').forEach(b => b.onclick = () => { S.fam = b.dataset.fam; renderCareers(); });
}

/* ---------- 오른쪽: 프리미엄 · 검색 · 마이클래스 ---------- */
function renderPremium() {   // 2026-12-08(사용자 지정 — PC · 모바일): 위쪽 상태 칩(전체 · 모집 중 · 정원 마감) · 정렬(개강 임박순 등) 줄 없앰 — 모든 과정을 모집 중 먼저, 그 안에서 개강 임박순으로(정원 마감은 뒤)
  const list = [...PREM_HOME].sort((a, b) => (a.st === 'full') - (b.st === 'full') || a.open.localeCompare(b.open));
  view.innerHTML = `${mh('프리미엄 과정', '리더십, MBA, AI, 직무 전문성까지 휴넷이 대표하는 심화 교육과정이에요')}
    <section class="sec list">${list.length ? `<div class="pv-grid">${list.map(pvCard).join('')}</div>` : NORES()}</section>`;
}
/* V5 4차(사용자 지정 2026-12-04): 통합검색 스킬 · 커리어 = 마이클래스 '마이 스킬 전체'(#myskills) 목록과 같은 부품(.msa-l · .msa-it .msk — 3 · 2 · 1열, 줄 48, 아이콘 24, 오른쪽 44 여백).
   스킬 줄 = 가진 여부와 상관없이 모두 색 · 검정 이름(사용자 지정) + 나의 스킬 포인트(msaData — 마이 스킬 전체 · 관심 스킬과 같은 계산), 포인트 높은 순(가진 스킬이 앞).
   로그인 전 = 그 스킬로 쌓을 수 있는 포인트(회색 '+Npt' — 연관 콘텐츠 수 × 콘텐츠 하나가 주는 +pt, 사용자 지정 2026-12-04). 커리어 줄 = 커리어 아이콘 · 이름 + 아래 필요 스킬 태그(넘치면 +N) — 스킬 줄보다 조금 큼. 누르면 오른쪽 정보 패널 */
const skGain = k => countFor(k) * (hash(k) % 12 + 16);   // 그 스킬로 쌓을 수 있는 포인트 = 연관 콘텐츠 수(정보 패널 '연관 콘텐츠'와 같은 값) × 콘텐츠 하나가 주는 +pt
const srPt = (k, D) => D ? (D.all.includes(k) ? D.pt(k) : skPt(k, false)) : skGain(k);
const srSkills = (q, D) => { const sk = SKILLS.filter(s => s.k.includes(q) || s.fam.includes(q)); sk.sort((a, b) => (D ? D.own.has(b.k) - D.own.has(a.k) : 0) || srPt(b.k, D) - srPt(a.k, D)); return sk; };
const srSkRow = (s, D) => { const pt = srPt(s.k, D), own = D && D.own.has(s.k);
  return lkWrap(`<button type="button" class="msk on" data-pkey="skills/${encodeURIComponent(s.k)}" title="${own ? `${esc(s.k)} · 가진 스킬` : esc(s.k)}">${FI(s.g, 22)}<span>${esc(s.k)}</span>${D ? `<b class="msk-pt num">${pt.toLocaleString()}pt</b>` : `<b class="msk-pt num gain" title="이 스킬로 쌓을 수 있는 포인트">+${pt.toLocaleString()}pt</b>`}</button>`, s.k, ' msa-it'); };   // 2026-12-04: 마이 스킬 전체 줄과 같은 모양 · 이름 굵기 같음, 색은 모두 보유 스킬 스타일(가진 것 · 없는 것을 회색으로 나누지 않음 — 보유 스킬은 필터로만) · 0.7초 오버 스크랩, 포인트 = 지금 수준(평균 없음)
/* 관심 스킬 핀(사용자 지정 2026-12-04): 마이 스킬 전체 '숨기기' 자리(줄 오른쪽 끝, 마우스 오버 때 보임) — 담긴 스킬은 늘 켜진 핀. 로그인 전에 누르면 로그인 안내 */
const srLkBtn = k => { const on = S.auth && S.liked.has(k); return `<button type="button" class="msa-x sr-lk${on ? ' on' : ''}" data-save="s:${esc(k)}" aria-pressed="${on}" aria-label="${esc(k)} ${on ? '관심 스킬에서 빼기' : '관심 스킬로 담기'}" title="${on ? '관심 스킬에서 빼기' : '관심 스킬로 담기'}">${I.heart}</button>`; };
/* '관심 스킬만' = 요약 줄 오른쪽 글자형 고스트 버튼(사용자 지정 2026-12-04 — 캡슐 필터가 아니라) · 로그인했을 때만 */
const srLkF = n => `<button type="button" class="pill msa-lk sr-lkp${S.srLk ? ' on' : ''}" data-srlkf aria-pressed="${!!S.srLk}" aria-label="관심 스킬 ${n}개${S.srLk ? ' — 모든 스킬 보기' : '만 보기'}" title="관심 스킬만 보기">${I.heart}<b class="num">${n}</b></button>`;   // 2026-12-04: 마이 스킬 전체 '관심 스킬' 버튼과 같은 모양(핀 + 숫자, 누르면 담은 스킬만)
const srLkReset = q => { if (S.srLkQ !== q) { S.srLk = false; S.srLkQ = q; } };   // 다른 검색어면 '관심 스킬만' 끔
/* 커리어 = 박스(사용자 지정 2026-12-04 — 이름 · 직군 · 필요 스킬이 흩어져 보이던 것): 머리 = 아이콘 24 + 이름(스킬 이름과 같은 16 볼드) + 오른쪽 '필요 스킬 N', 아래 = 필요 스킬 태그 한 줄(넘치면 +N) */
// 2026-12-04: 커리어 = B-2 스킬 목록형 타일(사용자 지정 — 아티팩트 시안 A~D · B-1~3 중 고름): 아이콘 상자 56 · 이름 20 볼드 · 직군 · 목표 인원 / 선 아래 '필요 스킬 N · 외 N개' + 필요 스킬 3줄(통합검색 스킬 줄과 같은 아이콘 · 이름 · 포인트 — 로그인 전 = 쌓을 수 있는 포인트 회색). 스크랩(핀) 없음, 누르면 오른쪽 정보 패널
const srCrRow = c => { const n = c.pool.length, SHOW = 4, sk = c.pool.slice(0, SHOW);   // 2026-12-04: B-1 스킬 태그형(사용자 지정) — 필요 스킬 앞 4개를 분야 색 태그로 + 나머지 +N
  return `<div class="msa-it"><button type="button" class="crl" data-pkey="careers/${encodeURIComponent(c.k)}"><span class="crl-ic" style="--c:${DOMC.career}">${CI(c.tags[0], 32)}</span><b class="crl-n">${esc(c.k)}</b><span class="crl-m">${esc(c.fam)} 직군 · <b class="num">${(hash(c.k) % 5000 + 800).toLocaleString()}</b>명이 목표</span><span class="crl-sh">필요 스킬 <b class="num">${n}</b></span><span class="crl-tg">${sk.map(skTag).join('')}${n > SHOW ? `<span class="crl-more num">+${n - SHOW}</span>` : ''}</span></button></div>`; };
// 2026-12-04: 통합검색 스킬 · 커리어 = 콘텐츠 카드처럼 마우스를 올려도 브라우저 말풍선 없음 — 이름이 잘렸을 때만 전체 이름을 말풍선으로
document.addEventListener('mouseover', e => { const m = e.target.closest && e.target.closest('.sr-l .msk, .sr-l .crl'); if (!m) return; const n = m.querySelector(':scope > span, .crl-n'); if (n) m.title = n.scrollWidth > n.clientWidth + 1 ? n.textContent : ''; });
const srCareers = q => CAREERS.filter(c => c.k.includes(q) || c.fam.includes(q) || c.pool.some(k => k.includes(q)));
const srHead = (t, n, more, href) => `<div class="msa-hd"><h2 class="msa-ct"><span>${t}</span></h2><p class="msa-sum sr-n"><b class="num">${n.toLocaleString()}</b>개</p>${!more ? '' : href ? `<a class="sr-more" href="${href}" data-srall>전체보기 ${I.right}</a>` : `<button type="button" class="sr-more" data-tab="${t}">전체보기 ${I.right}</button>`}</div>`;   // 마이 스킬 전체의 목록 제목 줄(.msa-hd)과 같은 줄 — 스킬 · 커리어 = 전체보기 화면(href, 뒤로 = 검색 결과), 콘텐츠 = 그 탭
const srSum = (t, n, own, x = '') => `<div class="msa-hd"><p class="msa-sum">${own != null ? `보유 스킬 <b class="num">${own}</b><span class="num msa-of"><i>/</i>${n.toLocaleString()}</span>` : `${t} <b class="num">${n.toLocaleString()}</b>`}</p>${x}</div>`;   // 탭 하나만 볼 때 = 마이 스킬 전체 요약 줄
const SR_TY = ['전체', '영상', '아티클', '카드뉴스', '시리즈', '과정', '프리미엄'];
/* 2026-12-07(사용자 지정 — 전체 화면): 통합검색 스킬 목록(스킬 탭 · 스킬 전체보기) = 30개씩 + 아래 [더보기 N / 전체](콘텐츠 목록 더보기와 같은 부품 .more · .btn.line) */
const SRS_N = 30, srMore = (n, all, attr) => all > n ? `<div class="more"><button class="btn line" ${attr}>더보기 <span class="num">${n} / ${all.toLocaleString()}</span></button></div>` : '';
function renderSearch(q) {
  S.q = q;
  { const g = document.getElementById('gq'); if (g && document.activeElement !== g) { g.value = q; g.closest('.tsearch')?.classList.toggle('has-v', !!q); } }   // V5 4차(사용자 지정 2026-12-04): 결과 화면 검색창에 검색어를 남김 — 위쪽 바를 먼저 그려서 비어 있던 것
  const D = S.auth ? msaData('전체') : null; srLkReset(q);   // 스킬 줄 포인트 = 마이 스킬 전체와 같은 계산
  const ct = ALL.filter(c => c.name.includes(q)).sort((a, b) => a.h - b.h), sk = srSkills(q, D), cr = srCareers(q);
  const pr = PREM_HOME.filter(p => p.nm.includes(q)), ctN = ct.length + pr.length;   // 프리미엄 과정 = 과정명만 맞춤(정책서 §4-1)
  /* 콘텐츠 탭 유형 칩(2026-12-05 사용자 지정 — 정책서 멤버십 · 과정 · 프리미엄 탭 대신 콘텐츠 탭 안에서 형태로 나눠 봄): 전체 · 영상 · 아티클 · 카드뉴스 · 시리즈 · 과정 · 프리미엄, 결과가 있는 유형만 */
  const tyN = t => t === '전체' ? ctN : t === '프리미엄' ? pr.length : ct.filter(x => x.type === t).length;
  const TYS = SR_TY.filter(t => tyN(t) > 0); if (!TYS.includes(S.srTy)) S.srTy = '전체';
  const Y = S.srTy, ctY = Y === '전체' ? ct : Y === '프리미엄' ? [] : ct.filter(x => x.type === Y), prY = Y === '전체' || Y === '프리미엄' ? pr : [];
  const T = S.srTab, tabs = [['전체', ctN + sk.length + cr.length], ['콘텐츠', ctN], ['스킬', sk.length], ['커리어', cr.length]];
  const skL = T === '스킬' && D && S.srLk ? sk.filter(x => S.liked.has(x.k)) : sk;   // 스킬 탭 '관심 스킬만'
  if (S.srSkQ !== q || T !== '스킬') { S.srSkQ = q; S.srSkN = SRS_N; } const skN = T === '전체' ? 24 : S.srSkN;   // 스킬 탭 = 30개씩 더보기(검색어 · 탭이 바뀌면 처음부터)
  const n = tabs.find(([t]) => t === T)?.[1] || 0, cardPk = x => card(course(x.cd)).replace(`data-go="c/${x.cd}"`, `data-pkey="c/${x.cd}" data-go="c/${x.cd}"`);   // 콘텐츠 카드도 같은 정보 패널(dock)로
  /* V5 4차(사용자 지정 2026-12-04): 통합검색 화면 전체 = 마이클래스 '마이 스킬 전체'(#myskills)와 같은 화면 부품 · 간격 · 크기(.msg.msa — 가운데 960 · 제목 · 설명 · 필터 줄 · 목록 제목 줄 · 목록).
     뒤로 링크는 없음(맨 위 화면). 탭 = 마이 스킬 전체 필터 칩, '전체' 탭의 구역 제목 = 목록 제목 줄(이름 20 볼드 · 개수 · 오른쪽 전체보기 ›), 탭 하나 = 요약 줄 */
  view.innerHTML = `<article class="msg msa srpg"><h1>‘${esc(q)}’ 검색 결과</h1>
    <div class="msa-f"><div class="pills sr-tabs">${tabs.map(([t, c]) => `<button class="pill ${T === t ? 'on' : ''}" data-tab="${t}">${PT(`${t} ${c.toLocaleString()}`)}</button>`).join('')}</div>${T === '스킬' && D && sk.length ? srLkF(sk.filter(x => S.liked.has(x.k)).length) : ''}</div>
    ${T === '콘텐츠' && ctN ? `<div class="cat2 sr-c2"><div class="cat2-in" role="group" aria-label="콘텐츠 유형">${TYS.map(t => `<button type="button" class="c2 ${Y === t ? 'on' : ''}" data-srty="${t}" aria-pressed="${Y === t}">${PT(t)}<small>${tyN(t).toLocaleString()}</small></button>`).join('')}</div></div>` : ''}
    ${T === '전체' && ctN ? `<section class="srpg-s">${srHead('콘텐츠', ctN, ctN > 6)}<div class="cards">${ct.slice(0, 6).map(cardPk).join('')}</div>${ct.length < 6 && pr.length ? `<div class="pv-grid sr-pv">${pr.slice(0, 6 - ct.length).map(pvCard).join('')}</div>` : ''}</section>` : ''}
    ${T === '콘텐츠' && ctN ? `<section class="srpg-s sr-one">${ctY.length ? `<div class="cards">${ctY.slice(0, 36).map(cardPk).join('')}</div>` : ''}${prY.length ? `${Y === '전체' && ctY.length ? `<div class="msa-hd sr-pvh"><p class="msa-sum">프리미엄 <b class="num">${prY.length}</b></p></div>` : ''}<div class="pv-grid sr-pv">${prY.map(pvCard).join('')}</div>` : ''}</section>` : ''}
    ${(T === '전체' || T === '스킬') && sk.length ? `<section class="srpg-s${T === '스킬' ? ' sr-one' : ''}">${T === '전체' ? srHead('스킬', sk.length, sk.length > 24, `#srskills/${encodeURIComponent(q)}`) : ''}${skL.length ? `<div class="msa-l sr-l">${skL.slice(0, skN).map(x => srSkRow(x, D)).join('')}</div>${T === '스킬' ? srMore(skN, skL.length, 'data-srskmore') : ''}` : NORES()}</section>` : ''}
    ${(T === '전체' || T === '커리어') && cr.length ? `<section class="srpg-s${T === '커리어' ? ' sr-one' : ''}">${T === '전체' ? srHead('커리어', cr.length, cr.length > 6, `#srcareers/${encodeURIComponent(q)}`) : ''}<div class="msa-l sr-l sr-cl">${cr.slice(0, T === '전체' ? 6 : 60).map(c => srCrRow(c)).join('')}</div></section>` : ''}
    ${n ? '' : NORES()}</article>`;   // 고른 탭에 결과가 없으면(전에는 빈 화면) 같은 안내
  const stc = document.getElementById('tcat'); if (stc) { stc.innerHTML = `<span>‘${esc(q)}’ 검색 결과</span>`; stc.setAttribute('aria-label', `‘${q}’ 검색 결과 — 검색어 바꾸기`); }   // 2026-12-09(사용자 지정 — 모바일): 내리면 위쪽 바 가운데 = 검색 결과 제목(콘텐츠 목록의 지금 카테고리와 같은 자리 · 모양)
  view.querySelectorAll('[data-srty]').forEach(b => b.onclick = () => { S.srTy = b.dataset.srty; renderSearch(q); });
  view.querySelectorAll('[data-tab]').forEach(a => a.onclick = () => { const top = a.classList.contains('sr-more'); S.srTab = a.dataset.tab; renderSearch(q); if (top) mainEl.scrollTo({ top: 0 }); });   // 전체보기 › = 그 탭으로 + 맨 위로
  view.querySelectorAll('[data-srall]').forEach(a => a.addEventListener('click', () => { S.srY = mainEl.scrollTop; S.srOwn = false; S.srCr = ''; S.srLk = false; }));
  view.querySelector('[data-srlkf]')?.addEventListener('click', () => { S.srLk = !S.srLk; S.srSkN = SRS_N; const y = mainEl.scrollTop; renderSearch(q); mainEl.scrollTop = y; view.querySelector('[data-srlkf]')?.focus(); });   // 스킬 · 커리어 전체보기 → 돌아오면 보던 자리
  view.querySelector('[data-srskmore]')?.addEventListener('click', () => { S.srSkN += SRS_N; const y = mainEl.scrollTop; renderSearch(q); mainEl.scrollTop = y; });
  if (S.srRet === q) { const y = S.srY || 0; requestAnimationFrame(() => { mainEl.scrollTop = y; }); }   // 스킬 전체보기에서 '검색 결과'(또는 브라우저 뒤로)로 오면 보던 자리로
  S.srRet = null;
  railsSync(); pkOnSync();
  if (S.srPk) { const k = S.srPk; S.srPk = null; requestAnimationFrame(() => openPeek(pkDock(), k)); }   // 추천 검색어로 왔으면 그 항목 정보 패널
}
/* 통합검색 스킬 전체보기(#srskills/검색어 — 추가 제안 · 사용자 지정 2026-12-04): 마이클래스 '마이 스킬 전체'와 같은 화면 부품 · 간격 · 크기(.msg.msa — 가운데 960 · 뒤로 · 제목 · 설명 · 필터 줄 · 요약 줄 · 3열 목록).
   ‹ 검색 결과 = 그 검색 결과의 보던 자리로. 로그인하면 필터 [전체] [보유 스킬](= 내가 가진 스킬만, 없으면 결과 없음 안내) + '보유 스킬 N / 전체'. 줄 = 통합검색과 같음(모두 색 + 나의 스킬 포인트). 누르면 오른쪽 정보 패널 */
function renderSrSkills(q) {
  S.q = q; S.srRet = q;
  { const g = document.getElementById('gq'); if (g && document.activeElement !== g) { g.value = q; g.closest('.tsearch')?.classList.toggle('has-v', !!q); } }
  srLkReset(q); const D = S.auth ? msaData('전체') : null, all = srSkills(q, D), crs = srSkCareers(all), cK = crs.some(([k]) => k === S.srCr) ? S.srCr : '', pool = cK ? new Set(careerOf(cK).pool) : null;
  const byCr = pool ? all.filter(s => pool.has(s.k)) : all, lkN = byCr.filter(s => S.liked.has(s.k)).length, base = D && S.srLk ? byCr.filter(s => S.liked.has(s.k)) : byCr, mine = D ? base.filter(s => D.own.has(s.k)) : [], own = !!(D && S.srOwn), list = own ? mine : base;
  if (S.srsQ !== q) { S.srsQ = q; S.srsN = SRS_N; } const N = S.srsN || SRS_N;   // 스킬 전체보기 = 30개씩 더보기(검색어 · 필터가 바뀌면 처음부터)
  const sel = `<div class="srs-cr"><button type="button" class="srs-cb" data-srcr aria-haspopup="listbox" aria-expanded="false" aria-controls="srcrL" aria-label="커리어로 나눠 보기: ${cK ? esc(cK) : '모든 커리어'}">${srCrIc(cK)}<span class="srs-cl">${cK ? esc(cK) : '모든 커리어'}</span>${I.down}</button><ul class="srs-m" id="srcrL" role="listbox" aria-label="커리어로 나눠 보기" hidden>${[['', all.length], ...crs].map(([k, n]) => `<li role="option" class="srs-o${k === cK ? ' on' : ''}" data-srco="${esc(k)}" aria-selected="${k === cK}" tabindex="-1">${srCrIc(k)}<span class="srs-on">${k ? esc(k) : '모든 커리어'}</span><b class="srs-oc num">${n}</b><i class="srs-ock" aria-hidden="true">${I.check}</i></li>`).join('')}</ul></div>`;   // 나열된 스킬을 커리어로 나눠 보기(사용자 지정 2026-12-04) — 브라우저 기본 셀렉트 대신 디자인된 드롭다운(같은 날 사용자 지정): 커리어 아이콘 · 이름 · 스킬 수 · 고른 것 체크
  view.innerHTML = `<article class="msg msa srs"><a class="msg-back" href="#search/${encodeURIComponent(q)}">${I.left}<span>검색 결과</span></a>
    <h1>‘${esc(q)}’ 스킬</h1>
    <div class="msa-f">${D ? `<div class="pills">${[['전체', false], ['보유 스킬', true]].map(([t, v]) => `<button class="pill ${own === v ? 'on' : ''}" data-srf="${v ? 1 : 0}">${PT(t)}</button>`).join('')}</div>` : ''}${sel}</div>
    <div class="msa-hd"><p class="msa-sum">${cK ? `<span class="srs-ck">${esc(cK)}</span>` : ''}${D ? `보유 스킬 <b class="num">${mine.length}</b><span class="num msa-of"><i>/</i>${base.length}</span>` : `스킬 <b class="num">${base.length}</b>`}</p>${D ? srLkF(lkN) : ''}</div>
    ${list.length ? `<div class="msa-l sr-l">${list.slice(0, N).map(s => srSkRow(s, D)).join('')}</div>${srMore(N, list.length, 'data-srsmore')}` : NORES()}</article>`;
  view.querySelector('[data-srsmore]')?.addEventListener('click', () => { S.srsN = N + SRS_N; const y = mainEl.scrollTop; renderSrSkills(q); mainEl.scrollTop = y; });
  view.querySelectorAll('[data-srf]').forEach(b => b.onclick = () => { S.srsN = SRS_N; S.srOwn = b.dataset.srf === '1'; const y = mainEl.scrollTop; renderSrSkills(q); mainEl.scrollTop = y; view.querySelector(`[data-srf="${b.dataset.srf}"]`)?.focus(); });
  view.querySelector('[data-srlkf]')?.addEventListener('click', () => { S.srLk = !S.srLk; S.srsN = SRS_N; const y = mainEl.scrollTop; renderSrSkills(q); mainEl.scrollTop = y; view.querySelector('[data-srlkf]')?.focus(); });
  srCrDd(view.querySelector('.srs-cr'), k => { S.srCr = k; S.srsN = SRS_N; const y = mainEl.scrollTop; renderSrSkills(q); mainEl.scrollTop = y; view.querySelector('[data-srcr]')?.focus(); });
  pkOnSync();
}
/* 커리어 고르기 드롭다운(사용자 지정 2026-12-04 — 브라우저 기본 셀렉트 대신): 버튼(아이콘 · 고른 커리어 · ⌄) + 목록(커리어 아이콘 · 이름 · 스킬 수 · 고른 것 체크).
   열면 고른 줄로 포커스 · ↑↓ Home End 옮김 · Enter Space 고름 · Esc 닫고 버튼으로(뒤 정보 패널은 그대로) · Tab · 바깥 누름 닫음 */
const srCrIc = k => k ? `<span class="srs-oi">${CI(k, 18)}</span>` : `<span class="srs-oi all">${I.grid}</span>`;
const srCrDd = (w, pick) => { const b = w.querySelector('[data-srcr]'), m = w.querySelector('.srs-m'), os = [...m.querySelectorAll('[role="option"]')];
  const out = e => { if (!w.contains(e.target)) set(false); };
  const set = (open, foc) => { m.hidden = !open; w.classList.toggle('on', open); b.setAttribute('aria-expanded', open);
    if (open) { const o = os.find(x => x.classList.contains('on')) || os[0]; o.focus({ preventScroll: true }); o.scrollIntoView({ block: 'nearest' }); document.addEventListener('pointerdown', out, true); }
    else { document.removeEventListener('pointerdown', out, true); if (foc) b.focus(); } };
  b.onclick = () => set(m.hidden);
  b.onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); set(true); } };
  m.onclick = e => { const o = e.target.closest('[role="option"]'); if (!o) return; set(false, true); if (!o.classList.contains('on')) pick(o.dataset.srco); };
  m.onkeydown = e => { const i = os.indexOf(document.activeElement), go = j => { e.preventDefault(); os[(j + os.length) % os.length].focus(); };
    if (e.key === 'ArrowDown') go(i + 1); else if (e.key === 'ArrowUp') go(i - 1); else if (e.key === 'Home') go(0); else if (e.key === 'End') go(os.length - 1);
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); os[i]?.click(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); set(false, true); }
    else if (e.key === 'Tab') set(false); };
};
/* 셀렉트 고르기 = 나열된 스킬이 필요한 커리어(마이커리어 먼저, 그다음 겹치는 스킬 많은 순) · (N) = 그 커리어에 드는 스킬 수 */
const srSkCareers = all => { const ks = new Set(all.map(s => s.k)), mine = new Set(S.auth ? S.careers : []);
  return CAREERS.map(c => [c.k, c.pool.filter(k => ks.has(k)).length]).filter(([, n]) => n).sort((a, b) => (mine.has(b[0]) - mine.has(a[0])) || b[1] - a[1] || a[0].localeCompare(b[0], 'ko')); };
/* 통합검색 커리어 전체보기(#srcareers/검색어 — 사용자 지정 2026-12-04): 스킬 전체보기와 같은 화면 부품(.msg.msa — 가운데 960 · ‹ 검색 결과 · 제목 · 설명 · 요약 줄 · 커리어 박스 3 · 2 · 1열).
   ‹ 검색 결과 = 그 검색 결과의 보던 자리로(브라우저 뒤로도 같음). 박스를 누르면 오른쪽 정보 패널 */
function renderSrCareers(q) {
  S.q = q; S.srRet = q;
  { const g = document.getElementById('gq'); if (g && document.activeElement !== g) { g.value = q; g.closest('.tsearch')?.classList.toggle('has-v', !!q); } }
  const cr = srCareers(q), mine = new Set(S.auth ? S.careers : []); cr.sort((a, b) => mine.has(b.k) - mine.has(a.k));
  view.innerHTML = `<article class="msg msa srs src"><a class="msg-back" href="#search/${encodeURIComponent(q)}">${I.left}<span>검색 결과</span></a>
    <h1>‘${esc(q)}’ 커리어</h1>
    <div class="msa-hd"><p class="msa-sum">커리어 <b class="num">${cr.length.toLocaleString()}</b></p></div>
    ${cr.length ? `<div class="msa-l sr-l sr-cl">${cr.map(c => srCrRow(c)).join('')}</div>` : NORES()}</article>`;
  pkOnSync();
}
const MC_TABS = ['학습 중', '학습 완료', '관심 목록', '증명서'];
const MC_T3 = ['학습 중', '학습 완료', '증명서'];
const MC_N = 12;   // 학습 중 · 학습 완료 = 12개씩 + [더 보기](학습관리 정책서 §4-1 — 눌러야 다음 12개, 탭을 바꾸면 처음부터)
I.doc = ic('<path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>', 16);
I.docL = ic('<path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>', 20);   // 같은 문서 아이콘 20 — 증명서 수강증 줄 오른쪽(열람하기)
const mcDone = cd => `<span class="mc-dn"><span class="mc-date">${MC_DATE[cd] || ''} 완료</span></span>`;   // 학습 완료 카드 아래 줄 = 완료일만
const mcDocBtn = cd => `<button type="button" class="mc-cvb" data-cvgo="${cd}" aria-label="수강증 보기" title="수강증">${I.doc}</button>`;   // 강의명 오른쪽 문서 아이콘(강의명 두 줄 높이) → 그 강의 수강증 보기(사용자 지정 2026-12-04 — 전에는 완료일 옆)
const mcDoneCard = (x, p) => card(x, { prog: p, right: mcDone(x.cd) }).replace('<article class="card ', '<article class="card mc-dc ');   // 2026-12-04: 학습 완료 썸네일은 옅게(딤)   // 2026-12-04: 강의명 오른쪽 문서 아이콘 뺌(강의명이 칸을 꽉 채움) · 진도 막대는 카드 맨 아래(썸네일 아래로 올렸다가 되돌림)
const cvGo = cd => { S.cvAsk = true; S.cvFrom = location.hash || '#mycourses'; go(`mycourses/${cd}`); };   // 수강증 보기로 들어가 그 안에서 성명 확인 창   // 탭으로 보이는 셋(사용자 지정 2026-12-04) — 관심 목록은 탭 줄 맨 오른쪽 핀 버튼(마이 스킬 전체 '관심 스킬'과 같은 방식)
const mcPick = v => { S.mcShown = MC_N; S.mcTy = '전체'; if (v === '관심 목록') { if (S.mcTab === '관심 목록') S.mcTab = S.mcPrev || '학습 중'; else { S.mcPrev = MC_T3.includes(S.mcTab) ? S.mcTab : '학습 중'; S.mcTab = v; } } else S.mcTab = v; };   // 핀 = 누르면 관심 목록만, 다시 누르면 보던 탭으로
const mcLkBtn = (T, attr, sm) => { const on = T === '관심 목록', n = mcData('관심 목록', false).length; return `<button type="button" class="pill${sm ? ' sm' : ''} msa-lk mc-lk${on ? ' on' : ''}" ${attr}="관심 목록" aria-pressed="${on}" aria-label="관심 목록 ${n}개" title="관심 목록(핀으로 담은 강의)">${I.heart}<b class="num">${n}</b></button>`; };
/* 학습 중 = 영상 · 과정 · 시리즈에 카드뉴스 · 아티클도 섞임(사용자 지정 2026-12-05 — 읽기형도 진도가 있음: 아티클 = 읽은 스크롤, 카드뉴스 = 본 장 수) */
const mcLearn = () => { if (mcLearn.v) return mcLearn.v;   /* 2026-12-08(검토 댓글 「시작 전 케이스보다 학습 중 게이지 0으로」): 결제했지만 아직 시작하지 않은 과정 = 학습 중 진도 0(HLSP24776) */ const L = [['HLSP91107', 45], ['HLAP21002', 12], ['HLAP01419', 27], ['HLSP28153', 61], ['HLAP11549', 83], ['HLSP87929', 8], ['HLSP66712', 52], ['HLAP12798', 33], ['HLSP91572', 70], ['HLSP81072', 19], ['HLSP24776', 0], ['HLSP52740', 91], ['HLSP58051', 38], ['HLSP57835', 15], ['HLSP60224', 66], ['HLSP51266', 24]], has = new Set(L.map(x => x[0]));
  const of = ty => ALL.filter(x => info(x.cd).type === ty && !has.has(x.cd)).slice(0, 2).map(x => x.cd), [a1, a2] = of('아티클'), [c1, c2] = of('카드뉴스');
  if (c1) L.splice(1, 0, [c1, 40]); if (a1) L.splice(3, 0, [a1, 55]); if (c2) L.push([c2, 20]); if (a2) L.push([a2, 72]);
  return (mcLearn.v = L); };
const mcData = (T, fresh) => ({ '학습 중': fresh ? [] : mcLearn(), '학습 완료': fresh ? [] : CERT_PDF.map(x => [x.cd, 100]), '관심 목록': [...S.saved].map(cd => [cd, 0]), '증명서': fresh ? [] : CERT_PDF.map(x => [x.cd, 100]) }[T]);   // 학습 완료 = 수강증이 나온 과정(과정 완료 때 발급 — 정책서 「(완) 증명서 관리」 §2, 프리미엄 과정 포함)
const MC_DATE = Object.fromEntries(CERT_PDF.map(x => [x.cd, x.to]));   // 완료일 = 수강증 교육기간 끝   // 69차: 수료일(시안용 예시)
function renderMyclass() {
  if (S.auth) { location.replace('#dashboard'); return; }   // 2026-12-07: 모바일도 마이클래스 화면(#dashboard)으로 — 옛 목록 화면(#myclass)은 쓰지 않음   // PC · 태블릿에서는 #myclass(옛 목록 화면)를 쓰지 않고 마이클래스(#dashboard)로 — 모바일만 서랍 뒤 화면으로 남김(2026-12-04)
  const tabs = MC_TABS;
  const T = S.mcTab || '학습 중';
  const data = mcData(T, S.fresh);
  view.innerHTML = `${mh(`마이클래스 · ${T} ${data.length}개`, vp() !== 'mo' ? '왼쪽 맨 위 프로필을 누르면 마이클래스에서 학습 현황과 함께 볼 수 있어요' : '위쪽 프로필을 누르면 마이클래스에서 학습 현황을 함께 볼 수 있어요')}
    <section class="sec list"><div class="bar-f"><div class="pills">${tabs.map(t => `<button class="pill ${T === t ? 'on' : ''}" data-mc="${t}">${PT(t)}</button>`).join('')}</div><div class="pills"><button class="pill sm" aria-label="정렬: 최근 학습순">${I_SORT}<span>최근 학습순</span></button></div></div>
    ${data.length ? `<div class="cards">${data.map(([cd, p]) => card(course(cd), T === '관심 목록' ? {} : { prog: p, right: `<span class="pr">${p}<small>%</small></span>` })).join('')}</div>` : `<div class="nores">아직 ${T} 항목이 없어요. 홈의 추천에서 첫 강의를 골라 보세요.</div>`}</section>`;
  view.querySelectorAll('[data-mc]').forEach(b => b.onclick = () => { S.mcTab = b.dataset.mc; renderMyclass(); });
}

/* 로그인·맵 만드는 중 화면 배경 — 스킬 갤럭시(skill-galaxy-v2 새 스타일·다크)의 '흘러가는 별 공간'과 같은 그림·움직임 */
function skyMount() { document.querySelectorAll('canvas.au-sky:not([data-on])').forEach(skyRun); }
function skyRun(cv, o = {}) {   // 71차: o.n = 별 개수(기본 300), o.net = false면 큰 구 윤곽선 없이(좁은 왼쪽 메뉴용)
  cv.dataset.on = '1';
  const ctx = cv.getContext('2d'), st = [], N = o.n || 300, TN = ['255,255,255', '236,238,242', '210,214,222'];
  let w = 0, h = 0, dust = null, last = performance.now();
  for (let i = 0; i < N; i++) { const z = Math.pow(Math.random(), 1.8) * .9 + .1; st.push({ x: Math.random(), y: Math.random(), z, tw: Math.random() * 6.28, ci: i, big: i % 29 === 0 }); }
  function makeNet() {   // 큰 구 윤곽과 고운 입자 — 한 번 그려 두고 매 프레임 바닥에 깐다
    const dpr = Math.min(2, devicePixelRatio || 1), c = document.createElement('canvas'); c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const ink = 'rgba(255,255,255,', cx = w * .47, cy = h * .5, R = Math.max(w, h) * .6; g.lineWidth = 1;
    if (o.net !== false) { g.strokeStyle = ink + '.07)'; g.beginPath(); g.ellipse(cx, cy, R, R * .96, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = ink + '.045)'; g.beginPath(); g.ellipse(cx, cy, R * .5, R * .96, 0, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.ellipse(cx, cy, R, R * .34, 0, 0, Math.PI * 2); g.stroke(); }
    const n = Math.round(w * h / 110); for (let i = 0; i < n; i++) { g.fillStyle = ink + (Math.random() * .035).toFixed(3) + ')'; g.fillRect(Math.random() * w, Math.random() * h, 1, 1); }
    dust = c;
  }
  function size() { const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); w = r.width; h = r.height; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dust = null; }
  const ro = new ResizeObserver(size); ro.observe(cv); size();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, wrap = (v, m) => ((v + 6) % (m + 12) + (m + 12)) % (m + 12) - 6;
  function frame(now) {
    if (!cv.isConnected) { ro.disconnect(); return; }   // 화면이 바뀌면 멈춘다
    const dt = Math.min(50, now - last) / 1000; last = now;
    if (w < 1 || h < 1) return requestAnimationFrame(frame);
    ctx.clearRect(0, 0, w, h);
    if (!dust) makeNet(); ctx.drawImage(dust, 0, 0, w, h);
    for (const s of st) {
      let px = s.x * w, py = s.y * h;
      const mx = (reduce ? 0 : -16 * s.z) * dt, my = (reduce ? 0 : 5 * s.z) * dt;   // 깊이별 속도가 다른 일정한 흐름
      px += mx; py += my;
      if (px < -6 || px > w + 6 || py < -6 || py > h + 6) { px = wrap(px, w); py = wrap(py, h); }
      s.x = px / w; s.y = py / h; s.tw += dt * (.6 + s.z * 1.6);
      const a = (.14 + .5 * s.z) * (.6 + .4 * Math.sin(s.tw)), col = TN[s.ci % TN.length], sz = .6 + s.z * 1.8;
      if (s.big) { const r = sz * 3.5, rg = ctx.createRadialGradient(px, py, 0, px, py, r); rg.addColorStop(0, `rgba(${col},${Math.min(1, a * .6).toFixed(3)})`); rg.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = rg; ctx.fillRect(px - r, py - r, r * 2, r * 2); }
      ctx.fillStyle = `rgba(${col},${Math.min(1, a + .1).toFixed(3)})`; ctx.beginPath(); ctx.arc(px, py, sz / 2, 0, 6.2832); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
/* ---------- [E02] 로그인 · 온보딩 · 마이커리어 · 홈 만들기 — 왼쪽 갤럭시 그림 + 오른쪽 입력의 두 칸 화면 ---------- */
const AU_STEPS = ['로그인', '시작하기', '마이커리어', '내 갤럭시'];
function authShell(step, inner) {
  requestAnimationFrame(skyMount);
  return `<div class="au"><aside class="au-side"><canvas class="au-sky" aria-hidden="true"></canvas>
    <div class="au-top"><a class="au-brand" href="#${S.auth ? 'home' : 'guest'}" aria-label="휴넷 유니버시티 홈">${HU_LOGO}</a>
      <div class="au-copy"><b>배운 만큼 성장이<br>눈에 보이는 HU</b><p>목표 커리어를 정하면 필요한 스킬과 콘텐츠가<br>하나의 지도로 이어져요</p></div></div>
    <div class="au-art">${gxGuestArt()}</div>
    </aside>
    <section class="au-main"><div class="au-card">${inner}</div></section></div>`;
}
/* 온보딩 혜택 아이콘 = 갤럭시 세 갈래 기호 그대로(스킬 = 주황 육각형 · 콘텐츠 = 초록 동그라미 · 커리어 = 파랑 둥근 네모, 흰 기호)
   눈으로 같은 크기(사용자 지정): 동그라미 지름 32 · 육각형 높이 32(+테두리) · 네모 한 변 31 — 육각형이 크고 네모가 작아 보이던 것을 맞춤 */
const AU_R = { content: 16, skill: 16, career: 17.2 };
/* HU 가로형 로고(Figma HU_brand · logo/horizontal/mono 143:687, 원본 img/hu-logo-horizontal.svg) — 글자색(currentColor)으로 칠함.
   HU_LOGO = 마크 + 'hunet university' 한 줄 · HU_MARK = 마크만(좁은 화면 위쪽 바). 마크는 <g class="lg-m">라 위쪽 바에서는 브랜드 빨강(#FF0019, Figma logo/horizontal/color 143:662) · 로그인 왼쪽 패널은 흰색 그대로 */
const HU_LOGO = '<svg class="lg-full" viewBox="0 0 995 120" fill="currentColor" aria-hidden="true" focusable="false"><g class="lg-m"><path d="M68.0652 113.817V60.764C68.0652 59.7536 66.7327 59.3879 66.2195 60.2562L25.2732 114.478C24.3831 115.985 22.7612 116.908 21.0137 116.908H3.09088C1.38162 116.908 0 115.521 0 113.817V3.09635C0 1.38708 1.38708 0 3.09088 0H19.3809C21.0956 0 22.4772 1.38708 22.4772 3.09635V93.8189C22.4772 94.9113 23.7879 95.4682 24.5742 94.7092L63.1885 43.2289C64.1225 42.2623 65.4113 41.7106 66.7547 41.7106H87.4517C89.1609 41.7106 90.5425 43.0976 90.5425 44.8016V113.817C90.5425 115.526 89.1554 116.908 87.4517 116.908H71.1614C69.4522 116.908 68.0706 115.521 68.0706 113.817H68.0652Z"/><path d="M87.2221 0H71.3853C69.5517 0 68.0652 1.48653 68.0652 3.32024V19.157C68.0652 20.9907 69.5517 22.4772 71.3853 22.4772H87.2221C89.0559 22.4772 90.5422 20.9907 90.5422 19.157V3.32024C90.5422 1.48653 89.0559 0 87.2221 0Z"/><path d="M199.799 0H183.553C181.844 0 180.462 1.38708 180.462 3.09088V74.3017C180.577 89.6576 176.432 107.635 157.646 107.226C138.893 107.613 134.76 89.625 134.874 74.3017V3.09088C134.874 1.38162 133.487 0 131.783 0H115.537C113.828 0 112.446 1.38708 112.446 3.09088V74.1979C112.293 98.9743 132.712 120.146 157.646 119.999C182.597 120.184 203.06 98.9905 202.901 74.1979V3.09088C202.901 1.38162 201.514 0 199.81 0H199.799Z"/></g><g><path d="M282.741 88.2026H272.3V13.8245H282.543V41.5654H283.229C285.715 35.5041 290.695 31.7049 298.939 31.7049C309.823 31.7049 317.089 38.7953 317.089 52.7647V88.2093H306.651V54.1035C306.651 45.8854 302.455 41.1565 295.431 41.1565C288.406 41.1565 282.747 46.2416 282.747 55.1257V88.2093L282.741 88.2026Z"/><path d="M363.346 32.4174H373.686V88.2026H363.536V78.5465H362.949C360.509 84.5026 355.093 88.9214 347.141 88.9214C336.896 88.9214 329.676 81.6795 329.676 67.8619V32.4174H340.115V66.5228C340.115 74.1276 344.507 78.9557 350.845 78.9557C356.652 78.9557 363.34 74.4839 363.34 64.9862V32.4174H363.346Z"/><path d="M396.818 88.2026H386.377V32.4173H396.428V41.5587H397.015C399.502 35.5501 404.727 31.6985 412.626 31.6985C423.51 31.6985 430.725 38.9404 430.679 52.7581V88.2026H420.338V54.0968C420.292 45.9776 416.143 41.1499 409.119 41.1499C402.095 41.1499 396.824 46.235 396.824 55.1193V88.2026H396.818Z"/><path d="M441.028 60.6728C440.981 43.5181 450.737 31.7051 465.522 31.7051C477.574 31.7051 489.042 39.5673 489.042 59.7496V63.6541H451.376C451.666 74.2861 457.622 80.2947 466.308 80.2947C472.21 80.2947 476.062 77.6235 477.823 74.2334H488.362C486.023 83.2759 477.878 89.3372 466.216 89.3372C450.604 89.3372 440.996 77.9864 441.039 60.6728H441.028ZM478.794 55.4296C478.794 46.9541 473.569 40.6884 465.623 40.7413C457.278 40.6884 451.865 47.5741 451.423 55.4296H478.794Z"/><path d="M524.172 41.1496H513.343V71.7663C513.389 78.0847 516.315 79.2127 519.687 79.2653C521.196 79.2653 523.492 79.1138 524.955 78.9554V88.5123C523.538 88.7167 521.297 88.9214 518.42 88.9214C510.275 88.9214 502.907 84.1923 503 74.022V41.1496H495.189V32.417H503V19.0612H513.343V32.417H524.172V41.1496Z"/><path d="M592.389 32.4174H602.73V88.2026H592.58V78.5465H591.993C589.553 84.5026 584.137 88.9214 576.182 88.9214C565.94 88.9214 558.717 81.6795 558.717 67.8619V32.4174H569.158V66.5228C569.158 74.1276 573.551 78.9557 579.889 78.9557C585.695 78.9557 592.384 74.4839 592.384 64.9862V32.4174H592.389Z"/><path d="M625.862 88.2026H615.421V32.4173H625.472V41.5587H626.059C628.545 35.5501 633.771 31.6985 641.67 31.6985C652.554 31.6985 659.769 38.9404 659.722 52.7581V88.2026H649.382V54.0968C649.336 45.9776 645.186 41.1499 638.163 41.1499C631.139 41.1499 625.868 46.235 625.868 55.1193V88.2026H625.862Z"/><path d="M677.682 10.8434C681.244 10.8434 684.22 13.719 684.22 17.3136C684.22 20.9082 681.244 23.8366 677.682 23.7839C674.076 23.8366 671.095 20.9082 671.049 17.3136C671.095 13.719 674.076 10.8434 677.682 10.8434ZM672.413 32.4174H682.855V88.2026H672.413V32.4174Z"/><path d="M721.793 88.2026H710.573L691.347 32.4174H702.567L715.937 75.2553H716.426L729.794 32.4174H741.013L721.787 88.2026H721.793Z"/><path d="M745.313 60.6728C745.267 43.5181 755.023 31.7051 769.81 31.7051C781.859 31.7051 793.33 39.5673 793.33 59.7496V63.6541H755.662C755.951 74.2861 761.907 80.2947 770.594 80.2947C776.498 80.2947 780.35 77.6235 782.111 74.2334H792.651C790.308 83.2759 782.163 89.3372 770.501 89.3372C754.89 89.3372 745.275 77.9864 745.327 60.6728H745.313ZM783.079 55.4296C783.079 46.9541 777.857 40.6884 769.908 40.7413C761.566 40.6884 756.15 47.5741 755.708 55.4296H783.079Z"/><path d="M803.67 32.4173H813.724V41.2554H814.311C816.263 35.2996 821.578 31.5467 827.777 31.5996C829.044 31.5467 831.097 31.7051 832.17 31.804V42.2845C831.293 42.0798 828.853 41.6183 826.702 41.6709C819.481 41.6183 814.112 46.9078 814.112 54.2027V88.2092H803.67V32.424V32.4173Z"/><path d="M859.689 40.3321C853.738 40.3321 849.49 43.5707 849.536 47.8314C849.49 51.1159 851.977 53.4838 857.835 54.9215L866.224 56.9795C875.98 59.2878 880.713 64.1685 880.759 72.0833C880.713 82.1482 872.614 89.3439 859.102 89.3439C846.364 89.3439 838.852 83.3881 837.533 73.0065H848.172C849.103 78.039 852.708 80.5584 859 80.5058C865.735 80.5584 870.075 77.5772 870.127 72.901C870.081 69.3065 867.542 66.9915 861.93 65.6064L853.634 63.7596C844.068 61.5502 839.095 56.1551 839.095 48.4514C839.095 38.5382 847.295 31.7051 859.587 31.7051C871.882 31.7051 878.761 38.0238 879.791 47.627H869.74C868.762 43.2078 865.446 40.3321 859.689 40.3321Z"/><path d="M896.186 10.8434C899.748 10.8434 902.724 13.719 902.724 17.3136C902.724 20.9082 899.748 23.8366 896.186 23.7839C892.58 23.8366 889.599 20.9082 889.553 17.3136C889.599 13.719 892.58 10.8434 896.186 10.8434ZM890.918 32.4174H901.359V88.2026H890.918V32.4174Z"/><path d="M938.834 41.1496H928.005V71.7663C928.051 78.0847 930.977 79.2127 934.349 79.2653C935.858 79.2653 938.154 79.1138 939.617 78.9554V88.5123C938.2 88.7167 935.957 88.9214 933.082 88.9214C924.937 88.9214 917.569 84.1923 917.662 74.022V41.1496H909.852V32.417H917.662V19.0612H928.005V32.417H938.834V41.1496Z"/><path d="M949.862 108.853V99.7119C951.036 99.8175 953.08 99.8634 954.544 99.9163C957.762 99.8634 960.448 99.659 962.935 92.6215L964.201 88.9214L944.782 32.4174H955.908L969.279 75.6709H969.866L983.234 32.4174H994.453L972.596 95.5961C969.522 104.434 964.155 109.104 955.423 109.157C953.271 109.104 951.175 109.051 949.862 108.847V108.853Z"/></g></svg>';
const HU_MARK = '<svg class="lg-mark" viewBox="0 0 203 120" fill="currentColor" aria-hidden="true" focusable="false"><g class="lg-m"><path d="M68.0652 113.817V60.764C68.0652 59.7536 66.7327 59.3879 66.2195 60.2562L25.2732 114.478C24.3831 115.985 22.7612 116.908 21.0137 116.908H3.09088C1.38162 116.908 0 115.521 0 113.817V3.09635C0 1.38708 1.38708 0 3.09088 0H19.3809C21.0956 0 22.4772 1.38708 22.4772 3.09635V93.8189C22.4772 94.9113 23.7879 95.4682 24.5742 94.7092L63.1885 43.2289C64.1225 42.2623 65.4113 41.7106 66.7547 41.7106H87.4517C89.1609 41.7106 90.5425 43.0976 90.5425 44.8016V113.817C90.5425 115.526 89.1554 116.908 87.4517 116.908H71.1614C69.4522 116.908 68.0706 115.521 68.0706 113.817H68.0652Z"/><path d="M87.2221 0H71.3853C69.5517 0 68.0652 1.48653 68.0652 3.32024V19.157C68.0652 20.9907 69.5517 22.4772 71.3853 22.4772H87.2221C89.0559 22.4772 90.5422 20.9907 90.5422 19.157V3.32024C90.5422 1.48653 89.0559 0 87.2221 0Z"/><path d="M199.799 0H183.553C181.844 0 180.462 1.38708 180.462 3.09088V74.3017C180.577 89.6576 176.432 107.635 157.646 107.226C138.893 107.613 134.76 89.625 134.874 74.3017V3.09088C134.874 1.38162 133.487 0 131.783 0H115.537C113.828 0 112.446 1.38708 112.446 3.09088V74.1979C112.293 98.9743 132.712 120.146 157.646 119.999C182.597 120.184 203.06 98.9905 202.901 74.1979V3.09088C202.901 1.38162 201.514 0 199.81 0H199.799Z"/></g></svg>';
const auSym = k => `<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">${symShape(k, 20, 20, AU_R[k], DOMC[k])}</svg>`;
/* V5 4차: 로그인 = ① 방법 고르기(간편 로그인 동그라미 4개 + 이메일) → 간편 로그인은 바로 온보딩,
   ② 이메일은 한 화면에 한 가지씩 묻는 단계(#login/email): 이메일 → (회원) 비밀번호 → 로그인 / (처음) 이름 → 비밀번호 만들기 → 약관 동의 → 가입.
   새 칸은 위에 열리고 앞에서 입력한 칸은 아래에 남는다(누르면 그 단계로). 시안: LG_MEMBERS에 있는 이메일·아이디 = 기존 회원 */
const LG_SNS = [
  ['kakao', '카카오', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#191919" d="M12 3.6c-5.3 0-9.6 3.4-9.6 7.6 0 2.7 1.8 5.1 4.5 6.4l-.9 3.4c-.1.3.3.6.5.4l4-2.7c.5.1 1 .1 1.5.1 5.3 0 9.6-3.4 9.6-7.6S17.3 3.6 12 3.6z"/></svg>'],
  ['naver', '네이버', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M14.6 12.5 9.2 4.8H4.8v14.4h4.6v-7.7l5.4 7.7h4.4V4.8h-4.6z"/></svg>'],
  ['apple', '애플', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M16.4 12.6c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-2.9-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.8 1.1 9 .8 1.1 1.7 2.3 2.9 2.2 1.1 0 1.6-.7 2.9-.7 1.4 0 1.8.7 3 .7 1.2 0 2-1.1 2.7-2.2.9-1.2 1.2-2.4 1.2-2.5 0 0-2.4-.9-2.5-3.6zM14.2 5.9c.6-.8 1-1.8.9-2.9-.9 0-2 .6-2.6 1.4-.6.7-1.1 1.7-.9 2.7 1 .1 2-.5 2.6-1.2z"/></svg>'],
  ['google', '구글', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6C4.7 19.8 8.1 22 12 22z"/><path fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1C2.4 8.8 2 10.4 2 12s.4 3.2 1.1 4.6z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 3 14.7 2 12 2 8.1 2 4.7 4.2 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6z"/></svg>']];
const LG_MEMBERS = ['kim.hunet@example.com', 'hana.lee@example.com', 'hunet1234', 'hunet5678'];
/* 휴넷 아이디 전환(「HU 회원 전환 플로우」 5402362238) 동작 메모(화면에는 안 보임): 기존 아이디 → 이름 · 가입할 때 등록한 이메일.
   hunet5678의 이메일은 이미 HU 계정이 있어 쓸 수 없음(used — 정책 T-07), 표에 없는 아이디는 hunet1234 값을 씀 */
const LG_LEGACY = { hunet1234: { name: '김휴넷', mail: 'kimhunet90@example.com' }, hunet5678: { name: '이하나', mail: 'hana.lee@example.com', used: true } };
const LG_AGREE = [['req', '휴넷 유니버시티 이용약관'], ['req', '개인정보 수집 · 이용 동의'], ['req', '만 14세 이상이에요'], ['opt', '마케팅 정보 수신 동의(이메일 · 문자)']];
/* 약관 보기(동의 단계 항목 오른쪽 ›): 필터 창과 같은 틀(.flt-ov · .flt — PC 가운데 창, 모바일 아래에서 올라오는 시트) + 약관 본문(더미 문구).
   아래 [동의하기] = 그 항목을 체크하고 닫음(이미 체크했으면 [확인]). 닫기 · 바깥 · Esc는 체크를 바꾸지 않음. 문서가 없는 '만 14세 이상'에는 › 없음 */
const LG_DOC_DATE = '2026년 12월 1일';
const lgA = (h, ...b) => `<h3>${h}</h3>${b.join('')}`, lgP = t => `<p>${t}</p>`, lgOL = a => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const LG_DOC = {
  '휴넷 유니버시티 이용약관':
    lgA('제1조 (목적)', lgP('이 약관은 주식회사 휴넷(이하 "회사")이 제공하는 휴넷 유니버시티 및 관련 서비스(이하 "서비스")의 이용과 관련하여 회사와 회원 사이의 권리, 의무, 책임 사항과 그 밖에 필요한 사항을 정하는 것을 목적으로 합니다.'))
    + lgA('제2조 (용어의 정의)', lgOL(['"회원"이란 이 약관에 동의하고 회사와 서비스 이용계약을 맺은 사람을 말합니다.', '"콘텐츠"란 회사가 서비스에서 제공하는 강의 영상, 학습 자료, 퀴즈 등 모든 정보를 말합니다.', '"멤버십"이란 정해진 기간 동안 회사가 정한 콘텐츠를 이용할 수 있는 유료 이용권을 말합니다.', '"스킬"이란 회원이 콘텐츠를 학습하며 쌓은 역량을 서비스 기준에 따라 나타낸 것을 말합니다.']))
    + lgA('제3조 (약관의 게시와 개정)', lgOL(['회사는 이 약관을 회원이 쉽게 알 수 있도록 서비스 화면에 게시합니다.', '회사는 관련 법령을 위반하지 않는 범위에서 이 약관을 개정할 수 있습니다.', '약관을 개정할 때에는 적용일과 개정 사유를 밝혀 적용일 7일 전부터 공지합니다. 다만 회원에게 불리하게 바뀌는 경우에는 30일 전부터 공지합니다.']))
    + lgA('제4조 (이용계약의 성립)', lgOL(['이용계약은 가입 신청자가 이 약관에 동의하고 가입을 신청한 뒤 회사가 이를 승낙하면 성립합니다.', '회사는 다른 사람의 정보를 쓰거나 사실과 다른 정보를 적은 경우, 만 14세 미만인 경우에는 승낙하지 않거나 나중에 이용계약을 해지할 수 있습니다.']))
    + lgA('제5조 (회원 정보의 변경)', lgP('회원은 마이클래스의 회원정보에서 언제든지 자신의 정보를 보고 고칠 수 있습니다. 닉네임은 다른 회원에게 불쾌감을 주지 않는 범위에서 자유롭게 정할 수 있습니다.'))
    + lgA('제6조 (서비스의 제공)', lgOL(['회사는 회원에게 학습 콘텐츠, 스킬 갤럭시 등 학습 현황과 스킬 분석, 증명서 발급, 그 밖에 회사가 정하는 서비스를 제공합니다.', '서비스는 연중무휴 하루 24시간 제공을 원칙으로 합니다. 다만 시스템 점검 등 필요한 경우에는 미리 알리고 잠시 중단할 수 있습니다.']))
    + lgA('제7조 (회원의 의무)', lgP('회원은 다음 행위를 해서는 안 됩니다.') + lgOL(['콘텐츠를 허락 없이 복제 · 배포하거나 상업적으로 이용하는 행위', '계정을 다른 사람과 함께 쓰거나 넘겨주는 행위', '서비스 운영을 방해하는 행위']))
    + lgA('제8조 (계약 해지)', lgP('회원은 언제든지 마이클래스의 설정에서 탈퇴를 신청할 수 있으며, 회사는 관련 법령에 따라 이를 바로 처리합니다.'))
    + lgA('부칙', lgP(`이 약관은 ${LG_DOC_DATE}부터 시행합니다.`)),
  '개인정보 수집 · 이용 동의':
    lgP('주식회사 휴넷(이하 "회사")은 휴넷 유니버시티 회원가입과 서비스 제공을 위해 아래와 같이 개인정보를 수집 · 이용합니다.')
    + lgA('1. 수집 항목과 이용 목적', `<table><thead><tr><th>수집 항목</th><th>이용 목적</th><th>보유 기간</th></tr></thead><tbody>
      <tr><td>이메일(아이디), 비밀번호, 닉네임</td><td>회원 식별, 가입 의사 확인, 로그인</td><td>회원 탈퇴 시까지</td></tr>
      <tr><td>학습 이력, 스킬 정보</td><td>맞춤 콘텐츠 추천, 스킬 갤럭시 제공, 증명서 발급</td><td>회원 탈퇴 시까지</td></tr>
      <tr><td>접속 기록, 기기 정보</td><td>부정 이용 방지, 서비스 안정성 확보</td><td>3개월</td></tr></tbody></table>`)
    + lgA('2. 보유 및 이용 기간', lgP('회사는 회원 탈퇴 시 개인정보를 지체 없이 파기합니다. 다만 관련 법령에 따라 보존해야 하는 정보는 그 법령에서 정한 기간 동안 보관합니다.'))
    + lgA('3. 동의를 거부할 권리', lgP('개인정보 수집 · 이용에 동의하지 않을 수 있습니다. 다만 필수 항목에 동의하지 않으면 회원가입을 할 수 없습니다.')),
  '마케팅 정보 수신 동의(이메일 · 문자)':
    lgP('회사는 아래 목적으로 광고성 정보를 보내기 위해 동의를 받습니다.')
    + lgA('1. 이용 목적', lgP('새 콘텐츠, 이벤트, 할인 혜택 안내와 회원에게 맞춘 학습 정보 제공'))
    + lgA('2. 수집 항목', lgP('이메일, 휴대전화 번호'))
    + lgA('3. 받는 방법', lgP('이메일, 문자(SMS · 알림톡)'))
    + lgA('4. 보유 기간', lgP('동의를 철회하거나 회원 탈퇴 시까지'))
    + `<p class="note">동의하지 않아도 서비스는 그대로 이용할 수 있어요. 동의한 뒤에도 설정의 알림 받기에서 언제든지 철회할 수 있어요.</p>`
};
function lgDoc(i) {
  const L = S.lg, [t, n] = LG_AGREE[i], body = LG_DOC[n], AG = L.agree; if (!body) return;
  const o = document.createElement('div'); o.id = 'lgDocOv'; o.className = 'flt-ov';
  o.innerHTML = `<div class="flt lg-doc" role="dialog" aria-modal="true" aria-labelledby="lgDocT">
    <header class="flt-h"><b id="lgDocT">${n}</b><button class="flt-x" data-dclose aria-label="닫기">${I.x}</button></header>
    <div class="flt-b lg-doc-b" tabindex="0"><p class="lg-doc-meta"><em class="${t}">${t === 'req' ? '필수' : '선택'}</em><span>시행일 ${LG_DOC_DATE}</span></p>${body}</div>
    <footer class="flt-f"><button class="btn ink" data-dok>${AG[i] ? '확인' : '동의하기'}</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => {
    if (e.key === 'Escape') return close(false);
    if (e.key !== 'Tab') return;   // 창 안에서만 돌게
    const f = [...o.querySelectorAll('button, [tabindex="0"]')], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };
  const close = ok => {
    if (ok) AG[i] = true;
    o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key);
    lgDraw(false); const v = document.querySelector(`[data-lgview="${i}"]`); if (v) v.focus();
  };
  o.onclick = e => { if (e.target === o) close(false); };
  o.querySelector('[data-dclose]').onclick = () => close(false);
  o.querySelector('[data-dok]').onclick = () => close(true);
  document.addEventListener('keydown', key);
  requestAnimationFrame(() => o.querySelector('[data-dclose]').focus());
}
const LG_MKT = LG_AGREE.findIndex(([t]) => t === 'opt');   // 약관 동의의 [선택] 마케팅 정보 수신 동의
const lgFresh = () => ({ step: 'email', email: '', nick: '', nickEd: false, pw: '', jvMail: '', agree: LG_AGREE.map(([t]) => t === 'req') });   // 아이디(이메일) 저장 없음(사용자 지정 2026-12-03) — 늘 빈 칸에서 시작
S.lg = lgFresh();
const LG_STEP = {   // 제목 · 열린 칸(위부터) · 도움말 · 버튼 · 이전 단계
  email: { t: '이메일 또는 휴넷 아이디로<br>로그인해 주세요', d: '휴넷 아이디로 로그인하면 이메일 계정으로 전환돼요', f: ['email', 'pw'], go: '로그인', back: null },   // 2026-12-08: 이메일 + 비밀번호 한 화면(lgFormDraw)   // 기존 휴넷 아이디 회원도 여기로(첫 화면 전환 버튼 대신, 사용자 지정)
  pw: { t: '비밀번호를 입력해 주세요', f: ['pw', 'email'], go: '로그인', back: 'email' },
  // 처음 온 사람: 이메일 → 이메일 인증(인증번호 6자리) → 비밀번호 만들기 → 닉네임 → 동의(계정 정보 먼저, 프로필은 그다음)
  newpw: { t: '사용할 비밀번호를<br>만들어 주세요', f: ['pw', 'email'], go: '다음', back: 'email' },   // 이메일 인증(verify, rsDraw가 그림)을 마친 뒤
  nick: { t: '닉네임을 정해 주세요', d: '휴넷 유니버시티에서 나를 나타내는 이름이에요', f: ['nick', 'pw', 'email'], go: '다음', back: 'newpw' },
  agree: { t: '서비스 이용에 꼭 필요한<br>동의만 추렸어요', f: [], go: '동의하고 가입하기', back: 'nick' },
  // SNS로 처음 온 사람(HU 필수 단계, 사용자 지정): 닉네임(자동 배정 · 다시 만들기 · 고칠 수 있음) + SNS 계정 이메일(불러옴 · 고칠 수 없음) + 약관 동의 한 화면 → 온보딩
  sns: { t: '닉네임과 약관만 확인하면<br>바로 시작해요', f: ['nick', 'email'], go: '동의하고 시작하기', back: 'snsq' },
  // 2026-12-07(dev /signup/social · 소셜 로그인 정책서): 처음 보는 SNS 계정이면 가입 전에 먼저 묻는다 — 휴넷 아이디가 있으면 그 아이디로 로그인(→ 이메일 계정 전환), 처음이면 위 sns 단계로
  snsq: { t: '휴넷에 이미<br>계정이 있나요?', d: '휴넷 아이디가 있다면 그 아이디로 로그인해야 학습 기록을 이어서 볼 수 있어요', f: [], go: '다음', back: null }
};
const LG_F = { email: ['이메일 또는 휴넷 아이디', 'email', 'username', '이메일 또는 휴넷 아이디를 입력해 주세요'], nick: ['닉네임', 'text', 'nickname', '닉네임'], pw: ['비밀번호', 'password', 'current-password', '비밀번호'] };
const LG_FSTEP = { email: 'email', nick: 'nick', pw: 'newpw' };   // 아래에 남은 칸을 누르면 돌아갈 단계
/* 닉네임(회원가입 정책서 §4-1 · §4-5): 들어오면 자동으로 채움 = 형용사 + 명사(2자) + 네 자리 숫자(1000~9999), 10자 이하.
   [다시 만들기]로 새로 뽑거나 직접 고쳐 씀. 직접 고치면 2~10자 · 완성형 한글 · 영문 · 숫자만(공백 · 기호 · 자음/모음 단독 불가) · 금칙어를 바로 확인.
   자동 생성값은 확인을 마친 상태로 시작(안내 문구 없음). 중복 확인은 서버 몫 */
const NICK_ADJ = '행복한 성실한 든든한 씩씩한 슬기로운 용감한 따뜻한 재빠른 반짝이는 부지런한 명랑한 상냥한 다정한 정직한 친절한 의젓한 꿋꿋한 야무진 똑똑한 지혜로운 자유로운 평화로운 향기로운 눈부신 빛나는 귀여운 상큼한 산뜻한 포근한 넉넉한 듬직한 차분한 활기찬 해맑은'.split(' ');
const NICK_NOUN = '판다 펭귄 수달 고래 토끼 사슴 기린 오리 사자 표범 비버 낙타 해마 담비 거북 나비 참새 까치 악어 상어 치타 잉어 거위 새우 벌새 물범 매미 여치 반디 개미 물소'.split(' ');
const NICK_BADNUM = /1818|4989|2424|4444|69/, NICK_BAN = ['admin', '관리자', 'hu운영팀', '운영자'];
const lgPick = a => a[Math.floor(Math.random() * a.length)];
function lgNickGen(prev) { let n; do { let d; do d = String(1000 + Math.floor(Math.random() * 9000)); while (NICK_BADNUM.test(d)); n = lgPick(NICK_ADJ) + lgPick(NICK_NOUN) + d; } while (n === prev || n.length > 10); return n; }
const lgNickMsg = v => /[^가-힣A-Za-z0-9]/.test(v) ? '닉네임에 사용할 수 없는 문자가 있어요. (한글·영문·숫자만)' : v.length < 2 ? '닉네임은 2자 이상이어야 해요' : NICK_BAN.some(w => v.toLowerCase().includes(w)) ? '사용할 수 없는 닉네임이에요' : '';
const lgPwOk = v => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v);
/* 새 비밀번호 조건 안내 = 칸 아래 회색 한 줄 + 틀릴 때만 그 자리에 빨간 오류 하나(A안 — 가입 · 비밀번호 재설정 · 전환 · 비밀번호 변경 공통, 2026-12-05 사용자 지정).
   오류는 칸을 벗어날 때 처음 보이고, 그 뒤로는 입력할 때마다 다시 판단(맞으면 안내 줄로 돌아감). 32자는 칸에서 막음 */
const PW_HINT_NEW = '영문과 숫자를 함께 넣어 8자 이상으로 만들어요', PW_HINT_DIFF = '영문과 숫자를 함께 넣어 8자 이상, 이전과 다른 비밀번호로 만들어요';   // 최대 32자는 안내하지 않음(칸에서 막음 — 2026-12-05 사용자 지정)
const pwRuleMsg = v => !v ? '' : !(/[A-Za-z]/.test(v) && /\d/.test(v)) ? '영문과 숫자를 함께 넣어 주세요' : v.length < 8 ? '8자 이상 입력해 주세요' : '';
const pwHintHTML = (id, text) => `<p class="pwc-hint" id="${id}">${text}</p><span class="lg-err" id="${id}Err" role="alert" hidden></span>`;
const pwRuleShow = (inp, id, m) => { const e = document.getElementById(id + 'Err'), f = inp && inp.closest('.lg-f'); if (!e || !f) return; e.textContent = m || ''; e.hidden = !m; f.classList.toggle('err', !!m); };
/* 비밀번호 보기/숨기기(로그인 정책서 §2 · §4-1): 처음엔 가림(눈에 사선) → 누르면 글자가 보임(눈) */
const LG_EYE = [ic('<path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/>', 18),
  ic('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 18)];
const LG_REGEN = ic('<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>', 18);   // 닉네임 다시 만들기(새로고침, 눈 아이콘과 같은 선 · 작게)
const LG_CLR = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M7 7l6 6M13 7l-6 6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';
/* 로그인 정책서 §4-2: @가 있으면 이메일 형식(로컬부@도메인)이 맞아야 [다음]이 켜지고, 틀리면 칸 아래에 알린다(서버 호출 없음).
   @가 없으면 기존 휴넷 아이디(HU 회원 전환 플로우 §4-1 — 한 칸 입력)로 본다 */
const lgIdOk = v => { v = v.trim(); return v.includes('@') ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : /^\S+$/.test(v); };
const lgIdBad = v => S.lg && S.lg.join ? !!v.trim() && !rsMailOk(v) : v.trim().includes('@') && !lgIdOk(v);   // 회원가입 = 이메일 형식만
const LG_ID_MSG = '찾을 수 없는 아이디예요. 회원 전환을 완료했다면 이메일로 로그인해 주세요.';
const lgPwKey = L => L.email.trim().toLowerCase() + '\n' + L.pw;   // 틀린 비밀번호는 그 계정 · 그 값에서만 막음
// 다음 버튼 = 필수를 다 채우고 오류가 없을 때만 켜짐. 누른 뒤 막힌 값(없는 아이디 · 틀린 비밀번호)은 고칠 때까지 꺼 둠
const lgCan = () => { const L = S.lg; return L.step === 'snsq' ? !!L.snsPick : L.step === 'email' ? (L.join ? rsMailOk(L.email) && L.email.trim().toLowerCase() !== L.idBad : lgIdOk(L.email) && !!L.pw && lgPwKey(L) !== L.pwBad) : L.step === 'nick' ? !lgNickMsg(L.nick) && L.nick.length <= 10 : L.step === 'newpw' ? lgPwOk(L.pw) : (L.step !== 'sns' || (!lgNickMsg(L.nick) && L.nick.length <= 10)) && L.agree.every((on, i) => on || LG_AGREE[i][0] !== 'req'); };
const lgChk = on => `<i class="lg-ck ${on ? 'on' : ''}">${ic('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 20)}</i>`;
/* 최근 로그인(추가 제안): 이 브라우저에서 마지막으로 로그인 · 가입한 방법을 기억해 방법 고르기 화면에 '최근 로그인' 말풍선으로 표시
   — 이메일 찾기 대신, SNS로 했는지 이메일로 했는지 헷갈리는 경우를 풀어 줌. 값 = 카카오 · 네이버 · 애플 · 구글 · 이메일 */
const LG_LAST_KEY = 'hu-v5-lastlogin';
const lgLast = () => { try { return localStorage.getItem(LG_LAST_KEY) || ''; } catch (e) { return ''; } };
const lgLastTag = '<em class="lg-last" aria-hidden="true">최근 로그인</em>';
const LG_SNS_MAIL = { 카카오: 'hu.kim@kakao.com', 네이버: 'hu.kim@naver.com', 애플: 'hu.kim@icloud.com', 구글: 'hu.kim@gmail.com' };
const snsPrep = (L, n) => { L.sns = n; L.email = LG_SNS_MAIL[n] || LG_SNS_MAIL.카카오; L.nick = lgNickGen(); L.nickEd = false; };
function snsStart(n) { const L = lgFresh(); snsPrep(L, n); L.step = 'snsq'; S.lg = L; go('login/email'); }   // 소셜 로그인(처음 보는 SNS 계정) → 휴넷 계정 확인 → (처음이에요) 닉네임 · 이메일 확인 · 약관 / (휴넷 아이디가 있어요) 이메일 또는 휴넷 아이디 단계
/* 휴넷 계정 확인 고르기 카드 = 휴넷 아이디 전환 ①(로그인할 이메일 고르기)과 같은 라디오 카드. 처음엔 아무것도 고르지 않음 → 고르면 [다음] 켜짐 */
const snsqOpts = L => `<div class="st-nt lg-sq" role="radiogroup" aria-label="휴넷 계정이 있는지">${[['has','휴넷 아이디가 있어요','휴넷 아이디로 로그인하고 이메일 계정으로 전환해요'],['new','처음이에요, 새로 가입할게요',`${esc(L.sns)} 계정으로 새로 가입해요`]].map(([k,b,d]) => `<button type="button" class="lg-sqo${L.snsPick===k?' on':''}" role="radio" aria-checked="${L.snsPick===k}" data-snsq="${k}"><span><b>${b}</b><small>${d}</small></span><i aria-hidden="true"></i></button>`).join('')}</div>`;   // 2026-12-08: 보안설정과 같은 회색 상자 안 줄 — 마우스를 올리거나 고르면 흰 구역, 고른 줄 = 오른쪽 동그라미 채움
/* 2026-12-06: 로그인 전 [학습하기]로 로그인하러 왔으면 끝난 뒤 보던 화면으로(정보 패널이 열려 있었으면 같은 항목 패널을 다시 엶). 막 가입했으면 온보딩 → 갤럭시 만들기 끝에 돌아옴 */
/* 2026-12-07(사용자 지정 — 모바일): 로그인 방법 고르기 오른쪽 위 X = 로그인하지 않고 들어오기 전 화면으로(하려던 동작은 버림). 들어오기 전 화면이 없거나 로그인해야 보는 화면이면 비로그인 홈 */
const LG_AUTH_PG = ['home', 'myclass', 'onboard', 'mycareer', 'pickcareer', 'building', 'profile', 'settings', 'dashboard', 'myskills', 'mycourses', 'mygalaxy', 'purchases', 'order', 'noti', 'login'];
function lgClose() { const f = S.lgFrom || ''; S.lgRet = null; go(!f || LG_AUTH_PG.includes(f.split('/')[0]) ? 'guest' : f); }
function lgBack() { const r = S.lgRet; S.lgRet = null; if (!S.careers.length && !S.later) S.careers = [...CR_DEF]; S.reopen = r.key ? r : null; go(r.from);
  if (r.sel) setTimeout(() => { const el = document.querySelector(r.sel); if (!el || el.classList.contains('on')) return; if (r.focus) { el.scrollIntoView({ block: 'center' }); el.focus(); } else el.click(); }, r.key ? 700 : 300); }   // 하려던 동작 이어서 실행(정책서 로그인 유도 §4) — 버튼이 바뀌었거나(예: 학습하기 → 무료체험 시작하기) 이미 켜져 있으면 누르지 않음
/* 2026-12-06(사용자 지정): 로그인 유도 팝업(로그인 게이트) — 로그인 전 학습하기 · 무료체험 · 찜 · 관심 스킬 · 마이커리어 · 댓글/리뷰 · 좋아요 등은 로그인 화면으로 바로 보내지 않고 먼저 묻는다.
   모양 · 문구 = 모든 동작 하나로 통일(2026-12-06 사용자 지정) — 다른 확인 창과 같은 틀(.rs-nf): 제목 '로그인이 필요해요' + 메시지 '로그인 페이지로 이동할까요?' + [취소] [확인] [취소] · 바깥 · Esc = 그 자리에 머묾, 기억한 동작은 버림(§7). 로그인 버튼 · 마이클래스 · 갤럭시 펼치기 끝 토스트의 [로그인]은 직접 고른 것이라 바로 로그인 화면(§6)
   o.sel = 로그인 뒤 다시 누를 버튼, o.focus = 누르지 않고 그 칸에 커서만 */
const lgGo = (o = {}) => { const h = location.hash.slice(1); S.lgRet = { from: !h || h === 'guest' ? 'home' : h, key: PK && PK.sec.isConnected && PK.sec.classList.contains('peeking') ? PK.key : null, top: mainEl.scrollTop, sel: o.sel || null, focus: !!o.focus }; S.lgArm = true; go('login'); };   // 로그인 화면으로 + 로그인 뒤 보던 화면 · 정보 패널로 돌아옴(lgBack)
function lgGate(o = {}) {
  if (document.querySelector('.lgg')) return;
  const ov = document.createElement('div'); ov.className = 'flt-ov';
  ov.innerHTML = `<div class="flt rs-nf lgg" role="alertdialog" aria-modal="true" aria-labelledby="lggT" aria-describedby="lggD">
    <div class="rs-nf-b"><h2 id="lggT">로그인이 필요해요</h2><p id="lggD">로그인 페이지로 이동할까요?</p></div>
    <footer class="flt-f"><button type="button" class="btn line" data-lggno>취소</button><button type="button" class="btn ink" data-lggok>확인</button></footer></div>`;
  const opener = document.activeElement; if (opener && opener.blur && opener.matches('textarea,input')) opener.blur();
  document.body.appendChild(ov); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(false); } };
  const close = ok => { ov.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key, true);
    if (!ok) return; lgGo(o); };
  ov.onclick = e => { if (e.target === ov) close(false); };
  ov.querySelector('[data-lggno]').onclick = () => close(false);
  ov.querySelector('[data-lggok]').onclick = () => close(true);
  document.addEventListener('keydown', key, true); requestAnimationFrame(() => ov.querySelector('[data-lggok]').focus());
}
const lgSel = (el, attr) => { const v = el.getAttribute(attr); const q = `[${attr}${v ? `="${CSS.escape(v)}"` : ''}]`; return el.closest('.peek') ? `.peek ${q}` : el.closest('.dtp') ? `.dtp ${q}` : q; };
function lgDone(how, via, joined) { try { localStorage.setItem(LG_LAST_KEY, via); } catch (e) {} S.auth = true; S.pfSns = null; S.dash = 'open'; saveDash(); S.joined = !!joined; if (how) toast(how); S.lg = lgFresh(); if (S.lgRet && !joined) lgBack(); else go('onboard'); }   // joined = 막 가입함 → 토스트 대신 온보딩 맨 위에 '가입이 완료되었어요'(사라지지 않게)
function renderLogin(arg) {
  if (arg !== 'email') {   // ① 방법 고르기
    S.lg = lgFresh(); const last = lgLast() || '카카오';   // 기록이 없어도 늘 한 곳에 표시(개발 참고용 기본값 = 카카오)
    view.innerHTML = authShell(0, `<div class="lg lg-pick"><button type="button" class="flt-x lg-x" data-lgx aria-label="닫기">${I.x}</button><h1>오늘 배운 것이<br>내일의 커리어가 돼요</h1><p class="sub">로그인과 회원가입을 한 번에 할 수 있어요.<br>기존 휴넷 회원은 이메일로 전환해요.</p>
      <ul class="lg-sns">${LG_SNS.map(([k, n, svg]) => `<li><button type="button" class="lg-sb" data-lgsns="${n}" aria-label="${n}로 계속하기${last === n ? ' (최근 로그인)' : ''}">${last === n ? lgLastTag : ''}<span class="lg-${k}">${svg}</span><b>${n}</b></button></li>`).join('')}</ul>
      <div class="lg-or"><span>또는</span></div>
      <a class="lg-pill" href="#login/email"${last === '이메일' ? ' aria-label="이메일로 계속하기 (최근 로그인)"' : ''}>이메일로 계속하기${last === '이메일' ? lgLastTag : ''}</a>
      <div class="lg-foot"><a href="#guest">로그인 없이 둘러보기</a></div></div>`);
    view.querySelector('.au-card').classList.add('lg-c');
    view.querySelector('[data-lgx]').onclick = lgClose;   // 2026-12-07(모바일): X = 로그인하지 않고 들어오기 전 화면으로
    view.querySelectorAll('[data-lgsns]').forEach(b => b.onclick = () => snsStart(b.dataset.lgsns));   // HU 소셜 로그인(기존 휴넷 아이디와는 매칭하지 않음) → 휴넷 계정 확인 → 닉네임 · 약관 단계 → 온보딩
    return;
  }
  view.innerHTML = authShell(0, '<div class="lg lg-step" id="lgStep"></div>');
  view.querySelector('.au-card').classList.add('lg-s');
  lgDraw(true);
}
function lgDraw(focus) {
  const el = document.getElementById('lgStep'); if (!el) return;
  clearInterval(RS_T);
  if (S.lg.step === 'pw') { S.lg.step = 'email'; S.lg.join = false; }   // 2026-12-08: 비밀번호 단계 = 한 화면 로그인에 합침(재설정 뒤 · 로그인으로 · 뒤로 모두 여기로)
  if (S.lg.step !== 'email' || S.lg.join) { S.lg.pwNew = false; S.lg.dup = ''; }   // 비밀번호를 바꾼 직후 · 가입된 이메일 안내는 로그인 화면에서만
  if (typeof dnSync === 'function' && document.getElementById('dn')) dnSync();
  if (S.lg.step === 'email' && !S.lg.join) return lgFormDraw(el, focus);   // 2026-12-08: 이메일(휴넷 아이디) + 비밀번호 한 화면
  if (/^(rs|fd|cv)/.test(S.lg.step) || S.lg.step === 'verify') return rsDraw(el, focus);   // 인증번호 · 비밀번호 재설정 · 휴넷 계정 찾기 · 휴넷 아이디 전환 단계는 따로 그림
  const L = S.lg, cvAg = L.conv && L.cv && L.step === 'agree', st = cvAg ? { ...LG_STEP.agree, go: '동의하고 전환하기', back: 'cv3' } : L.step === 'sns' ? { ...LG_STEP.sns, d: `${esc(L.sns)} 계정으로 간편하게 시작해요` } : L.join && LG_JOIN[L.step] ? { ...LG_STEP[L.step], ...LG_JOIN[L.step] } : LG_STEP[L.step];   // 전환 ③ 약관 동의(정책 Step 3)
  const field = (k, i) => { const [lab0, type, ac, ph0] = k === 'email' && L.join ? LG_F_JOIN : LG_F[k], cur = i === 0, to = !cur && LG_FSTEP[k]; const v = k === 'pw' && !cur ? '••••••••' : L[k];
    const nw = k === 'pw' && cur && L.pwNew;   // 재설정 완료 → 새 비밀번호로 로그인
    const lab = nw ? '새 비밀번호' : lab0, ph = nw ? '새 비밀번호' : ph0;
    const clr = `<button type="button" class="lg-clr" data-lgclr aria-label="${lab} 지우기" ${v ? '' : 'hidden'}>${LG_CLR}</button>`;   // 값이 있을 때만 맨 오른쪽 X
    if (k === 'pw' && cur) return `<div class="lg-f cur lg-pw"><small id="lgPwLab">${lab}</small><div class="lg-nrow"><input data-lgin="pw" type="password"${L.step === 'newpw' ? ' maxlength="32"' : ''} autocomplete="${L.step === 'newpw' ? 'new-password' : ac}" aria-labelledby="lgPwLab"${L.step === 'pw' ? ' aria-describedby="lgPwErr"' : L.step === 'newpw' ? ' aria-describedby="lgRule lgRuleErr"' : ''} placeholder="${ph}" value="${esc(v)}"><button type="button" class="lg-eye" data-lgeye aria-label="비밀번호 보기" aria-pressed="false">${LG_EYE[0]}</button>${clr}</div>${L.step === 'pw' ? '<span class="lg-err" id="lgPwErr" role="alert" hidden>이메일 또는 비밀번호가 올바르지 않아요</span>' : ''}${L.step === 'newpw' ? pwHintHTML('lgRule', PW_HINT_NEW) : ''}</div>`;
    if (k === 'email' && cur) return `<div class="lg-f cur lg-id"><small id="lgIdLab">${lab}</small><div class="lg-nrow"><input data-lgin="email" type="${type}" autocomplete="${ac}" autocapitalize="none" spellcheck="false" aria-labelledby="lgIdLab" aria-describedby="lgErr" placeholder="${ph}" value="${esc(v)}">${clr}</div><span class="lg-err" id="lgErr" role="alert" hidden>올바른 이메일 형식이 아니에요</span></div>`;
    if (k === 'nick' && cur) return `<div class="lg-f cur lg-nick"><small id="lgNickLab">${lab}</small><div class="lg-nrow">${ic('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', 20)}<input data-lgin="nick" type="text" maxlength="10" autocomplete="${ac}" autocapitalize="none" spellcheck="false" aria-labelledby="lgNickLab" aria-describedby="lgNickMsg" placeholder="${ph}" value="${esc(v)}"><button type="button" class="lg-eye lg-regen" data-lgregen aria-label="닉네임 다시 만들기" title="다시 만들기">${LG_REGEN}</button></div>
      <div class="lg-nmeta"><span class="lg-nmsg" id="lgNickMsg" aria-live="polite"></span><span class="lg-ncnt" id="lgNickCnt">${v.length}/10</span></div></div>`;
    if (k === 'email' && L.step === 'sns') return `<div class="lg-f prev lg-fix"><small id="lgSnsLab">${esc(L.sns)} 계정 이메일</small><div class="lg-nrow"><input readonly tabindex="-1" type="text" aria-labelledby="lgSnsLab" value="${esc(v)}"><span class="lg-lock" title="소셜 계정 이메일은 바꿀 수 없어요">${I.lock}</span></div></div>`;   // SNS에서 불러온 이메일 — 고칠 수 없음
    return `<label class="lg-f ${cur ? 'cur' : 'prev'}" ${to ? `data-lgto="${to}"` : ''}><small>${lab}</small><input ${cur ? `data-lgin="${k}"` : 'readonly tabindex="-1"'} type="${cur ? type : 'text'}" autocomplete="${ac}" placeholder="${ph}" value="${esc(v)}"></label>`; };
  const agree = L.step === 'agree' || L.step === 'sns' ? `<div class="lg-ag"><button type="button" class="lg-all" data-lgall>${lgChk(L.agree.every(Boolean))}<b>모두 동의하기</b></button>
    <ul>${LG_AGREE.map(([t, n], i) => `<li><button type="button" class="lg-ai" data-lgag="${i}">${lgChk(L.agree[i])}<em class="${t}">${t === 'req' ? '필수' : '선택'}</em><span>${n}</span></button>${LG_DOC[n] ? `<button type="button" class="lg-view" data-lgview="${i}" aria-label="${n} 보기">${I.right}</button>` : ''}</li>`).join('')}</ul></div>` : '';
  // 비밀번호 단계: '비밀번호를 잊으셨나요?' 오른쪽 한 줄 → 그 아래 [로그인]
  const sub = L.step === 'pw' ? (L.pwNew ? '' : '<div class="lg-sub"><button type="button" class="lg-lnk" data-lgreset>비밀번호를 잊으셨나요?</button></div>')
    : '';
  // 2026-12-07(사용자 지정): 이메일 또는 휴넷 아이디 단계 = [다음] 아래 한 줄 — 왼쪽 「휴넷 아이디를 잊으셨나요?」(휴넷 계정 찾기) · 오른쪽 「회원가입」(→ 단계형 가입, 2026-12-08 — 한 화면 폼 대신)
  const subB = L.step === 'email' && !L.join ? '<div class="lg-sub lg-sub-b"><button type="button" class="lg-lnk" data-lgfind>휴넷 아이디를 잊으셨나요?</button><button type="button" class="lg-lnk lg-join" data-lgjoin>회원가입</button></div>' : '';
  el.innerHTML = `<button type="button" class="lg-back" data-lgback aria-label="이전 단계">${I.left}</button>${cvAg ? cvStep(3) : ''}
    <h1>${L.pwNew ? '비밀번호가 변경됐어요' : st.t}</h1>${L.pwNew ? '<p class="lg-desc">새 비밀번호로 다시 로그인해 주세요</p>' : st.d ? `<p class="lg-desc">${st.d}</p>` : ''}${L.step === 'sns' ? '' : agree}
    ${L.step === 'snsq' ? snsqOpts(L) : `<div class="lg-fs">${st.f.map(field).join('')}</div>`}${L.step === 'sns' ? agree : ''}
    ${st.help ? `<p class="lg-help">${st.help}</p>` : ''}${sub}
    <button type="button" class="btn au-go lg-next" id="lgNext" ${lgCan() ? '' : 'disabled'}>${st.go}</button>${subB}`;
  const inp = el.querySelector('[data-lgin]');
  if (inp) {
    const errEl = document.getElementById('lgErr');
    const showErr = on => { if (!errEl) return; if (on) { errEl.textContent = '올바른 이메일 형식이 아니에요'; errEl.dataset.k = ''; } errEl.hidden = !on; inp.closest('.lg-f').classList.toggle('err', on); };
    const relock = () => {   // 막힌 값 그대로면 안내를 다시 보임(버튼은 lgCan이 꺼 둠)
      if (errEl && L.step === 'email' && L.idBad && L.email.trim().toLowerCase() === L.idBad) { errEl.textContent = L.idMsg || LG_ID_MSG; errEl.dataset.k = 'id'; errEl.hidden = false; inp.closest('.lg-f').classList.add('err'); }
      const pe = document.getElementById('lgPwErr'); if (pe && L.step === 'pw' && L.pwBad && lgPwKey(L) === L.pwBad) { pe.hidden = false; inp.closest('.lg-f').classList.add('err'); }
    };
    const clr = el.querySelector('[data-lgclr]');
    inp.oninput = () => { L[inp.dataset.lgin] = inp.value; document.getElementById('lgNext').disabled = !lgCan(); if (L.step === 'newpw' && !document.getElementById('lgRuleErr')?.hidden) pwRuleShow(inp, 'lgRule', pwRuleMsg(L.pw)); if (errEl && !errEl.hidden && (errEl.dataset.k === 'id' || !lgIdBad(L.email))) showErr(false); const pe = document.getElementById('lgPwErr'); if (pe && !pe.hidden) { pe.hidden = true; inp.closest('.lg-f').classList.remove('err'); } if (clr) clr.hidden = !inp.value; relock(); };
    if (clr) {   // X = 칸을 한 번에 비움(누를 때 칸에서 포커스가 빠지지 않게)
      clr.onmousedown = e => e.preventDefault();
      clr.onclick = () => { inp.value = ''; inp.oninput(); showErr(false); inp.focus(); };
    }
    if (errEl) inp.onblur = () => { showErr(lgIdBad(L.email)); relock(); };
    if (L.step === 'newpw') inp.onblur = () => pwRuleShow(inp, 'lgRule', pwRuleMsg(L.pw));   // 가입 새 비밀번호 = 칸을 벗어날 때 조건 오류   // 칸을 벗어날 때 형식을 알려 줌(입력 중에는 지적하지 않음)
    inp.onkeydown = e => { if (e.key !== 'Enter') return; if (lgCan()) lgNext(); else if (errEl) { showErr(lgIdBad(L.email)); relock(); } };
    relock();
    const eye = el.querySelector('[data-lgeye]');
    if (eye) eye.onclick = () => {   // 보기 ↔ 숨기기, 커서 자리는 그대로
      const show = inp.type === 'password', s = inp.selectionStart, e2 = inp.selectionEnd;
      inp.type = show ? 'text' : 'password'; eye.innerHTML = LG_EYE[show ? 1 : 0];
      eye.setAttribute('aria-pressed', String(show)); eye.setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기');
      inp.focus(); try { inp.setSelectionRange(s, e2); } catch (x) {}
    };
    if (inp.dataset.lgin === 'nick') {   // 닉네임: 한글 조합이 끝난 뒤에 확인, 공백 · 기호는 지우고 알림
      const msg = document.getElementById('lgNickMsg'), cnt = document.getElementById('lgNickCnt'), nb = document.getElementById('lgNext'), regen = el.querySelector('[data-lgregen]');
      const setMsg = (t, ok) => { msg.textContent = t; msg.className = 'lg-nmsg' + (t ? (ok ? ' ok' : ' bad') : ''); inp.closest('.lg-f').classList.toggle('err', !!t && !ok); };
      const check = () => {
        const raw = inp.value, kept = raw.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣA-Za-z0-9]/g, ''), clean = kept.slice(0, 10);   // 10자 넘는 것은 말없이 자름
        if (clean !== raw) inp.value = clean;
        L.nick = clean; L.nickEd = true; cnt.textContent = `${clean.length}/10`; nb.disabled = !lgCan();
        const m = kept !== raw ? '닉네임에 사용할 수 없는 문자가 있어요. (한글·영문·숫자만)' : lgNickMsg(clean);
        setMsg(m || '사용할 수 있는 닉네임이에요', !m);
      };
      inp.oninput = e => { if (e.isComposing) { cnt.textContent = `${Math.min(inp.value.length, 10)}/10`; return; } check(); };
      inp.addEventListener('compositionend', check);
      if (L.nickEd) { const m = lgNickMsg(L.nick); setMsg(m || '사용할 수 있는 닉네임이에요', !m); }
      regen.onclick = () => {   // 연타 방지로 잠깐 잠금, 횟수 제한 없음
        regen.disabled = true; regen.classList.remove('spin'); void regen.offsetWidth; regen.classList.add('spin'); L.nick = lgNickGen(L.nick); L.nickEd = false; inp.value = L.nick; cnt.textContent = `${L.nick.length}/10`; setMsg(''); nb.disabled = !lgCan();
        setTimeout(() => { regen.disabled = false; }, 400);
      };
    }
    if (focus !== false) requestAnimationFrame(() => { inp.focus(); const n = inp.value.length; try { inp.setSelectionRange(n, n); } catch (x) {} });
  }
  el.onclick = e => {
    if (e.target.closest('[data-lgback]')) { if (L.step === 'email' && L.join) { L.join = false; L.idBad = ''; lgDraw(); return; }   // 회원가입 → 뒤로 = 이메일로 로그인
      const bk = st.back || (L.step === 'email' && L.sns ? 'snsq' : null); if (bk) { L.step = bk; if (L.step === 'email') L.pw = ''; lgDraw(); } else go('login'); return; }   // 휴넷 계정 확인에서 「휴넷 아이디가 있어요」로 온 이메일 단계 = 뒤로 가면 다시 확인 화면
    if (e.target.closest('#lgNext')) { lgNext(); return; }
    const sq = e.target.closest('[data-snsq]'); if (sq) { L.snsPick = sq.dataset.snsq; lgDraw(false); el.querySelector(`[data-snsq="${L.snsPick}"]`)?.focus(); return; }
    const to = e.target.closest('[data-lgto]'); if (to) { L.step = to.dataset.lgto; if (L.step === 'email') L.pw = ''; lgDraw(); return; }
    if (e.target.closest('[data-lgall]')) { const all = !L.agree.every(Boolean); L.agree = L.agree.map(() => all); lgDraw(false); return; }
    const ag = e.target.closest('[data-lgag]'); if (ag) { const i = +ag.dataset.lgag; L.agree[i] = !L.agree[i]; lgDraw(false); return; }
    const vw = e.target.closest('[data-lgview]'); if (vw) { lgDoc(+vw.dataset.lgview); return; }
    if (e.target.closest('[data-lgfind]')) { fdStart({}); return; }
    if (e.target.closest('[data-lgjoin]')) { L.join = true; L.idBad = ''; if (!rsMailOk(L.email)) L.email = ''; L.pw = ''; lgDraw(); return; }
    if (e.target.closest('[data-lgreset]')) { if (L.email.includes('@')) rsStart(); else fdStart({ mode: 'pw', id: L.email.trim() }); return; }   // 기존 휴넷 아이디는 이메일 재설정이 아니라 휴넷 계정 찾기(비밀번호 찾기)
  };
}
/* 2026-12-08(사용자 지정): 「회원가입」 = 한 화면 폼(정책서 씬 B) 대신 이메일로 로그인과 같은 단계형 가입을 그대로 탐 — 페이지 중복을 없앰.
   이메일 단계를 가입용 문구로(L.join) → 처음 보는 이메일 = 이메일 인증 → 비밀번호 만들기 → 닉네임 → 약관 동의 → 온보딩 · 이미 가입된 이메일 = 로그인 화면(이메일 채움 + 안내 — 2026-12-08).
   일회용 이메일(정책서 E-17)은 [다음]을 누를 때 칸 아래 안내 · 고칠 때까지 버튼 꺼 둠. 로그인 화면은 처음 보는 이메일을 가입으로 보내지 않음(2026-12-08) */
const LG_JOIN = { email: { t: '가입할 이메일을<br>입력해 주세요', d: '이메일로 가입하고 나만의 스킬 갤럭시를 만들어요', f: ['email'], go: '다음' } };   // 로그인 화면(이메일 + 비밀번호)과 달리 이메일 칸 하나
const LG_F_JOIN = ['이메일', 'email', 'email', '이메일을 입력해 주세요'];
const JN_TEMP = ['mailinator.com', 'yopmail.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.com'];   // 동작 메모: 일회용 도메인
const JN_TMP_MSG = '가입할 수 없는 이메일 주소예요. 다른 이메일을 사용해 주세요.';
/* 2026-12-08(사용자 지정): 이메일 로그인 = 이전처럼 이메일(또는 휴넷 아이디) + 비밀번호를 한 화면에서 같이 입력 → [로그인].
   처음 보는 이메일도 가입으로 넘기지 않음 — 가입은 아래 「회원가입」 링크로만(→ 가입할 이메일 → 이메일 인증 → 비밀번호 만들기 → 닉네임 → 약관 동의).
   없는 이메일 · 없는 아이디 · 틀린 비밀번호 = 비밀번호 칸 아래 안내 하나(어느 쪽이 틀렸는지 나누지 않음, 이메일이면 기존 휴넷 회원에게 아이디로 로그인해 전환하라는 말을 같이).
   고칠 때까지 [로그인] 꺼 둠. 비밀번호를 바꾼 직후 = 제목 「비밀번호가 변경됐어요」 · 칸 「새 비밀번호」 */
const LG_FAIL = { mail: '이메일 또는 비밀번호가 올바르지 않아요. 기존 휴넷 회원이라면 휴넷 아이디로 로그인해 이메일 계정으로 전환해 주세요.', id: '아이디 또는 비밀번호가 올바르지 않아요. 회원 전환을 마쳤다면 이메일로 로그인해 주세요.' };
const LG_DUP = '이미 가입된 이메일이에요. 비밀번호를 입력해 로그인해 주세요.';
function lgFormDraw(el, focus) {
  const L = S.lg, nw = !!L.pwNew, dup = !!L.dup && L.email.trim().toLowerCase() === L.dup, st = LG_STEP.email, [idLab, idType, idAc, idPh] = LG_F.email, pwLab = nw ? '새 비밀번호' : '비밀번호';
  const clr = (lab, v) => `<button type="button" class="lg-clr" data-lgclr aria-label="${lab} 지우기" ${v ? '' : 'hidden'}>${LG_CLR}</button>`;
  el.innerHTML = `<button type="button" class="lg-back" data-lgback aria-label="이전 단계">${I.left}</button>
    <h1>${nw ? '비밀번호가 변경됐어요' : st.t}</h1><p class="lg-desc">${nw ? '새 비밀번호로 다시 로그인해 주세요' : dup ? LG_DUP : st.d}</p>
    <div class="lg-fs">
      <div class="lg-f cur lg-id"><small id="lgIdLab">${idLab}</small><div class="lg-nrow"><input data-lgin="email" type="${idType}" autocomplete="${idAc}" autocapitalize="none" spellcheck="false" aria-labelledby="lgIdLab" aria-describedby="lgErr" placeholder="${idPh}" value="${esc(L.email)}">${clr(idLab, L.email)}</div><span class="lg-err" id="lgErr" role="alert" hidden>올바른 이메일 형식이 아니에요</span></div>
      <div class="lg-f cur lg-pw"><small id="lgPwLab">${pwLab}</small><div class="lg-nrow"><input data-lgin="pw" type="password" autocomplete="current-password" aria-labelledby="lgPwLab" aria-describedby="lgPwErr" placeholder="${pwLab}" value="${esc(L.pw)}"><button type="button" class="lg-eye" data-lgeye aria-label="비밀번호 보기" aria-pressed="false">${LG_EYE[0]}</button>${clr(pwLab, L.pw)}</div><span class="lg-err" id="lgPwErr" role="alert" hidden></span></div>
    </div>
    ${nw ? '' : '<div class="lg-sub"><button type="button" class="lg-lnk" data-lgreset>비밀번호를 잊으셨나요?</button></div>'}
    <button type="button" class="btn au-go lg-next" id="lgNext" ${lgCan() ? '' : 'disabled'}>${st.go}</button>
    ${nw ? '' : '<div class="lg-sub lg-sub-b"><button type="button" class="lg-lnk" data-lgfind>휴넷 아이디를 잊으셨나요?</button><button type="button" class="lg-lnk lg-join" data-lgjoin>회원가입</button></div>'}`;
  const ie = el.querySelector('[data-lgin="email"]'), ip = el.querySelector('[data-lgin="pw"]'), nb = document.getElementById('lgNext'), fe = document.getElementById('lgErr'), fp = document.getElementById('lgPwErr');
  const fmt = on => { fe.hidden = !on; ie.closest('.lg-f').classList.toggle('err', on); };   // 이메일 형식(칸을 벗어날 때)
  const fail = on => { if (on) fp.textContent = L.pwBadMsg || LG_FAIL.mail; fp.hidden = !on; ip.closest('.lg-f').classList.toggle('err', on); };
  const relock = () => { if (L.pwBad && lgPwKey(L) === L.pwBad) fail(true); };   // 틀린 값 그대로면 안내를 다시 보임
  [ie, ip].forEach(inp => {
    const c = inp.closest('.lg-nrow').querySelector('[data-lgclr]');
    inp.oninput = () => { L[inp.dataset.lgin] = inp.value; nb.disabled = !lgCan(); if (c) c.hidden = !inp.value; if (inp === ie && !fe.hidden && !lgIdBad(L.email)) fmt(false); if (!fp.hidden) fail(false); relock(); };
    inp.onkeydown = e => { if (e.key !== 'Enter') return; if (lgCan()) return lgNext(); if (inp === ie) { if (lgIdBad(L.email)) fmt(true); else if (L.email.trim()) ip.focus(); } };   // 아이디 칸 Enter = 비밀번호 칸으로
    if (c) { c.onmousedown = e => e.preventDefault(); c.onclick = () => { inp.value = ''; inp.oninput(); if (inp === ie) fmt(false); inp.focus(); }; }
  });
  ie.onblur = () => fmt(lgIdBad(L.email));
  const eye = el.querySelector('[data-lgeye]');
  eye.onclick = () => { const show = ip.type === 'password', a = ip.selectionStart, b = ip.selectionEnd; ip.type = show ? 'text' : 'password'; eye.innerHTML = LG_EYE[show ? 1 : 0]; eye.setAttribute('aria-pressed', String(show)); eye.setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기'); ip.focus(); try { ip.setSelectionRange(a, b); } catch (x) {} };
  relock();
  el.onclick = e => {
    if (e.target.closest('[data-lgback]')) { if (L.sns) { L.step = 'snsq'; return lgDraw(); } return go('login'); }   // 휴넷 계정 확인에서 「휴넷 아이디가 있어요」로 왔으면 다시 확인 화면
    if (e.target.closest('#lgNext')) return lgNext();
    if (e.target.closest('[data-lgfind]')) return fdStart({});
    if (e.target.closest('[data-lgjoin]')) { L.join = true; L.idBad = ''; L.pwBad = ''; if (!rsMailOk(L.email)) L.email = ''; L.pw = ''; return lgDraw(); }   // 가입 = 가입할 이메일부터(적어 둔 이메일은 그대로)
    if (e.target.closest('[data-lgreset]')) { if (!L.email.trim() || L.email.includes('@')) rsStart(); else fdStart({ mode: 'pw', id: L.email.trim() }); }   // 기존 휴넷 아이디는 휴넷 계정 찾기(비밀번호 찾기)
  };
  if (focus !== false) requestAnimationFrame(() => { const f = lgIdOk(L.email) ? ip : ie; f.focus(); const n = f.value.length; try { f.setSelectionRange(n, n); } catch (x) {} });   // 아이디가 채워져 있으면 비밀번호 칸부터
}
function lgNext() {
  const L = S.lg; if (!lgCan() || document.getElementById('lgNext')?.hasAttribute('aria-busy')) return;   // 보내는 중 · 로그인 중에는 Enter 연타 무시
  if (L.step === 'snsq') {   // 휴넷 아이디가 있어요 = 이메일 또는 휴넷 아이디 단계(로그인하면 이메일 계정 전환) · 처음이에요 = SNS 가입(닉네임 · 약관)
    if (L.snsPick === 'has') { L.step = 'email'; L.email = ''; L.pw = ''; return lgDraw(); }
    L.email = LG_SNS_MAIL[L.sns] || LG_SNS_MAIL.카카오; L.step = 'sns'; return lgDraw(false);
  }
  if (L.step === 'email' && L.join) {   // 회원가입: 처음 보는 이메일 = 이메일 인증 · 가입된 이메일 = 로그인 화면(이메일 채움 + 안내) · 일회용 이메일 = 칸 아래 안내
    const id = L.email.trim().toLowerCase();
    if (LG_MEMBERS.includes(id)) { L.join = false; L.dup = id; L.pw = ''; L.pwBad = ''; return lgDraw(); }
    if (JN_TEMP.includes(id.split('@')[1])) {   // 일회용 이메일(E-17) = 보내지 않음, 고칠 때까지 [다음] 꺼 둠
      L.idBad = id; L.idMsg = JN_TMP_MSG; const nb = document.getElementById('lgNext'); if (nb) nb.disabled = true;
      const er = document.getElementById('lgErr'); if (er) { er.textContent = JN_TMP_MSG; er.dataset.k = 'id'; er.hidden = false; er.closest('.lg-f').classList.add('err'); }
      return;
    }
    L.pw = '';
    if (L.jvMail === id) { L.step = 'newpw'; return lgDraw(); }   // 이미 인증한 같은 이메일(뒤로 갔다 온 경우)
    const nb = document.getElementById('lgNext'); if (nb) { nb.disabled = true; nb.setAttribute('aria-busy', 'true'); nb.textContent = '보내는 중…'; }
    return setTimeout(() => { L.jv = {}; rsSend(L.jv); L.step = 'verify'; lgDraw(); }, 500);
  }
  if (L.step === 'email') {   // 한 화면 로그인(로그인 정책서 §4-3): 누르면 로딩(버튼 · 칸 잠금) → 맞으면 로그인(기존 휴넷 아이디 = 이메일 계정 전환으로) · 아니면 비밀번호 칸 아래 안내 하나
    const nb = document.getElementById('lgNext'), ins = [...document.querySelectorAll('#lgStep [data-lgin]')];
    if (nb) { nb.disabled = true; nb.setAttribute('aria-busy', 'true'); nb.textContent = '로그인 중…'; }
    ins.forEach(i => { i.readOnly = true; });
    return setTimeout(() => {
      if (S.lg !== L || L.step !== 'email' || L.join) return;
      const id = L.email.trim().toLowerCase(), mail = id.includes('@');
      if (LG_MEMBERS.includes(id) && lgPwOk(L.pw)) return mail ? lgDone('로그인했어요', '이메일') : cvStart();   // 동작 메모: 가입한 계정(LG_MEMBERS) + 가입 규칙(영문 · 숫자 8자 이상)에 맞는 비밀번호 = 맞는 것으로 봄
      L.pwBad = lgPwKey(L); L.pwBadMsg = LG_FAIL[mail ? 'mail' : 'id'];   // 없는 계정 · 틀린 비밀번호 = 같은 안내, 고칠 때까지 [로그인] 꺼 둠
      const pe = document.getElementById('lgPwErr'), pin = document.querySelector('#lgStep [data-lgin="pw"]');
      if (pe) { pe.textContent = L.pwBadMsg; pe.hidden = false; pe.closest('.lg-f').classList.add('err'); }
      if (nb) { nb.removeAttribute('aria-busy'); nb.textContent = LG_STEP.email.go; nb.disabled = !lgCan(); }
      ins.forEach(i => { i.readOnly = false; });
      if (pin) { pin.focus(); pin.select(); }
    }, 500);
  }
  if (L.step === 'newpw') { L.step = 'nick'; if (!L.nick) { L.nick = lgNickGen(); L.nickEd = false; } return lgDraw(); }
  if (L.step === 'nick') { L.step = 'agree'; return lgDraw(false); }
  if (L.step === 'sns') { NAME = L.nick || NAME; const mk = L.agree[LG_MKT]; lgDone('', L.sns, true); if (mk) mktDone(true); return; }   // 마케팅 동의 = 처리 결과 고지(정보통신망법 §50⑧)
  if (L.conv && L.cv) {   // 전환 마무리: 고른 이메일이 로그인 아이디가 됨 · 닉네임은 자동 생성(정책 — 화면엔 안 보임) → 전환 완료 화면
    const nb = document.getElementById('lgNext'); if (nb) { nb.disabled = true; nb.setAttribute('aria-busy', 'true'); nb.textContent = '전환하는 중…'; }
    return setTimeout(() => { if (S.lg !== L || L.step !== 'agree') return; const m = L.cv.ok.toLowerCase(); if (!LG_MEMBERS.includes(m)) LG_MEMBERS.push(m); L.email = L.cv.ok; L.nick = lgNickGen(); L.step = 'cvdone'; lgDraw(); if (L.agree[LG_MKT]) mktDone(true); }, 600);   // 전환 약관에서 마케팅 동의 = 전환 완료 화면에서 처리 결과 고지
  }
  NAME = L.nick || NAME; const mk = L.agree[LG_MKT]; lgDone('', '이메일', true); if (mk) mktDone(true);   // 가입 때 마케팅 정보 수신에 동의 = 온보딩에서 처리 결과 고지(토스트 + 알림함, §50⑧)
}
/* 비밀번호 재설정(「(완) 비밀번호 재설정」 정책서 5308219876) — 로그인 비밀번호 단계의 '비밀번호를 잊으셨나요?'로 들어옴.
   위 탭(정책서 §2 상단 탭) 「비밀번호 재설정」 · 「휴넷 계정 찾기」. 모양은 로그인 단계와 같음(왼쪽 큰 제목 · 밑줄 칸 · 아래 검은 버튼 · 왼쪽 위 뒤로).
   ① 비밀번호 재설정: 이메일 → [인증번호 보내기] → 인증번호 → 새 비밀번호 → 비밀번호 단계(변경 안내 + 이메일 · 새 비밀번호 · 로그인, 자동 로그인 아님)
     인증(회원가입 §4-3과 같은 패턴): 6자리 칸 · 03:00 · 6자리가 차면 바로 확인(버튼 없음) · 틀리면 (n/5) · 5회면 잠금 · 재발송 60초(보낸 뒤에만) · 재발송하면 번호 · 시간 · 횟수 초기화.
     가입하지 않은 이메일 = 안내 모달 [다시 확인하기] [회원가입하기]. 새 비밀번호가 직전 비밀번호와 같으면 칸 아래 안내(§4-1 서버 검증).
   ② 휴넷 계정 찾기(아직 이메일로 전환하지 않은 기존 휴넷 아이디 회원 · 판정은 기존 서비스 API): 아이디 찾기 · 비밀번호 찾기 × 이메일로 · 휴대폰 번호로 → [확인]
     → 결과(아이디 = 앞 4자리만 보이게 / 비밀번호 = 임시 비밀번호를 보냈다는 안내만) → [로그인 하기] = 기존 휴넷 아이디 로그인 → 이메일 계정 전환(cv1~cvdone)
   동작 메모(화면에는 안 보임): 가입한 이메일 = LG_MEMBERS, 인증번호는 아무 6자리나 통과하고 000000만 틀림, 직전 비밀번호 = RS_OLD,
   휴넷 계정 찾기는 이름이 홍길동이면 일치 계정 없음 · 아이디 찾기 결과 = hunet1234 */
var RS_T = 0;   // 인증 시간 타이머(단계를 옮기면 멈춤)
const RS_OLD = 'hunet1234';
const RS_STEP = {
  verify: { t: '처음 오셨네요<br>이메일을 인증해 주세요', d: '입력하신 이메일로 인증번호 6자리를 보냈어요', back: 'email' },   // 가입(회원가입 정책서 §4-3 이메일 인증 — 재설정과 같은 패턴)
  rs1: { tab: 'rs1', t: '비밀번호를 재설정할<br>이메일을 입력해 주세요', d: '가입한 이메일로 인증번호를 보내 드려요', go: '인증번호 보내기', back: 'pw' },
  rs2: { t: '이메일로 받은<br>인증번호를 입력해 주세요', d: '입력하신 이메일로 인증번호를 보냈어요', back: 'rs1' },
  rs3: { t: '새 비밀번호를<br>만들어 주세요', d: '기존 비밀번호와 다른 비밀번호로 만들어 주세요', go: '재설정 완료', back: 'rs1' },
  fd: { tab: 'fd', t: '휴넷 계정을<br>찾아 드릴게요', d: '휴넷 아이디를 아직 이메일로 전환하지 않은 회원만 이용할 수 있어요', go: '확인', back: 'pw' },
  fd2: { go: '로그인 하기', back: 'fd' },   // 제목 · 안내는 결과에 따라(rsDraw) · 아이디 · 임시 비밀번호 결과 모두 [로그인 하기] = 기존 휴넷 아이디 로그인(사용자 지정)
  // 휴넷 아이디 → 이메일 계정 전환(HU 회원 전환 플로우를 쉽게 다시 짬): ① 로그인할 이메일 고르기(가입 이메일 = 인증 없이 다음 · 다른 이메일 = 인증번호) → ② 비밀번호 → ③ 약관 → 전환 완료
  cv1: { cv: 1, go: '인증번호 받기' },   // 제목은 이름(가림)으로(rsDraw), 버튼은 고른 이메일에 따라(rsGo), 뒤로 = 나갈지 묻기
  cv2: { cv: 1, t: '이메일로 받은<br>인증번호를 입력해 주세요', d: '고른 이메일로 인증번호 6자리를 보냈어요', back: 'cv1' },
  cv3: { cv: 2, t: '로그인할 때 쓸<br>비밀번호를 만들어 주세요', d: '이제 이메일과 이 비밀번호로 로그인해요', go: '다음', back: 'cv1' },
  cvdone: { t: '이메일 계정으로<br>전환을 마쳤어요', d: '앞으로는 휴넷 아이디 대신 이 이메일로 로그인해요', go: '내 스킬 갤럭시 시작하기' }
};
const rsMailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const rsPwOk = v => lgPwOk(v);   // 가입 비밀번호 만들기와 같은 조건 · 같은 단일 체크('영문과 숫자를 섞어 8자 이상')
const FD_ID = /^[A-Za-z0-9]{5,25}$/, FD_PRE = ['010', '011', '016', '017', '018', '019'];
const fdFresh = () => ({ mode: 'id', via: 'mail', id: '', name: '', mail: '', pre: '010', tel: '', found: '' });
const fdMask = s => s.slice(0, 4) + '*'.repeat(Math.max(1, s.length - 4));   // 정책서 §4-1: 앞 4자리 공개 · 그 뒤 가림(hunetuser → hune*****)
const fdKey = F => [F.mode, F.via, F.id.trim(), F.name.trim(), F.mail.trim().toLowerCase(), F.pre, F.tel].join('|');   // 일치 계정이 없던 입력 묶음
const fdCan = () => { const F = S.lg.fd; return (F.mode === 'id' || FD_ID.test(F.id)) && !!F.name.trim() && (F.via === 'mail' ? rsMailOk(F.mail) : /^\d{7,8}$/.test(F.tel)) && F.miss !== fdKey(F); };   // §4-2 [확인] 활성
// 누른 뒤 막힌 값(가입되지 않은 이메일 · 일치 계정 없음 · 이미 가입된 이메일)은 고칠 때까지 버튼을 꺼 두고, 같은 값으로 돌아오면 안내를 다시 보임
const RS_LOCK = { rs1: '가입되지 않은 이메일이에요. 다시 확인해 주세요.', fd: '입력한 정보와 일치하는 계정이 없어요. 다시 확인해 주세요.', cv1: '이미 가입된 이메일이에요. 다른 이메일을 입력해 주세요.' };
const rsLocked = () => { const L = S.lg, R = L.rs || {}, F = L.fd, C = L.cv; return L.step === 'rs1' ? !!R.bad && (R.email || '').trim().toLowerCase() === R.bad : L.step === 'fd' ? !!F && !!F.miss && F.miss === fdKey(F) : L.step === 'cv1' ? !!C && C.pick === 'new' && !!C.dup && C.email.trim().toLowerCase() === C.dup : false; };
const rsCan = () => { const L = S.lg, R = L.rs || {}; return L.step === 'rs1' ? rsMailOk(R.email || '') && !rsLocked() : L.step === 'rs3' || L.step === 'cv3' ? rsPwOk(R.np || '') && R.np === R.np2 && (L.step !== 'rs3' || R.np !== R.oldHit) : L.step === 'fd' ? fdCan() : L.step === 'cv1' ? cvCan() : true; };
const rsFreshR = L => ({ email: L.email.includes('@') ? L.email.trim() : '', code: '', tries: 0, exp: 0, cool: 0, np: '', np2: '' });
function rsStart() { const L = S.lg; L.rsFrom = L.step; L.rs = rsFreshR(L); L.fd = fdFresh(); L.step = 'rs1'; lgDraw(); }
function fdStart(o) { const L = S.lg; L.rsFrom = L.step; L.rs = rsFreshR(L); L.fd = Object.assign(fdFresh(), o); L.step = 'fd'; lgDraw(); }   // 휴넷 계정 찾기 탭으로 바로(이메일 또는 휴넷 아이디 단계 · 기존 아이디 비밀번호 단계에서)
// 휴넷 아이디 전환 — 이름 가림(정책: 2자 김* · 3자 김*래 · 4자 이상 남**수), 로그인할 이메일(가입 이메일 기본 · 쓸 수 없으면 다른 이메일)
const cvMask = n => n.length <= 2 ? n[0] + '*'.repeat(Math.max(1, n.length - 1)) : n.length === 3 ? n[0] + '*' + n[2] : n[0] + '*'.repeat(n.length - 2) + n[n.length - 1];
function cvInit(L) { const id = L.email.trim(), a = LG_LEGACY[id.toLowerCase()] || LG_LEGACY.hunet1234, avail = !a.used; L.cv = { id, name: a.name, mail: a.mail, avail, pick: avail ? 'old' : 'new', email: '', sent: '', ok: '', code: '', tries: 0, exp: 0, cool: 0 }; L.rs = rsFreshR(L); }
function cvStart() { const L = S.lg; L.conv = true; cvInit(L); L.step = 'cv1'; lgDraw(); }
const rsGo = () => { const L = S.lg; return L.step === 'cv1' && L.cv.pick === 'old' ? '다음' : RS_STEP[L.step].go; };   // 전환 ①: 가입 이메일 = [다음](인증 없음) · 다른 이메일 = [인증번호 받기]
const cvMail = () => { const C = S.lg.cv; return C.pick === 'old' ? C.mail : C.email.trim(); };
const cvCan = () => { const C = S.lg.cv; return !!C && (C.pick === 'old' ? C.avail : rsMailOk(C.email) && C.email.trim().toLowerCase() !== C.dup); };
const cvStep = n => `<p class="cv-step">이메일 계정으로 전환<span>${n} / 3</span></p>`;   // ① 이메일(고르기 · 인증) ② 비밀번호 ③ 약관
function rsSend(R = S.lg.rs) { R.code = ''; R.tries = 0; R.lock = null; R.exp = Date.now() + 180000; R.cool = Date.now() + 60000; }   // 보내기 · 다시 보내기
const rsPwField = (k, lab, ph, extra) => `<div class="lg-f cur lg-pw"><small id="rsLab-${k}">${lab}</small><div class="lg-nrow"><input data-rs="${k}" type="password" maxlength="32" autocomplete="new-password" aria-labelledby="rsLab-${k}" placeholder="${ph}" value="${esc(S.lg.rs[k])}"><button type="button" class="lg-eye" data-lgeye aria-label="비밀번호 보기" aria-pressed="false">${LG_EYE[0]}</button><button type="button" class="lg-clr" data-lgclr aria-label="${lab} 지우기" ${S.lg.rs[k] ? '' : 'hidden'}>${LG_CLR}</button></div>${extra}</div>`;
function rsDraw(el, focus) {
  const L = S.lg; if (!L.rs) L.rs = rsFreshR(L); if (!L.fd) L.fd = fdFresh();
  const R = L.rs, F = L.fd, C = L.cv, O = L.step === 'verify' ? L.jv : L.step === 'cv2' ? C : R, st = RS_STEP[L.step];   // O = 인증번호 상태(가입 인증 · 재설정 · 전환)
  const otp = (mail, to, login) => `<div class="lg-fs"><div class="lg-f cur rs-code"><small id="rsCodeLab">인증번호</small>
        <div class="rs-otp" role="group" aria-labelledby="rsCodeLab">${[0, 1, 2, 3, 4, 5].map(i => `<input class="rs-c" inputmode="numeric" pattern="[0-9]*" maxlength="1" autocomplete="${i ? 'off' : 'one-time-code'}" aria-label="인증번호 ${i + 1}번째 자리">`).join('')}</div>
        <div class="rs-meta"><span class="rs-tl"><span class="rs-time" id="rsTime" aria-live="off"></span><button type="button" class="rs-again" id="rsAgain" hidden>${I.reset}인증번호 다시 받기</button></span><button type="button" class="rs-resend" id="rsResend"></button></div>
        <p class="lg-err" id="rsErr" role="alert" hidden></p></div>
      <label class="lg-f prev" data-rsto="${to}"><small>이메일</small><input readonly tabindex="-1" type="text" value="${esc(mail)}"></label></div>
      ${login ? '<div class="lg-sub"><button type="button" class="lg-lnk" data-rslogin>로그인으로</button></div>' : ''}`;
  // 휴넷 계정 찾기 칸(밑줄 칸 · 값이 있으면 X)
  const fdF = (k, lab, type, ph, attr, after = '') => `<div class="lg-f cur fd-f"><small id="fdLab-${k}">${lab}</small><div class="lg-nrow"><input data-fd="${k}" type="${type}" ${attr} aria-labelledby="fdLab-${k}" placeholder="${ph}" value="${esc(F[k])}"><button type="button" class="lg-clr" data-lgclr aria-label="${lab} 지우기" ${F[k] ? '' : 'hidden'}>${LG_CLR}</button></div>${after}</div>`;
  // 새 비밀번호 + 확인(재설정 ③ · 전환 ②) — 조건은 가입과 같은 단일 체크
  const pwBody = (lab, old, tail = '') => `<div class="lg-fs">${rsPwField('np', lab, lab, `${pwHintHTML('rsRule', old ? PW_HINT_DIFF : PW_HINT_NEW)}${old ? '<span class="lg-err" id="rsOld" role="alert" hidden>기존 비밀번호와 같아요. 다른 비밀번호로 만들어 주세요.</span>' : ''}`)}${rsPwField('np2', lab + ' 확인', lab + ' 확인', '<span class="lg-err" id="rsErr" role="alert" hidden>비밀번호가 일치하지 않아요</span>')}${tail}</div>`;
  // 전환 ①: 로그인할 이메일 고르기 카드(라디오) — 가입 이메일(기본) · 다른 이메일 쓰기(고르면 칸이 열림)
  const cvOpt = (k, on, dis, inner, extra = '') => `<div class="cv-opt${on ? ' on' : ''}${dis ? ' dis' : ''}"><button type="button" role="radio" aria-checked="${on}" data-cvpick="${k}"${dis ? ' disabled' : ''}><i aria-hidden="true"></i>${inner}</button>${extra}</div>`;
  const body = ({
    rs1: () => `<div class="lg-fs"><div class="lg-f cur lg-id"><small id="rsLab">이메일</small><div class="lg-nrow"><input data-rs="email" type="email" autocomplete="username" autocapitalize="none" spellcheck="false" aria-labelledby="rsLab" aria-describedby="rsErr" placeholder="이메일을 입력해 주세요" value="${esc(R.email)}"><button type="button" class="lg-clr" data-lgclr aria-label="이메일 지우기" ${R.email ? '' : 'hidden'}>${LG_CLR}</button></div><span class="lg-err" id="rsErr" role="alert" hidden>올바른 이메일 형식이 아니에요</span></div></div>`,
    rs2: () => otp(R.email, 'rs1', true),
    verify: () => otp(L.email, 'email', false),
    rs3: () => pwBody('새 비밀번호', true),
    cv1: () => `<div class="cv-opts" role="radiogroup" aria-label="로그인할 이메일">
        ${cvOpt('old', C.pick === 'old', !C.avail, `<span class="cv-ot"><b>${esc(C.mail)}</b><small>가입할 때 등록한 이메일</small></span>${C.avail ? '' : '<em class="cv-tag">사용 불가</em>'}`, C.avail ? '' : '<p class="cv-note">이 이메일로 이미 만든 계정이 있어요. 새 이메일을 입력해 주세요.</p>')}
        ${cvOpt('new', C.pick === 'new', false, '<span class="cv-ot"><b>다른 이메일 쓰기</b><small>인증번호로 확인해요</small></span>', C.pick === 'new' ? `<div class="lg-f cur lg-id cv-f"><div class="lg-nrow"><input data-cv="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" aria-label="새 이메일" aria-describedby="rsErr" placeholder="이메일을 입력해 주세요" value="${esc(C.email)}"><button type="button" class="lg-clr" data-lgclr aria-label="이메일 지우기" ${C.email ? '' : 'hidden'}>${LG_CLR}</button></div><span class="lg-err" id="rsErr" role="alert" hidden>올바른 이메일 형식이 아니에요</span></div>` : '')}</div>`,
    cv2: () => otp(C.sent, 'cv1', false),
    cv3: () => pwBody('비밀번호', false, `<label class="lg-f prev" data-rsto="cv1"><small>이메일</small><input readonly tabindex="-1" type="text" value="${esc(C.ok)}"></label>`),
    cvdone: () => `<div class="cv-res"><div class="cv-now"><span class="cv-ic" aria-hidden="true">${ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', 22)}</span><div><small>이제 로그인할 이메일</small><b>${esc(C.ok)}</b></div></div></div>
      <ul class="au-ben cv-gx"><li><span class="au-gx">${I.galaxy}</span><div><b>스킬 갤럭시를 시작할 수 있어요</b><small>목표 커리어를 고르면 성장 경로를 보여 드려요</small></div></li></ul>`,   // 전환 결과(새 이메일)를 크게, 갤럭시 안내는 온보딩 항목 수준으로 짧게(사용자 지정)
    fd: () => `<div class="fd-seg" role="tablist" aria-label="찾을 항목">${[['id', '아이디 찾기'], ['pw', '비밀번호 찾기']].map(([k, n]) => `<button type="button" role="tab" aria-selected="${F.mode === k}" data-fdmode="${k}">${n}</button>`).join('')}</div>
      <div class="fd-via" role="radiogroup" aria-label="찾는 방법">${[['mail', '이메일로'], ['tel', '휴대폰 번호로']].map(([k, n]) => `<button type="button" role="radio" aria-checked="${F.via === k}" data-fdvia="${k}"><i aria-hidden="true"></i>${n}</button>`).join('')}</div>
      <div class="lg-fs fd-fs">${F.mode === 'pw' ? fdF('id', '기존 휴넷 아이디', 'text', '영문 · 숫자 5~25자', 'maxlength="25" autocomplete="username" autocapitalize="none" spellcheck="false"') : ''}
        ${fdF('name', '이름', 'text', '이름을 입력해 주세요', 'maxlength="30" autocomplete="name"')}
        ${F.via === 'mail' ? fdF('mail', '이메일', 'email', '이메일을 입력해 주세요', 'autocomplete="email" autocapitalize="none" spellcheck="false"', '<span class="lg-err" id="fdMailErr" role="alert" hidden>올바른 이메일 형식이 아니에요</span>')
          : `<div class="lg-f cur fd-f fd-tel"><small id="fdLab-tel">휴대폰 번호</small><div class="lg-nrow"><select data-fdpre aria-label="국번">${FD_PRE.map(p => `<option${F.pre === p ? ' selected' : ''}>${p}</option>`).join('')}</select><input data-fd="tel" type="tel" inputmode="numeric" maxlength="8" autocomplete="tel-national" aria-labelledby="fdLab-tel" placeholder="'-' 없이 숫자만" value="${esc(F.tel)}"><button type="button" class="lg-clr" data-lgclr aria-label="휴대폰 번호 지우기" ${F.tel ? '' : 'hidden'}>${LG_CLR}</button></div></div>`}</div>
      <p class="lg-err fd-err" id="rsErr" role="alert" hidden></p>`,
    fd2: () => ''
  })[L.step]();
  let t = st.t, d = st.d;
  if (L.step === 'verify' && L.join) t = '가입할 이메일을<br>인증해 주세요';   // 회원가입으로 온 사람 = 「처음 오셨네요」 없이
  if (L.step === 'fd2') {   // 정책서 §6 결과 문구 — 임시 비밀번호 값은 보여 주지 않음
    if (F.mode === 'id') { t = `회원님의 휴넷 아이디는<br><em class="fd-id">${esc(fdMask(F.found))}</em>예요`; d = '이 아이디로 로그인하면 이메일 계정으로 전환할 수 있어요'; }
    else { const sms = F.via === 'tel'; t = `임시 비밀번호를<br>${sms ? '문자' : '이메일'}로 보냈어요`; d = `${sms ? '문자를' : '메일을'} 확인해 임시 비밀번호로 로그인해 주세요`; }
  }
  if (L.step === 'cv1') { t = `${esc(cvMask(C.name))}님, 이제부터는<br>이메일로 로그인해요`; d = '휴넷 아이디 대신 로그인할 때 쓸 이메일을 골라 주세요'; }
  const tabs = st.tab ? `<div class="rs-tabs" role="tablist" aria-label="계정 찾기">${[['rs1', '비밀번호 재설정'], ['fd', '휴넷 계정 찾기']].map(([k, n]) => `<button type="button" role="tab" aria-selected="${st.tab === k}" data-rstab="${k}">${n}</button>`).join('')}</div>` : '';
  el.innerHTML = `${L.step === 'cvdone' ? '' : `<button type="button" class="lg-back" data-lgback aria-label="이전 단계">${I.left}</button>`}${tabs}${st.cv ? cvStep(st.cv) : ''}
    <h1>${t}</h1>${d ? `<p class="lg-desc">${d}</p>` : ''}${body}
    ${st.go ? `<button type="button" class="btn au-go lg-next" id="lgNext" ${rsCan() ? '' : 'disabled'}>${rsGo()}</button>` : ''}
    ${L.step === 'fd2' && F.mode === 'id' ? '<div class="lg-sub fd-more"><button type="button" class="lg-lnk" data-fdpw>비밀번호도 찾기</button></div>' : ''}`;
  const nb = document.getElementById('lgNext'), err = document.getElementById('rsErr');
  const showErr = (on, t) => { if (!err) return; if (t) err.textContent = t; err.hidden = !on; const f = err.closest('.lg-f'); if (f) f.classList.toggle('err', on); };
  const relock = () => {
    if (rsLocked()) showErr(true, RS_LOCK[L.step]);
    const o = document.getElementById('rsOld'); if (o && L.step === 'rs3' && R.oldHit && R.np === R.oldHit) { o.hidden = false; o.closest('.lg-f').classList.add('err'); }
  };
  const eyeWire = (inp, eye) => { if (eye) eye.onclick = () => { const show = inp.type === 'password', a = inp.selectionStart, b = inp.selectionEnd; inp.type = show ? 'text' : 'password'; eye.innerHTML = LG_EYE[show ? 1 : 0]; eye.setAttribute('aria-pressed', String(show)); eye.setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기'); inp.focus(); try { inp.setSelectionRange(a, b); } catch (x) {} }; };
  // 이메일 · 새 비밀번호 칸: 입력 · X 지우기 · 눈 보기 · Enter
  el.querySelectorAll('[data-rs]').forEach(inp => {
    const k = inp.dataset.rs, f = inp.closest('.lg-f'), clr = f.querySelector('[data-lgclr]');
    const mism = () => k !== 'email' && R.np2 && R.np2 !== R.np && (R.np2.length >= R.np.length || document.activeElement !== el.querySelector('[data-rs="np2"]'));
    inp.oninput = () => {
      if (k !== 'email' && /\s/.test(inp.value)) inp.value = inp.value.replace(/\s/g, '');   // 공백은 쓸 수 없음
      R[k] = inp.value; if (clr) clr.hidden = !inp.value; if (nb) nb.disabled = !rsCan();
      if (k === 'email' && err && !err.hidden && (!R.email || rsMailOk(R.email))) showErr(false);
      if (k === 'np') { const o = document.getElementById('rsOld'); if (o && !o.hidden) { o.hidden = true; f.classList.remove('err'); } }
      if (k === 'np' && !document.getElementById('rsRuleErr')?.hidden) pwRuleShow(inp, 'rsRule', pwRuleMsg(R.np));
      if (k !== 'email') showErr(!!mism());
      relock();
    };
    if (k === 'email') inp.onblur = () => { showErr(!!R.email.trim() && !rsMailOk(R.email)); relock(); };
    if (k === 'np2') inp.onblur = () => showErr(!!mism());
    if (k === 'np') inp.onblur = () => { if (document.getElementById('rsOld')?.hidden !== false) pwRuleShow(inp, 'rsRule', pwRuleMsg(R.np)); };   // 기존과 같음 오류가 떠 있으면 그대로
    inp.onkeydown = e => { if (e.key !== 'Enter') return; if (rsCan()) rsNext(); else if (k === 'email') { showErr(!!R.email.trim() && !rsMailOk(R.email)); relock(); } };
    if (clr) { clr.onmousedown = e => e.preventDefault(); clr.onclick = () => { inp.value = ''; inp.oninput(); if (k === 'email') showErr(false); inp.focus(); }; }
    eyeWire(inp, f.querySelector('[data-lgeye]'));
  });
  // 휴넷 계정 찾기 칸: 휴대폰은 숫자만(§4-1 숫자 외 입력 차단) · 고치면 '일치 계정 없음' 안내를 지움
  el.querySelectorAll('[data-fd]').forEach(inp => {
    const k = inp.dataset.fd, f = inp.closest('.lg-f'), clr = f.querySelector('[data-lgclr]'), me = k === 'mail' && document.getElementById('fdMailErr');
    const mailErr = on => { if (!me) return; me.hidden = !on; f.classList.toggle('err', on); };
    inp.oninput = () => {
      if (k === 'tel' && /\D/.test(inp.value)) inp.value = inp.value.replace(/\D/g, '');
      F[k] = inp.value; if (clr) clr.hidden = !inp.value; if (nb) nb.disabled = !rsCan(); showErr(false); relock();
      if (me && !me.hidden && (!F.mail || rsMailOk(F.mail))) mailErr(false);
    };
    if (me) inp.onblur = () => mailErr(!!F.mail.trim() && !rsMailOk(F.mail));
    inp.onkeydown = e => { if (e.key !== 'Enter') return; if (rsCan()) rsNext(); else if (me) mailErr(!!F.mail.trim() && !rsMailOk(F.mail)); };
    if (clr) { clr.onmousedown = e => e.preventDefault(); clr.onclick = () => { inp.value = ''; inp.oninput(); mailErr(false); inp.focus(); }; }
  });
  const pre = el.querySelector('[data-fdpre]'); if (pre) pre.onchange = () => { F.pre = pre.value; showErr(false); if (nb) nb.disabled = !rsCan(); relock(); };
  // 전환 ① 다른 이메일 칸: 형식은 칸을 벗어날 때 · 이미 가입된 이메일은 [인증번호 받기]를 누를 때 알림
  el.querySelectorAll('[data-cv]').forEach(inp => {
    const f = inp.closest('.lg-f'), clr = f.querySelector('[data-lgclr]'), bad = () => !!C.email.trim() && !rsMailOk(C.email), fmt = '올바른 이메일 형식이 아니에요';
    inp.oninput = () => { C.email = inp.value; if (clr) clr.hidden = !inp.value; if (nb) nb.disabled = !rsCan(); if (err && !err.hidden && !bad()) showErr(false); relock(); };
    inp.onblur = () => { if (bad()) showErr(true, fmt); };
    inp.onkeydown = e => { if (e.key !== 'Enter') return; if (rsCan()) rsNext(); else if (bad()) showErr(true, fmt); };
    if (clr) { clr.onmousedown = e => e.preventDefault(); clr.onclick = () => { inp.value = ''; inp.oninput(); showErr(false); inp.focus(); }; }
  });
  // 인증번호 6칸: 한 칸에 한 숫자 · 자동으로 다음 칸 · 지우면 앞 칸 · 붙여넣기 · 6자리가 차면 바로 확인
  if (L.step === 'rs2' || L.step === 'verify' || L.step === 'cv2') {
    const cs = [...el.querySelectorAll('.rs-c')], tm = document.getElementById('rsTime'), rb = document.getElementById('rsResend');
    const fill = (from, digits) => { digits.split('').slice(0, 6 - from).forEach((d, j) => { cs[from + j].value = d; }); const n = Math.min(from + digits.length, 5); cs[n].focus(); check(); };
    // 2026-12-04: 시간이 지나거나 5번 틀리면 = 칸 잠금 + 빨간 안내 한 줄 + 시간(00:00) 옆 고스트 버튼 [인증번호 다시 받기](재발송 대기 없이 바로 — 지금 인증번호는 더 쓸 수 없음). 큰 안내 상자는 과해서 뺌(사용자 지정)
    const ag = document.getElementById('rsAgain');
    const LOCK = { time: '인증 시간이 지났어요. 인증번호를 다시 받아 주세요.', tries: '인증번호를 5번 틀렸어요. 인증번호를 다시 받아 주세요.' };
    const lock = (k, move) => { const had = cs.includes(document.activeElement); O.lock = k; cs.forEach(c => { c.value = ''; c.disabled = true; }); showErr(true, LOCK[k]); tm.textContent = '00:00'; tm.classList.add('low'); rb.hidden = true; ag.hidden = false; if (move !== false && had) ag.focus(); };
    ag.onclick = () => { rsSend(O); cs.forEach(c => { c.value = ''; c.disabled = false; }); ag.hidden = true; rb.hidden = false; showErr(false); toast('인증번호를 다시 보냈어요'); tick(); cs[0].focus(); };
    const check = () => {
      const v = cs.map(c => c.value).join(''); if (v.length < 6) return;
      if (v !== '000000') { clearInterval(RS_T); if (L.step === 'verify') { L.jvMail = L.email.trim().toLowerCase(); L.step = 'newpw'; L.pw = ''; } else if (L.step === 'cv2') { C.ok = C.sent; R.np = R.np2 = ''; L.step = 'cv3'; } else L.step = 'rs3'; return lgDraw(); }
      O.tries++; cs.forEach(c => { c.value = ''; });
      if (O.tries >= 5) return lock('tries');
      showErr(true, `인증번호가 올바르지 않아요. (${O.tries}/5)`); cs[0].focus();
    };
    cs.forEach((c, i) => {
      c.oninput = () => { const d = c.value.replace(/\D/g, ''); if (d.length > 1) { c.value = ''; return fill(i, d); } c.value = d; if (d && i < 5) cs[i + 1].focus(); if (d && err && !err.hidden && O.tries < 5) showErr(false); check(); };
      c.onkeydown = e => {
        if (e.key === 'Backspace' && !c.value && i) { e.preventDefault(); cs[i - 1].value = ''; cs[i - 1].focus(); }
        else if (e.key === 'ArrowLeft' && i) { e.preventDefault(); cs[i - 1].focus(); }
        else if (e.key === 'ArrowRight' && i < 5) { e.preventDefault(); cs[i + 1].focus(); }
      };
      c.onpaste = e => { e.preventDefault(); const d = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, ''); if (d) fill(i, d); };
      c.onfocus = () => c.select();
    });
    const tick = () => {
      if (!document.body.contains(tm)) return clearInterval(RS_T);
      if (O.lock) return;
      const left = Math.max(0, Math.ceil((O.exp - Date.now()) / 1000)), cool = Math.max(0, Math.ceil((O.cool - Date.now()) / 1000));
      tm.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; tm.classList.toggle('low', left <= 30);
      rb.disabled = cool > 0; rb.textContent = cool > 0 ? `재발송 대기(${cool}초)` : '재발송';
      if (!left) lock('time');
    };
    rb.onclick = () => { if (rb.disabled) return; rsSend(O); cs.forEach(c => { c.value = ''; c.disabled = false; }); showErr(false); toast('인증번호를 다시 보냈어요'); tick(); cs[0].focus(); };
    if (O.lock || O.tries >= 5) lock(O.lock || 'tries', false); else tick();
    RS_T = setInterval(tick, 1000);
  }
  el.onclick = e => {
    if (e.target.closest('[data-lgback]')) { clearInterval(RS_T); if (L.step === 'cv1') return cvExit(); L.step = st.tab ? (L.rsFrom || 'pw') : st.back; if (L.step === 'pw') L.pw = ''; return lgDraw(); }
    if (e.target.closest('#lgNext')) return rsNext();
    const tb = e.target.closest('[data-rstab]'); if (tb) { if (tb.dataset.rstab !== L.step) { L.step = tb.dataset.rstab; lgDraw(false); el.querySelector(`[data-rstab="${L.step}"]`).focus(); } return; }
    const md = e.target.closest('[data-fdmode]'); if (md) { if (F.mode !== md.dataset.fdmode) { F.mode = md.dataset.fdmode; lgDraw(false); el.querySelector(`[data-fdmode="${F.mode}"]`).focus(); } return; }
    const vi = e.target.closest('[data-fdvia]'); if (vi) { if (F.via !== vi.dataset.fdvia) { F.via = vi.dataset.fdvia; lgDraw(false); el.querySelector(`[data-fdvia="${F.via}"]`).focus(); } return; }
    const pk = e.target.closest('[data-cvpick]'); if (pk) { if (C.pick !== pk.dataset.cvpick) { C.pick = pk.dataset.cvpick; lgDraw(false); const f = el.querySelector(C.pick === 'new' ? '[data-cv="email"]' : '[data-cvpick="old"]'); if (f) f.focus(); } return; }
    if (e.target.closest('[data-fdpw]')) { F.mode = 'pw'; L.step = 'fd'; return lgDraw(); }   // 아이디를 찾은 뒤 비밀번호도 — 이름 · 이메일/휴대폰은 그대로, 기존 아이디만 입력
    const to = e.target.closest('[data-rsto]'); if (to) { clearInterval(RS_T); L.step = to.dataset.rsto; return lgDraw(); }
    if (e.target.closest('[data-rslogin]')) { clearInterval(RS_T); L.step = 'pw'; L.pw = ''; return lgDraw(); }
  };
  relock();
  if (focus !== false) requestAnimationFrame(() => { const f = el.querySelector('.rs-c:not(:disabled), [data-rs], [data-fd], [data-cv]') || el.querySelector('#rsAgain:not([hidden])'); if (f) { f.focus(); if (f.dataset.rs || f.dataset.fd || f.dataset.cv) { const n = f.value.length; try { f.setSelectionRange(n, n); } catch (x) {} } } else if (nb) nb.focus(); });
}
// 버튼을 누르면 잠깐 잠금(로딩 · 연타 방지) → 끝나면 되돌림
function rsBusy(on, label) {
  const nb = document.getElementById('lgNext'); if (!nb) return;
  if (on) { nb.disabled = true; nb.setAttribute('aria-busy', 'true'); nb.textContent = label; } else { nb.removeAttribute('aria-busy'); nb.textContent = rsGo(); nb.disabled = !rsCan(); }
  document.querySelectorAll('#lgStep [data-rs], #lgStep [data-fd], #lgStep [data-cv]').forEach(i => { i.readOnly = on; });
  const p = document.querySelector('#lgStep [data-fdpre]'); if (p) p.disabled = on;
}
function rsNext() {
  const L = S.lg, R = L.rs, F = L.fd; if (!rsCan() || document.getElementById('lgNext')?.hasAttribute('aria-busy')) return;
  if (L.step === 'rs1') {
    if (!LG_MEMBERS.includes(R.email.trim().toLowerCase())) {   // 미가입 = 안내 모달 + 칸 아래 안내, 고칠 때까지 [인증번호 보내기] 꺼 둠
      R.bad = R.email.trim().toLowerCase(); const nb = document.getElementById('lgNext'), er = document.getElementById('rsErr');
      if (nb) nb.disabled = true; if (er) { er.textContent = RS_LOCK.rs1; er.hidden = false; er.closest('.lg-f').classList.add('err'); }
      return rsNoAcct(R.email.trim());
    }
    rsBusy(true, '보내는 중…');
    return setTimeout(() => { if (S.lg !== L || L.step !== 'rs1') return; rsSend(); L.step = 'rs2'; lgDraw(); }, 500);
  }
  if (L.step === 'rs3') {   // 정책서 §4-1: 직전 비밀번호와 같으면 안 됨(제출할 때 서버가 확인) → 완료하면 비밀번호 단계에서 새 비밀번호로 로그인
    rsBusy(true, '바꾸는 중…');
    return setTimeout(() => {
      if (S.lg !== L || L.step !== 'rs3') return;
      if (R.np === RS_OLD) {   // 고칠 때까지 [재설정 완료] 꺼 둠
        R.oldHit = R.np; rsBusy(false); const o = document.getElementById('rsOld'), inp = document.querySelector('#lgStep [data-rs="np"]');
        if (o) { o.hidden = false; o.closest('.lg-f').classList.add('err'); } if (inp) { inp.focus(); inp.select(); } return;
      }
      clearInterval(RS_T); L.email = R.email.trim(); L.pw = ''; L.pwNew = true; L.step = 'pw'; lgDraw();
    }, 500);
  }
  if (L.step === 'fd') {   // 기존 서비스 API로 판정(§4-1) — 일치하지 않으면 버튼 아래 인라인 안내
    rsBusy(true, '찾는 중…');
    return setTimeout(() => {
      if (S.lg !== L || L.step !== 'fd') return;
      if (F.name.trim() === '홍길동') { F.miss = fdKey(F); rsBusy(false); const er = document.getElementById('rsErr'); if (er) { er.textContent = RS_LOCK.fd; er.hidden = false; } return; }   // 고칠 때까지 [확인] 꺼 둠
      F.found = F.mode === 'id' ? 'hunet1234' : F.id.trim(); L.step = 'fd2'; lgDraw();
    }, 600);
  }
  if (L.step === 'cv1') {   // 전환 ①: 가입 이메일 = 바로 다음 · 다른 이메일 = 인증번호(이미 HU 계정이면 칸 아래 안내, 정책 T-07)
    const C = L.cv, m = cvMail();
    if (C.pick === 'new' && LG_MEMBERS.includes(m.toLowerCase())) {
      C.dup = m.toLowerCase(); const nb = document.getElementById('lgNext'); if (nb) nb.disabled = true;   // 고칠 때까지 [인증번호 받기] 꺼 둠
      const er = document.getElementById('rsErr'), i = document.querySelector('#lgStep [data-cv="email"]');
      if (er) { er.textContent = RS_LOCK.cv1; er.hidden = false; er.closest('.lg-f').classList.add('err'); }
      if (i) { i.focus(); i.select(); } return;
    }
    if (C.pick === 'old' || (C.ok && C.ok.toLowerCase() === m.toLowerCase())) { C.ok = m; L.rs.np = L.rs.np2 = ''; L.step = 'cv3'; return lgDraw(); }   // 가입 이메일은 인증 없이 바로 비밀번호(정책 §4-3 단계 1) · 이미 인증한 같은 이메일(뒤로 갔다 온 경우)
    rsBusy(true, '보내는 중…');
    return setTimeout(() => { if (S.lg !== L || L.step !== 'cv1') return; C.sent = m; rsSend(C); L.step = 'cv2'; lgDraw(); }, 500);
  }
  if (L.step === 'cv3') { L.step = 'agree'; return lgDraw(false); }   // 전환 ② → ③ 약관 동의
  if (L.step === 'cvdone') return lgDone('', '이메일');   // 전환 완료 → 온보딩(정책: 완료 토스트 없음)
  if (L.step === 'fd2') {   // [로그인 하기] = 이메일 또는 휴넷 아이디 단계 — 비밀번호 찾기였으면 입력한 기존 아이디를 채워 둠(임시 비밀번호로 로그인 → 전환)
    const id = F.mode === 'pw' ? F.found : '';
    if (id && !LG_MEMBERS.includes(id.toLowerCase())) LG_MEMBERS.push(id.toLowerCase());
    L.email = id; L.pw = ''; L.step = 'email'; return lgDraw();   // 이메일 또는 휴넷 아이디 단계로
  }
}
function rsNoAcct(mail) {   // 정책서 §6 미가입 이메일 = 모달(탈퇴 · 소셜만 가입도 같은 안내) — 본문 · 이메일 카드 · 기존 회원 안내 한 줄
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt rs-nf" role="alertdialog" aria-modal="true" aria-labelledby="rsNfT" aria-describedby="rsNfD">
    <div class="rs-nf-b"><h2 id="rsNfT">가입한 계정이 없어요</h2><p id="rsNfD">이 이메일로 가입한 계정이 없어요. 지금 회원가입하고 시작해요.</p><div class="rs-nf-mail">${esc(mail)}</div><p class="rs-nf-old">기존 휴넷 아이디 회원이라면 「휴넷 계정 찾기」 탭에서 아이디 · 비밀번호를 찾아 주세요</p></div>
    <footer class="flt-f"><button type="button" class="btn line" data-nfback>다시 확인하기</button><button type="button" class="btn ink" data-nfjoin>회원가입하기</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') close(false); };
  const close = join => {
    o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key);
    if (join) {   // 회원가입(이메일은 그대로 → 이메일 인증 → 비밀번호 만들기), 이미 인증한 같은 이메일이면 인증은 건너뜀
      const L = S.lg; L.email = mail; L.pw = '';
      if (L.jvMail === mail.toLowerCase()) L.step = 'newpw'; else { L.jv = {}; rsSend(L.jv); L.step = 'verify'; }
      return lgDraw();
    }
    const i = document.querySelector('[data-rs="email"]'); if (i) i.focus();
  };
  o.onclick = e => { if (e.target === o) close(false); };
  o.querySelector('[data-nfback]').onclick = () => close(false);
  o.querySelector('[data-nfjoin]').onclick = () => close(true);
  document.addEventListener('keydown', key);
  requestAnimationFrame(() => o.querySelector('[data-nfback]').focus());
}
function cvExit() {   // HU 회원 전환 플로우 T-28 — 전환 첫 화면에서 뒤로 = 나갈지 묻기 → [나가기] = 로그인 첫 화면(로그인 안 된 상태)
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt rs-nf" role="alertdialog" aria-modal="true" aria-labelledby="cvXT" aria-describedby="cvXD">
    <div class="rs-nf-b"><h2 id="cvXT">나갈까요?</h2><p id="cvXD">입력한 내용이 사라져요. 전환은 다음에 휴넷 아이디로 로그인하면 다시 할 수 있어요.</p></div>
    <footer class="flt-f"><button type="button" class="btn line" data-nfback>닫기</button><button type="button" class="btn ink" data-cvout>나가기</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') close(false); };
  const close = out => {
    o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key);
    if (out) { clearInterval(RS_T); S.lg = lgFresh(); return go('login'); }
    const b = document.querySelector('#lgStep [data-lgback]'); if (b) b.focus();
  };
  o.onclick = e => { if (e.target === o) close(false); };
  o.querySelector('[data-nfback]').onclick = () => close(false);
  o.querySelector('[data-cvout]').onclick = () => close(true);
  document.addEventListener('keydown', key);
  requestAnimationFrame(() => o.querySelector('[data-nfback]').focus());
}
function renderOnboard() {
  const B = [['content', '맞춤 콘텐츠', '목표 커리어에 맞춘 강의를 매주 골라 드려요'], ['skill', '필요한 스킬', '목표까지 채워야 할 스킬을 보여 드려요'], ['career', '커리어 지도', '스킬 갤럭시에서 성장 경로를 따라가요']];
  view.innerHTML = authShell(1, `${S.joined ? `<p class="au-joined" role="status">가입이 완료되었어요</p>` : ''}<h1>${NAME}님만의<br>학습을 준비할게요</h1><p class="sub">어떤 커리어를 향해 갈지 하나만 정하면 바로 시작할 수 있어요</p>
    <ul class="au-ben">${B.map(([k, t, d]) => `<li><span>${auSym(k)}</span><div><b>${t}</b><small>${d}</small></div></li>`).join('')}</ul>
    <div class="au-row"><button class="btn au-sub" id="later">나중에 하기</button><a class="btn au-go" href="#mycareer">시작하기</a></div>`);
  document.getElementById('later').onclick = () => { S.careers = []; S.fresh = true; S.later = true; S.joined = false; go('building'); };
}
const SUGGEST = ['팀장', '데이터 분석가', '서비스 기획자', '퍼포먼스 마케터', 'HRD 담당자', 'UX 디자이너', 'AI 기획자'];
function renderMyCareer() {   // V5 4차: 마이커리어는 하나만 고름(사용자 지정, 전에는 최대 3개 + 1·2·3 자리 표시)
  if (S.careers.length > 1) S.careers = S.careers.slice(0, 1);
  view.innerHTML = authShell(2, `<h1>목표로 할<br>마이커리어를 골라 주세요</h1><p class="sub">고른 커리어에 맞춰 스킬 갤럭시와<br>추천이 만들어져요</p>
    <label class="srch">${I.search}<input id="cq" placeholder="커리어·직무·스킬로 검색" value="${esc(S.cq || '')}" autocomplete="off"></label><div id="sugg"></div>
    <div class="au-row"><a class="btn au-sub" href="#onboard">이전</a><button class="btn au-go" id="cGo">내 갤럭시 만들기</button></div>`);
  const inp = document.getElementById('cq');
  inp.oninput = () => { S.cq = inp.value; careerParts(); };   // V5 4차: 콘텐츠 목록 검색어(S.lq)와 따로 — 목록 검색어를 남기면서 커리어 고르기 검색칸에 넘어가던 것 막음
  document.getElementById('cGo').onclick = () => { S.fresh = true; S.later = false; S.joined = false; go('building'); };
  careerParts();
}
/* 2026-12-09(사용자 지정): 홈 「커리어 선택하기」 = 로그인 온보딩 마이커리어(#mycareer)와 따로 된 페이지(#pickcareer). 같은 화면에 아래 왼쪽만 [이전](온보딩으로) → [취소].
   취소 = 이 화면에서 고른 것을 되돌리고(S.pcWas = 들어올 때 마이커리어) 홈으로. [내 갤럭시 만들기] = 갤럭시 만들기 → 홈(온보딩처럼 학습 기록을 새로 시작하지 않음).
   다이렉트 네비 「주요 화면 › 로그인 홈 · 커리어 선택하기(취소)」 */
function renderPickCareer() {
  renderMyCareer();
  const back = view.querySelector('.au-row .au-sub'), cancel = document.createElement('button');
  cancel.type = 'button'; cancel.className = back.className; cancel.textContent = '취소';
  cancel.onclick = () => { S.careers = [...(S.pcWas || [])]; S.cq = ''; go('home'); };
  back.replaceWith(cancel);
  document.getElementById('cGo').onclick = () => { S.later = false; S.cq = ''; go('building'); };
}
/* 목록이 길면 커리어 구역 안에서만 스크롤 — 위 · 아래로 더 있을 때만 그쪽 끝을 그라데이션으로 흐리게(.ft · .fb), 스크롤 막대는 마우스를 올릴 때만 */
const scrollFade = el => { const f = () => { el.classList.toggle('sf-t', el.scrollTop > 2); el.classList.toggle('sf-b', el.scrollTop + el.clientHeight < el.scrollHeight - 2); }; el.onscroll = f; f(); };   // 클래스 이름 .ft · .fb → .sf-t · .sf-b(푸터 .ft 스타일 — 위 여백 64 · 윗선 — 이 함께 붙어 스크롤하면 목록이 밀리던 버그, 2026-12-04)
function careerParts() {
  const q = (S.cq || '').trim(), pick = S.careers[0] || '';
  let list = q ? CAREERS.filter(c => c.k.includes(q) || c.fam.includes(q) || c.pool.some(k => k.includes(q))) : SUGGEST.map(careerOf).filter(Boolean);
  if (pick && !list.some(c => c.k === pick)) { const c = careerOf(pick); if (c) list = [c, ...list]; }   // 고른 커리어는 검색 결과에 없어도 맨 앞에 보여 줌
  const box = document.getElementById('sugg'), go = document.getElementById('cGo');
  box.innerHTML = list.length ? `<div class="sugg" role="group" aria-label="마이커리어">${list.map(c => { const on = pick === c.k; return `<button type="button" class="${on ? 'on' : ''}" data-k="${esc(c.k)}" aria-pressed="${on}">${CI(c.tags[0], 18)}${esc(c.k)}<i>${esc(c.fam)}</i></button>`; }).join('')}</div>` : NORES('sm');
  go.disabled = !pick;
  const sg = box.querySelector('.sugg'); if (!sg) return;
  scrollFade(sg);
  sg.onclick = e => {   // 하나만 — 다른 것을 누르면 바뀌고, 같은 것을 다시 누르면 풀림(목록은 다시 그리지 않아 스크롤 · 포커스가 그대로)
    const x = e.target.closest('[data-k]'); if (!x) return;
    const k = x.dataset.k; S.careers = S.careers[0] === k ? [] : [k];
    sg.querySelectorAll('[data-k]').forEach(b => { const on = S.careers[0] === b.dataset.k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    go.disabled = !S.careers.length;
  };
}
let buildT = [];
/* 홈 만들기: 가운데 '나'에서 커리어 → 스킬 → 콘텐츠 노드가 차례로 뻗어 나가는 갤럭시 성장 모션 */
function buildArt(custom) {
  const W = 640, H = 420, cx = W / 2, cy = H / 2, cs = custom ? S.careers.map(careerOf).filter(Boolean) : [];
  const careers = cs.length ? cs : [careerOf('팀장'), careerOf('데이터 분석가'), careerOf('서비스 기획자')].filter(Boolean);
  const skills = [...new Set(careers.flatMap(c => c.pool.slice(0, careers.length === 1 ? 6 : 3)))].slice(0, 7);   // 커리어가 하나면 스킬을 더 많이 뻗는다
  const pos = (n, r, off, i) => { const a = (off + i * 360 / n) * Math.PI / 180; return [cx + Math.cos(a) * r * 1.35, cy + Math.sin(a) * r]; };
  const C = careers.map((c, i) => ({ k: 'career', label: c.k, p: pos(careers.length, 96, -90, i), from: [cx, cy], d: .35 + i * .25 }));
  const Sk = skills.map((s, i) => { const p = pos(skills.length, 150, -60, i), par = C[i % C.length].p; return { k: 'skill', label: s, p, from: par, d: 1.25 + i * .14 }; });
  const Ct = Array.from({ length: 8 }, (_, i) => { const p = pos(8, 196, -75, i), par = Sk[i % Sk.length].p; return { k: 'content', p, from: par, d: 2.35 + i * .1 }; });
  const all = [...C, ...Sk, ...Ct], len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]).toFixed(1);
  return `<svg class="bd-art" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><radialGradient id="bdHalo"><stop offset="0" stop-color="#7C93FF" stop-opacity=".45"/><stop offset="1" stop-color="#7C93FF" stop-opacity="0"/></radialGradient><radialGradient id="bdCore"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#C9D3FF" stop-opacity=".45"/><stop offset="1" stop-color="#7C93FF" stop-opacity="0"/></radialGradient></defs>
    <circle cx="${cx}" cy="${cy}" r="150" fill="url(#bdHalo)" class="bd-pulse"/>
    <g class="bd-orb" fill="none" stroke="#fff" stroke-opacity=".08"><ellipse cx="${cx}" cy="${cy}" rx="${96 * 1.35}" ry="96"/><ellipse cx="${cx}" cy="${cy}" rx="${150 * 1.35}" ry="150" stroke-dasharray="2 6"/><ellipse cx="${cx}" cy="${cy}" rx="${196 * 1.35}" ry="196" stroke-dasharray="1 8"/></g>
    ${all.map(n => `<line class="bd-l" x1="${n.from[0]}" y1="${n.from[1]}" x2="${n.p[0]}" y2="${n.p[1]}" stroke="${DOMC[n.k]}" stroke-opacity=".55" style="--len:${len(n.from, n.p)};--d:${n.d}s"/>`).join('')}
    ${all.map(n => `<g class="bd-n" style="--d:${(n.d + .25).toFixed(2)}s"><circle cx="${n.p[0]}" cy="${n.p[1]}" r="${n.k === 'content' ? 13 : 17}" fill="${DOMC[n.k]}" fill-opacity=".16"/>${symShape(n.k, n.p[0], n.p[1], n.k === 'content' ? 8 : n.k === 'career' ? 11 : 10, DOMC[n.k])}${n.label && n.k === 'career' ? `<text x="${n.p[0]}" y="${n.p[1] + 32}" text-anchor="middle" class="bd-t">${esc(n.label)}</text>` : ''}</g>`).join('')}
    <circle cx="${cx}" cy="${cy}" r="30" fill="url(#bdCore)" class="bd-pulse"/><circle cx="${cx}" cy="${cy}" r="9" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="16" fill="none" stroke="#fff" stroke-opacity=".35"/></svg>`;   // 아직 프로필이 없으니 사진 대신 빛나는 중심
}
function renderBuilding() {
  const custom = S.careers.length > 0, items = custom ? ['마이커리어 분석', '필요한 스킬 잇기', '맞춤 콘텐츠 매칭', '나만의 홈 구성'] : ['인기 커리어 모으기', '많이 보는 스킬 잇기', '추천 콘텐츠 고르기', '홈 구성'];
  view.innerHTML = `<div class="au-build"><canvas class="au-sky" aria-hidden="true"></canvas><div class="bd-vis">${gxGuestArt()}</div>
    <div class="bd-copy"><h1>${NAME}님의<br class="bd-mo"> 스킬 갤럭시를<br class="bd-pc"> 만들고 있어요</h1><p>${custom ? `${S.careers.map(esc).join(' · ')}에서 필요한 스킬과 콘텐츠로 뻗어 나가요` : '많이 찾는 커리어에서 스킬과 콘텐츠로 뻗어 나가요'}</p>
    <div class="bd-bar"><i id="bdBar"></i></div><ul class="bd-steps">${items.map(t => `<li><i>✓</i>${t}</li>`).join('')}</ul></div></div>`;
  skyMount();
  buildT.forEach(clearTimeout); buildT = [];
  const lis = view.querySelectorAll('.bd-steps li'), bar = document.getElementById('bdBar');
  lis.forEach((li, i) => buildT.push(setTimeout(() => { li.classList.add('on'); bar.style.width = `${(i + 1) / lis.length * 100}%`; }, 700 + i * 800)));
  buildT.push(setTimeout(() => { if (location.hash === '#building') { if (S.lgRet && !S.afterLogin) return lgBack(); const to = S.afterLogin || 'home'; S.afterLogin = null; go(to); } }, 700 + lis.length * 800 + 700));   // 75차: 갤럭시에서 로그인하러 왔으면 끝나고 갤럭시 화면으로
}
/* ---------- 목록 오른쪽에서 밀려 나오는 정보 패널 — 카드를 누르면 화면을 바꾸지 않고, 그 흰 박스 안 오른쪽에 패널이 열리고 목록은 왼쪽으로 다시 정렬된다 ---------- */
let PK = null;   // { sec, keys, i, key }
const kvs = rows => `<div class="pk-kv">${rows.map(([t, v]) => `<div>${t}<b>${v}</b></div>`).join('')}</div>`;
const pkMini = (c, sub) => `<button class="pk-mini" data-peek="c/${c.cd}">${thumb(c)}<span><b>${esc(c.title)}</b><small>${esc(typeof sub === 'string' ? sub : c.cat2)}</small></span></button>`;   // sub = 작은 글자 대신 쓸 말(스킬 학습 기록 = 학습 완료 · 날짜) — .map(pkMini)의 순번은 무시
/* 정보 패널 = 콘텐츠 상세 정책서(「(완)콘텐츠 상세」) 기준으로 유형별 구성(사용자 지정 2026-12-05). 썸네일은 목록 카드와 같은 그 유형의 이미지.
   공통 머리: 대표 미디어 → 칩 열(유형 배지 · 카테고리 2단계) → 이름 → 메타 → 가격(영상 · 과정만) → 버튼. 이용 권한 = 멤버십(구독 중)이면 모두 이용, 아니면(로그아웃 포함) 못 함(사용자 지정 — 정책서는 무료 콘텐츠를 누구나 열람)
   영상: 멤버십 = 본편 재생 · 아니면 앞 1분 미리보기 / 스킬 +pt · 핵심 요약 · 강사 · 포함 과정 · 댓글 · 추천
   과정: 한 줄 소개 · 요약 칩 5개 · 학습자 · 평점(리뷰 5개+) · 가격 / 스킬 · 핵심 요약 · 커리큘럼 · 강사(필수) · 이수증 · 리뷰 · 추천 (통계 · 학습자 분포 · 교안 · 기업 채택 = 1차 감춤)
   시리즈: 구성 요약(총 N편 · 총 시간 · 학습자) · 가격 없음 / 시리즈 소개(필수) · 핵심 요약 · 시리즈 콘텐츠 목록 · 회차별 댓글 모아보기(읽기) · 추천
   아티클: 작성자 · 약 N분 · 조회수, 가격 · 위 버튼 없음 / 요약 → 본문 리더(비멤버 = 앞 3문단 + 잠금) · 작성자 · 댓글 · 추천
   카드뉴스: 카드 뷰어(좌우 넘김 · N/총) — 비멤버 = 앞 4장 + 잠금 카드(다음 화살표 비활성) / 메타 · 댓글 · 추천 */
const AR_DOC = {
  ar1: ['홍성우 팀장', '대외경제정책연구원', 824, '핵심 광물을 둘러싼 경쟁에서 광산 확보를 넘어 정제·가공·소재·제조를 잇는 가치사슬을 누가 장악하느냐가 승부처로 떠올랐다.|중국은 정제 역량과 수출 통제를, 미국은 가격하한제 논의와 공급망 재편을 전략적 수단으로 활용하고 있다.|중남미의 자원과 산업 고도화 움직임은 한국 기업에 새로운 기회다.|어디에 투자하고, 누구와 협력하며, 어떤 기술을 지킬 것인가.|핵심 광물 전쟁 2막이 시작되었다.'],
  ar2: ['박주용 교수', 'KAIST 문화기술대학원', 1212, 'AI는 인류를 구원할 것인가, 멸망시킬 것인가?|두 극단의 서사는 모두 인간의 역할이 사라진다는 허무의 필연론에서 출발한다.|그러나 역사는 위기 속에서도 새로운 가능성을 만들어온 인간을 증명해왔다.|AI 시대 경영자에게 필요한 질문은 기술의 미래가 아니라, 그 미래를 만들어갈 인간의 역할을 어떻게 설계할 것인가다.'],
  ar3: ['김석집 대표', 'Nemo Partners', 1693, 'AI 도구를 많이 쓰는 기업이 반드시 더 높은 성과를 내는 것은 아니다.|우버와 마이크로소프트의 사례는 AI의 진짜 경쟁력이 기술 도입이 아닌 업무 방식의 재설계에 있음을 보여준다.|전사적 혁신보다 현실적인 출발점은 한 팀이 먼저 실험하는 ‘커스터머 제로’다.|30일씩 해부·전환·표준화하는 ‘90일 3S’로 생산성, 품질, 속도, 수용성, 리스크를 검증하고 그 경험을 조직 전체의 자산으로 축적하는 것이다.'],
  ar4: ['트렌드라이트', '', 1402, '합리적인 가격과 빠른 서비스로 성장한 일본 안경 브랜드 진즈가 글로벌 시장을 향한 실험에 나섰다.|긴자 플래그십은 안경을 고르는 경험을 확장한다.|하지만 구매의 편리함이 곧 만족으로 이어지지는 않는다. 수많은 상품 중 선택하고 확신하는 과정에는 여전히 빈틈이 있다.|가격과 속도를 넘어 고객의 선택까지 설계하는 것. 글로벌 브랜드로 도약하려는 기업이 고민해야 할 다음 경쟁력이다.'],
  ar5: ['트렌드라이트', '', 2173, '오니츠카 타이거는 대중적인 스니커즈 브랜드에서 럭셔리 라이프스타일 브랜드로 진화하며 브랜드의 미래를 보여준다.|신주쿠 플래그십은 여백 있는 진열과 미술관 같은 공간으로 제품의 가치를 높이고, 체험을 통해 브랜드와의 관계를 확장하려 한다.|그러나 럭셔리는 공간의 외형만으로 완성되지 않는다.|고객이 익숙한 제품을 넘어 새로운 상품과 가치를 발견하고 경험하도록 만드는 것이 핵심이다.'],
  ar6: ['이동우 대표이사', '이동우콘텐츠연구소', 2249, 'AI가 신입의 일을 대신하면서 기업의 생산성은 높아진다. 그러나 당장의 효율 뒤에는 미래의 전문가를 키울 기회가 사라지는 역설이 있다.|《스킬 코드》의 맷 빈은 도전·복잡성·연결을 통해 인간의 숙련이 만들어진다고 설명한다.|《긱 웨이》의 앤드루 맥아피는 과학·주인의식·속도·개방성을 갖춘 조직문화를 해법으로 제시한다.|AI로 일을 더 빨리 처리하는 동안, 우리 조직의 인재도 성장시키고 있는가? 두 책이 공통으로 던지는 질문이다.'],
  ar7: ['신재훈 대표', '이화여자대학교 겸임교수', 1479, '영화 〈라스트 사무라이〉에서 알그렌이 천황에게 건넨 칼은 단순한 무기가 아니라 다음 시대에도 지켜야 할 가치의 상징이었다.|기업도 마찬가지다. 오랜 성공을 이어가려면 과거의 제품과 관행을 고집하기보다 그 안에 담긴 본질을 살펴야 한다.|레고는 놀이의 즐거움을 디지털 세계로 확장했고, 파타고니아는 환경보호라는 신념을 지키기 위해 소유 구조까지 바꿨다.|기업의 미래는 창업자가 남긴 유산보다 그것을 넘겨받은 경영자의 선택에 달려 있다.'],
  ar8: ['전영수 교수', '한양대학교 국제대학원', 2087, '인구 감소 시대에는 사람 수보다 달라지는 사람의 삶을 봐야 한다.|특히 베이비부머세대는 서로 다른 경험과 욕구를 가진 거대한 시장이다.|은퇴, 일, 자산, 건강, 돌봄 등 이들의 미래 생활을 읽어야 새로운 수요가 보인다.|결국 기업이 찾아야 할 기회는 줄어드는 시장을 축소하는 데 있는 것이 아니라, 달라진 고객의 삶에서 새로운 시장을 발견하는 것이다.'],
  ar9: ['성수영 기자', '한국경제신문', 1821, '가우디가 남긴 것은 완성된 건축물이 아니라, 후대가 이어 갈 수 있는 설계 원리와 작품의 정신이었다.|사그라다 파밀리아는 창업자의 부재, 설계 자료의 소실, 전쟁과 팬데믹이라는 위기를 겪고도 100년 넘게 공사를 이어 왔다.|부서진 모형을 복원하고, 디지털 기술로 원형을 되살리며, 새로운 세대는 가우디의 철학을 오늘의 언어로 번역했다.|리더가 진짜 남겨야 할 것은 결과가 아니라 다음 세대가 스스로 완성해 갈 수 있는 원칙과 구조인지도 모른다.'],
};
/* 2026-12-08(사용자 지정 — 기존 정책 유지, 정책서 콘텐츠 상세 §2-1 · §3-1): 상품 = 멤버십 전용 + 유료(단건) 과정(그 안에 '무료' 상품 있음).
   유료(단건) 과정은 멤버십 이용 대상이 아님 — 멤버십 회원에게도 정가 · 할인가 + [구매하기](산 회원만 학습, bought).
   유료 영상(마이크로러닝)은 멤버십 회원 = 정가 취소선 + 무료(멤버십). 무료체험은 멤버십 전용만 열고 단건 구매 콘텐츠는 열지 않음(2026-12-06 「무료체험 중도 이용 권한 있음」은 멤버십 전용에만) */
const canUse = f => { if (!f) return false; if (f.pr.t === 'free') return true; if (!S.auth) return false;
  if (f.pr.t === 'paid' && f.type === '과정') return false;
  return mbMem() || (S.mb.st === 'trial' && (f.pr.t === 'mem' || f.type === '시리즈')); };
const trialDone = () => S.mb.st === 'exp' || !!S.mb.trUsed;   // 무료체험을 이미 썼거나 멤버십이 끝남 → 멤버십 전용 버튼 = [멤버십 가입하기](정책서 §2-1)
const isDone = cd => !!(S.done && S.done.has(cd)), isEnded = cd => !!(S.ended && S.ended.has(cd));   // 학습 완료 · 판매 종료(다이렉트 네비 예시용 상태)   // 사용자 지정: 무료 = 누구나(로그아웃 포함), 그 외 = 멤버십(구독 중)이면 이용 · 아니면 못 함(2026-12-05)
/* 칩 열 카테고리 2단계 = 콘텐츠 목록 1뎁스 › 2뎁스와 같은 이름, 누르면 그 분류로 걸러진 콘텐츠 목록으로(정책서 콘텐츠 상세 §2-1 '클릭 시 해당 목록으로 이동', 2026-12-06 사용자 지정).
   아티클은 휴넷CEO 분류 이름을 그대로 보이고 1뎁스로만 이동 */
const pkChips = (f, c) => { const a = ALL.find(x => x.cd === c.cd), c1 = (a && a.cat) || f.cat, ar = f.type === '아티클', c2 = ar ? c.cat2 : (a && a.sub) || c.cat2;
  return `<div class="pk-cps"><span class="pk-ty">${f.type}</span><span class="pk-cat"><button type="button" data-gocat="${esc(c1)}">${esc(c1)}</button><i>›</i><button type="button" data-gocat="${esc(c1)}" data-gosub="${ar ? '' : esc(c2)}">${esc(c2)}</button></span></div>`; };
document.addEventListener('click', e => { const b = e.target.closest('[data-gocat]'); if (!b) return; e.stopPropagation(); S.cat = CATS.includes(b.dataset.gocat) ? b.dataset.gocat : '전체'; S.cat2 = b.dataset.gosub && SUBS[S.cat] && SUBS[S.cat].o.includes(b.dataset.gosub) ? b.dataset.gosub : '전체'; S.shown = 24; S.reopen = null;
  if (PK && PK.sec.isConnected) closePeek(PK.sec); if (current[0] === 'contents') { render(); window.scrollTo(0, 0); mainEl.scrollTop = 0; } else go('contents'); }, true);
const pkShare = '<button type="button" class="btn line hb" data-share aria-label="공유">' + ic('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5"/>', 20) + '</button>';
const pkHeart = cd => `<button class="btn line hb ${S.saved.has(cd) ? 'on' : ''}" data-save="${cd}" aria-label="찜">${I.heart}</button>`;
/* 2026-12-06(사용자 지정 · 추가 제안): 스킬 구역 제목 오른쪽 ⓘ → 스킬 포인트 간단 설명 팝오버(스킬 획득 정책서 §4.1 — 완료하면 스킬마다 따로 적립 · 관련도에 따라 다름 · 과정은 콘텐츠 완료마다) */
const SKPT_TIP = () => ['학습을 완료하면 스킬마다 표시된 포인트가 쌓여요', '포인트는 콘텐츠가 그 스킬과 얼마나 관련 있는지에 따라 달라요', '쌓인 포인트는 마이클래스 › 마이스킬 에서 볼 수 있어요'];   // 2026-12-08 사용자 지정 문구(콘텐츠 유형과 상관없이 같은 3줄)
const pkSkills = (f, L = f.sks) => `<div class="pk-s"><div class="lbl"><span class="lbl-i">학습을 완료하면 이런 스킬을 얻어요<button type="button" class="ip-b" data-skpt="${['과정', '시리즈'].includes(f.type) ? 1 : 0}" aria-haspopup="dialog" aria-expanded="false" aria-label="스킬 포인트 안내">${ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>', 16)}</button></span></div><div class="pk-tags">${L.map((k, i) => skTagBtn(k, f.pt + i * 4)).join('')}</div></div>`;
/* 강사 · 작성자 실제 사진(사용자 지정 2026-12-05): 사용자가 준 휴넷CEO 아티클 목록의 저자 사진 7장(img/people/p1~7.jpg). 아티클 = 그 글의 저자, 과정 · 영상 = 예시로 7명 중 한 명을 돌려 씀 */
const PEOPLE = [['p1', '홍성우 팀장', '대외경제정책연구원'], ['p2', '박주용 교수', 'KAIST 문화기술대학원'], ['p3', '김석집 대표', 'Nemo Partners'], ['p4', '이동우 대표이사', '이동우콘텐츠연구소'], ['p5', '신재훈 대표', '이화여자대학교 겸임교수'], ['p6', '전영수 교수', '한양대학교 국제대학원'], ['p7', '성수영 기자', '한국경제신문']];
const personOf = nm => PEOPLE.find(p => p[1] === nm), teacherOf = cd => PEOPLE[hash(cd + '강사') % PEOPLE.length];
const PK_CORE_IC = [   // 핵심 요약 세 칸 제목 앞 아이콘(사용자 지정 2026-12-05 — 스킬 아이콘처럼 색 선 + 옅은 면): 배울 수 있어요 = 펼친 책(파랑) · 추천해요 = 사람 + 체크(초록) · 특별해요 = 반짝임(주황)
  ic('<path d="M12 6.5C10.3 5.3 8 4.8 4 5v13c4-.2 6.3.3 8 1.5 1.7-1.2 4-1.7 8-1.5V5c-4-.2-6.3.3-8 1.5z" fill="currentColor" fill-opacity=".14"/><path d="M12 6.5v13"/>', 18).replace('<svg', '<svg style="color:#2F7BEF"'),
  ic('<circle cx="9.5" cy="8" r="3.5" fill="currentColor" fill-opacity=".14"/><path d="M3 19.5c.6-3.3 3.2-5.5 6.5-5.5 1.4 0 2.6.4 3.6 1"/><path d="m15.5 17.5 2 2 4-4"/>', 18).replace('<svg', '<svg style="color:#12A26B"'),
  ic('<path d="M12 3.5l1.9 4.6 4.6 1.9-4.6 1.9L12 16.5l-1.9-4.6L5.5 10l4.6-1.9z" fill="currentColor" fill-opacity=".14"/><path d="M18.5 15.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z" fill="currentColor" fill-opacity=".14"/>', 18).replace('<svg', '<svg style="color:#E8890C"')];
const pkCore = c => `<div class="pk-s"><div class="lbl">핵심 요약</div><div class="pk-core">${[['이런 것들을 배울 수 있어요', `${c.cat3 || c.cat2} 업무에서 바로 쓰는 기본기와 순서`], ['이런 분들에게 추천해요', `${c.cat2} 업무를 처음 맡았거나 다시 정리하고 싶은 분`], ['이런 점이 특별해요', '짧은 개념 설명 뒤 실제 업무 장면으로 바로 적용해 봐요']].map(([t, d], i) => `<div><b>${PK_CORE_IC[i]}${t}</b><p>${esc(d)}</p></div>`).join('')}</div></div>`;
const pkTeacher = (nm, org, lab = '강사 정보', intro = '', car = '') => { const p = personOf(nm); return `<div class="pk-s"><div class="lbl">${lab}</div><div class="prof pk-prof">${p ? `<img class="av" src="img/people/${p[0]}.jpg" alt="${esc(nm)} 사진">` : `<span class="av">${esc(nm)[0]}</span>`}<div><b>${esc(nm)}</b>${org ? `<small>${esc(org)}</small>` : ''}</div></div>${intro ? `<p class="pk-txt pk-tintro">${esc(intro)}</p>` : ''}${car}</div>`; };
/* 강사 소개 글(정책서 콘텐츠 상세 §2-3 '저서 · 소개 — 없으면 감춤', 2026-12-06 사용자 지정): 일부 콘텐츠만 소개 글이 있는 예시. 실제 인물 이력은 지어내지 않고 분야 · 강의 방식만 */
const hasIntro = cd => hash(cd + '강사소개') % 3 === 0;
const tIntro = (cd, c) => hasIntro(cd) ? `${c.cat2} 분야 강의를 맡고 있어요. 현장에서 자주 만나는 상황을 예로 들어 개념을 짧게 설명하고, 바로 써 볼 수 있는 방법으로 정리해 드려요.` : '';
/* 강사 경력(2026-12-09 사용자 지정 — 목업): 소개 글 아래(소개가 없으면 이름 아래) 줄바꿈만으로 3줄, 앞 블릿 없음. 강사는 실제 인물 사진 · 이름이라
   지어낸 회사 · 학력 대신 화면에 이미 있는 소속 · 직함 · 분야로만 만듦 — 1줄 = 現 소속 직함, 2줄 = 휴넷CEO 아티클 기고(사진 출처), 3줄 = 이 콘텐츠 분야 강의 */
const tCareer = (p, c) => { const role = p[1].split(' ').slice(1).join(' '), cur = /(교수|기자)$/.test(p[2]) ? p[2] : `${p[2]} ${role}`;
  return `<p class="pk-txt pk-tintro pk-tcar">${[`現 ${cur}`, '휴넷CEO 아티클 기고', `${c.cat2} 분야 기업 강의 · 워크숍 진행`].map(esc).join('<br>')}</p>`; };
/* 강사 여러 명(2026-12-08 사용자 지정 — 강사 N명 시안 A안 「모두 보여 주기」): 과정 · 시리즈 일부는 강사 2 · 3 · 5명(예시 데이터). 첫 강사 = teacherOf(교재 저자와 같음).
   정보 패널 · 크게 보기 「강사 정보 N명」 = 1명일 때 모양(사진 · 이름 · 소속 · 소개)을 사람 수만큼 쌓고, 4명부터는 3명만 + 「강사 N명 더 보기」(S.tchOpen = 펼친 콘텐츠). 소개 글은 콘텐츠마다(hasIntro) 있거나 없음 */
const T_INTRO2 = ['핵심 개념 부분을 맡고 있어요. 어려운 개념을 일상 예시로 풀어 바로 이해되게 정리해 드려요.', '실무 사례 부분을 맡고 있어요. 현장에서 바로 쓰는 도구와 순서를 짧게 보여 드려요.', '흐름 읽기를 맡고 있어요. 뉴스로만 보던 변화가 우리 일에 어떻게 닿는지 사례로 짚어 드려요.', '정리와 실습을 맡고 있어요. 배운 내용을 내 업무 계획으로 바꿔 보는 시간을 함께해요.'];
const tchN = cd => { const t = (info(cd) || {}).type; if (t !== '과정' && t !== '시리즈') return 1; const r = hash(cd + '강사수') % 20; return r < 1 ? 5 : r < 3 ? 3 : r < 6 ? 2 : 1; };
const teachersOf = cd => { const i0 = PEOPLE.indexOf(teacherOf(cd)); return Array.from({ length: tchN(cd) }, (_, j) => PEOPLE[(i0 + j) % PEOPLE.length]); };
const pkT = (cd, c) => { const ts = teachersOf(cd); if (ts.length < 2) return pkTeacher(ts[0][1], ts[0][2], '강사 정보', tIntro(cd, c), tCareer(ts[0], c));
  const it = hasIntro(cd), open = S.tchOpen === cd, row = (p, j) => `<div class="pk-ti${j >= 3 ? ' pk-tx' : ''}"><div class="prof pk-prof"><img class="av" src="img/people/${p[0]}.jpg" alt="${esc(p[1])} 사진"><div><b>${esc(p[1])}</b><small>${esc(p[2])}</small></div></div>${it ? `<p class="pk-txt pk-tintro">${esc(j ? T_INTRO2[(j - 1) % T_INTRO2.length] : tIntro(cd, c))}</p>` : ''}${tCareer(p, c)}</div>`;
  return `<div class="pk-s"><div class="lbl">강사 정보<small>${ts.length}명</small></div><div class="pk-tl${it ? '' : ' pk-tl-ni'}${open ? ' open' : ''}">${ts.map(row).join('')}</div>${ts.length > 3 ? `<button type="button" class="pk-more pk-tchm" data-tmore="${cd}" aria-expanded="${open}">${open ? '접기' : `강사 ${ts.length - 3}명 더 보기`}${I.down}</button>` : ''}</div>`; };
document.addEventListener('click', e => { const b = e.target.closest('[data-tmore]'); if (!b) return; const l = b.previousElementSibling, on = !l.classList.contains('open');   // 강사 더 보기 · 접기(다시 그리지 않고 이 구역만)
  S.tchOpen = on ? b.dataset.tmore : null; l.classList.toggle('open', on); b.setAttribute('aria-expanded', on); b.firstChild.textContent = on ? '접기' : `강사 ${l.children.length - 3}명 더 보기`; });
/* 댓글(사용자 지정 2026-12-05 · 리뷰 정책 §5-1 · 콘텐츠 상세 §5-4): 영상 · 아티클 · 카드뉴스 · 시리즈(과정은 리뷰).
   머리 = '댓글 N' + 정렬(최신순 기본 · 인기순 = 좋아요 많은 순, 같으면 최신). 작성 = 로그인 + 영상은 재생 시작 뒤 / 아티클 · 카드뉴스는 열람 권한이 있으면 바로, 입력칸 0/500 · 비면 등록 막힘 · 1인 여러 개.
   줄 = 이름 · 상대 시각(방금 · N분 전 · N시간 전 · 어제 · N일 전, 7일 이상 날짜) · 좋아요(본인 댓글은 못 누름) · 본인 = 수정 · 삭제 / 남 = 신고(비로그인은 없음). 비로그인 = 입력칸 없이 안내 한 줄.
   시리즈 = 회차 댓글 모아보기(읽기 전용, 회차 이름 표시 + 회차 필터, 작성은 각 콘텐츠에서). 빈 상태 '첫 댓글을 남겨보세요'(시리즈 '아직 댓글이 없어요') */
const CMT_NOW = new Date(2026, 11, 5, 10, 0);
const relT = m => { if (m < 1) return '방금'; if (m < 60) return `${m}분 전`; if (m < 1440) return `${Math.floor(m / 60)}시간 전`; if (m < 2880) return '어제'; if (m < 10080) return `${Math.floor(m / 1440)}일 전`; const d = new Date(CMT_NOW - m * 60000); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`; };
const CMT_POOL = ['정리가 깔끔해서 팀원들에게도 공유했어요.', '예시가 실제 업무와 가까워서 바로 써 볼 수 있었어요.', '짧은데 핵심이 다 들어 있어요.', '다음 편도 기다리고 있어요.', '회의 자료 만들 때 그대로 참고했어요.', '처음엔 어렵게 느껴졌는데 두 번 보니 정리가 됐어요.'];
let MICRO = null;
const srEps = cd => { MICRO = MICRO || ALL.filter(x => x.type === '영상');   // 2026-12-08(사용자 지정): 아티클 · 카드뉴스는 시리즈와 연계 없음 → 시리즈 회차 = 영상만
  if (!MICRO.length) return []; const f = info(cd), cat = (ALL.find(x => x.cd === cd) || {}).cat;
  const same = MICRO.filter(x => x.cat === cat), pool = same.length >= f.chap ? same : [...same, ...MICRO.filter(x => x.cat !== cat)], st = hash(cd + '회차') % pool.length;
  return Array.from({ length: Math.min(f.chap, pool.length) }, (_, i) => course(pool[(st + i) % pool.length].cd)).filter(Boolean); };   // 2026-12-06: 시리즈 회차 = 마이크로러닝(영상 · 아티클 · 카드뉴스)만, 같은 1뎁스 분류에서 먼저(예시 데이터) — 회차 안에 시리즈 · 과정이 들어가던 것 고침   // 2026-12-06: 시리즈 회차 = 마이크로러닝(영상 · 아티클 · 카드뉴스)만 — 회차 안에 또 시리즈 · 과정이 들어가던 것 고침   // 시리즈 회차(콘텐츠 목록 · 댓글 회차 이름이 같은 목록)
const srSks = cd => [...new Set([...info(cd).sks, ...srEps(cd).flatMap(e => info(e.cd).sks)])];   // 2026-12-08(컨플 리뷰 답 「시리즈 상세에는 겹치는 스킬을 제외하고, 스킬 더보기로 — 과정과 동일」): 시리즈 정보 패널 스킬 = 시리즈 + 회차 스킬을 겹침 없이 모음(3줄 넘으면 「+N개 더보기」)
/* 댓글 · 리뷰 = 하나의 목록 틀(사용자 지정 2026-12-05) — 리뷰 목록 줄 모양(이름 · 별 · 날짜 / 글)에 맞춤. 과정 = 리뷰(별점), 그 밖 = 댓글.
   맨 위 입력칸은 로그인 여부와 관계없이 늘 보임 — 쓸 수 없는 상태에서 누르면 그 아래 안내(로그아웃 = 로그인 버튼). 리뷰는 별점 고르기 + 글, 1인 1리뷰(쓴 뒤에는 입력칸 숨김 · 내 리뷰 수정 · 삭제).
   시리즈 = 회차 댓글 모아보기(읽기 전용 — 정책서 §4-5, 작성은 각 회차에서) · 회차 고르기 팝오버 · 글 아래 강의명. 5개까지 보이고 [더보기 N/전체]로 5개씩 더(리뷰 전체보기 화면은 쓰지 않음) */
const RV_MIN = 10, RV_LAB = ['매우 불만족', '불만족', '보통', '만족', '매우 만족'];   // 리뷰 정책 §3: 평점 1~5 정수 · 필수 · 점수별 라벨, 글 10자 이상(앞뒤 공백 제외) — 별점 + 10자를 모두 채워야 [등록] 활성(사용자 지정 2026-12-05 정책서대로)
const FB_N = 5, FB_NM = ['박', '이', '최', '김', '정', '한', '윤', '오', '서', '장', '임', '강'];
const cmtData = cd => { S.cmt = S.cmt || {}; if (S.cmt[cd]) return S.cmt[cd]; const f = info(cd), rv = f.type === '과정', sr = f.type === '시리즈', eps = sr ? srEps(cd) : [], n = rv ? f.revN : f.cmtN;
  return (S.cmt[cd] = Array.from({ length: n }, (_, i) => { const h = hash(cd + 'fb' + i); return { id: cd + i, n: i === 0 && !rv ? '학습자_2381' : FB_NM[h % FB_NM.length] + '**', t: (rv ? RV_POOL : CMT_POOL)[(hash(cd) + i) % (rv ? RV_POOL : CMT_POOL).length], age: Math.round(35 + i * i * 260 + (h % 90)), likes: h % 18 + 1, liked: false, mine: false, r: rv ? [5, 5, 4, 5, 4, 5, 3, 5][h % 8] : 0, ep: sr && eps.length ? h % Math.min(eps.length, 6) : -1 }; })); };
/* 댓글 · 리뷰 대화명 앞 동그란 프로필(2026-12-06 사용자 지정, 전체): 내 글 = 내 프로필 사진, 다른 사람 = 로그아웃 기본 프로필(HDS, data/avatar-default.webp — 왼쪽 메뉴 로그인 전 사진과 같음) */
const cmtAv = x => `<img class="cmt-av" src="${x.mine ? AV : AV_DEF}" alt="">`;
function cmtHTML(cd) {
  const f = info(cd), L = cmtData(cd), rv = f.type === '과정', W = rv ? '리뷰' : '댓글', sr = f.type === '시리즈', eps = sr ? srEps(cd) : [], ep = sr ? ((S.cmtEp || {})[cd] ?? -1) : -1;
  const SO = rv ? ['최신순', '평점 높은순', '평점 낮은순'] : ['최신순', '인기순'], so = SO.includes((S.cmtSo || {})[cd]) ? S.cmtSo[cd] : '최신순', ed = (S.cmtEd || {})[cd], shown = (S.cmtShown || {})[cd] || FB_N;
  const vis = L.filter(x => !sr || ep < 0 || x.ep === ep).slice().sort((a, b) => so === '인기순' ? b.likes - a.likes || a.age - b.age : so === '평점 높은순' ? b.r - a.r || a.age - b.age : so === '평점 낮은순' ? a.r - b.r || a.age - b.age : a.age - b.age);
  const played = (S.played || new Set()).has(cd), mineRv = rv && L.some(x => x.mine);
  const block = !S.auth ? `${W}${W === '리뷰' ? '는' : '은'} 로그인한 뒤에 남길 수 있어요` : !canUse(f) ? (rv ? '학습을 시작한 뒤 리뷰를 작성할 수 있어요' : trialDone() ? '멤버십에 가입하면 댓글을 남길 수 있어요' : '무료체험을 시작하면 댓글을 남길 수 있어요') : f.type === '영상' && !played ? '영상을 재생한 뒤 댓글을 남길 수 있어요' : '';
  const edX = ed && L.find(x => x.id === ed), star = (S.cmtStar || {})[cd] ?? (edX ? edX.r : 0);
  const showIn = !sr && (!mineRv || edX);
  const head = rv ? `리뷰 <small>${f.showRate ? `${rvStarH()}${f.rate} · ` : ''}${L.length}개</small>` : `댓글 <small>${L.length}</small>`;
  const row = (x, i) => `<div class="rv fb${i ? '' : ' f0'}"><div class="h">${cmtAv(x)}<b>${esc(x.n)}</b>${rv ? rvStars(x.r) : ''}<span>${relT(x.age)}</span>${S.auth && !sr ? `<span class="cmt-m">${x.mine ? `<button type="button" data-cedit="${x.id}">수정</button><button type="button" data-cdel="${x.id}">삭제</button>` : `<button type="button" data-crep="${x.id}">신고</button>`}</span>` : ''}</div><p>${esc(x.t)}</p>${rv ? '' : `<div class="fb-f"><button type="button" class="cmt-like${x.liked ? ' on' : ''}" data-clike="${x.id}" ${x.mine ? 'disabled' : ''} aria-pressed="${x.liked}" aria-label="좋아요 ${x.likes}">${ic('<path d="M12 19.5s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.5c0 5.4-7.5 10-7.5 10z"/>', 14)}<span class="num">${x.likes}</span></button>${sr && eps[x.ep] ? `<span class="cmt-ept">${esc(eps[x.ep].title)}</span>` : ''}</div>`}</div>`;   // 2026-12-05: 시리즈 = 강의명을 좋아요 옆에(다른 댓글과 같은 3줄 높이) · 좋아요도 다른 댓글처럼 누를 수 있음
  const epDD = sr ? `<div class="tdd cmt-epd"><button type="button" class="cmt-epb" data-cepo aria-haspopup="true" aria-expanded="${S.cmtEpO === cd}" aria-label="회차로 나눠 보기"><span class="cmt-ept2">${ep >= 0 && eps[ep] ? esc(eps[ep].title) : '댓글'}</span><small class="num">${ep >= 0 ? L.filter(x => x.ep === ep).length : L.length}</small>${I.down}</button>
      <div class="tdd-m cmt-epm" ${S.cmtEpO === cd ? '' : 'hidden'} role="menu">${[[-1, '전체'], ...eps.map((e, i) => [i, e.title])].map(([i, t]) => `<button type="button" class="tdd-i sdd-i ${ep === i ? 'on' : ''}" data-cep="${i}" role="menuitemradio" aria-checked="${ep === i}"><span><b>${esc(t)}</b><small class="num">${i < 0 ? L.length : L.filter(x => x.ep === i).length}</small></span>${ep === i ? `<i class="sck">${I.check}</i>` : ''}</button>`).join('')}</div></div>` : '';   // 2026-12-05(사용자 지정): 시리즈 = 머리 '댓글 N'이 회차 고르기 버튼(전체 = 댓글 N · 고르면 강의명 N), 따로 있던 필터 줄 없앰
  return `<div class="lbl lbl-r">${sr ? epDD : `<span>${head}</span>`}${rv ? `<div class="tdd cmt-sod"><button type="button" class="cmt-sob" data-csoo aria-haspopup="true" aria-expanded="${S.cmtSoO === cd}">${so}${I.down}</button><div class="tdd-m sdd-m" ${S.cmtSoO === cd ? '' : 'hidden'} role="menu">${SO.map(t => `<button type="button" class="tdd-i sdd-i ${so === t ? 'on' : ''}" data-cso="${t}" role="menuitemradio" aria-checked="${so === t}"><span>${t}</span>${so === t ? `<i class="sck">${I.check}</i>` : ''}</button>`).join('')}</div></div>` : `<div class="cmt-so">${SO.map(t => `<button type="button" class="${so === t ? 'on' : ''}" data-cso="${t}">${t}</button>`).join('')}</div>`}</div>
    ${showIn ? `<div class="cmt-in${block ? ' lk' : ''}" ${block ? `data-cblock="${esc(block)}"` : ''}>${rv ? `<div class="rv-pick" role="radiogroup" aria-label="별점">${[1, 2, 3, 4, 5].map(i => `<button type="button" class="rv-star${i > star ? ' off' : ''}" data-cstar="${i}" role="radio" aria-checked="${i === star}" aria-label="${i}점 ${RV_LAB[i - 1]}">${I.star}</button>`).join('')}<span class="rv-lab${star ? ' on' : ''}">${star ? `${star}점 · ${RV_LAB[star - 1]}` : '별점을 골라 주세요'}</span></div>` : ''}<textarea data-cin maxlength="500" rows="2" ${block ? 'readonly' : ''} placeholder="${rv ? '이 과정은 어땠나요? 리뷰를 남겨 보세요' : '댓글을 남겨 보세요'}" aria-label="${W} 입력">${edX ? esc(edX.t) : ''}</textarea><div class="cmt-in-f"><small class="num"><b data-ccnt>${edX ? edX.t.length : 0}</b>/500</small>${ed ? '<button type="button" class="cmt-x" data-ccancel>취소</button>' : ''}<button type="button" class="btn ink sm" data-cpost ${edX && (!rv || (star && edX.t.trim().length >= RV_MIN)) ? '' : 'disabled'}>${ed ? '수정' : '등록'}</button></div>${rv ? '<p class="rv-min" hidden>최소 10자 이상 작성해야 등록할 수 있어요</p>' : ''}</div><p class="cmt-why" hidden></p>` : ''}
    ${vis.length ? vis.slice(0, shown).map(row).join('') + (vis.length > shown ? `<button type="button" class="fb-more" data-cmore>더보기 <span class="num">${shown} / ${vis.length}</span>${I.down}</button>` : '') : `<p class="pk-note">${sr ? '아직 댓글이 없어요' : rv ? '아직 리뷰가 없어요' : '첫 댓글을 남겨보세요'}</p>`}`;
}
const pkComments = cd => `<div class="pk-s" id="pkCmt" data-cmt="${cd}">${cmtHTML(cd)}</div>`;
const cmtRedraw = cd => document.querySelectorAll('#pkCmt').forEach(b => { if (b.dataset.cmt === cd && b.isConnected) b.innerHTML = cmtHTML(cd); });   // 2026-12-05: 다른 구역(이번 주 인기 콘텐츠 등)에서 열었던 패널의 댓글이 남아 있어도 지금 패널이 다시 그려지게(전에는 첫 번째 것만 — 카드뉴스 등에서 더보기 · 정렬이 안 먹던 것)
const CMT_EX = [['학습자_2381', '정리가 깔끔해서 팀원들에게도 공유했어요.'], ['박**', '예시가 실제 업무와 가까워서 바로 써 볼 수 있었어요.'], ['최**', '짧은데 핵심이 다 들어 있어요.']];
const pkMore = n => n > FB_N ? `<button type="button" class="fb-more" data-pkmore>더보기 <span class="num">${FB_N} / ${n}</span>${I.down}</button>` : '';   // 정보 패널 목록 더보기 = 댓글과 같은 UI · 5개씩(2026-12-06 사용자 지정: 추천 · 포함 과정 · 댓글 통일)
const pkRecs = (c, f, cd) => { const rel = match([c.cat3 || c.cat2, ...f.sks], 8, new Set([cd])), crs = CAREERS.filter(x => x.pool.some(k => f.sks.includes(k))).slice(0, 3);
  return `<div class="pk-s" data-recs><div class="lbl">이런 콘텐츠는 어때요?</div>${rel.map((x, i) => i >= FB_N ? pkMini(x).replace('<button class="pk-mini"', '<button class="pk-mini" hidden') : pkMini(x)).join('')}${pkMore(rel.length)}</div>${crs.length ? `<div class="pk-s" data-crs><div class="lbl">이런 커리어는 어때요?</div><div class="pk-tags">${crs.map(x => `<button type="button" class="sk-tag pk-crt" data-peek="careers/${encodeURIComponent(x.k)}">${CI(x.tags[0], 16)}${esc(x.k)}</button>`).join('')}</div></div>` : ''}`; };
const pkLock = (what) => S.auth && trialDone() ? `<div class="pk-lock"><b>여기부터는 멤버십 전용이에요</b><p>멤버십에 가입하면 이어서 ${what} 수 있어요</p><button type="button" class="btn ink" data-goms>멤버십 가입하기</button></div>`   // 2026-12-06: 무료체험을 이미 썼으면 가입으로(정책서 §5-3 · §6-3)
  : !S.auth ? `<div class="pk-lock"><b>여기부터는 멤버십 전용이에요</b><p>로그인하면 이어서 ${what} 수 있어요</p><button type="button" class="btn ink" data-lklg>로그인하기</button></div>`   // 2026-12-08(사용자 지정): 로그아웃 = 로그인하기(전에는 「로그인하고 무료체험을 시작하면…」 + [무료체험 시작하기])
  : `<div class="pk-lock"><b>여기부터는 멤버십 전용이에요</b><p>무료체험을 시작하면 바로 이어서 ${what} 수 있어요</p><button type="button" class="btn ink" data-trial>무료체험 시작하기</button></div>`;   // 2026-12-05: 위 글이 점점 흐려진 끝에 문구 · 버튼(상자 · 자물쇠 없음)
/* 교재 정보(정책서 「(완)콘텐츠 상세」 §3-5 — 교재 있는 과정만, 사용자 지정 2026-12-05): 강사 정보 다음 · 이수증 앞. 섹션 제목 '교재 정보',
   교재 이미지 · 제목 · 저자('홍길동 저') + 교재비 차감 안내 '교재를 받은 뒤 환불하면 교재비를 뺀 금액이 환불돼요'. 교재 없는 과정은 구역 없음. 표지 = 실제 이미지가 없어 코드로 그린 표지(분야 · 제목) */
const hasBook = cd => !!pmOf(cd) || (info(cd).type === '과정' && hash(cd + '교재') % 5 < 2);   // 2026-12-06: 프리미엄 과정 = 늘 교재 포함(결제 정책 §1 'HU 결제창에서 한 번 결제(교재 배송지 포함)')
const pkBook = (c, cd) => { if (!hasBook(cd)) return ''; const t = c.title.replace(/\[[^\]]*\]\s*/g, '').replace(/\([^)]*\)/g, '').trim(), hue = hash(cd + '표지') % 360, by = teacherOf(cd)[1].split(' ')[0];   // 제목 괄호(feat. · 도서 제공 등) · 저자 직함은 뺌
  return `<div class="pk-s"><div class="lbl">교재 정보</div><div class="pk-book"><div class="bk-cv" style="--h:${hue}" role="img" aria-label="교재 표지"><span class="bk-cat">${esc(c.cat3 || c.cat2)}</span><b>${esc(t)}</b></div><div class="bk-tx"><b>「${esc(t)}」</b><small>${esc(by)} 저</small></div></div>
    <p class="bk-note">${ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>', 16)}교재를 받은 뒤 환불하면 교재비를 뺀 금액이 환불돼요</p></div>`; };
/* 스킬 · 커리어 태그 줄(.pk-tags) = 3줄까지만 보이고 넘치면 마지막 태그 옆 '더 보기 N'(사용자 지정 2026-12-05 — 콘텐츠 상세 필터 스킬 줄의 .ft-more와 같은 모양), 펼치면 '접기'.
   정보 패널 · 크게 보기 어디서든 공통. 폭이 바뀌면(리사이즈 핸들 등) 다시 셈 */
const TAG_RO = window.ResizeObserver ? new ResizeObserver(es => es.forEach(e => { const b = e.target, w = Math.round(e.contentRect.width); if (b.dataset.tw && +b.dataset.tw !== w) requestAnimationFrame(() => tagClamp1(b)); })) : null;
function tagClamp1(box) {
  box.querySelector(':scope > .pk-tmore')?.remove();
  const items = [...box.children]; items.forEach(x => { x.hidden = false; });
  if (!items.length || !box.getClientRects().length) return;
  box.dataset.tw = Math.round(box.getBoundingClientRect().width);
  const mk = t => Object.assign(document.createElement('button'), { type: 'button', className: 'ft-more pk-tmore', innerHTML: t });
  const lines = [...new Set(items.map(x => x.offsetTop))].sort((a, b) => a - b);
  if (box.classList.contains('open')) { if (lines.length > 3) box.append(mk('접기')); return; }
  if (lines.length <= 3) return;
  const lim = lines[2], vis = items.filter(x => x.offsetTop <= lim);
  items.forEach(x => { if (x.offsetTop > lim) x.hidden = true; });
  const btn = mk(`+${items.length}개 더보기`); box.append(btn);   // 2026-12-06(사용자 지정): 마지막 칩 바로 오른쪽 고스트 텍스트 버튼 '+N개 더보기'(목록 아래 줄 더보기 아님)
  while (btn.offsetTop > lim && vis.length) vis.pop().hidden = true;
  btn.innerHTML = `+<b class="num">${items.filter(x => x.hidden).length}</b>개 더보기`;
}
const tagClamp = root => (root || document).querySelectorAll('.pk-tags').forEach(b => { tagClamp1(b); if (TAG_RO && !b._tro) { b._tro = 1; TAG_RO.observe(b); } });
document.addEventListener('click', e => { const t = e.target.closest('.pk-tmore'); if (!t) return; e.stopPropagation(); const box = t.parentElement; box.classList.toggle('open'); tagClamp1(box); }, true);
const CUR_IC = { 영상: TYPE_IC.영상, 아티클: TYPE_IC.아티클, 카드뉴스: TYPE_IC.카드뉴스,
  시험: ic('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M9 12l2 2 4-4M9 17h6"/>', 15),
  과제: ic('<path d="M14.5 4.5l5 5L9 20H4v-5z"/><path d="M12.5 6.5l5 5"/>', 15),
  퀴즈: ic('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .8c0 1.8-2.5 2.4-2.5 2.4"/><path d="M12 16.5h.01"/>', 15),
  설문: ic('<path d="M6 20v-6"/><path d="M12 20V4"/><path d="M18 20v-10"/>', 15) };   // 커리큘럼 콘텐츠 유형 아이콘 — 영상 · 아티클 · 카드뉴스 = 콘텐츠 목록 카드와 같은 아이콘
/* 회차가 속한 시리즈(정책서 콘텐츠 상세 §2-4, 2026-12-06 사용자 지정) — 시리즈 정보 패널의 '시리즈 콘텐츠' 목록과 같은 데이터(SR_MAP: 회차 → 시리즈 · 몇 편).
   그 시리즈의 어느 편 정보 패널 · 크게 보기를 열어도 같은 회차 목록이 보이고, 지금 보는 편은 제목만 굵게. 회차 줄 [학습하기]는 쓰지 않음 */
let SR_MAP = null;
const epSeries = cd => { if (!SR_MAP) { SR_MAP = new Map(); ALL.filter(x => x.type === '시리즈').forEach(x => srEps(x.cd).forEach((e, i) => { if (e && !SR_MAP.has(e.cd)) SR_MAP.set(e.cd, { sc: x.cd, pos: i }); })); }
  if (info(cd).type === '시리즈') return null;
  if (S.epCtx) { const eps = srEps(S.epCtx), pos = eps.findIndex(e => e.cd === cd); if (pos >= 0) return { sc: S.epCtx, eps, pos }; }   // 시리즈 목록에서 눌러 들어왔으면 그 시리즈 기준(한 회차가 여러 시리즈에 있을 때)
  const m = SR_MAP.get(cd); return m ? { sc: m.sc, eps: srEps(m.sc), pos: m.pos } : null; };
document.addEventListener('click', e => { const ep = e.target.closest('.pk-eps[data-sc] [data-peek], .pk-vst[data-peek]'); if (ep) S.epCtx = ep.closest('.pk-eps') ? ep.closest('.pk-eps').dataset.sc : ep.dataset.peek.slice(2); }, true);
const epRow = (e, i, use, cur) => `<div class="pk-ep-r${cur ? ' cur' : ''}"><span class="num">${i + 1}</span>${cur ? `<b class="pk-ep-t" aria-current="true">${esc(e.title)}</b>` : `<button type="button" class="pk-ep-t" data-peek="c/${e.cd}" title="${esc(e.title)}">${esc(e.title)}</button>`}${S.auth && use && i < 2 ? (i ? '<em>학습 중</em>' : '<span class="cur-st done">완료</span>') : ''}</div>`;
const pkEpSeries = (cd, use) => { const v = epSeries(cd); if (!v) return ''; const N = v.eps.length;
  return `<div class="pk-s"><div class="lbl lbl-r"><span>시리즈</span><small class="num pk-vsn"><b>${v.pos + 1}</b> / ${N}편</small></div><button type="button" class="pk-vst" data-peek="c/${v.sc}">${TYPE_IC.시리즈}<span>${esc(course(v.sc).title)}</span>${I.right}</button>
    <div class="pk-eps vsr${N >= 6 ? ' lng' : ''}" data-sc="${v.sc}">${v.eps.map((e, i) => epRow(e, i, use, i === v.pos)).join('')}</div></div>`; };
const vsrScroll1 = root => (root || document).querySelectorAll('.pk-eps.vsr').forEach(l => { const c = l.querySelector('.cur'); if (!c || l.scrollHeight <= l.clientHeight) return; l.scrollTop += c.getBoundingClientRect().top - l.getBoundingClientRect().top - c.offsetHeight * .4; });
const vsrScroll = root => { vsrScroll1(root); setTimeout(() => vsrScroll1(root), 380); };   // 패널이 열리는 움직임이 끝난 뒤 한 번 더   // 지금 보는 편 위치에서 시작(바로 앞 편이 살짝 보이게) — 목록 안에서만
const curEx = cd => ({ exam: hash(cd + '시험') % 3 !== 0, task: hash(cd + '과제') % 2 === 0 });   // 과정의 과제 · 시험 유무(예시 데이터)
/* 과정 커리큘럼 C안(2026-12-08 사용자 지정 — 아티팩트 「시안 C」 CASE 1 ~ 4): 주제 › 학습유형(작은 회색 라벨 · 접지 않음) › 장(흰 카드 · 접고 펼침) › 절(소제목) › 콘텐츠 줄.
   장이 없거나 장 이름 = 유형 이름이면 제목 없는 카드(콘텐츠만), 절 이름이 장 · 유형 이름과 같으면 소제목을 숨김.
   데이터: { tp: [{ n: 주제 이름('' = 주제 없음), g: [{ ty: 학습|시험|과제|설문, ch: [{ t: 장 이름('' = 없음), open, sec: [{ s: 절 이름, it: [[이름, 유형, 분, 미리보기, 장 수]] }] }] }] }] } */
const ccS = (s, it) => ({ s, it });   // 절
const ccC = (t, its, open) => ({ t, open: !!open, sec: its.length && its[0].it ? its : [ccS('', its)] });   // 장 — 콘텐츠 줄을 바로 주면 절 없음
const ccG = (ty, ch) => ({ ty, ch });   // 학습유형
const CC_EV = { 시험: ccG('시험', [ccC('시험', [ccS('시험', [['최종 평가', '시험', 30]])])]), 과제: ccG('과제', [ccC('과제', [['현업 적용 과제', '과제']])]), 설문: ccG('설문', [ccC('설문', [['과정 만족도 설문', '설문']])]) };   // 장 · 절 이름 = 유형 이름(대부분) → 제목 없는 카드
const CC_L1 = o => ccG('학습', [ccC('오리엔테이션', [['과정 소개', '영상', 12]]), ccC('핵심 개념 이해하기', [ccS('1절 왜 지금 이 주제인가', [['변화의 흐름 읽기', '영상', 12, 1], ['핵심 용어 정리', '영상', 10]]), ccS('2절 개념을 구조로 이해하기', [['프레임워크 살펴보기', '영상', 14], ['개념 확인 퀴즈', '퀴즈']])], o),
  ccC('현업 사례로 적용하기', [['사례로 보는 적용', '영상', 12], ['우리 팀에 대입해 보기', '아티클', 12]]), ccC('정리와 실천 계획', [['실천 계획 세우기', '영상', 12]])]);
const CUR_C = {   // 다이렉트 네비 「커리큘럼」 CASE별 예시 데이터(S.curCase = { cd, k })
  c1: { tp: [{ n: '', g: [CC_L1(1), CC_EV.시험, CC_EV.과제, CC_EV.설문] }] },
  c2a: { tp: [{ n: '', g: [ccG('학습', [ccC('오리엔테이션', [['과정 소개', '영상', 8, 1], ['학습 방법 안내', '영상', 12]], 1), ccC('핵심 개념 이해하기', [['핵심 개념 정리', '영상', 14], ['프레임워크 살펴보기', '영상', 16], ['사례로 이해하기', '영상', 14]])]), CC_EV.과제] }] },
  c2b: { tp: [{ n: '', g: [ccG('학습', [ccC('', [['변화의 흐름 읽기', '영상', 12, 1], ['프레임워크 살펴보기', '영상', 14], ['정리와 실천 계획', '영상', 12]])]), CC_EV.설문] }] },
  c3: { tp: [{ n: '기술이 바꾸는 일의 방식', g: [ccG('학습', [ccC('AI와 일의 재설계', [ccS('1절 무엇이 바뀌고 있나', [['생성형 AI 이후의 업무', '영상', 16, 1], ['자동화와 협업의 경계', '영상', 16]])], 1), ccC('데이터로 일하는 조직', [['데이터 문해력 기르기', '영상', 14], ['데이터로 결정하는 회의', '영상', 14]])]), CC_EV.과제] },
    { n: '조직과 리더십의 미래', g: [ccG('학습', [ccC('변화를 이끄는 리더', [['변화 리더십의 조건', '영상', 14], ['구성원과 함께 바꾸기', '영상', 14], ['리더의 질문법', '영상', 12]])]), ccG('설문', [ccC('설문', [['포럼 만족도 설문', '설문']])])] }] },
  c4a: { tp: [{ n: '', g: [CC_L1(0), CC_EV.시험, CC_EV.과제, CC_EV.설문] }] },
  c4b: { tp: [{ n: '', g: [CC_L1(0), ccG('시험', [ccC('중간 평가', [['1~2장 확인 시험', '시험', 20]], 1), ccC('최종 평가', [['최종 평가', '시험', 30]], 1)]), CC_EV.과제] }] } };
/* 다른 과정(예시 데이터) = CASE 1 모양: 학습 4장(핵심 개념 · 현업 사례는 4 · 5개 이상이면 절 2개) + 시험 · 과제 · 설문은 과정마다 있을 때만.
   가운데 두 장의 콘텐츠 수 = 과정 총 시간 ÷ 40분(4 ~ 24개), 영상 시간은 총 시간에 맞춰 나눔(한 편 25 ~ 45분 안팎) */
const CC_POOL = { 오리엔테이션: ['과정 소개', '학습 방법 안내'], '핵심 개념 이해하기': ['변화의 흐름 읽기', '핵심 용어 정리', '프레임워크 살펴보기', '자주 하는 오해 바로잡기', '원리를 구조로 이해하기', '좋은 사례와 나쁜 사례', '판단 기준 세우기', '도구와 방법 고르기', '핵심 정리'],
  '현업 사례로 적용하기': ['사례로 보는 적용', '우리 팀에 대입해 보기', '실패 사례에서 배우기', '현업 리더 인터뷰', '상황별 대응 연습', '적용 체크리스트 만들기', '이해관계자 설득하기', '성과로 연결하기', '현업 질문과 답'], '정리와 실천 계획': ['실천 계획 세우기'] };
const CC_SEC = { 1: ['1절 왜 지금 이 주제인가', '2절 개념을 구조로 이해하기'], 2: ['1절 사례로 이해하기', '2절 우리 일에 적용하기'] };
/* 주제가 있는 과정(2026-12-08 사용자 지정 — 다이렉트 네비 콘텐츠 묶음에서도 보게): 8시간 이상 과정 중 셋에 하나(예시 데이터) */
const CC_TP = [['기본 원리 익히기', '실전으로 넓히기'], ['흐름과 배경 이해', '현장에서 바로 쓰기'], ['나의 관점 세우기', '팀과 함께 실행하기']];
const ccHasTp = cd => { const f = info(cd); return f.type === '과정' && f.mins >= 480 && hash(cd + '주제') % 3 === 0; };
const ccGen = (cd, f) => {
  const nm = Math.min(24, Math.max(4, Math.round(f.mins / 40))), n1 = Math.max(2, Math.round(nm * .45));
  const ch = [['오리엔테이션', 1], ['핵심 개념 이해하기', n1], ['현업 사례로 적용하기', Math.max(2, nm - n1)], ['정리와 실천 계획', 1]];
  const rows = ch.map(([t, n], ci) => Array.from({ length: n }, (_, j) => { const h2 = hash(cd + t + j) % 10, P = CC_POOL[t], mid = ci === 1 || ci === 2;
    const ty = ci === 1 && n >= 4 && j === n - 1 ? '퀴즈' : mid && h2 === 3 ? '아티클' : mid && h2 === 7 ? '카드뉴스' : '영상';
    return [ty === '퀴즈' ? '개념 확인 퀴즈' : P[j % P.length] + (j >= P.length ? ` ${Math.floor(j / P.length) + 1}` : ''), ty, ty === '아티클' ? 6 + h2 % 5 : ty === '영상' && !mid ? (ci ? 12 : 8 + h2 % 5) : 0, ci === 0 && j === 0 ? 1 : 0, ty === '카드뉴스' ? 8 + h2 % 5 : 0]; }));
  const vids = rows.slice(1, 3).flat().filter(r => r[1] === '영상'), w = vids.map((r, i) => 10 + hash(cd + r[0] + i) % 7), W = w.reduce((a, x) => a + x, 0) || 1;
  const R = Math.max(vids.length, f.mins - rows.flat().reduce((a, r) => a + r[2], 0)); vids.forEach((r, i) => { r[2] = Math.max(1, Math.round(R * w[i] / W)); });
  if (vids.length) { const v = vids[vids.length - 1]; v[2] = Math.max(1, v[2] + R - vids.reduce((a, r) => a + r[2], 0)); }
  const chs = ch.map(([t, n], ci) => ccC(t, CC_SEC[ci] && n >= (ci === 1 ? 4 : 5) ? [ccS(CC_SEC[ci][0], rows[ci].slice(0, Math.ceil(n / 2))), ccS(CC_SEC[ci][1], rows[ci].slice(Math.ceil(n / 2)))] : rows[ci], ci === 0));
  const { exam, task } = curEx(cd), sv = hash(cd + '설문') % 3 !== 0;
  if (ccHasTp(cd)) { const [t1, t2] = CC_TP[hash(cd + '주제명') % CC_TP.length];   // 주제가 있는 과정(CASE 3 모양) = 주제 1(앞 두 장 + 과제) · 주제 2(뒤 두 장 + 시험 · 설문)
    return { tp: [{ n: t1, g: [ccG('학습', chs.slice(0, 2)), ...(task ? [CC_EV.과제] : [])] }, { n: t2, g: [ccG('학습', chs.slice(2)), ...(exam ? [CC_EV.시험] : []), ...(sv ? [CC_EV.설문] : [])] }] }; }
  return { tp: [{ n: '', g: [ccG('학습', chs), ...(exam ? [CC_EV.시험] : []), ...(task ? [CC_EV.과제] : []), ...(sv ? [CC_EV.설문] : [])] }] }; };
const curOf = (cd, f) => { const d = (S.curCase && S.curCase.cd === cd && CUR_C[S.curCase.k]) || ccGen(cd, f); let N = 0, T = 0;
  d.tp.forEach(tp => tp.g.forEach(g => g.ch.forEach(c => c.sec.forEach(s => s.it.forEach(it => { N++; if (g.ty === '학습') T += it[2] || 0; }))))); return { tp: d.tp, N, T }; };   // T = 학습 콘텐츠 시간 합(시험 시간은 넣지 않음)
const ccN = c => c.sec.reduce((a, s) => a + s.it.length, 0);
const ccHtml = (cc, use, done) => { let k = 0;
  const row = ([nm, ty, m, pv, sl]) => `<li><span class="pk-ci">${CUR_IC[ty]}</span><span class="cc-nm">${esc(nm)}</span><span class="cur-r">${!use && pv ? '<em>미리보기</em>' : ''}${k++ < done ? '<span class="cur-st done">완료</span>' : ''}<small>${m ? durK(m) : sl ? `${sl}장` : ''}</small></span></li>`;
  const chap = (c, ty) => { const body = c.sec.map(s => `${s.s && s.s !== c.t && s.s !== ty ? `<p class="cc-sec">${esc(s.s)}</p>` : ''}<ul>${s.it.map(row).join('')}</ul>`).join(''), m = c.sec.reduce((a, s) => a + s.it.reduce((b, it) => b + (it[2] || 0), 0), 0);
    return c.t && c.t !== ty ? `<details class="cc-ch"${c.open ? ' open' : ''}><summary><b>${esc(c.t)}</b><small>${ccN(c)}개${m ? ` · ${durK(m)}` : ''}</small>${I.down}</summary><div class="cc-bd">${body}</div></details>` : `<div class="cc-ch cc-nt">${body}</div>`; };
  const box = tp => `<div class="pk-cc">${tp.g.map(g => `<div class="cc-g"><p class="cc-gl">${g.ty}<small>${g.ch.reduce((a, c) => a + ccN(c), 0)}개</small></p>${g.ch.map(c => chap(c, g.ty)).join('')}</div>`).join('')}</div>`;
  return cc.tp.length > 1 || cc.tp[0].n ? `<div class="cc-tps">${cc.tp.map((tp, i) => `<div class="cc-tp"><p class="cc-tph"><em>주제 ${i + 1}</em><b>${esc(tp.n)}</b></p>${box(tp)}</div>`).join('')}</div>` : box(cc.tp[0]); };
/* 영상이 들어 있는 과정(예시 데이터 — 같은 1뎁스 과정 중 1~8개). 5개까지 보이고 [더보기 N/전체]로 5개씩 더(댓글 더보기와 같은 UI, 2026-12-06 사용자 지정) */
const incOf = cd => { const ac = (ALL.find(x => x.cd === cd) || {}).cat, all = ALL.filter(x => x.type === '과정' && x.cat === ac), h = META.get(cd).h, n = 1 + hash(cd + '포함과정') % 8; return all.slice(h % 5, h % 5 + n); };
document.addEventListener('click', e => { const b = e.target.closest('[data-pkmore]'); if (!b) return; const box = b.parentElement, hid = [...box.querySelectorAll('.pk-mini[hidden]')]; hid.slice(0, FB_N).forEach(x => x.hidden = false); const all = box.querySelectorAll('.pk-mini').length, shown = all - box.querySelectorAll('.pk-mini[hidden]').length; if (shown >= all) b.remove(); else b.querySelector('.num').textContent = `${shown} / ${all}`; });
/* 프리미엄 과정 정보 패널(2026-12-06, 정책서 「프리미엄 과정」 §4 · §5 · §6) — 과정 패널과 같은 순서에 프리미엄 값만 바꿔 넣음:
   미디어(정원 · 모집 마감 = 어둡게) → 칩(프리미엄 · 분류 · 온라인/온·오프 · 모집 상태) → 과정명 → 핵심 정보(모집 기간 · 개강일 · 학습 기간 · 총 강수 · 교재) → 가격 →
   과정 소개 → 스킬 → 핵심 요약 → 커리큘럼(과목 단위, 오프라인 태그, 진도 없음) → 강사 → 교재 → 오픈배지 → 추천. 평점 · 학습자 수 · 리뷰 · 찜 없음.
   버튼: 모집 중 · 마감 임박 = 구매하기(로그아웃 = 신청하기) / 모집 예정 · 모집 마감 · 정원 마감 = 버튼 없음(배지만) / 산 뒤 개강 전 = 신청 완료 · 개강 대기(못 누름) / 개강 뒤 = 학습하기 */
const AR_FS = [[16, '보통'], [18, '크게'], [20, '아주 크게']];
/* 아티클 듣기 플레이어(2026-12-06 사용자 지정 — 기능 = 휴넷CEO 아티클 TTS 플레이어(Jira B2C-317)와 같게, HU 정책서는 '리더 도구: 음성(TTS)'만 있음):
   [듣기]를 누르면 본문 아래쪽에 플레이어가 붙어 나옴 — 재생 · 일시정지 · 10초 뒤로 · 10초 앞으로 · 재생바(눌러 이동) · 지난 시간 / 전체 시간 · 배속 고르기(열고 닫기) · 닫기, 끝까지 들으면 저절로 닫힘.
   읽는 글 = 제목 + 작성자 + 열람 가능한 본문(요약 · 사진 캡션은 읽지 않음 — 휴넷CEO 전처리 규칙), 소제목 뒤에는 쉼. 고른 배속은 다시 들어도 그대로. 남/여 목소리 고르기는 휴넷CEO도 뺀 기능이라 두지 않음.
   프로토타입은 브라우저 음성(speechSynthesis)으로 문장 단위 재생 · 시간은 글자 수로 어림(1배속 초당 7자) */
const TTS = { on: false, playing: false, t: 0, rate: 1, menu: false, segs: [], dur: 0, root: null, tick: 0, i: 0, t0: 0 }, TTS_RATES = [0.8, 1, 1.2, 1.5, 2];
const ttsFmt = t => { t = Math.max(0, Math.round(t)); return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
function ttsOpen(root) {
  if (!root || !window.speechSynthesis) return;
  const ttl = root.querySelector('.pk-t')?.textContent || '', by = (root.querySelector('.pk-meta')?.firstChild?.textContent || '').trim();
  const parts = [`${ttl}.`, `${by}.`, ...[...root.querySelectorAll('.ar-body > :is(p, h4, ul, blockquote)')].map(x => x.matches('h4') ? x.textContent + '.' : x.matches('ul') ? [...x.querySelectorAll('li')].map(l => l.textContent + '.').join(' ') : x.matches('blockquote') ? x.querySelector('p').textContent : x.textContent)];
  let at = 0; TTS.segs = parts.join(' ').split(/(?<=[.?!])\s+/).filter(x => x.trim()).map(x => { const d = Math.max(1.2, x.length / 7), sg = { x, at, d }; at += d; return sg; });
  Object.assign(TTS, { on: true, root, dur: at, t: 0, menu: false }); ttsDraw(); ttsPlay();
}
function ttsSay() {   // 지금 문장부터 차례로 읽기
  const ss = speechSynthesis; ss.cancel(); clearInterval(TTS.tick);
  const go = () => { if (!TTS.playing) return; const sg = TTS.segs[TTS.i]; if (!sg) { ttsStop(); return; }
    const off = Math.max(0, Math.min(sg.x.length - 1, Math.round((TTS.t - sg.at) * 7))), cut = off ? Math.max(0, sg.x.lastIndexOf(' ', off)) : 0;   // 문장 중간으로 옮겼으면 그 자리(가까운 띄어쓰기)부터
    const u = new SpeechSynthesisUtterance(sg.x.slice(cut)); u.lang = 'ko-KR'; u.rate = TTS.rate; TTS.t0 = performance.now(); TTS.base = sg.at + cut / 7; TTS.t = TTS.base;
    u.onend = () => { if (!TTS.playing || TTS.segs[TTS.i] !== sg || TTS.u !== u) return; TTS.i++; TTS.t = TTS.segs[TTS.i] ? TTS.segs[TTS.i].at : TTS.dur; go(); }; TTS.u = u; ss.speak(u); };
  TTS.tick = setInterval(() => { if (!TTS.root || !TTS.root.isConnected || (TTS.root.matches('.peek') && !TTS.root.parentElement.classList.contains('peeking'))) { ttsStop(); return; } if (!TTS.playing) return; const sg = TTS.segs[TTS.i]; if (sg) TTS.t = Math.min(sg.at + sg.d, TTS.base + (performance.now() - TTS.t0) / 1000 * TTS.rate); ttsBar(); }, 250);
  go();
}
function ttsPlay() { TTS.playing = true; TTS.i = Math.max(0, TTS.segs.findIndex(sg => sg.at + sg.d > TTS.t)); if (TTS.i < 0) TTS.i = 0; ttsSay(); ttsDraw(); }
function ttsPause() { TTS.playing = false; clearInterval(TTS.tick); speechSynthesis.cancel(); ttsDraw(); }
function ttsSeek(t) { TTS.t = Math.max(0, Math.min(TTS.dur - 0.5, t)); if (TTS.playing) { TTS.i = TTS.segs.findIndex(x => x.at + x.d > TTS.t); ttsSay(); } ttsBar(); }
function ttsStop() { TTS.playing = false; TTS.on = false; TTS.menu = false; clearInterval(TTS.tick); if (window.speechSynthesis) speechSynthesis.cancel(); document.querySelectorAll('.tts').forEach(x => x.remove()); document.querySelectorAll('[data-artts]').forEach(b => { b.classList.remove('on'); b.querySelector('span').textContent = '듣기'; }); }
function ttsBar() { const b = document.querySelector('.tts'); if (!b) return; b.querySelector('.tts-now').textContent = ttsFmt(TTS.t); const r = b.querySelector('.tts-seek'); r.value = TTS.t; r.style.setProperty('--p', (TTS.t / TTS.dur * 100) + '%'); }
function ttsDraw() {
  if (!TTS.on || !TTS.root || !TTS.root.isConnected) { if (TTS.on) ttsStop(); return; }
  const host = TTS.root.matches('.peek') ? TTS.root.querySelector('.pk-b') : TTS.root; let b = host.querySelector(':scope > .tts');
  if (!b) { b = document.createElement('div'); b.className = 'tts'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', '아티클 듣기'); host.appendChild(b); }
  const ic2 = d => ic(d, 20), r = TTS.rate === 1 ? '1.0' : String(TTS.rate);
  b.innerHTML = `<div class="tts-top"><span class="tts-tt">${TTS.playing ? '듣는 중' : '일시정지'}<b>${esc(TTS.root.querySelector('.pk-t')?.textContent || '')}</b></span><button type="button" class="tts-x" data-tts="x" aria-label="듣기 닫기">${I.x || '×'}</button></div>
    <input type="range" class="tts-seek" min="0" max="${TTS.dur}" step="0.5" value="${TTS.t}" aria-label="재생 위치" style="--p:${TTS.t / TTS.dur * 100}%">
    <div class="tts-ctl"><span class="tts-time num"><span class="tts-now">${ttsFmt(TTS.t)}</span> / ${ttsFmt(TTS.dur)}</span>
      <span class="tts-mid"><button type="button" data-tts="back" aria-label="10초 뒤로">${ic2('<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/>')}<small>10</small></button><button type="button" class="tts-pp" data-tts="play" aria-label="${TTS.playing ? '일시정지' : '재생'}">${TTS.playing ? ic('<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>', 22) : ic('<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>', 22)}</button><button type="button" data-tts="fwd" aria-label="10초 앞으로">${ic2('<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v4h-4"/>')}<small>10</small></button></span>
      <span class="tts-rate"><button type="button" class="tts-rb" data-tts="rate" aria-haspopup="true" aria-expanded="${TTS.menu}">${r}x</button>${TTS.menu ? `<span class="tts-rm" role="menu">${TTS_RATES.map(v => `<button type="button" role="menuitemradio" aria-checked="${v === TTS.rate}" data-tts="r:${v}">${v === 1 ? '1.0' : v}x</button>`).join('')}</span>` : ''}</span></div>`;
  b.querySelector('.tts-seek').oninput = ev => ttsSeek(+ev.target.value);
  document.querySelectorAll('[data-artts]').forEach(x => { x.classList.add('on'); x.querySelector('span').textContent = '듣는 중'; });
}
/* 아티클 본문 읽기(2026-12-06): AR_BODY 글 한 줄 = 한 덩어리 — 그냥 줄 = 문단 · '## ' 소제목 · '> 글 — 출처' 인용 · '- ' 목록(이어진 줄은 한 목록) · '![캡션]' 사진. 요약 = AR_DOC의 핵심 줄 */
function arDoc(im) {
  const sl = AR_DOC[im][3].split('|'), raw = (typeof AR_BODY !== 'undefined' && AR_BODY[im]) || '';
  if (!raw) return { sum: sl.slice(0, 1), blocks: sl.slice(1).map(x => ({ t: 'p', x })) };
  const blocks = [];
  raw.split('\n').map(x => x.trim()).filter(Boolean).forEach(l => {
    if (l.startsWith('## ')) blocks.push({ t: 'h', x: l.slice(3) });
    else if (l.startsWith('> ')) { const [q, by] = l.slice(2).split(/\s+—\s+/); blocks.push({ t: 'q', x: q, by }); }
    else if (l.startsWith('- ')) { const last = blocks[blocks.length - 1]; if (last && last.t === 'ul') last.x.push(l.slice(2)); else blocks.push({ t: 'ul', x: [l.slice(2)] }); }
    else if (/^!\[.*\]$/.test(l)) blocks.push({ t: 'img', x: l.slice(2, -1) });
    else blocks.push({ t: 'p', x: l });
  });
  return { sum: sl, blocks };
}
const arBlock = (b, c, last) => b.t === 'h' ? `<h4 class="ar-h">${esc(b.x)}</h4>` : b.t === 'q' ? `<blockquote class="ar-q"><p>${esc(b.x)}</p>${b.by ? `<cite>${esc(b.by)}</cite>` : ''}</blockquote>`
  : b.t === 'ul' ? `<ul class="ar-ul">${b.x.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : b.t === 'img' ? `<figure class="ar-fig"><img src="${c.img}" alt="" loading="lazy"><figcaption>${esc(b.x)}</figcaption></figure>`
  : `<p${last ? ' class="ar-last"' : ''}>${esc(b.x)}</p>`;   // 아티클 본문 글자 크기(리더 도구)
document.addEventListener('click', e => {
  if (e.target.closest('[data-arfs]')) { S.arFs = ((S.arFs || 0) + 1) % AR_FS.length; const [px, lb] = AR_FS[S.arFs]; document.querySelectorAll('.ar-body, .ar-sum').forEach(x => x.style.setProperty('--arfs', px + 'px')); document.querySelectorAll('[data-arfs] b').forEach(x => x.textContent = lb); return; }
  const tb = e.target.closest('[data-artts]'); if (tb) { if (TTS.on) ttsStop(); else ttsOpen(tb.closest('.peek, .dtp')); return; }
  const tc = e.target.closest('[data-tts]'); if (tc) { const a = tc.dataset.tts;
    if (a === 'play') TTS.playing ? ttsPause() : ttsPlay(); else if (a === 'back') ttsSeek(TTS.t - 10); else if (a === 'fwd') ttsSeek(TTS.t + 10); else if (a === 'x') ttsStop();
    else if (a === 'rate') { TTS.menu = !TTS.menu; ttsDraw(); } else if (a.startsWith('r:')) { TTS.rate = +a.slice(2); TTS.menu = false; if (TTS.playing) ttsPlay(); else ttsDraw(); } return; }
  if (TTS.menu && !e.target.closest('.tts-rate')) { TTS.menu = false; ttsDraw(); }
});
const pmOf = cd => PREM_HOME.find(p => p.cd === cd);
/* 2026-12-07(사용자 지정 — 전체 화면): 「스킬갤럭시에서 보기」 없는 콘텐츠 = 프리미엄 과정(2026-12-06부터) + 콘텐츠 유형 '과정'(정보 패널 · 상세 화면 모두) */
const noGx = cd => !!pmOf(cd) || info(cd).type === '과정';
const pmSt = p => (S.pmSt || {})[p.cd] || p.st, pmOwn = p => S.auth && (S.pmOwn || {})[p.cd];
const PM_ST = { pre: ['모집 예정', ''], open: ['모집 중', ''], soon: ['마감 임박', 'hot'], closed: ['모집 마감', 'end'], full: ['정원 마감', 'end'] };
function peekPrem(cd, p) {
  const c = course(cd), f = info(cd), st = pmSt(p), own = pmOwn(p), dim = !own && (st === 'full' || st === 'closed'), off = pmOff(p);
  const [stL, stC] = PM_ST[st] || PM_ST.open, buyable = !own && (st === 'open' || st === 'soon');
  /* 2026-12-06(사용자 지정): 위쪽을 과정 패널과 같은 위계로 — 칩 열 = 유형 + 분류만 · 요약 칩 = 늘 같은 과정 속성(학습 유형 · 학습 기간 · 총 강수 · 교재 · 오픈배지, 과정의 '온라인 · 기간 · 시간 · 난이도 · 이수증' 자리) ·
     그 아래 한 줄 = 모집 상태 + 모집 마감일 · 개강일(과정의 평점 줄 자리, 홈 · 목록 카드의 '개강 · 모집' 줄과 같은 말) → 가격 */
  const sum = [[p.type, '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>'], [`학습 ${p.months}개월`, '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'], [`총 ${p.lect}강`, '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12h4"/>'], ...(hasBook(cd) ? [['교재 제공', '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20"/>']] : []), ['오픈배지', '<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4 7.5 21l4.5-2.4 4.5 2.4-1.1-7.6"/>']];
  const stTxt = own ? '' : `${stL}${st === 'soon' ? ` D-${p.dday}` : ''}`, when = st === 'pre' ? `${p.rec[0].slice(5)}부터 모집` : `${p.rec[1]}까지 모집`;
  const lt = p.lect, a = Math.max(2, Math.round(lt * .3)), cc = Math.max(2, Math.round(lt * .25)), d = 2, subj = [[`${p.cat} 핵심 이해`, a], ['실전 사례 학습', lt - a - cc - d], ['현업 적용 프로젝트', cc], ['성과 정리와 성장 계획', d]], hy = p.type === '온·오프';
  const cur = subj.map(([t, n], si) => `<details class="pk-ch"${si === 0 ? ' open' : ''}><summary><b>${t}</b><small>${n}강</small>${I.down}</summary><ul>${Array.from({ length: n }, (_, j) => { const offl = hy && ((si === 1 && j === n - 1) || (si === 2 && j === 0));
    return `<li><span class="pk-ci">${CUR_IC.영상}</span><span>${esc(t)} ${j + 1}</span><span class="cur-r">${offl ? '<span class="cur-st pm-off">오프라인</span>' : ''}<small>${offl ? '' : `${20 + hash(cd + t + j) % 4 * 5}분`}</small></span></li>`; }).join('')}</ul></details>`).join('');
  const btn = own === 'wait' ? '<button class="btn ink" disabled>신청 완료 · 개강 대기</button>' : own === 'learn' ? '<button class="btn ink" data-apply>학습하기</button>' : buyable ? `<button class="btn ink" data-buy="${cd}">${S.auth ? '구매하기' : '신청하기'}</button>` : '';
  return `<div class="pk-media pm-media${dim ? ' dim' : ''}"><img src="img/premium/${cd}.webp" alt="" decoding="async"><div class="pm-tt" aria-hidden="true"><span>${p.eb}</span><strong>${p.tt.replace(/<br>/g, ' ')}</strong></div>${dim && st !== 'full' ? `<span class="pm-dim">${stL}</span>` : ''}</div>
    <div class="pk-cps"><span class="pk-ty">프리미엄</span><span class="pk-cat">${esc(p.cat)}</span></div>
    <h3 class="pk-t">${esc(p.nm)}</h3>
    <div class="pk-sum">${sum.map(([t, dd]) => `<span>${ic(dd, 15)}${t}</span>`).join('')}</div>
    <p class="pk-meta pm-when">${stTxt ? `<b class="pm-st ${stC}">${stTxt}</b><i></i>` : ''}${own ? '' : `${when}<i></i>`}${p.open} 개강</p>
    <div class="pk-price">${own ? '구매 완료' : `${won(p.now)}${off ? `<s>${won(p.was)}</s><em>${off}%</em>` : ''}`}</div>
    <div class="pk-s"><div class="lbl">과정 소개</div><p class="pk-txt">${esc(p.ds)}. 같은 기수가 같은 날 개강해 ${p.months}개월 동안 함께 학습해요.</p></div>
    ${pkSkills(f)}${pkCore({ ...c, cat3: p.cat })}
    <div class="pk-s"><div class="lbl lbl-r">커리큘럼<button type="button" class="pk-all" data-curall>전체 펼침</button></div><p class="pk-cur-sum">${subj.length}개 과목<i></i>총 ${lt}강<i></i>${hy ? '온라인 · 오프라인' : '온라인'}</p><div class="pk-cur2">${cur}</div></div>
    ${pkT(cd, c)}${pkBook({ ...c, title: p.nm }, cd)}
    <div class="pk-s"><div class="lbl">오픈배지</div><div class="pk-cert">${ic('<path d="M12 2.5 20 7v10l-8 4.5L4 17V7z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>', 22)}<p><b>발급 조건</b>필수 학습 항목 모두 완료(진도율 100%)</p></div></div>
    ${pkRecs(c, f, cd)}
    <div class="pk-act">${pkShare}${btn}</div>`;
}
/* 2026-12-08(사용자 지정 — 공통 요소): 학습한 적 있는 콘텐츠 = 정보 패널 · 크게 보기 썸네일 아래에 살짝 떨어진 진도 게이지(목록 카드 .pg와 같은 막대 + %).
   진도 = 마이클래스 학습 중 값 · 학습 완료(수강증) = 100 — 목록에서 보던 숫자와 같게. 크게 보기는 게이지가 썸네일 아래 줄이라 오른쪽 구매/학습 버튼 위치는 그대로 */
const lrnP = cd => { if (!S.auth || S.fresh) return null; const l = mcLearn().find(([x]) => x === cd); return l ? l[1] : CERT_PDF.some(x => x.cd === cd) || skHistAll().done.has(cd) ? 100 : null; };   // 스킬 학습 기록에 든 콘텐츠도 학습 완료
const pkPg = p => p == null ? '' : `<div class="pk-pg"><span class="prog" role="progressbar" aria-label="진도율" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></span><span class="num">${p}%</span></div>`;
/* 2026-12-09(사용자 지정 「정보 패널 · 크게 보기에서 내가 수강할 수 있는 것 = 게이지가 있는 것은 썸네일에 재생 마크」): 게이지가 붙는 시리즈 · 과정 썸네일 가운데 재생 마크
   (영상 재생 버튼과 같은 모양, 누르면 [학습하기]와 같음). 영상은 원래 재생 버튼이 있어 그대로 */
const pkMediaPg = (c, pg) => `<div class="pk-media${pg ? ' pk-pl' : ''}">${thumb(c)}${pg ? `<button type="button" class="vp-play pk-play" data-apply aria-label="학습하기">${ic('<path d="M8 5.5v13l11-6.5z"/>', 26)}</button>` : ''}</div>${pg}`;
function peekContent(cd) {
  const pm = pmOf(cd); if (pm) return peekPrem(cd, pm);
  let c = course(cd); if (!c) return '';
  let f = info(cd); const h = META.get(cd).h, bought = S.auth && S.bought && S.bought.has(cd), had = S.auth && !S.fresh && f.type === '과정' && f.pr.t === 'paid' && (mcLearn().some(([x]) => x === cd) || CERT_PDF.some(x => x.cd === cd)), use = canUse(f) || bought || had;   // had = 마이클래스 학습 중 · 완료에 있는 유료 과정 = 이미 산 과정(2026-12-08 — 유료 과정은 멤버십으로 열리지 않음)   // bought = 이 화면에서 산 과정 · 영상(2026-12-06 결제)
  if (f.type === '아티클') { const [im, ttl, cat, mins] = arCover(cd); c = { ...c, title: ttl, img: `img/article/${im}.jpg`, cat2: cat }; f = { ...f, mins }; }
  /* 아티클 — 1단 뉴스형: 대표 이미지 → 칩 → 제목 → 메타(작성자 · 약 N분 · 조회) → 요약 → 본문(비멤버 = 앞 3문단 + 잠금) */
  /* 2026-12-06 정책서 콘텐츠 상세 §5(1단 뉴스형, 읽기 진도선은 쓰지 않음 — 사용자 지정): 칩 → 제목 → 메타 → 리더 도구(글자 크기 · 듣기) → 요약 → (본문에 사진이 없을 때만 대표 이미지) → 본문 → 작성자 → 시리즈 → 댓글 → 추천.
     본문 = js/articles.js(5,000자 이상, 문단 · 소제목 · 인용 · 목록 · 사진). 열람 범위(§5-3 · API 흐름 '아티클과 카드뉴스 열람'): 무료 = 누구나 전문 / 멤버십 전용 = 멤버십 · 무료체험 중 = 전문,
     그 밖(로그아웃 · 일반 회원) = 앞 3문단만 — 글자 있는 문단만 세고 그 사이 소제목 · 목록 · 인용 · 사진은 함께 보임, 3번째 문단 끝에서 잘라 바로 뒤 소제목은 잠김, 짧으면 min(3, 문단 수 − 1).
     잠금 버튼 = 로그아웃 · 무료체험 안 씀 → 무료체험 시작하기(로그아웃은 로그인 팝업부터) / 무료체험 씀 · 멤버십 끝남 → 멤버십 가입하기 */
  if (f.type === '아티클') { const [im] = arCover(cd), [by, org, views, sumT] = AR_DOC[im], fs = AR_FS[S.arFs || 0], { sum, blocks } = arDoc(im), P = blocks.filter(b => b.t === 'p').length, cut = Math.min(3, P - 1);
    let n = 0, end = blocks.length; if (!use) for (let k = 0; k < blocks.length; k++) if (blocks[k].t === 'p' && ++n === cut) { end = k + 1; break; }
    const vis = blocks.slice(0, end), hasImg = vis.some(b => b.t === 'img') || (use && blocks.some(b => b.t === 'img')), lastP = use ? -1 : vis.map(b => b.t).lastIndexOf('p');
    return `${pkChips(f, c)}<h3 class="pk-t">${esc(c.title)}</h3>
      <p class="pk-meta">${esc(by)}<i></i>약 ${f.mins}분<i></i>조회 ${views.toLocaleString()}</p>
      <div class="ar-tools"><button type="button" class="btn line sm" data-arfs aria-label="글자 크기 바꾸기">${ic('<path d="M4 19 9 5l5 14M5.8 14h6.4M15 19l3-8 3 8M15.9 16.6h4.2"/>', 16)}글자 크기 <b>${fs[1]}</b></button>${'speechSynthesis' in window ? `<button type="button" class="btn line sm" data-artts>${ic('<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>', 16)}<span>듣기</span></button>` : ''}</div>
      <div class="pk-sumbox ar-sum" style="--arfs:${fs[0]}px"><b>요약</b><ul>${sum.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
      ${hasImg ? '' : `<div class="pk-media pk-ar">${thumb(c)}</div>`}
      <div class="ar-body" style="--arfs:${fs[0]}px">${vis.map((b, k) => arBlock(b, c, k === lastP)).join('')}${use ? '' : pkLock('읽을')}</div>
      ${pkTeacher(by, org, '작성자')}${pkComments(cd)}${pkRecs(c, f, cd)}
      <div class="pk-act">${pkHeart(cd)}${pkShare}</div>`; }
  /* 카드뉴스 — 카드 뷰어(좌우 넘김) → 메타 → 댓글 → 추천. 비멤버 = 앞 4장 + 잠금 카드 */
  if (f.type === '카드뉴스') { const [im, ttl, sl = 12] = cnCover(cd), free = use ? sl : Math.min(4, sl - 1), st = S.cnLk && !use ? free : 0; S.cnLk = false;   // st = 처음 보이는 카드(다이렉트 네비 「잠금」 = 잠금 카드부터, 2026-12-09)
    const slides = Array.from({ length: use ? sl : free + 1 }, (_, i) => i === 0 ? `<div class="cnv-s${st === 0 ? ' on' : ''}"><img src="img/cardnews/${im}.jpg" alt="${esc(ttl)} 표지"></div>` : i < free || use ? `<div class="cnv-s"><div class="cnv-pg"><span class="cnv-lg">휴넷CEO</span><b>${i + 1}</b><i></i><i></i><i class="s"></i></div></div>` : `<div class="cnv-s lk${st === i ? ' on' : ''}">${pkLock('볼')}</div>`).join('');
    return `<div class="cnv" data-cnv data-n="${sl}" data-free="${use ? sl : free}"><div class="cnv-v">${slides}<button type="button" class="cnv-fs" data-cnfs aria-label="카드뉴스 전체 보기" title="전체 보기">${ic('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', 18)}</button></div><div class="cnv-nav"><button type="button" class="cnv-a l" data-cnnav="-1" aria-label="이전 카드"${st ? '' : ' disabled'}>${I.left}</button><span class="cnv-n num"><b>${st + 1}</b> / ${sl}</span><button type="button" class="cnv-a r" data-cnnav="1" aria-label="다음 카드"${st ? ' disabled' : ''}>${I.right}</button></div></div>`   // 2026-12-06(사용자 지정): 넘김 버튼 · 쪽 표시 = 카드 위가 아니라 카드 아래 한 줄
      + `
      ${pkChips(f, c)}<h3 class="pk-t">${esc(ttl)}</h3><p class="pk-meta">총 ${sl}장</p>
      ${pkComments(cd)}${pkRecs(c, f, cd)}
      <div class="pk-act">${pkHeart(cd)}${pkShare}</div>`; }   // 2026-12-08(사용자 지정): 아티클 · 카드뉴스 = 시리즈 구역 없음(시리즈와 연계 없음)
  /* 시리즈 — 구성 요약 · 가격 없음 · 시리즈 소개(필수) · 핵심 요약 · 콘텐츠 목록 · 회차별 댓글(읽기) · 추천 */
  if (f.type === '시리즈') { const eps = srEps(cd), N = eps.length || f.chap;
    return `${pkMediaPg(c, S.auth && use ? pkPg(lrnP(cd)) : '')}${pkChips(f, c)}<h3 class="pk-t">${esc(c.title)}</h3>
      <p class="pk-meta">총 ${N}편<i></i>${f.dur}</p>
      <div class="pk-s"><div class="lbl">시리즈 소개</div><p class="pk-txt">${esc(c.cat2)} 업무에서 자주 만나는 장면을 ${N}편으로 나눠 차례로 익히는 시리즈예요</p></div>
      ${pkSkills(f, srSks(cd))}${pkCore(c)}
      <div class="pk-s"><div class="lbl">시리즈 콘텐츠 <small>${N}개</small></div><div class="pk-eps${N >= 6 ? ' lng' : ''}" data-sc="${cd}">${eps.map((e, i) => epRow(e, i, use, false)).join('')}</div></div>
      ${pkT(cd, c)}${pkComments(cd)}${pkRecs(c, f, cd)}
      <div class="pk-act">${pkHeart(cd)}${pkShare}<button class="btn ink" data-apply>${S.auth && use ? '이어서 학습하기' : S.auth ? '1편부터 학습하기' : '학습하기'}</button></div>`; }
  const priceEl = bought || had ? '구매 완료' : f.pr.t === 'free' ? '무료' : use ? `${f.pr.t === 'paid' ? `<s>${won(f.pr.was)}</s>` : ''}무료(멤버십)` : f.pr.t === 'mem' ? '<span class="pk-mo">멤버십 전용</span>' : f.pr.off ? `${won(f.pr.now)}<s>${won(f.pr.was)}</s><em>${f.pr.off}%</em>` : won(f.pr.now);
  /* 학습/구매 버튼(정책서 콘텐츠 상세 §2-1, 2026-12-06): 판매 종료 = 버튼 막힘 + 안내 · 학습 완료 = 다시 학습하기 · 멤버십 전용 = 무료체험 안 씀 → 무료체험 시작하기 / 이미 씀 → 멤버십 가입하기 */
  const ended = isEnded(cd), lp = lrnP(cd), done = (isDone(cd) || lp === 100) && S.auth && use;   // 학습 완료 = 다이렉트 네비 예시 + 마이클래스 학습 완료(수강증)
  const cta = !S.auth ? '학습하기' : use || f.pr.t === 'free' ? (done ? '다시 학습하기' : '학습하기') : f.pr.t === 'mem' ? (trialDone() ? '멤버십 가입하기' : '무료체험 시작하기') : '구매하기';
  const ctaAttr = ended ? 'disabled' : cta === '무료체험 시작하기' ? 'data-trial' : cta === '멤버십 가입하기' ? 'data-goms' : cta === '구매하기' ? `data-buy="${cd}"` : 'data-apply';   // 구매하기 → 주문서(2026-12-06)
  const endNote = ended ? '<p class="pk-end" role="status">판매가 종료된 상품이에요</p>' : '';
  /* 영상 — 멤버십 = 본편 재생 · 아니면 앞 1분 미리보기 */
  /* 포함 과정 카드(2026-12-06 사용자 지정): 'N개 중 M번째' 줄 뺌(몇 개 과정에 들어 있는지는 머리 숫자로) · 할인이면 할인율도 */
  if (f.type === '영상') { const inc = incOf(cd);   // 2026-12-06: course()에는 cat이 없어 포함 과정이 늘 비어 있던 것 고침(목록 1뎁스로 찾음)
    return `<div class="pk-media vp" data-vp="${cd}"><div class="vp-th">${thumb(c)}</div><button type="button" class="vp-play" data-vplay aria-label="${use || f.pr.t === 'free' ? '재생' : '미리보기 재생'}">${ic('<path d="M8 5.5v13l11-6.5z"/>', 26)}</button><span class="vp-tag">${use || f.pr.t === 'free' ? `${f.mins}:00` : '미리보기 1분'}</span><div class="vp-bar"><i></i></div></div>${S.auth && use ? pkPg(done ? 100 : lp) : ''}
      ${pkChips(f, c)}<h3 class="pk-t">${esc(c.title)}</h3><p class="pk-meta">${f.mins}분</p>
      <div class="pk-price">${priceEl}</div>${endNote}
      ${inc.length ? `<button type="button" class="pk-inc" data-pkinc>${TYPE_IC.시리즈}이 콘텐츠가 포함된 과정 ${inc.length}개 ${I.right}</button>` : ''}
      <div class="pk-s"><div class="lbl">콘텐츠 소개</div><p class="pk-txt">${esc(c.cat3 || c.cat2)} 업무에서 바로 쓰는 방법을 ${f.mins}분 안에 짚어 주는 영상이에요. 핵심 개념을 먼저 정리하고, 실제 업무 장면에 적용하는 순서로 이어져요.</p></div>
      ${pkSkills(f)}${pkCore(c)}${pkT(cd, c)}${pkEpSeries(cd, use)}
      ${inc.length ? `<div class="pk-s" id="pkInc"><div class="lbl">이 콘텐츠가 포함된 과정 <small>${inc.length}</small></div>${inc.map((x, i) => { const xp = info(x.cd).pr, pr = xp.t === 'free' ? '무료' : xp.t === 'mem' ? '멤버십 전용' : xp.off ? `<em>${xp.off}%</em>${won(xp.now)}<s>${won(xp.was)}</s>` : won(xp.now); return `<button class="pk-mini" data-peek="c/${x.cd}"${i >= FB_N ? ' hidden' : ''}>${thumb(x)}<span><b>${esc(x.title || x.name || course(x.cd).title)}</b><small class="inc-pr">${pr}</small></span></button>`; }).join('')}${pkMore(inc.length)}</div>` : ''}
      ${pkComments(cd)}${pkRecs(c, f, cd)}
      <div class="pk-act">${pkHeart(cd)}${pkShare}<button class="btn ink" ${ctaAttr}>${cta}</button></div>`; }
  /* 과정 */
  /* 2026-12-08(사용자 지정 — 커리큘럼 C안): 학습유형 라벨 › 장 카드 › 절 › 콘텐츠(curOf · ccHtml). 진도 = 로그인 + 이용 권한이면 앞 N개 완료(예시) */
  const cc = curOf(cd, f), prog = S.auth && use, curN = cc.N, curDone = prog ? (done ? curN : bought ? 0 : lp != null ? (lp ? Math.max(1, Math.min(curN - 1, Math.round(curN * lp / 100))) : 0) : Math.min(curN - 1, Math.round(curN * (hash(cd + '진도') % 50 + 10) / 100))) : 0;   // 마이클래스 학습 중 과정 = 목록 진도율대로
  return `${pkMediaPg(c, prog && curDone > 0 ? pkPg(done ? 100 : lp != null ? lp : Math.round(curDone / curN * 100)) : '')}${pkChips(f, c)}
    <h3 class="pk-t">${esc(c.title)}</h3>${''/* 2026-12-05: 한 줄 소개 = 정책서 「(완)콘텐츠 상세」 개요 표 '마케팅 배지 · 한 줄 소개 — 1차 감춤(데이터 없음)'이라 뺌 */}
    <div class="pk-sum">${[['온라인', '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>'], ['기간 제한 없음', '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'], [`총 ${durK(cc.T)}`, '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12h4"/>'], [f.level, '<path d="M6 19v-5M12 19V9M18 19V5"/>'], ['이수증', '<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4 7.5 21l4.5-2.4 4.5 2.4-1.1-7.6"/>']].map(([t, d]) => `<span>${ic(d, 15)}${t}</span>`).join('')}</div>
    ${f.showRate ? `<p class="pk-meta"><span class="pk-rt">${rvStarH()}${f.rate}</span>리뷰 ${f.revN}개</p>` : ''}
    <div class="pk-price">${priceEl}</div>${endNote}
    <div class="pk-s"><div class="lbl">과정 소개</div><p class="pk-txt">「${esc(c.title)}」은(는) ${esc(c.cat3 || c.cat2)} 영역에서 자주 부딪히는 문제를 단계별로 풀어 보는 과정이에요. 개념을 짧게 익히고, 실제 업무 장면에 대입해 보는 실습으로 이어져요.</p></div>
    ${pkSkills(f)}${pkCore(c)}
    <div class="pk-s"><div class="lbl lbl-r">커리큘럼<button type="button" class="pk-all" data-curall>전체 펼침</button></div><p class="pk-cur-sum">${cc.tp.length > 1 ? `${cc.tp.length}개 주제<i></i>` : ''}${curN}개 콘텐츠<i></i>${durK(cc.T)}<i></i>온라인${prog ? `<i></i><b class="num">${curDone} / ${curN}</b> 완료` : ''}</p>
      ${ccHtml(cc, use, curDone)}</div>
    ${pkT(cd, c)}
    ${pkBook(c, cd)}
    <div class="pk-s"><div class="lbl">이수증</div><div class="pk-cert">${ic('<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4 7.5 21l4.5-2.4 4.5 2.4-1.1-7.6"/>', 22)}<p><b>발급 조건</b>필수 학습 항목 모두 완료(진도율 100%)</p></div></div>
    ${pkComments(cd)}
    ${pkRecs(c, f, cd)}
    <div class="pk-act">${pkHeart(cd)}${pkShare}<button class="btn ink" ${ctaAttr}>${prog && curDone > 0 && !done && !ended ? '이어서 학습하기' : cta}</button></div>`;   // 학습 중 = '이어서 학습하기'(2026-12-08 사용자 지정: 버튼 옆 진도율 % 없앰 — 정책서 §2-1은 「이어서 학습하기 + 진도율」)
}
const cmtWhy = bx => { if (!S.auth) return lgGate({ sel: '[data-cin]', focus: true }); const w = bx.nextElementSibling; if (!w || !w.classList.contains('cmt-why')) return; w.innerHTML = `${esc(bx.dataset.cblock)}${S.auth ? '' : '<button type="button" class="btn line sm" data-cwhylg>로그인</button>'}`; w.hidden = false; };   // 쓸 수 없는 상태에서 입력칸 · 별을 누르면 그 아래 안내
document.addEventListener('focusin', e => { const ta = e.target.closest && e.target.closest('#pkCmt [data-cin]'); if (!ta) return; const bx = ta.closest('.cmt-in'); if (bx.dataset.cblock) { ta.blur(); cmtWhy(bx); } });
document.addEventListener('click', e => { if (S.cmtEpO && !e.target.closest('.cmt-epd')) { const cd = S.cmtEpO; S.cmtEpO = null; cmtRedraw(cd); } if (S.cmtSoO && !e.target.closest('.cmt-sod')) { const cd = S.cmtSoO; S.cmtSoO = null; cmtRedraw(cd); } }, true);   // 회차 고르기 · 리뷰 정렬 팝오버 = 바깥을 누르면 닫힘   // 회차 고르기 팝오버 = 바깥을 누르면 닫힘
/* 2026-12-09(사용자 지정 — 추가 기능, 다음 「변경 사항 검수 정리」에 넣을 것): 카드뉴스 전체 보기 — 정보 패널 · 크게 보기 화면 카드 오른쪽 위 버튼 → 화면 전체 검정 + 가운데 카드 + 카드 아래 쪽 표시(넘김 버튼은 카드 양옆),
   줄이기 버튼 = 화면(뷰포트) 오른쪽 위. 패널의 카드 뷰어를 그대로 옮겨 와 보던 쪽이 이어지고, 닫으면 패널 제자리로 돌아감. Esc · ←/→ · 모바일 옆으로 밀기, 주소가 바뀌면 닫힘 */
function cnFsOpen(btn) {
  const v = btn.closest('[data-cnv]'); if (!v || document.getElementById('cnFs')) return;
  const ph = document.createElement('div'); ph.hidden = true; v.before(ph);
  const o = document.createElement('div'); o.id = 'cnFs'; o.className = 'cnfs'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', '카드뉴스 전체 보기');
  o.innerHTML = `<button type="button" class="cnfs-x" data-cnfx aria-label="전체 보기 닫기" title="작게 보기">${ic('<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>', 20)}</button>`;
  o.appendChild(v); document.body.appendChild(o); document.body.classList.add('cnfs-on');
  const nav = d => { const b = v.querySelector(`[data-cnnav="${d}"]`); if (b && !b.disabled) b.click(); };
  const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.altKey && !e.metaKey && !e.ctrlKey) { e.preventDefault(); e.stopPropagation(); nav(e.key === 'ArrowLeft' ? -1 : 1); } };
  let sx = null, sy = 0, swiped = 0, uiT = 0;
  o.addEventListener('touchstart', e => { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } else sx = null; }, { passive: true });
  o.addEventListener('touchend', e => { if (sx == null) return; const c = e.changedTouches[0], dx = c.clientX - sx, dy = c.clientY - sy; sx = null; if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) { swiped = Date.now(); nav(dx < 0 ? 1 : -1); } }, { passive: true });
  /* 2026-12-09(사용자 지정 — 모바일): 카드 안 양끝 넘김 화살표 = 열 때 잠깐(1.5초) 보였다가 사라짐 → 카드를 누르면 보이고, 다시 누르면 숨김(.cnfs-ui).
     옆으로 밀기 · 화살표 누름 · 잠금 상자 버튼은 보이기/숨기기를 바꾸지 않음. 듣는 곳 = 전체 보기 덮개(o) — 카드 뷰어는 닫을 때 패널로 돌아가므로 거기에 달지 않음 */
  if (vp() === 'mo') {
    o.classList.add('cnfs-ui'); uiT = setTimeout(() => o.classList.remove('cnfs-ui'), 1500);
    o.addEventListener('click', e => { if (!e.target.closest('.cnv-v') || e.target.closest('button, a, .pk-lock') || Date.now() - swiped < 400) return; clearTimeout(uiT); o.classList.toggle('cnfs-ui'); });
  }
  const close = () => { if (!o.isConnected) return; clearTimeout(uiT); document.removeEventListener('keydown', key, true); removeEventListener('hashchange', close); if (ph.parentNode) ph.replaceWith(v); o.remove(); document.body.classList.remove('cnfs-on'); v.querySelector('[data-cnfs]')?.focus({ preventScroll: true }); };
  o.querySelector('[data-cnfx]').onclick = close;
  o.addEventListener('click', e => { if (e.target.closest('.pk-lock button, .pk-lock a')) close(); }, true);   // 잠금 카드의 가입 · 무료체험 · 로그인 = 전체 보기를 닫고 그 다음 화면으로
  document.addEventListener('keydown', key, true); addEventListener('hashchange', close);
  o.querySelector('[data-cnfx]').focus({ preventScroll: true });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-cnfs]'); if (b) cnFsOpen(b); });
/* 2026-12-09(사용자 지정 「카드뉴스는 모바일에서 썸네일을 슬라이드해도 넘어가게」): 정보 패널 · 크게 보기의 카드도 옆으로 밀면 이전 · 다음 카드(전체 보기와 같은 기준 —
   가로 40px 이상 · 세로보다 1.5배 넘게). 세로로 미는 건 그대로 스크롤. 전체 보기(#cnFs) 안은 그쪽 처리만 씀. 터치 화면이면 모두(모바일 · 태블릿) */
{ let cs = null;
  document.addEventListener('touchstart', e => { const v = e.touches.length === 1 && e.target instanceof Element && !e.target.closest('#cnFs') ? e.target.closest('[data-cnv] .cnv-v') : null; cs = v ? { v, x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
  document.addEventListener('touchmove', e => { if (cs && e.touches.length !== 1) cs = null; }, { passive: true });
  document.addEventListener('touchcancel', () => { cs = null; }, { passive: true });
  document.addEventListener('touchend', e => { const p = cs; cs = null; if (!p || e.touches.length || !p.v.isConnected) return; const c = e.changedTouches[0], dx = c.clientX - p.x, dy = c.clientY - p.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.5) return; const b = p.v.closest('[data-cnv]').querySelector(`[data-cnnav="${dx < 0 ? 1 : -1}"]`); if (b && !b.disabled) b.click(); }, { passive: true }); }
/* 정보 패널 안 동작(2026-12-05): 카드뉴스 넘기기 · 영상 재생 · 무료체험 시작(로그아웃이면 로그인으로) · 포함 과정 바로가기 · 공유 */
document.addEventListener('click', e => {
  const nv = e.target.closest('[data-cnnav]'); if (nv) { const v = nv.closest('[data-cnv]'), sl = [...v.querySelectorAll('.cnv-s')], cur = sl.findIndex(x => x.classList.contains('on')), nx = Math.max(0, Math.min(sl.length - 1, cur + +nv.dataset.cnnav));
    if (nx !== cur) { const d = nx > cur ? 'n' : 'p', A = sl[cur], B = sl[nx];   // 2026-12-06(사용자 지정): 카드 넘김 모션 — 지금 카드는 밀려 나가고 다음(이전) 카드가 옆에서 들어옴
      sl.forEach(x => x.classList.remove('on', 'cn-in-n', 'cn-in-p', 'cn-out-n', 'cn-out-p'));
      A.classList.add('cn-out-' + d); B.classList.add('on', 'cn-in-' + d);
      const done = () => A.classList.remove('cn-out-n', 'cn-out-p'); A.addEventListener('animationend', done, { once: true }); setTimeout(done, 600);
      B.addEventListener('animationend', () => B.classList.remove('cn-in-n', 'cn-in-p'), { once: true }); }
    v.querySelector('.cnv-n b').textContent = nx + 1; v.querySelector('[data-cnnav="-1"]').disabled = nx === 0; v.querySelector('[data-cnnav="1"]').disabled = nx === sl.length - 1 || sl[nx].classList.contains('lk'); return; }
  const vp = e.target.closest('[data-vplay]'); if (vp) { const w = vp.closest('[data-vp]'); w.classList.toggle('playing'); (S.played = S.played || new Set()).add(w.dataset.vp); cmtRedraw(w.dataset.vp); return; }   // 영상 = 재생을 시작하면 댓글 입력칸이 열림
  const cb = e.target.closest('#pkCmt'); if (cb) { const cd = cb.dataset.cmt, L = cmtData(cd), d = e.target.closest('button')?.dataset || {}, it = id => L.find(x => x.id === id);
    if ('csoo' in d) { S.cmtSoO = S.cmtSoO === cd ? null : cd; cmtRedraw(cd); return; }
    if (d.cso) { S.cmtSoO = null; (S.cmtSo = S.cmtSo || {})[cd] = d.cso; (S.cmtShown = S.cmtShown || {})[cd] = FB_N; cmtRedraw(cd); return; }
    if ('cmore' in d) { (S.cmtShown = S.cmtShown || {})[cd] = ((S.cmtShown || {})[cd] || FB_N) + FB_N; cmtRedraw(cd); return; }
    if (d.cstar) { const bx = cb.querySelector('.cmt-in'); if (bx && bx.dataset.cblock) { cmtWhy(bx); return; } (S.cmtStar = S.cmtStar || {})[cd] = +d.cstar; const ta = cb.querySelector('[data-cin]'), v = ta ? ta.value : ''; cmtRedraw(cd); const t2 = cb.querySelector('[data-cin]'); if (t2) { t2.value = v; t2.dispatchEvent(new Event('input', { bubbles: true })); } return; }
    if (e.target.closest('[data-cwhylg]')) { lgGate({ sel: '[data-cin]', focus: true }); return; }
    { const bx = e.target.closest('.cmt-in'); if (bx && bx.dataset.cblock && !e.target.closest('[data-cpost]')) { cmtWhy(bx); return; } }   // 쓸 수 없을 때 입력칸을 누르면 안내(포커스 이벤트가 없는 환경 대비)
    if ('cepo' in d) { S.cmtEpO = S.cmtEpO === cd ? null : cd; cmtRedraw(cd); return; }
    if (d.cep) { (S.cmtEp = S.cmtEp || {})[cd] = +d.cep; S.cmtEpO = null; (S.cmtShown = S.cmtShown || {})[cd] = FB_N; cmtRedraw(cd); return; }
    if (d.clike) { const x = it(d.clike); if (!x || x.mine) return; if (!S.auth) { lgGate({ sel: `[data-clike="${CSS.escape(d.clike)}"]` }); return; } x.liked = !x.liked; x.likes += x.liked ? 1 : -1; cmtRedraw(cd); return; }
    if (d.cedit) { (S.cmtEd = S.cmtEd || {})[cd] = d.cedit; cmtRedraw(cd); cb.querySelector('[data-cin]')?.focus(); return; }
    if ('ccancel' in d) { (S.cmtEd = S.cmtEd || {})[cd] = null; (S.cmtStar || {})[cd] = undefined; cmtRedraw(cd); return; }
    if (d.cdel) { S.cmt[cd] = L.filter(x => x.id !== d.cdel); cmtRedraw(cd); toast(info(cd).type === '과정' ? '리뷰를 삭제했어요' : '댓글을 삭제했어요'); return; }
    if (d.crep) { toast('신고가 접수되었어요'); return; }
    if ('cpost' in d) { const ta = cb.querySelector('[data-cin]'), t = ta.value.trim(); if (!t) return; const ed = (S.cmtEd || {})[cd], rv = info(cd).type === '과정', st = (S.cmtStar || {})[cd] || (ed && it(ed)?.r) || 0, W = rv ? '리뷰' : '댓글';
      if (rv && (!st || t.length < RV_MIN)) return;   // 버튼이 막혀 있어 정상적으로는 오지 않음
      if (ed) { const x = it(ed); if (x) { x.t = t; if (rv) x.r = st; } S.cmtEd[cd] = null; toast(`${W}를 수정했어요`); } else { L.unshift({ id: cd + 'm' + Date.now(), n: NAME, t, age: 0, likes: 0, liked: false, mine: true, r: rv ? st : 0, ep: -1 }); (S.cmtSo = S.cmtSo || {})[cd] = '최신순'; if (rv) toast('리뷰 작성이 완료되었어요'); }
      (S.cmtStar || {})[cd] = undefined; cmtRedraw(cd); return; } }
  if (e.target.closest('[data-dtsbx]')) { S.dtSbX = current[1]; if (DT_SB_IO) DT_SB_IO.disconnect(); const b = e.target.closest('.dt-sb'); b.classList.remove('on'); b.inert = true; setTimeout(() => b.remove(), 300); return; }   // 2026-12-08: 크게 보기 요약 바 닫기 = 이 콘텐츠를 보는 동안 다시 안 나옴
  if (e.target.closest('[data-lklg]')) { e.preventDefault(); lgGo(); return; }
  if (e.target.closest('[data-mbback]')) { const r = S.mbFrom; S.mbFrom = null; S.mb.done = false; if (r) { S.reopen = r.key ? { key: r.key, top: r.top } : null; go(r.from); } else { const l = mcLearn()[0]; if (l) go('c/' + l[0]); } return; }   // 2026-12-08: 아티클 · 카드뉴스 잠금 [로그인하기] = 직접 고른 로그인이라 확인 창 없이 바로 로그인 화면(로그인 유도 §6), 로그인 뒤 보던 글로 돌아옴
  if (e.target.closest('[data-trial]')) { e.preventDefault(); if (!S.auth) { lgGate({ sel: lgSel(e.target.closest('[data-trial]'), 'data-trial') }); return; } S.mb = mbFresh('y'); toast('무료체험을 시작했어요'); if (current[0] === 'c') render(); else if (PK) peekDraw(); return; }
  const ca = e.target.closest('[data-curall]'); if (ca) { const ds = [...ca.closest('.pk-s').querySelectorAll('details')], open = !ds.every(d => d.open); ds.forEach(d => d.open = open); ca.textContent = open ? '전체 접기' : '전체 펼침'; return; }
  if (e.target.closest('[data-pkinc]')) { document.getElementById('pkInc')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
  if (e.target.closest('[data-shcopy]')) { shPop(); try { navigator.clipboard.writeText(location.href).catch(() => {}); } catch (_) {} toast('링크를 복사했어요'); return; }
  if (e.target.closest('[data-shkakao]')) { shPop(); toast('카카오톡 공유 창으로 이어져요'); return; }
  const shb = e.target.closest('[data-share]'); if (shb) { shPop(SHP && SHP.b === shb ? null : shb); return; }
}, true);
/* 2026-12-06(사용자 지정 · 정책서 (완)콘텐츠 상세 §2): 공유 아이콘 = 팝오버 A 메뉴형 — 아이콘 아래 오른쪽 맞춤, 세로 두 줄(링크 복사 · 카카오톡 공유). 링크 복사 = '링크를 복사했어요' 안내. 바깥 클릭 · Esc · 스크롤 · 창 크기 바뀜이면 닫힘. body에 붙여(fixed) 패널 스크롤 영역에 잘리지 않게 */
let SHP = null;
function shPop(b) {
  if (SHP) { SHP.el.remove(); SHP.b.setAttribute('aria-expanded', 'false'); SHP.b.classList.remove('open'); SHP = null; }
  if (!b) return;
  const el = document.createElement('div'); el.className = 'tdd-m shp'; el.setAttribute('role', 'menu');
  el.innerHTML = `<button type="button" class="tdd-i" role="menuitem" data-shcopy><span><i class="shp-ic">${ic('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', 16)}</i>링크 복사</span></button><button type="button" class="tdd-i" role="menuitem" data-shkakao><span><i class="shp-ic shp-kk"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9l-.9 3.3c-.1.3.3.6.6.4l3.9-2.6c.4 0 .8.1 1.2.1 5 0 9-3.1 9-7S17 4 12 4z"/></svg></i>카카오톡 공유</span></button>`;
  document.body.append(el); const r = b.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
  let top = r.bottom + 8; if (top + h > innerHeight - 8) top = Math.max(8, r.top - 8 - h);
  el.style.top = top + 'px'; el.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + 'px';
  b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'true'); b.classList.add('open'); SHP = { el, b };
  el.querySelector('button').focus({ preventScroll: true });
}
document.addEventListener('pointerdown', e => { if (SHP && !e.target.closest('.shp, [data-share]')) shPop(); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && SHP) { const b = SHP.b; shPop(); b.focus(); } });
addEventListener('scroll', e => { if (SHP && !SHP.el.contains(e.target)) shPop(); }, true);
addEventListener('resize', () => { if (SHP) shPop(); });
addEventListener('hashchange', () => { if (SHP) shPop(); });
let IPP = null;   // 열린 ⓘ 팝오버 { el, b }
function ipPop(b, title, items) {   // 정보 팝오버 — 버튼 아래 왼쪽 맞춤(넘치면 안쪽으로), 바깥 클릭 · Esc · 스크롤 · 창 크기 바뀜이면 닫힘
  if (IPP) { IPP.el.remove(); IPP.b.setAttribute('aria-expanded', 'false'); const same = IPP.b === b; IPP = null; if (same || !b) return; }
  if (!b) return;
  const el = document.createElement('div'); el.className = 'ipop'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', title);
  el.innerHTML = `<b>${title}</b><ul>${items.map(t => `<li>${t}</li>`).join('')}</ul>`;
  document.body.append(el); const r = b.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
  let top = r.bottom + 8; if (top + h > innerHeight - 8) top = Math.max(8, r.top - 8 - h);
  el.style.top = top + 'px'; el.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left - 12)) + 'px';
  b.setAttribute('aria-expanded', 'true'); IPP = { el, b };
}
document.addEventListener('click', e => { const b = e.target.closest('[data-skpt]'); if (b) { e.preventDefault(); e.stopPropagation(); ipPop(b, '스킬 포인트', SKPT_TIP()); return; } if (IPP && !e.target.closest('.ipop')) ipPop(); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && IPP) { const b = IPP.b; ipPop(); b.focus(); } });
addEventListener('scroll', e => { if (IPP && !IPP.el.contains(e.target)) ipPop(); }, true);
addEventListener('resize', () => { if (IPP) ipPop(); });
addEventListener('hashchange', () => { if (IPP) ipPop(); });
/* 101차: 정보 패널(스킬 · 커리어) 윗부분 = 갤럭시 오른쪽 패널 윗부분과 같은 모양의 라이트 버전 — 아이콘 상자 56 + 이름 24 + 보조 글 / 하트 · 설명 한 문단 · 큰 숫자 칸 두 개 */
const pkTop = ({ ico, c, name, sub, save, on, lab, desc, stats, extra = '' }) => `<div class="pk-top"><div class="pk-hd"><div class="pk-ico"${c ? ` style="--c:${c}"` : ''}>${ico}</div><div class="pk-nm"><h3 class="pk-t">${esc(name)}</h3><div class="pk-sub">${esc(sub)}</div></div>
    ${save ? `<button class="pk-heart ${on ? 'on' : ''}" data-save="${esc(save)}" aria-pressed="${on}" aria-label="${lab}${on ? '에서 빼기' : '로 담기'}">${I.heart}</button>` : ''}${extra}</div>
    <p class="pk-desc">${esc(desc)}</p><dl class="pk-stats">${stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`;
/* 스킬 정보 패널 포인트 = 정책서대로(「(완) 스킬 상세」 §2 · §4 · §7, 스킬·커리어 메타데이터 §4-2 — 2026-12-05 사용자 지정으로 정책서 기준으로 되돌림).
   비교 기준 = 전체 평균 포인트(그 스킬을 학습해 포인트가 있는(pt>0) 사람들의 평균 — 커리어 평균이 아님, 커리어 평균은 커리어 쪽 갭분석에서만).
   로그인 + 획득(pt>0) = 나의 포인트 · 전체 평균 · 진행바(평균 대비 내 위치, % 없음) · 차이 한 줄 / 관심만 · 아직 포인트 없음 · 비로그인 = 전체 평균만(갭 없음) /
   그 스킬을 학습한 사람이 0명 = '이 스킬을 학습한 사람이 아직 없어요'. 마이커리어 스킬 · 그 외 스킬 구분 없이 같음 */
const skAllAvg = k => hash(k + '·0명') % 41 === 0 ? null : 120 + hash(k + '·전체평균') % 420;
function pkGap(k) {
  const D = S.auth ? msaData('전체') : null, p = D && (D.all.includes(k) || D.etc.includes(k)) ? D.pt(k) : 0, got = p > 0, av = skAllAvg(k), W = v => Math.max(0, Math.min(100, v / 10)).toFixed(1), d = got && av != null ? p - av : 0;
  return `<div class="pk-s pk-gap"><div class="lbl">${got ? '나의 스킬 포인트' : '스킬 포인트'}</div><div class="pk-gb">
    ${got ? `<div class="pk-gr"><span class="pk-gl pk-me">나의 포인트</span><b class="num">${p.toLocaleString()}<small>pt</small></b></div>` : ''}
    ${av == null ? '<p class="pk-gn0">이 스킬을 학습한 사람이 아직 없어요</p>' : `<div class="pk-gr"><span class="pk-gl">전체 평균</span><b class="num">${av.toLocaleString()}<small>pt</small></b></div>
    ${got ? `<div class="pk-gbar" role="img" aria-label="나의 포인트 ${p.toLocaleString()}, 전체 평균 ${av.toLocaleString()}"><i style="width:${W(p)}%"></i><em style="left:${W(av)}%"></em></div>
    <p class="pk-gm">${d > 0 ? `평균보다 <b class="num">${d.toLocaleString()}pt</b> 높아요` : d < 0 ? `평균까지 <b class="num">${(-d).toLocaleString()}pt</b> 남았어요` : '평균과 같아요'}</p>` : ''}`}</div></div>`;
}
/* 정보 패널 머리 핀(관심 스킬) 오른쪽 숨기기 버튼(사용자 지정 2026-12-04 — 터치 기기는 목록 마우스 오버가 없어서, PC도 같이): 로그인 + 마이 스킬(커리어 스킬 · 그 외 스킬)일 때만.
   누르면 마이 스킬 목록 · 스파이더 · 마이 스킬 전체에서 빠짐(마이 스킬 전체 '숨긴 스킬'), 다시 누르면 다시 보임 */
const pkHidMark = k => S.auth && S.skHide && S.skHide.has(k) ? `<span class="pk-heart pk-hidmark" tabindex="0" role="img" aria-label="숨긴 스킬이에요" data-tip="숨긴 스킬이에요">${LG_EYE[0]}</span>` : '';   // 2026-12-05(사용자 지정): 정보 패널은 숨기기 기능 없음 — 숨긴 스킬이면 핀 옆에 눈 꺼짐 아이콘만(오버 = 툴팁, 누름 동작 없음). 숨기기 · 다시 보기는 마이 스킬에서만
const pkHideBtn = k => { if (!S.auth) return ''; const D = msaData('전체'); if (!D.all.includes(k) && !D.etc.includes(k)) return ''; const h = !!(S.skHide && S.skHide.has(k)); return `<button type="button" class="pk-heart pk-hide${h ? ' off' : ''}" data-skhide="${esc(k)}" aria-pressed="${h}" aria-label="${esc(k)} ${h ? '다시 보기' : '숨기기'}" title="${h ? '숨긴 스킬 — 다시 보기' : '마이 스킬에서 숨기기'}">${LG_EYE[h ? 1 : 0]}</button>`; };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-skhide]'); if (!b) return; e.stopPropagation();
  const k = b.dataset.skhide, hid = S.skHide || (S.skHide = new Set()), was = hid.has(k); was ? hid.delete(k) : hid.add(k); if (!hid.size) S.mskHidOpen = false;
  if (PK && PK.sec.isConnected) peekDraw(); renderDash(); if (current[0] === 'myskills') { const y = mainEl.scrollTop; renderMySkills(); mainEl.scrollTop = y; }
  document.querySelector('[data-skhide]')?.focus(); toast(was ? `${k} 스킬을 다시 보여 줘요` : `${k} 스킬을 숨겼어요`);
});
/* 2026-12-08(사용자 지정): 스킬 정보 패널 학습 기록 「이 스킬 이렇게 학습했어요」(정책서 스킬현황 패널과 같은 이름) = 이 스킬 포인트를 쌓은 내 학습(완료한 콘텐츠) 히스토리 — 스킬을 키운 나의 액션.
   로그인 + 이 스킬 포인트가 있을 때만, 머리 통계(스킬 보유자 · 연관 콘텐츠) 바로 아래. 제목 = 내 프로필 사진 + 「이 스킬 이렇게 학습했어요 N개」,
   줄 = 아래 「이 스킬을 키우는 콘텐츠」와 같은 모양(pkMini) — 작은 글자만 「학습 완료 · 완료일」, 최근 순. 「이 스킬을 키우는 콘텐츠」에는 기록에 든 콘텐츠를 빼고 보임.
   예시 데이터 = 그 스킬을 주는 콘텐츠(정보 패널 「학습을 완료하면 이런 스킬을 얻어요」에 그 스킬이 있는 콘텐츠) 중 수강증 있는 과정 먼저 + 이용할 수 있는 콘텐츠
   (유료 단건 과정 · 프리미엄 · 학습 중 빼고, 관련 높은 순), 보유 스킬 3~5개 · 그 외 1~2개. 완료일은 콘텐츠마다 하나(어느 스킬에서 봐도 같음). 기록에 든 콘텐츠는 정보 패널에서 학습 완료(100%)로 보임(lrnP) */
let SKH = null, SKH_IX = null;
const skHistAll = () => {
  const key = `${S.auth}|${S.fresh}|${S.careers.join()}|${[...(S.crNew || [])].join()}`; if (SKH && SKH.key === key) return SKH;
  SKH = { key, m: new Map(), done: new Set() }; if (!S.auth || S.fresh) return SKH;
  if (!SKH_IX) { SKH_IX = new Map(); ALL.forEach(c => info(c.cd).sks.forEach(k => { if (!SKH_IX.has(k)) SKH_IX.set(k, []); SKH_IX.get(k).push(c); })); }
  const D = msaData('전체'), lrn = new Set(mcLearn().map(([x]) => x)), day = 864e5, t0 = Date.UTC(2026, 11, 5);
  const dOf = cd => { const c = CERT_PDF.find(x => x.cd === cd); if (c) return c.to; const d = new Date(t0 - (hash(cd + '·완료') % 150) * day); return `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`; };
  [...D.all, ...D.etc].forEach(k => {
    if (SKH.m.has(k) || !(D.pt(k) > 0)) return;
    const cert = CERT_PDF.filter(x => info(x.cd).sks.includes(k)).map(x => x.cd), n = D.own.has(k) ? 3 + hash(k + '·기록') % 3 : 1 + hash(k + '·기록') % 2;
    const own = (SKH_IX.get(k) || []).map(c => c.cd), ownS = new Set(own), rel = skillContents(k, 40).map(c => c.cd).filter(cd => !own.length || ownS.has(cd));   // 관련 높은 순(「이 스킬을 키우는 콘텐츠」와 같은 순위) 먼저
    const pool = [...new Set([...rel, ...own])].filter(cd => !cert.includes(cd) && !lrn.has(cd) && !pmOf(cd) && !(info(cd).type === '과정' && info(cd).pr.t === 'paid'));
    const L = cert.slice(0, n); for (const cd of pool) { if (L.length >= n) break; if (!L.includes(cd)) L.push(cd); }
    const H = L.map(cd => ({ c: course(cd), d: dOf(cd) })).sort((a, b) => b.d.localeCompare(a.d)); SKH.m.set(k, H); H.forEach(h => SKH.done.add(h.c.cd));
  });
  return SKH;
};
const skHist = k => skHistAll().m.get(k) || [];
function peekSkill(k) {
  const s = skillOf(k); if (!s) return '';
  const hs = skHist(s.k), hsCd = new Set(hs.map(h => h.c.cd)), crs = CAREERS.filter(c => c.pool.includes(s.k)), cs = skillContents(s.k, 3 + hs.length).filter(c => !hsCd.has(c.cd)).slice(0, 3);
  return `${pkTop({ ico: FI(s.g, 34), c: FAM_COLOR[s.g] || '#6B7280', name: s.k, sub: `스킬 · ${s.fam}`, save: 's:' + s.k, on: S.liked.has(s.k), lab: '관심 스킬',
      desc: `${s.k}${josa(s.k, '은', '는')} ${s.fam} 영역의 스킬이에요. 업무에서 쓰면 판단이 빨라지고, 팀과 결과를 맞추기 쉬워져요.`,
      stats: [['스킬 보유자', `${(hash(s.k) % 900 + 120).toLocaleString()}명`], ['연관 콘텐츠', `${countFor(s.k).toLocaleString()}개`]], extra: pkHidMark(s.k) })}
    ${hs.length ? `<div class="pk-s pk-hist"><div class="lbl"><img class="pk-av" src="${AV}" alt=""><span>이 스킬 이렇게 학습했어요</span><small>${hs.length}개</small></div>${hs.map(h => pkMini(h.c, `학습 완료 · ${h.d}`)).join('')}</div>` : ''}
    ${pkGap(s.k)}
    ${crs.length ? `<div class="pk-s"><div class="lbl">이 스킬을 쓰는 커리어</div><div class="chips">${crs.slice(0, 6).map(c => `<button class="pill sm pk-crc" data-peek="careers/${encodeURIComponent(c.k)}">${CI(c.tags[0], 16)}${esc(c.k)}</button>`).join('')}</div></div>` : ''}
    <div class="pk-s"><div class="lbl">이 스킬을 키우는 콘텐츠</div>${cs.map(pkMini).join('')}</div>`;   // 2026-12-06(사용자 지정): 아래 [관심 스킬로 담기] 막대 없앰 — 머리 핀과 같은 동작이 겹침(콘텐츠 패널과 같이 남는 버튼이 없으면 막대째 없음)
}
function peekCareer(k) {
  const c = careerOf(k); if (!c) return '';
  const cs = match([c.k, ...c.pool.slice(0, 4)], 3), mine = S.careers.includes(c.k);
  return `${pkTop({ ico: CIM(34), c: DOMC.career, name: c.k, sub: `커리어 · ${c.fam}`,   // 2026-12-04: 커리어 패널은 머리 오른쪽 핀(즐겨찾기) 없음 — 담기는 아래 [마이커리어로 담기]만(사용자 지정)
      desc: `${c.pool.slice(0, 3).join(', ')} 같은 스킬로 ${c.fam} 업무를 이끄는 커리어예요`,
      stats: [['커리어 보유자', `${(hash(c.k) % 5000 + 800).toLocaleString()}명`], ['필요 스킬', `${c.pool.length}개`]] })}
    <div class="pk-s"><div class="lbl">필요 스킬</div><div class="pk-tags">${c.pool.map(x => skTagBtn(x)).join('')}</div></div>
    <div class="pk-s"><div class="lbl">이 커리어에서 많이 학습하는 콘텐츠</div>${cs.map(pkMini).join('')}</div>
    <div class="pk-act">${mine ? '<button class="btn line" disabled>나의 마이커리어예요</button>' : `<button class="btn ink" data-save="k:${esc(c.k)}">${S.auth && S.careers.length ? '마이커리어로 바꾸기' : '마이커리어로 정하기'}</button>`}</div>`;   // 2026-12-04: 마이커리어는 늘 한 개(사용자 지정) — 담기(최대 3 · 빼기) 대신 정하기 / 바꾸기, 지금 커리어는 빼지 않음
}
/* 47차: 정보 패널의 스킬 목록 — 마이 대시보드 '마이 스킬'과 같은 모양(분야 입체 아이콘 + 이름, 2열, 상자 없음), 글자는 15px로 조금 크게. 누르면 그 스킬 패널로 */
const skLink = (k, tail = '') => { const s = skillOf(k), g = s ? s.g : 'plus'; return `<a class="msk on" title="${esc(k)}" href="#skills/${encodeURIComponent(k)}">${FI(g, 20)}<span>${esc(k)}</span>${tail}</a>`; };   // 48차: 상세 페이지용(누르면 스킬 상세로)
const skTagBtn = (k, pt) => { const s = skillOf(k), g = s ? s.g : 'plus'; return `<button type="button" class="sk-tag" style="--c:${FAM_COLOR[g] || '#6B7280'}" ${s ? `data-peek="skills/${encodeURIComponent(k)}"` : ''}>${FI(g, 14)}${esc(k)}${pt ? `<small>+${pt}pt</small>` : ''}</button>`; };   // 49차: 콘텐츠 정보 패널의 스킬 = 커리어 카드 연관 스킬 태그와 같은 모양(누르면 그 스킬 패널로)
const skTagLink = (k, pt) => { const s = skillOf(k), g = s ? s.g : 'plus'; return `<button type="button" class="sk-tag lg" style="--c:${FAM_COLOR[g] || '#6B7280'}" ${s ? `data-pkey="skills/${encodeURIComponent(k)}"` : ''}>${FI(g, 22)}${esc(k)}${pt ? `<small>+${pt}pt</small>` : ''}</button>`; };   // V5 4차: 누르면 스킬 상세(쓰지 않음) 대신 오른쪽 정보 패널(마이 스킬과 같은 data-pkey)   // 108차: 상세 화면용 — 정보 패널 스킬 태그(skTagBtn)의 큰 버전
const pkSk = (k, tail = '') => { const s = skillOf(k), g = s ? s.g : 'plus'; return `<button type="button" class="msk on" title="${esc(k)}" ${s ? `data-peek="skills/${encodeURIComponent(k)}"` : ''}>${FI(g, 20)}<span>${esc(k)}</span>${tail}</button>`; };
function peekBody(key) {
  const [t, ...r] = key.split('/'), a = decodeURIComponent(r.join('/'));
  return t === 'c' ? peekContent(a) : t === 'skills' ? peekSkill(a) : t === 'careers' ? peekCareer(a) : '';
}
function peekDraw() {
  const { sec, keys, i, key } = PK, pk = sec.querySelector(':scope > .peek');
  pk.innerHTML = `<div class="pk-h">${PK.hist && PK.hist.length ? `<button class="pk-nav pk-back" data-pk="back" title="이전 정보로" aria-label="이전 정보로 돌아가기">${I.left}</button>` : ''}${key.startsWith('c/') && noGx(key.slice(2)) ? '' : `<button class="pk-gx" data-pk="gx" aria-label="갤럭시에서 이 항목을 가운데에 두고 보기">${I.galaxy}<span>스킬갤럭시에서 보기</span></button>`}<span class="sp"></span>${key.startsWith('c/') ? `<button class="pk-nav" data-pk="full" title="상세 페이지로 크게 보기" aria-label="상세 페이지로 크게 보기">${I.expand}</button>` : ''}<button class="pk-nav" data-pk="x" aria-label="닫기">${I.close}</button></div><div class="pk-b">${peekBody(key)}</div>`;
  const act0 = pk.querySelector('.pk-b .pk-act'), act = key.startsWith('c/') ? dtpActIcons(pk.querySelector('.pk-b'), act0) : act0; if (act) { const f = act.cloneNode(true); f.classList.add('pk-foot'); pk.appendChild(f); }   // 주 버튼은 패널 아래에 고정(찜 · 공유는 칩 줄 오른쪽 아이콘 — 2026-12-06)
  pk.scrollTop = 0;
  const pb = pk.querySelector('.pk-b'); if (pb) pb.onscroll = () => pk.classList.toggle('scrolled', pb.scrollTop > 4);
  tagClamp(pk); vsrScroll(pk); if (TTS.on) ttsStop();   // 2026-12-07: 모바일 정보 패널 = 화면 전체(아래로 끌어 닫기 · 끌어 키우기 없음 — pkSwipe 뺌)   // 스킬 · 커리어 태그 3줄 + 더 보기
  sec.querySelectorAll(':is(.card,.pv).on').forEach(c => c.classList.remove('on'));
  const cur = i >= 0 ? sec.querySelector(`.sec-main :is(.card,.pv)[data-go="${CSS.escape(keys[i])}"]`) : null;
  if (sec.id === 'pkDock') { pkOnSync(); const o = document.querySelector('.pk-on:not(.rd-g)'); if (o) o.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  if (cur) { cur.classList.add('on'); const tr = cur.closest('.rail-track'); if (tr) { railFit(tr); tr.parentElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } else cur.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); }   // 레일 안 카드 = 가로는 카드 시작에 바로 맞추고 위아래만 레일 묶음 기준으로 부드럽게(카드의 부드러운 스크롤이 움직이는 중 위치로 가로 목표를 잡아 잘린 카드가 보이던 것)
}
const onHome = () => ['home', 'guest'].includes(current[0]) || ['home', 'guest'].includes((location.hash.slice(1) || 'guest').split('/')[0]);   // 32차: 홈(로그인 전·후)에서는 정보 패널을 쓰지 않음 — 카드는 무조건 상세로
const PK_RZ = ['contents', 'skills', 'careers', 'dashboard', 'myskills', 'mycourses', 'search', 'srskills', 'srcareers', 'c'];   // 2026-12-05: 크게 보기(#c/…)에서 연 패널도(추천 카드 → 정보 패널)   // V5 4차: 통합검색 결과도(사용자 지정 2026-12-04) — 이 손잡이(.pk-rz)를 '리사이즈 핸들'이라 부름
   // 61차: 정보 패널 너비 조절 손잡이가 나오는 목록 — 마이클래스 · 마이 스킬 전체도(V5 정보 패널은 어디서든 같은 방식, 2026-12-04)
/* 마이클래스 · 마이 스킬 전체의 스킬(사용자 지정 2026-12-04) = 목록 화면과 같은 오른쪽 정보 패널. 이 화면들은 카드 목록(.sec)이 아니라서
   body 아래 따로 둔 자리(#pkDock)에 패널을 열고, 동작 · 모양은 콘텐츠 목록과 똑같이 — PC = 오른쪽 둥근 상자가 밀고 들어오고 본문은 그 왼쪽으로 다시 배치
   (마이 스킬 전체 = 목록 칸 수가 줄고, 마이클래스 = 폭이 모자라면 학습 현황이 아래로 내려가는 한 줄 배치) + 너비 조절 손잡이 · 태블릿 = 오른쪽 서랍 · 모바일 = 아래 시트(사용자 지정 2026-12-04 — 덮는 방식 쓰지 않음).
   패널 자리가 화면 밖에 있어 마이클래스를 다시 그려도(커리어 · 보기 바꾸기 등) 패널은 열린 채, 다른 화면으로 가면 닫힘. 고른 스킬 = .pk-on, ‹ › · 방향키 = 화면에 보이는 스킬 순서 */
const pkDock = () => document.getElementById('pkDock') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'pkDock', className: 'pk-dock' }));
const pkKeys = () => [...document.querySelectorAll('[data-pkey]')].filter(x => x.getClientRects().length).map(x => x.dataset.pkey).filter((k, j, a) => a.indexOf(k) === j);
function pkOnSync() {
  const on = PK && PK.sec.id === 'pkDock' ? PK.key : null;
  if (on) { PK.keys = pkKeys(); PK.i = PK.keys.indexOf(on); }
  document.querySelectorAll('[data-pkey]').forEach(x => { x.classList.toggle('pk-on', x.dataset.pkey === on); if (x.classList.contains('card')) x.classList.toggle('on', x.dataset.pkey === on); });   // 카드는 목록 카드의 고른 표시(.on)와 같게
}
function pkOpenKey(k) {
  if (vp() === 'mo' && S.dov) dovSet(false);   // 모바일 서랍 속 마이클래스 = 서랍을 닫고 아래 시트(V5 4차 — 전에는 스킬 상세 화면으로 갔음, 상세는 쓰지 않음)
  const d = pkDock();
  if (PK && PK.sec === d && PK.key === k && d.classList.contains('peeking')) { closePeek(d); return; }   // 같은 스킬 다시 누르면 닫힘(목록 카드와 같음)
  openPeek(d, k);
}
function openPeek(sec, key) {
  if (onHome() && sec.id !== 'pkDock') { go(key); return; }   // 홈 카드 목록은 상세로 — 자리가 따로인 패널(#pkDock: 검색 자동완성 스킬 · 커리어 등)은 홈에서도 패널
  const dock = sec.id === 'pkDock';
  document.querySelectorAll('.sec.peeking').forEach(x => { if (x !== sec) closePeek(x); });
  if (!sec.querySelector(':scope > .sec-main')) {
    const m = document.createElement('div'); m.className = 'sec-main';
    while (sec.firstChild) m.appendChild(sec.firstChild);
    const pk = document.createElement('aside'); pk.className = 'peek'; pk.setAttribute('aria-label', '선택한 항목 정보');
    sec.append(m, pk); sec.classList.add('pk-ready');
    if (dock || PK_RZ.includes(current[0])) {   // 58차: 목록 · 패널 너비 조절 손잡이는 콘텐츠 목록에서만 → 61차: 스킬 · 커리어 목록에도(조절한 너비는 세 목록이 함께 씀, 다른 화면은 기본 너비)
      const rz = document.createElement('div'); rz.className = 'pk-rz'; rz.title = '끌어서 목록·패널 너비 조절'; rz.innerHTML = '<i></i>';
      sec.append(rz); if (S.pkw) { sec.style.setProperty('--pkw', S.pkw + 'px'); document.documentElement.style.setProperty('--pkw', S.pkw + 'px'); } pkResize(sec, rz);
    }
    void sec.offsetWidth;
  }
  if (dock) sec.classList.toggle('no-rz', !PK_RZ.includes(current[0]));   // 패널 자리(#pkDock)는 화면을 옮겨도 남음 — 손잡이는 늘 만들어 두고 PK_RZ 화면에서만 보임(홈 · 콘텐츠 상세의 패널은 손잡이 없음)
  const keys = dock ? pkKeys() : [...sec.querySelectorAll('.sec-main :is(.card,.pv)[data-go]')].map(c => c.dataset.go).filter((k, j, a) => a.indexOf(k) === j);
  PK = { sec, keys, key, i: keys.indexOf(key), hist: [] };   // hist: 패널 안에서 옮겨 다닌 기록(뒤로 가기용) — 목록에서 새로 고르면 비움
  peekDraw(); pkMode(); gxWarmSoon();
  if (!sec.classList.contains('peeking') || !document.body.classList.contains('pk-open')) reflowCards(sec, () => { sec.classList.add('peeking'); document.body.classList.add('pk-open'); }, key); lockSync(); pkFit();   // 91차: 목록 여백(pk-open)도 같은 순간에 바꿔 카드가 한 번에 미끄러지게
}
/* 패널 높이 = 패널 위 끝부터 브라우저 바닥까지(붙기 전에도 바닥에 닿게) */
function pkFit() {
  if (!PK || !PK.sec.isConnected) return;
  const pk = PK.sec.querySelector(':scope > .peek'); if (!pk) return;
  pk.style.height = ''; return;   // 85차: PC도 화면에 고정된 둥근 상자(높이는 CSS) — 태블릿 · 모바일은 시트
  pk.style.height = Math.max(320, innerHeight - pk.getBoundingClientRect().top - 16) + 'px';   // 지금 위치에서 브라우저 바닥 16px 위까지(아래 둥근 모서리가 화면 안에)
}
let pkRaf; const pkFitSoon = () => { cancelAnimationFrame(pkRaf); pkRaf = requestAnimationFrame(() => { pkFit(); requestAnimationFrame(pkFit); }); };
mainEl.addEventListener('scroll', pkFitSoon, { passive: true }); addEventListener('resize', pkFitSoon);
/* 60차: PC에서도 콘텐츠 칸이 좁으면(마이 대시보드 · 아이런을 함께 열어서 등) 정보 패널을 목록 옆이 아니라 화면 위에 덮는다(body.pk-ov).
   기준 = 패널을 옆에 놓았을 때 목록이 카드 2열(440px)을 못 지키면(너비 조절 손잡이의 최소 목록 폭과 같음). 콘텐츠 칸 너비가 바뀔 때마다(대시보드 · 아이런 여닫기 움직임 포함) 다시 잰다 */
function pkMode() {
  const sec = view.querySelector('.sec.pk-ready') || view.querySelector('.sec.list');
  let ov = false;
  // 85차: PC는 늘 오른쪽 고정 상자(목록은 그 왼쪽으로 다시 배치)라 덮는 방식(pk-ov)은 쓰지 않음
  if (ov === document.body.classList.contains('pk-ov')) return;
  document.body.classList.toggle('pk-ov', ov); pkFitSoon();
}
new ResizeObserver(pkMode).observe(view);
/* 목록 ↔ 패널 경계 손잡이: 마우스를 올리면 나타나고, 끌면 패널 너비가 바뀐다(최소 320px, 최대는 목록이 카드 2열(약 440px)을 지킬 만큼·전체의 62%) */
/* 88차: 정보 패널 너비(S.pkw)는 콘텐츠 · 스킬 · 커리어 목록과 갤럭시가 함께 쓰는 하나의 값 — 한쪽에서 넓히면 다른 쪽도 그 너비로. 새로고침하면 기본(380)으로(저장하지 않음) */
function pkResize(sec, rz) {
  let x0 = null, w0 = 0;
  rz.addEventListener('pointerdown', e => { x0 = e.clientX; w0 = sec.querySelector(':scope > .peek').getBoundingClientRect().width; rz.setPointerCapture(e.pointerId); sec.classList.add('rz'); e.preventDefault(); });
  rz.addEventListener('pointermove', e => {
    if (x0 === null) return;
    const W = wide() ? innerWidth - (document.getElementById('lnb') || { offsetWidth: 0 }).offsetWidth : sec.getBoundingClientRect().width, max = wide() ? Math.max(320, Math.min(W * .6, W - 600)) : Math.max(320, Math.min(W * .62, W - 440 - 24));   // 85차 PC: 목록이 카드 두 줄(약 600px)은 지킬 만큼까지
    const w = Math.round(Math.max(320, Math.min(max, w0 + (x0 - e.clientX))));
    sec.style.setProperty('--pkw', w + 'px'); document.documentElement.style.setProperty('--pkw', w + 'px'); S.pkw = w;
  });
  const end = () => { if (x0 === null) return; x0 = null; sec.classList.remove('rz'); };
  rz.addEventListener('pointerup', end); rz.addEventListener('pointercancel', end);
  rz.addEventListener('dblclick', () => { S.pkw = 0; sec.style.removeProperty('--pkw'); document.documentElement.style.removeProperty('--pkw'); });   // 두 번 누르면 기본 너비
}
/* 모바일 아래 시트: 머리(손잡이 줄)를 아래로 끌어 닫기 */
/* 32차: 패널을 열고 닫을 때 목록은 구글 이미지 검색처럼 한 번에 재배치 — 열 수가 바뀌는 중간 단계도, 카드가 날아가는 움직임도 없음.
   대신 누른(보던) 카드가 화면에서 같은 높이에 남도록 스크롤을 맞춰, 재배치가 일어나도 보던 자리를 잃지 않게 */
function reflowCards(sec, change, key) {
  const dock = sec.id === 'pkDock', dashEl = document.getElementById('dash');
  const pick = () => key && (sec.querySelector(`.sec-main :is(.card,.pv)[data-go="${CSS.escape(key)}"]`) || (dock ? document.querySelector(`[data-pkey="${CSS.escape(key)}"]:not(.rd-g)`) : null));
  const a = pick(), y0 = a ? a.getBoundingClientRect().top : null;
  // 91차: 화면에 보이는 카드의 자리를 먼저 재 두고 → 여백 · 칸 수를 한 번에 바꾼 뒤 → 이전 자리에서 새 자리로 미끄러지게(FLIP). 툭툭 끊기며 다시 놓이던 것 없앰
  const vh = innerHeight, cards = wide() ? [...view.querySelectorAll('.card')].filter(c => { if (c.closest('.rail-track')) return false; const r = c.getBoundingClientRect(); return r.width && r.bottom > -40 && r.top < vh + 40; }) : [];   // 가로 레일 카드는 움직임에서 뺌 — 움직이는 중 위치로 브라우저가 자석 정렬을 다시 해 잘린 카드가 보이던 것
  const boxes = wide() && dock ? [...document.querySelectorAll('.msa-it, #dash .fd-main > *, #dash .fd2 > :not(.fd-main)')].filter(c => { const r = c.getBoundingClientRect(); return r.width && r.bottom > -40 && r.top < vh + 40; }) : [];   // 마이 스킬 전체 줄 · 마이클래스 상자 = 자리만 미끄러짐(상자는 크기 늘이기 없이)
  const conts = wide() && dock ? [...view.children, ...(dashEl ? dashEl.children : [])].filter(c => { const r = c.getBoundingClientRect(); return r.width && r.bottom > -40 && r.top < vh + 40; }) : [];   // 2026-12-04: 오른쪽 자리(#pkDock) 패널 = 본문 묶음(#view · 마이클래스 바로 아래 덩어리)째 미끄러짐 — 제목 · 요약 같은 목록 밖 줄이 먼저 툭 옮겨지고 목록만 뒤따라오던 어긋남 막음(#view가 가운데 정렬이든, 안의 .msg가 가운데 정렬이든)
  const first = new Map([...cards, ...boxes, ...conts].map(c => [c, c.getBoundingClientRect()]));
  sec.classList.add('pk-snap'); mainEl.style.transition = 'none'; if (dashEl) dashEl.style.transition = 'none'; change(); fdFit(); void sec.offsetWidth;
  sec.querySelectorAll('.rail-track').forEach(railFit);   // 레일 폭이 바뀐 직후 카드 시작에 맞춤(움직임 계산 전에)
  const b = pick();
  if (b && y0 !== null) { const d = b.getBoundingClientRect().top - y0, sc = dock && document.body.classList.contains('dash-full') ? dashEl : mainEl; if (Math.abs(d) > 1) { if (sc.scrollHeight > sc.clientHeight + 1) sc.scrollTop += d; else window.scrollBy(0, d); } }
  const EZ = 'cubic-bezier(.22,.9,.25,1)', off = new Map(), last = new Map([...cards, ...boxes, ...conts].map(c => [c, c.getBoundingClientRect()]));   // 새 자리는 움직임을 걸기 전에 한꺼번에 잼(묶음에 움직임을 먼저 걸면 안쪽 자리가 그만큼 틀려 보임)
  conts.forEach(c => { const p = first.get(c), q = last.get(c), dx = p.left - q.left, dy = p.top - q.top; if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    off.set(c, [dx, dy]); c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 380, easing: EZ }); });
  const rel = c => { for (const [k, v] of off) if (k.contains(c)) return v; return [0, 0]; };   // 묶음이 이미 옮겨 주는 만큼은 빼고, 안에서 다시 놓이는 만큼만 따로
  cards.forEach(c => { const p = first.get(c), q = last.get(c); if (!q.width) return; const [ox, oy] = rel(c);
    const dx = p.left - q.left - ox, dy = p.top - q.top - oy, sx = p.width / q.width, sy = p.height / q.height;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < .01) return;
    c.animate([{ transformOrigin: '0 0', transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,.9,.25,1)' }); });
  boxes.forEach(c => { const p = first.get(c), q = last.get(c); if (!q.width) return; const [ox, oy] = rel(c), dx = p.left - q.left - ox, dy = p.top - q.top - oy; if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,.9,.25,1)' }); });
  requestAnimationFrame(() => requestAnimationFrame(() => { if (dashEl) dashEl.style.transition = ''; sec.classList.remove('pk-snap'); mainEl.style.transition = ''; }));
}
/* 마이클래스(#dashboard) 두 칸 배치는 실제 폭으로 — 정보 패널이 밀고 들어와 폭이 1100 아래가 되면 학습 현황이 아래로 내려가는 한 줄 배치(1280 아래 화면과 같음) */
function fdFit() { const f = document.querySelector('#dash .fd2'); if (f) f.classList.toggle('one', f.clientWidth < 1100); }
new ResizeObserver(fdFit).observe(document.getElementById('dash'));
function closePeek(sec) {
  if (sec.classList.contains('peeking')) reflowCards(sec, () => { sec.classList.remove('peeking'); document.body.classList.remove('pk-open'); }, PK && PK.sec === sec ? PK.key : null);
  sec.classList.remove('peeking'); document.body.classList.remove('pk-open'); lockSync(); sec.querySelectorAll(':is(.card,.pv).on').forEach(c => c.classList.remove('on'));
  if (PK && PK.sec === sec) PK = null;
  if (sec.id === 'pkDock') pkOnSync();
}
function stepPeek(d) { if (!PK || PK.i < 0) return; const j = PK.i + d; if (j < 0 || j >= PK.keys.length) return; PK.i = j; PK.key = PK.keys[j]; peekDraw(); }
addEventListener('keydown', e => {
  if (!PK || !PK.sec.isConnected || e.target.closest('input,textarea') || document.body.classList.contains('flt-lock')) return;   // 창(모달)이 떠 있으면 뒤 패널은 방향키 · Esc에 반응하지 않음
  if (e.key === 'ArrowDown') { e.preventDefault(); stepPeek(1); }   // 2026-12-09: 정보 패널 넘기기 = ↑/↓만 — ←/→는 다이렉트 네비 이전 · 다음 화면(dnArrow, 네비가 닫혀 있어도)
  else if (e.key === 'ArrowUp') { e.preventDefault(); stepPeek(-1); }
  else if (e.key === 'Escape') closePeek(PK.sec);
});
const savedOn = k => k.startsWith('s:') ? S.liked.has(k.slice(2)) : k.startsWith('k:') ? S.careers.includes(k.slice(2)) : S.saved.has(k);

/* ---------- 라우팅 ---------- */
let current = ['guest', ''];
/* 홈 이벤트 팝업(사용자 지정 2026-12-04 — 받은 이미지 img/popup/hu-renewal-event.webp 1086 × 1448): 홈(로그인 전 · 후)에 들어오면 가운데 모달 팝업.
   이미지(누르면 이벤트 보기) + 아래 줄 [오늘 하루 보지 않기] · [닫기]. 한 번 닫으면 이 방문(새로고침 전)에는 다시 안 뜸, '오늘 하루 보지 않기' = 오늘 날짜를 저장(hu-v5-evpop)해 오늘은 안 뜸.
   Esc · 바깥 누름 = 닫기, 열리면 [닫기]로 포커스 · 닫으면 원래 자리로 */
const EVP_KEY = 'hu-v5-evpop', evpDay = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function evPop(page) {
  if (!['home', 'guest'].includes(page) || S.evSeen || document.querySelector('.evp-ov')) return;
  try { if (localStorage.getItem(EVP_KEY) === evpDay()) return; } catch (e) {}
  S.evSeen = true; setTimeout(() => { if (['home', 'guest'].includes(current[0]) && !document.body.classList.contains('vp-on')) evPopOpen(); }, 400);
}
/* 2026-12-04(사용자 지정): 여러 장 = A형 캐러셀 — 번호(1 / 3)는 이미지 위가 아니라 아래 줄 가운데, 좌우 버튼은 이미지 밖(팝업 양옆 어두운 막 위) 흰 화살표,
   팝업에 마우스를 올리면 버튼 뒤 반투명 검정 원이 나타남. 끌기(스와이프) · ← → 키 · 4초마다 저절로(마우스를 올리거나 직접 넘기면 멈춤). 한 장이면 번호 · 버튼 없음.
   이미지 = 받은 3장(3:4 칸에 맞춰 채움) — 누르면 그 이벤트 보기(페이지가 없어 토스트) */
const EVP_SL = [
  { src: 'img/popup/hu-renewal-event.webp', alt: 'HU 리뉴얼 이벤트 — 방문 인사를 나눠주세요', bg: '#C9D2FB', t: 'HU 리뉴얼 이벤트' },
  { src: 'img/popup/event-joke.jpg', alt: '학습 미션을 마치면 깜짝 선물이 열려요', bg: '#FFFFFF', t: '깜짝 선물 이벤트' },
  { src: 'img/popup/event-offer.webp', alt: '스페셜 오퍼 — 연간 구독 25% 할인', bg: '#E6E2FA', t: '스페셜 오퍼' }];
function evPopOpen() {
  const back = document.activeElement, o = document.createElement('div'), n = EVP_SL.length, multi = n > 1; o.className = 'evp-ov';
  const chev = d => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'}"/></svg>`;
  o.innerHTML = `<div class="evp-wrap">${multi ? `<button type="button" class="evp-ar l" data-evp="-1" aria-label="이전 이벤트">${chev(0)}</button>` : ''}
    <div class="evp" role="dialog" aria-modal="true" aria-label="이벤트 ${n}개" tabindex="-1">
      <div class="evp-vp" aria-roledescription="carousel"><div class="evp-tr">${EVP_SL.map((x, k) => `<button type="button" class="evp-img" data-evgo="${k}" aria-label="${esc(x.t)} 보기 (${k + 1} / ${n})" style="background:${x.bg}"${k ? ' tabindex="-1"' : ''}><img src="${x.src}" alt="${esc(x.alt)}" decoding="async" draggable="false"></button>`).join('')}</div></div>
      <div class="evp-f"><button type="button" data-evday>오늘 하루 보지 않기</button>${multi ? '<span class="evp-n" aria-live="polite"></span>' : ''}<button type="button" data-evx>닫기</button></div></div>
    ${multi ? `<button type="button" class="evp-ar r" data-evp="1" aria-label="다음 이벤트">${chev(1)}</button>` : ''}</div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock'); requestAnimationFrame(() => o.classList.add('on'));
  const tr = o.querySelector('.evp-tr'), vp = o.querySelector('.evp-vp'), num = o.querySelector('.evp-n'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null, hold = false;
  const arm = () => { clearTimeout(timer); if (multi && !hold && !RM) timer = setTimeout(() => go(i + 1), 4000); };
  const go = k => { i = (k + n) % n; tr.style.transform = `translateX(${-i * 100}%)`; if (num) num.innerHTML = `<b>${i + 1}</b> / ${n}`; tr.querySelectorAll('.evp-img').forEach((b, x) => b.tabIndex = x === i ? 0 : -1); arm(); };
  const wrap = o.querySelector('.evp-wrap');
  wrap.addEventListener('mouseenter', () => { hold = true; clearTimeout(timer); }); wrap.addEventListener('mouseleave', () => { hold = false; arm(); });
  o.querySelectorAll('[data-evp]').forEach(b => b.onclick = () => go(i + +b.dataset.evp));
  let x0 = null, dx = 0, moved = false;
  vp.addEventListener('pointerdown', e => { if (!multi) return; x0 = e.clientX; dx = 0; moved = false; tr.classList.add('drag'); vp.setPointerCapture(e.pointerId); });
  vp.addEventListener('pointermove', e => { if (x0 == null) return; dx = e.clientX - x0; if (Math.abs(dx) > 4) moved = true; tr.style.transform = `translateX(calc(${-i * 100}% + ${dx}px))`; });
  const end = () => { if (x0 == null) return; tr.classList.remove('drag'); x0 = null; go(Math.abs(dx) > vp.clientWidth * .18 ? (dx < 0 ? i + 1 : i - 1) : i); };
  vp.addEventListener('pointerup', end); vp.addEventListener('pointercancel', end);
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } else if (multi && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); go(i + (e.key === 'ArrowRight' ? 1 : -1)); } else if (e.key === 'Tab') { const f = [...o.querySelectorAll('button')].filter(b => b.tabIndex !== -1), x = f.indexOf(document.activeElement); if (x < 0) { e.preventDefault(); (e.shiftKey ? f.at(-1) : f[0]).focus(); } else if (e.shiftKey && x === 0) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && x === f.length - 1) { e.preventDefault(); f[0].focus(); } } };
  const close = () => { clearTimeout(timer); o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key, true); if (back && back.isConnected) back.focus(); };
  o.onclick = e => { if (e.target === o || e.target === wrap) close(); };
  o.querySelector('[data-evx]').onclick = close;
  o.querySelector('[data-evday]').onclick = () => { try { localStorage.setItem(EVP_KEY, evpDay()); } catch (e) {} close(); toast('오늘은 이 이벤트를 다시 보여 주지 않을게요'); };
  o.querySelectorAll('[data-evgo]').forEach(b => b.onclick = () => { if (moved) { moved = false; return; } const x = EVP_SL[+b.dataset.evgo]; close(); toast(`${x.t} 페이지는 준비 중이에요`); });
  document.addEventListener('keydown', key, true); o.querySelector('.evp').focus(); go(0);
}
function renderAll() { const [page, arg] = current; if (S.setFrom && page !== 'settings') { if (page === 'noti' && S.setFrom.mc) S.mcFrom = 'noti'; S.setFrom = null; }   /* 설정 「‹ 알림」 · 브라우저 뒤로 가기 모두 */ if (S.mcFrom && S.mcFrom !== page) S.mcFrom = null; if (page !== 'settings' && page !== 'profile') { S.app = false; S.pwFrom = null; }   /* 앱 보안설정(다이렉트 네비) = 설정 · 회원정보 밖으로 나가면 웹 화면으로 */   /* 마이클래스에서 들어온 회원정보 · 설정 = 다른 화면으로 가면 「‹ 마이클래스」 없앰 */ document.body.classList.toggle('gx-page', gxPg(page)); document.body.dataset.page = page; renderChrome(page); if (!document.body.classList.contains('bare')) renderDash(); { const host = !INAPP && S.app && (page === 'settings' || page === 'profile'); document.body.classList.toggle('app-host', host); if (host) appHost(page, arg); else ROUTES[page](arg); }   /* 앱 상태 = 폰 틀 */ mountGalaxy(page === 'home' || page === 'guest' || gxPg(page)); const resumed = page === 'galaxy' && gxResume(); gxIntro(page === 'galaxy' && !S.auth && !S.gxIntroDone && !resumed); gxCold(page === 'galaxy' && !S.auth); gxRzSync(); gxBackBtn(); gxTheme(); ftShow(page); evPop(page); }   // 72차: 이용 안내가 떠 있는 동안에도 오른쪽 '처음 오셨나요?' 패널
/* 2026-12-07(사용자 지정 — 추가 제안): 나의 갤럭시(#mygalaxy) — 마이클래스 프로필 사진의 갤럭시 버튼으로 들어옴.
   화면은 기존 갤럭시 화면(#galaxy) 그대로(전체 다크 · 왼쪽 메뉴까지 다크 · 왼쪽 위 도구 · 범례 · 갤럭시 오른쪽 패널 · 패널 너비 손잡이) — 같은 갤럭시 칸(#gx)을 씀.
   데이터만 다름: 가운데 '나' + 내가 가진 스킬 + 학습한 강의(학습 중 · 학습 완료)를 '나'에서 바로 이어 둠(HU_GX.mine).
   노드를 누르면 펼치거나 옮겨 가지 않고 갤럭시 오른쪽 패널에 그 노드 정보만(패널 목록 · 출발점을 눌러도 내 갤럭시는 그대로).
   패널 왼쪽 위 「보던 화면으로」 = 마이클래스. 왼쪽 메뉴는 마이클래스(프로필)가 고른 상태 */
function mgxData() {
  const D = msaData('전체'), sk = D.all.filter(k => D.own.has(k)), seen = new Set();
  const cs = [...mcData('학습 중', false), ...mcData('학습 완료', false)].map(([cd]) => cd).filter(cd => course(cd) && !seen.has(cd) && seen.add(cd));
  return { sk, cs };
}
function gxPg(p) { return p === 'galaxy' || p === 'mygalaxy'; }   // 갤럭시 화면 모양(전체 다크)을 쓰는 화면(위에서도 쓰므로 함수 선언)
function renderMyGalaxy() { view.innerHTML = ''; }
function mgxApply(f) {
  let d, api; try { d = f.contentDocument; api = f.contentWindow.HU_GX; } catch (e) { return; }
  if (!d || !api || !api.mine) return;
  const near = k => { const r = (Object.entries(GX_NEAR.skill).find(([, v]) => v === k) || [])[0]; return api.find('skill', GX_NEAR.skill[k] || '') || (r ? api.find('skill', r) : null); };
  const { sk, cs } = mgxData(), ids = [];
  sk.forEach(k => { const id = api.find('skill', k) || gxAddNode(api, 'skill', k) || near(k); if (id && !ids.includes(id)) ids.push(id); });
  cs.forEach(cd => { const ex = ALL.find(x => x.cd === cd), nm = ex ? ex.name : course(cd).title, inf = info(cd);
    const like = [...new Set(inf.sks.map(k => api.find('skill', k) || near(k)).filter(Boolean))];
    const id = api.find('content', nm) || (like.length ? api.add('content', nm, like, inf.mins) : null);
    if (id && !ids.includes(id)) ids.push(id); });
  const ok = () => f.isConnected && current[0] === 'mygalaxy' && gxMode === 'mine';
  const run = () => { if (ok()) try { api.mine(ids, () => {}); } catch (e) {} };
  run();
  [500, 1500].forEach(t => setTimeout(() => { if (ok() && d.querySelectorAll('#wNodes .node').length < ids.length + 1) run(); }, t));   // 갤럭시 자체 시작 움직임이 덮었으면 한 번 더
}
/* 64차: 갤럭시 화면(#galaxy) — 홈 맨 위와 같은 스킬 갤럭시(iframe 그대로, 탐색 위치 유지)를 콘텐츠 칸 높이만큼 채움. 아래 추천 목록 없음 */
function renderGalaxyPage() { view.innerHTML = ''; }
/* 66차: 마이 대시보드 화면(#dashboard, 왼쪽 맨 위 프로필) — 마이 대시보드를 콘텐츠 칸까지 크게 펼친 모양(크게 보기와 같은 화면). 다른 메뉴로 가면 원래 대시보드로 돌아감.
   태블릿 · 모바일에는 크게 보기가 없어 마이클래스로 옮기고 대시보드 서랍을 엶 */
function renderDashPage() { view.innerHTML = ''; }   // 67차: 태블릿도 화면으로 · 2026-12-07(사용자 지정): 모바일도 화면으로(전에는 #myclass + 서랍) — 마이클래스는 .dash에 그림(renderDash)
/* V5 2차: 바닥 푸터 — hu.dev.hunet.com 푸터 정보(휴넷 서비스 · 휴넷 패밀리 · 약관 · 고객행복센터 · 회사 정보 · SNS · 인증)를 V5 톤으로.
   콘텐츠 칸(.main) 맨 아래에 붙어 함께 스크롤. 갤럭시 화면 · 로그인 흐름(bare: 로그인 · 온보딩 · 마이커리어 · 준비 중)에는 없음 */
const FT_LOGO = '<svg class="ft-logo-svg" width="62" height="22" viewBox="0 0 69 24" fill="none" aria-hidden="true"><path d="M24.959 17.9387C24.959 19.769 23.3608 21.2059 21.3175 21.2059C19.2741 21.2059 17.7445 19.769 17.7445 17.9387V7.62933H15.0391V18.1439C15.0391 21.4283 17.7959 23.9999 21.3175 23.9999C24.8391 23.9999 27.6473 21.4283 27.6473 18.1439V7.62933H24.959V17.9444V17.9387Z" fill="currentColor"/><path d="M36.3575 6.85952C32.8359 6.85952 30.0791 9.43115 30.0791 12.7155V23.4411H32.7845V12.9208C32.7845 11.0904 34.3541 9.65353 36.3575 9.65353C38.3609 9.65353 39.999 11.0904 39.999 12.9208V23.4411H42.6873V12.7155C42.6873 9.43115 39.9077 6.85952 36.3575 6.85952Z" fill="currentColor"/><path d="M62.8695 1.38581C62.8695 0.621736 62.2645 0.0230197 61.4997 0.0344238C60.7519 0.045828 60.1641 0.684458 60.1641 1.43143V5.06364H62.8695V1.38581Z" fill="currentColor"/><path d="M67.681 20.7783H65.0783C63.6743 20.7783 62.8695 19.8089 62.8695 18.1268V10.0128L62.8581 10.0014H67.7039C68.4344 10.0014 69.0109 9.42549 68.9995 8.68993C68.9881 7.97147 68.3717 7.41267 67.6582 7.41267H60.1698V7.42977H60.1641V18.3435C60.1641 21.4739 61.9448 23.4126 64.8044 23.4126H67.681C68.4116 23.4126 68.9995 22.8253 68.9995 22.0955C68.9995 21.3656 68.4059 20.7783 67.681 20.7783Z" fill="currentColor"/><path d="M6.27842 7.41268H2.70543V1.3685C2.70543 0.58732 2.12325 7.62939e-06 1.35271 7.62939e-06C0.58218 7.62939e-06 0 0.598724 0 1.3685V23.4412H2.70543V10.0128H6.27842C8.32175 10.0128 9.9199 11.4497 9.9199 13.2801V23.4412H12.6082V13.2687C12.6082 9.98431 9.82857 7.41268 6.27842 7.41268Z" fill="currentColor"/><path d="M51.3976 6.86539C47.8759 6.86539 45.1191 9.43702 45.1191 12.7214V18.1384C45.1191 21.4227 47.8988 23.9944 51.4489 23.9944C53.966 23.9944 56.095 22.6772 57.0995 20.7271C57.5104 19.9288 57.0595 18.9538 56.1863 18.7428C55.5813 18.5945 54.9363 18.8625 54.6452 19.4156C54.0687 20.4876 52.8701 21.2118 51.4489 21.2118C49.4056 21.2118 47.8074 19.7748 47.8246 17.9445V16.7927H56.3975H57.7216V12.7271C57.7216 9.44272 54.942 6.87109 51.3918 6.87109L51.3976 6.86539ZM47.8246 12.9153C47.8246 11.0849 49.3942 9.64799 51.3976 9.64799C53.4009 9.64799 55.039 11.0849 55.0219 12.9153V14.2039H47.8246V12.9153Z" fill="currentColor"/></svg>';
const FT_FAMILY = [['행복한성공', 'https://www.happyceo.or.kr'], ['탤런트뱅크', 'https://www.talentbank.co.kr'], ['쉬플리코리아', 'http://shipleywins.co.kr/'], ['휴넷이지런', 'https://hunetezl.co.kr/']];
const FT_SNS = [   // [이름, 주소(없으면 시안 안내), 선 기호]
  ['휴넷 유튜브', 'https://www.youtube.com/user/hunetstory', '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10.2 9.3 4.6 2.7-4.6 2.7z" fill="currentColor"/>'],
  ['휴넷 블로그', 'https://blog.naver.com/hunetstory', '<path d="M4.5 4.5h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-4.6L12 20.4l-2.9-2.9H4.5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z"/><path d="M9 7.8v5.9"/><circle cx="11.1" cy="11.6" r="2.1"/>'],
  ['휴넷 페이스북', 'https://www.facebook.com/hunet', '<path d="M13.6 21v-7.6h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.4 0-4 1.4-4 4.1v2h-2.6v3h2.6V21"/>'],
  ['휴넷 링크드인', '', '<rect x="3" y="3" width="18" height="18" rx="4.5"/><path d="M8 10.6V16.5M8 7.6v.01M11.6 16.5v-5.9M11.6 13.2c0-1.7 1-2.7 2.4-2.7s2.2.9 2.2 2.7v3.3"/>'],
  ['휴넷 인스타그램', 'https://www.instagram.com/hunet_official/', '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><path d="M16.9 7.1v.01"/>'],
  ['휴넷 카카오톡', '', '<path d="M12 4.3c-5 0-9 3.2-9 7.1 0 2.5 1.7 4.7 4.3 6l-.9 3.3 3.9-2.6c.5.1 1.1.1 1.7.1 5 0 9-3.2 9-7.1S17 4.3 12 4.3z"/>']];
const FT_CERT = ['ISMS 정보보호 관리체계 인증', 'ADL SCORM 2004 인증 학습관리시스템', '인적자원개발 우수기관 인증'];
const FT_HIDE = ['galaxy', 'mygalaxy', 'login', 'onboard', 'mycareer', 'pickcareer', 'building'];
const ftLink = (href, body, cls = '') => `<a ${cls ? `class="${cls}" ` : ''}href="${href}" target="_blank" rel="noopener noreferrer">${body}</a>`;
/* 푸터 정책(「(완) 푸터」 §4.1 세 등급): 전체 = 홈(로그인 전 · 후, 1차) · 축약 = 그 밖의 모든 화면(약관 2종 · 회사 정보 · 저작권 한 줄, 넘치면 줄바꿈)
   · 없음 = 로그인 · 가입 · 온보딩(마이커리어 · 갤럭시 만들기 포함)과 갤럭시 전체 화면(FT_HIDE). 회사 정보는 법정 표시 사항이라 축약에도 남김(§4.4 · §8) */
const FT_FULL = ['home', 'guest'];
const FT_MAIL = 'hcenter@hunet.co.kr', FT_HOURS = '평일 09:00~18:00';   // 전자우편주소 = 휴넷 개인정보처리방침의 고객센터 이메일 · 상담 가능 시간 = 정책 §6 값(둘 다 확정 값 받으면 교체, §7.1)
/* 2026-12-06(사용자 지정 · 시안 A 줄 정리형): 축약 푸터 = 위 링크 줄(이용약관 · 개인정보 처리방침 · 찾아오시는 길) + 오른쪽 끝 저작권, 아래 회사 정보는 성격별 세 줄(회사 · 사업자 / 주소 / 고객행복센터 · 이메일 · 상담 시간) */
const ftMini = () => `<div class="ft-a-top"><nav class="ft-sep" aria-label="약관"><a href="javascript:void 0" data-ftx="이용약관">이용약관</a><a href="javascript:void 0" data-ftx="개인정보 처리방침"><b>개인정보 처리방침</b></a><a href="javascript:void 0" data-ftx="찾아오시는 길">찾아오시는 길</a></nav><small>Ⓒ HUNET Corp.</small></div>`
  + `<div class="ft-a-info"><p class="ft-sep"><span>(주)휴넷 대표이사 조영탁</span><span>사업자등록번호 214-86-38356</span><span>통신판매업신고 제 2008-서울 구로-0308호</span></p><p class="ft-sep"><span>(08389) 서울시 구로구 디지털로 26길 5 에이스하이엔드타워 1차 8층</span></p><p class="ft-sep"><span>고객행복센터 1588-6559</span><span>이메일 ${FT_MAIL}</span><span>상담 시간 ${FT_HOURS}</span></p></div>`;
function ftShow(page) {
  const f = document.getElementById('ft'); if (!f) return;
  const on = !FT_HIDE.includes(page); f.hidden = !on; document.body.classList.toggle('has-ft', on);
  if (!on) return;
  const mode = FT_FULL.includes(page) ? 'full' : 'mini'; f.classList.toggle('ft-sm', mode === 'mini');
  if (f.dataset.mode === mode) return;
  f.dataset.mode = mode;
  if (mode === 'mini') f.innerHTML = ftMini();
  else {
    f.innerHTML = `<div class="ft-top"><a class="ft-logo" href="#guest" data-ftlogo aria-label="휴넷">${FT_LOGO}</a>
      <nav class="ft-nav" aria-label="푸터 메뉴">${ftLink('https://hunet.co.kr/', '휴넷 서비스')}<div class="ft-fam"><button type="button" data-ftfam aria-haspopup="true" aria-expanded="false">휴넷 패밀리${I.down}</button><div class="ft-pop" role="menu" hidden>${FT_FAMILY.map(([n, h]) => ftLink(h, `${n}<span>↗</span>`)).join('')}</div></div><a href="javascript:void 0" data-ftx="이용약관">이용약관</a><a href="javascript:void 0" data-ftx="개인정보 처리방침"><b>개인정보 처리방침</b></a></nav>
      ${ftLink('https://www.hunet.co.kr/CustomerCenter/Index', `<span>고객행복센터</span><b>1588-6559</b>${I.right}`, 'ft-cs')}</div>
    <div class="ft-mid"><p class="ft-info"><span>(주)휴넷 대표이사 : 조영탁</span><i></i><span>사업자등록번호 : 214-86-38356</span><i></i><span>통신판매업신고 : 제 2008-서울 구로-0308호<button type="button" data-ftx="사업자정보확인">사업자정보확인</button></span><br><span>(08389) 서울시 구로구 디지털로 26길 5 (구로3동 235-2) 에이스하이엔드타워 1차 8층 (주)휴넷</span><br><span>고객행복센터 : 1588-6559</span><i></i><span>이메일 : ${FT_MAIL}</span><i></i><span>상담 시간 : ${FT_HOURS}<button type="button" data-ftx="찾아오시는 길">찾아오시는 길</button></span></p>
      <ul class="ft-sns">${FT_SNS.map(([n, h, d]) => `<li>${h ? `<a href="${h}" target="_blank" rel="noopener noreferrer" aria-label="${n}" title="${n}">${ic(d)}</a>` : `<button type="button" data-ftx="${n}" aria-label="${n}" title="${n}">${ic(d)}</button>`}</li>`).join('')}</ul></div>
    <div class="ft-bot"><ul class="ft-cert">${FT_CERT.map(t => `<li>${ic('<path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/>', 16)}${t}</li>`).join('')}</ul><small>Ⓒ HUNET Corp.</small></div>`;
  }
  if (!f.dataset.bound) {
    f.dataset.bound = '1';
    f.addEventListener('click', e => {
      const x = e.target.closest('[data-ftx]'); if (x) { e.preventDefault(); toast(`${x.dataset.ftx}은 준비 중이에요`); return; }   // 정책 §4.8 주소가 없는 항목 = 준비 중 알림
      const lg = e.target.closest('[data-ftlogo]'); if (lg) { e.preventDefault(); go(S.auth ? 'home' : 'guest'); mainEl.scrollTop = 0; return; }
      const fb = e.target.closest('[data-ftfam]'); if (fb) { const w = fb.parentElement, open = !w.classList.contains('on'); w.classList.toggle('on', open); w.querySelector('.ft-pop').hidden = !open; fb.setAttribute('aria-expanded', open); }
    });
    document.addEventListener('click', e => { const w = f.querySelector('.ft-fam.on'); if (w && !w.contains(e.target)) { w.classList.remove('on'); w.querySelector('.ft-pop').hidden = true; w.querySelector('[data-ftfam]').setAttribute('aria-expanded', false); } });
  }
}

const ROUTES = { dashboard: renderDashPage, galaxy: renderGalaxyPage, guest: renderGuest, home: renderHome, login: renderLogin, onboard: renderOnboard, mycareer: renderMyCareer, pickcareer: renderPickCareer, building: renderBuilding, contents: renderContents, c: renderContent, skills: renderSkills, careers: renderCareers, premium: renderPremium, search: a => renderSearch(a || 'AI'), srskills: a => renderSrSkills(a || '기획'), srcareers: a => renderSrCareers(a || '기획'), myclass: renderMyclass, noti: renderNoti, profile: renderProfile, order: renderOrder, purchases: renderPurchases, settings: renderSettings, bye: renderBye, myskills: renderMySkills, mycourses: renderMyCourses, mygalaxy: renderMyGalaxy, reviews: a => renderReviews(a) };
/* 55차(추가 제안): 회원정보 — 마이 대시보드 '편집'에서 옴(#profile). 위 = 프로필 사진 바꾸기, 아래 = 개인정보(알림 글처럼 가운데 콘텐츠 칸).
   알림 · 보안 같은 설정은 왼쪽 메뉴 '설정'에 이미 있으니 여기서는 안내만. 값은 시안용 예시(저장하면 이 화면 · 대시보드에 반영) */
I.camera = ic('<path d="M4 8.5h3.2l1.8-2.5h6l1.8 2.5H20V19H4z"/><circle cx="12" cy="13" r="3.4"/>', 16);
/* V5 4차(사용자 지정): 이름 = 실명(증명서에 들어가는 이름)이라 처음엔 미등록 · 닉네임은 위 프로필에서 바꿈(NAME) · 회사 · 부서 칸 없앰 · 미등록 칸은 모두 '등록하기' */
S.me = { name: '', email: 'kim.hunet@example.com', phone: '010-2468-1357', addr: null, pwAt: '2026.09.12' };   // addr = { zip, base, det }
const PF_F = [['name', '이름', '실명을 입력해 주세요'], ['phone', '휴대폰 번호', "'-' 없이 숫자만 입력해 주세요"], ['addr', '주소', '']];
/* 주소 등록(사용자 지정 2026-12-03) = '등록하기' → 주소 검색 창(바깥 우편번호 서비스 자리 — 검색 칸 + tip / 결과) → 고른 기본 주소가 주소 칸으로 → 그 칸에서 상세 주소 입력 → 저장.
   주소 칸 아래 따로 두던 검색 요령 안내는 없앰(검색 창 tip이 같은 역할). 검색은 예시 주소 목록에서 찾음 */
const PF_ADDR = [['08389', '서울 구로구 디지털로26길 5', '서울 구로구 구로동 222-22'], ['08390', '서울 구로구 디지털로 300', '서울 구로구 구로동 1124-1'], ['08381', '서울 구로구 디지털로 288', '서울 구로구 구로동 1126-1'], ['08380', '서울 구로구 디지털로 272', '서울 구로구 구로동 1124-58'],
  ['08294', '서울 구로구 구로동로 123', '서울 구로구 구로동 123-4'], ['06236', '서울 강남구 테헤란로 152', '서울 강남구 역삼동 737'], ['13494', '경기 성남시 분당구 판교역로 235', '경기 성남시 분당구 삼평동 681'], ['48058', '부산 해운대구 센텀중앙로 79', '부산 해운대구 우동 1505']];
const pfNorm = v => v.replace(/[\s,]+/g, '').toLowerCase();
const pfFind = q => { const ts = q.split(/[\s,]+/).map(pfNorm).filter(Boolean); if (pfNorm(q).length < 2) return [];
  return PF_ADDR.filter(r => { const all = pfNorm(r.join(' ')); return all.includes(pfNorm(q)) || ts.every(t => all.includes(t)); }); };
S.pfA = { pick: null, det: '' };   // 주소 칸 편집 중: 고른 기본 주소 { zip, base } + 상세 주소
const secDn = (o = {}) => { S.auth = true; S.app = true; S.pwFrom = null; S.pfSns = !!o.sns; S.pk = o.pk || 'not'; S.pkErr = o.err || ''; S.pkSim = ''; };   // 다이렉트 네비: 앱 보안설정 상태
const pfDn = (tab, ed = null, o = {}) => { S.auth = true; S.app = false; S.pwFrom = null; S.pfTab = tab; S.pfEdit = ed; S.pfSns = o.sns ?? false; S.pw = null; S.pfA = { pick: o.pick || null, det: '' }; S.pfV = o.v ?? null; S.pfPc = o.pc ?? null; };   // 다이렉트 네비(v = 칸에 미리 넣을 값 · pc = 주소 검색 창 검색어)
const PF_NICK_RULE = '한글 · 영문 · 숫자로 2~10자';
const pfErrOn = () => !!document.querySelector('#pfErr:not([hidden])');
/* 휴대폰 번호: 숫자만 받고 '-'는 저절로(010은 3-4-4, 그 밖은 10자리 3-3-4 · 11자리 3-4-4) */
const telDig = v => v.replace(/\D/g, '').slice(0, 11);
const telFmt = d => { const m = d.startsWith('010') || d.length > 10 ? 7 : 6; return d.length <= 3 ? d : d.length <= m ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, m)}-${d.slice(m)}`; };
const telOk = d => /^010\d{8}$/.test(d) || /^01[16789]\d{7,8}$/.test(d);
/* 칸별 형식 확인(사용자 지정 2026-12-03) → [안내, 바로] — 바로 = 쓸 수 없는 글자라 입력하는 동안 바로 보임, 아니면 칸을 벗어나거나 Enter를 누를 때 보임 */
const pfRule = (k, v) => {
  if (k === 'name') { if (/[\p{Extended_Pictographic}\p{Cc}\u200d\ufe0f]/u.test(v)) return ['이름에 사용할 수 없는 문자가 있어요', 1]; if (!v.trim()) return ['이름을 입력해 주세요', 0]; }   // 회원정보 정책서 §5 · §9 · §10(사용자 지정 2026-12-04 — 전에는 한글 · 영문만 · 2자 이상): 1~40자(칸에서 40자 넘게는 안 들어감) · 허용 문자 제한 없음(하이픈 · 아포스트로피 · 마침표 · 악센트 · 한자) · 이모지 · 제어문자 · 줄바꿈만 막음 · 공백만 불가 · 중복 · 금칙어 검사 없음
  if (k === 'phone') { const d = telDig(v); if (!d) return ['휴대폰 번호를 입력해 주세요', 0]; if (!telOk(d)) return ['올바른 휴대폰 번호 형식이 아니에요', 0]; }
  if (k === 'addr' && /[^가-힣A-Za-z0-9\s\-,.#()\/~·]/.test(v)) return ['상세 주소에 사용할 수 없는 문자가 있어요', 1];
  return null;
};
const pfAddrTxt = a => a ? `(${a.zip}) ${a.base}${a.det ? ' ' + a.det : ''}` : '';
const pfAddrDirty = () => { const a = S.me.addr, p = S.pfA.pick, det = S.pfA.det.trim(); return !!p && (!a || a.zip !== p.zip || a.base !== p.base || (a.det || '') !== det); };
const pfShow = (k, v) => !v ? '' : k === 'phone' ? v.replace(/^(\d{3})-?(\d{3,4})-?(\d{4})$/, '$1-****-$3') : k === 'addr' ? pfAddrTxt(v) : v;   // 휴대폰은 가운데를 가림
/* 56차: 회원정보 다시 — 선을 걷어 내고 회색 타일(이름표 위 · 값 아래 · 연필)로, '변경'은 그 타일이 떠오르며 입력칸이 됨. 위에 탭(회원정보 · 멤버십) */
const PF_ACC = [['login', '로그인 방식', '휴넷 통합 계정']];   // 비밀번호는 기본 정보 아이디 줄 [비밀번호 변경]으로 옮김(사용자 지정 2026-12-04)
/* V5 4차(사용자 지정 2026-12-03): 멤버십 — 정책서 「(완)멤버십」 내용 기준, 한 페이지로(서비스 탭 · 단계 팝업 대신 한 화면에 차례로 쌓음).
   현재 플랜 정보(HU 멤버십 카드 — 상태 배지 · 날짜 · 안내 · 버튼) → 결제 수단 → 멤버십 이용내역 → 다른 휴넷 멤버십(휴넷CEO · 리더십저니 = 상태 + 바깥 링크만, 위즈덤스프링은 종료).
   가입(멤버십 고르기 + 주문 확인 + 약관 = 한 화면) · 멤버십 변경 · 정기결제 해지 · 되돌리기 확인은 카드 안에서 펼침. 결제창(결제 대행사)만 따로 뜸 — 카드번호 같은 정보는 받지 않음 */
const MB_P = { m: { nm: '월간', won: 7900, per: '월', cyc: '매월', pay: '월 1회 결제', sh: '월' }, y: { nm: '연간', won: 79000, per: '년', cyc: '매년', pay: '연 1회 결제', sh: '연' } };
const MB_OFF = Math.floor((MB_P.m.won * 12 - MB_P.y.won) * 100 / (MB_P.m.won * 12));   // 연간 할인율 = 월 요금 12번과 견줘 계산(16%)
const MB_TERMS = ['유료서비스 이용약관', '서비스 이용약관', '개인정보 처리방침', '취소·환불 정책'];
const MB_WHY = ['자주 이용 안 함', '가격 부담', '원하는 콘텐츠 부족', '다른 서비스 예정', '기타'];   // 해지 사유 다섯(선택, 하나만)
const PG_CARDS = ['국민카드', '신한카드', '삼성카드', '현대카드', '롯데카드', '하나카드', '우리카드', 'BC카드', 'NH농협카드'];
const mbName = k => `HU ${MB_P[k].nm} 멤버십`;
const mbDot = s => s.replace(/(\d{4})년 (\d{1,2})월 (\d{1,2})일/, (_, y, m, d) => `${y}.${m.padStart(2, '0')}.${d.padStart(2, '0')}`);   // 카드 본문 「2026년 9월 21일」 → 목록 · 토스트 「2026.09.21」
const MB_SCN = {   // 상태별 예시 값(오늘 = 2026년 12월 3일). hist = [멤버십, 이용 기간, 이용중]
  /* hist 넷째 칸(선택) = 결제 건 값 — src 'app'(앱 인앱결제) · pay(결제 수단) · st 'rfing' | 'rfd' · rfi(환불 정보, store = 스토어 환불 통지).
     2026-12-06(사용자 지정 — 구매내역 정책 §2 · §5-1 · §7 멤버십 예시): 연간 구독중 = 잔여 환불 · 7일 지남 · 앱 결제 · 스토어 환불 · 끝난 연간 · 잔여 환불 완료가 한 번씩 */
  y: { st: 'on', plan: 'y', next: '2027년 5월 21일', end: '2027년 5월 20일', hist: [['연간', '2026.05.21 ~ 2027.05.20', 1], ['월간', '2026.04.21 ~ 2026.05.20'], ['월간', '2026.03.21 ~ 2026.04.20', 0, { src: 'app', pay: 'App Store' }],
    ['월간', '2026.02.21 ~ 2026.03.20', 0, { src: 'app', pay: 'App Store', st: 'rfd', rfi: { store: 1, amt: 7900, done: '2026.02.23 10:14' } }], ['연간', '2025.02.21 ~ 2026.02.20'],
    ['연간', '2024.03.04 ~ 2025.03.03', 0, { st: 'rfd', rfi: { req: '2024.09.10', amt: 29652, done: '2024.09.13 14:00' } }]] },
  m: { st: 'on', plan: 'm', next: '2026년 12월 21일', end: '2026년 12월 20일', hist: [['월간', '2026.11.21 ~ 2026.12.20', 1], ['월간', '2026.10.21 ~ 2026.11.20'], ['월간', '2026.09.21 ~ 2026.10.20']] },
  pay: { st: 'pay', plan: 'm', next: '2026년 11월 21일', end: '2026년 12월 21일', tries: '카드 결제 실패 2회 · 다음 결제 시도일 2026.12.05', hist: [['월간', '2026.10.21 ~ 2026.11.20', 1], ['월간', '2026.09.21 ~ 2026.10.20']] },
  exp: { st: 'exp', plan: 'm', end: '2026년 11월 20일', hist: [['월간', '2026.10.21 ~ 2026.11.20'], ['월간', '2026.09.21 ~ 2026.10.20']] },
  none: { st: 'none', plan: 'y', hist: [] },
  trial: { st: 'trial', plan: 'y', end: '2026년 12월 12일', dday: 9, hist: [] },
};
const mbFresh = (k = 'y', o = {}) => Object.assign({ rsv: false, up: false, card: '국민카드 **** 9856', pick: 'y', ag: [false, false, false, false], mkt: false, fail: false, done: false, open: null, ask: null, busy: false, otFail: [], otBusy: null, why: null, opn: '', from: null, prev: null, pg: null }, JSON.parse(JSON.stringify(MB_SCN[k])), JSON.parse(JSON.stringify(o)));
S.mb = mbFresh('none');   // 처음 = 멤버십 아님(사용자 지정 2026-12-03 — 가입 전 · 가입 뒤 두 상황을 보려고). 구독중은 가입하거나 다이렉트 네비 '구독중'
const mbMem = () => ['on', 'pay', 'quit'].includes(S.mb.st);   // 멤버십 혜택을 쓰는 중(구독중 · 결제 확인 필요 · 해지예약)
const HU_APP = '<svg viewBox="0 0 180 180" aria-hidden="true"><rect width="180" height="180" fill="#FF0019"/><path fill="#fff" d="M67.7951 127.506V92.1616C67.7951 91.4885 66.9074 91.2448 66.5654 91.8233L39.2864 127.947C38.6934 128.951 37.6129 129.565 36.4486 129.565H24.5082C23.3694 129.565 22.449 128.641 22.449 127.506V53.7425C22.449 52.6038 23.3731 51.6797 24.5082 51.6797H35.3608C36.5032 51.6797 37.4237 52.6038 37.4237 53.7425V114.183C37.4237 114.911 38.2968 115.282 38.8207 114.776L64.5462 80.4795C65.1684 79.8355 66.027 79.4679 66.922 79.4679H80.7107C81.8494 79.4679 82.7698 80.392 82.7698 81.5272V127.506C82.7698 128.645 81.8457 129.565 80.7107 129.565H69.8579C68.7192 129.565 67.7987 128.641 67.7987 127.506H67.7951Z M80.5577 51.6797H70.0069C68.7854 51.6797 67.795 52.67 67.795 53.8917V64.4424C67.795 65.664 68.7854 66.6544 70.0069 66.6544H80.5577C81.7794 66.6544 82.7696 65.664 82.7696 64.4424V53.8917C82.7696 52.67 81.7794 51.6797 80.5577 51.6797Z M155.559 51.6797H144.735C143.596 51.6797 142.676 52.6038 142.676 53.7389V101.181C142.752 111.411 139.991 123.388 127.476 123.115C114.982 123.373 112.228 111.389 112.304 101.181V53.7389C112.304 52.6001 111.38 51.6797 110.245 51.6797H99.4217C98.283 51.6797 97.3624 52.6038 97.3624 53.7389V101.111C97.2607 117.618 110.864 131.723 127.476 131.625C144.098 131.748 157.731 117.629 157.625 101.111V53.7389C157.625 52.6001 156.701 51.6797 155.566 51.6797H155.559Z"/></svg>';   // HU 앱 아이콘(Figma HU_brand app-icon/red 144:884 — 브랜드 빨강 #FF0019 바탕 + 흰 HU 마크)
const mbBd = (c, t) => `<em class="ms-st ${c}">${t}</em>`;
const mbSpin = t => `<i class="mb-spin" aria-hidden="true"></i>${t}`;
const MB_MINOR = '<p class="mb-minor">만 19세 미만 미성년자의 멤버십 계약은 법정대리인의 동의 없이 체결된 경우 취소될 수 있어요</p>';
const I_CARD = ic('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/>', 20);
/* 약관 — 「필수 약관에 모두 동의합니다」(필수 넷을 한 번에) + 필수 넷 각각 + 선택 마케팅(묶음에 안 들어감 · 처음엔 꺼짐). 이름 오른쪽 > = 전문 보기 */
const mbAgree = () => {
  const M = S.mb, all = M.ag.every(Boolean);
  const it = (k, on, req, n) => `<li><button type="button" class="lg-ai" role="checkbox" aria-checked="${on}" data-mb="ag:${k}">${lgChk(on)}<em class="${req ? 'req' : 'opt'}">${req ? '필수' : '선택'}</em><span>${n}</span></button><button type="button" class="lg-view" data-mb="doc:${k}" aria-label="${n} 보기">${I.right}</button></li>`;
  return `<div class="lg-ag mb-ag"><button type="button" class="lg-all" role="checkbox" aria-checked="${all}" data-mb="ag:all">${lgChk(all)}<b>필수 약관에 모두 동의합니다</b></button>
    <ul>${MB_TERMS.map((n, i) => it(i, M.ag[i], 1, n)).join('')}</ul>${S.set.mkt ? '' : `<ul class="mb-mkt">${it('mkt', M.mkt, 0, '마케팅 정보 수신에 동의합니다')}</ul>`}</div>`;
};
/* 선택 마케팅 동의 = 결제(가입 · 변경)가 끝날 때 반영 + 처리 결과 고지(토스트 + 알림함 카드 — 회원가입 약관과 같은 mktDone, 정보통신망법 §50⑧).
   변경은 '바꿨어요' 토스트가 먼저라 그 뒤에 이어서 띄움 */
const mbMkt = (after = false) => { if (!S.mb.mkt || S.set.mkt) return; S.mb.mkt = false; if (after) setTimeout(() => mktDone(true), 2600); else mktDone(true);
};
/* 가입(카드 안에서 펼침 — 처음엔 [멤버십 가입하기] 버튼만, 사용자 지정 2026-12-03) = 변경 창과 같은 틀: 왼쪽 월간 · 연간 고르기 + 결제 안내(주문 · 결제 수단 · 정기결제), 오른쪽 약관 · 미성년자 고지 · [닫기] [결제하기] → 결제창 */
function mbJoin(trial = false, shut = true) {   // shut = [닫기](미구독은 가입 창이 기본이라 없음)
  const M = S.mb, p = MB_P[M.pick], ok = M.ag.every(Boolean);
  const plan = k => { const q = MB_P[k], on = M.pick === k;
    return `<button type="button" class="mb-plan${on ? ' on' : ''}" role="radio" aria-checked="${on}" data-mb="pick:${k}"><i class="mb-rd" aria-hidden="true"></i>
      <span class="mb-pn">${q.nm} 멤버십<small>${k === 'y' ? `<em>${MB_OFF}% 할인</em> · ` : ''}${q.cyc} 자동 결제</small></span><span class="mb-pp"><b>${won(q.won)}</b> / ${q.per}</span></button>`; };
  return `<div class="mb-pane mb-two" id="mbJoin"><div class="mb-col"><h3 class="mb-h3" id="mbPickT">멤버십 선택</h3>
      <div class="mb-plans" role="radiogroup" aria-labelledby="mbPickT">${plan('m')}${plan('y')}</div>
      <p class="mb-info">신용·체크카드로 정기결제되고, 언제든 해지할 수 있어요</p>
      ${trial ? '<p class="mb-info warn">지금 가입하면 무료체험이 끝나요. 남은 체험 기간은 사라져요.</p>' : ''}</div>
    <div class="mb-col">${M.fail ? '<div class="mb-fail" role="alert"><b>결제에 실패했어요. 다시 시도해 주세요.</b><span>카드 한도가 부족해요. 다른 카드로 결제하거나 카드사에 문의해 주세요.</span></div>' : ''}
      ${mbAgree()}${MB_MINOR}
      <div class="mb-pact">${shut ? '<button type="button" class="btn line sm" data-mb="close">닫기</button>' : ''}<button type="button" class="btn ink sm" data-mb="pay"${ok && !M.busy ? '' : ' disabled'}${M.busy ? ' aria-busy="true"' : ''}>${M.busy ? mbSpin('결제 중이에요') : `${won(p.won)} 결제하기`}</button></div>
      ${ok || M.busy ? '' : '<p class="mb-why r">필수 약관에 동의해야 멤버십을 시작할 수 있어요</p>'}</div></div>`;
}
/* 멤버십 변경(카드 안에서 펼침) — 월간 → 연간: 바로 · 차액 결제 / 연간 → 월간: 연간 만료일에 바뀜 · 지금 결제 없음(변경 예약) */
function mbChg() {
  const M = S.mb, up = M.plan === 'm', q = MB_P[up ? 'y' : 'm'], ok = M.ag.every(Boolean), diff = MB_P.y.won - MB_P.m.won;
  return `<div class="mb-pane mb-two" id="mbPane"><div class="mb-col"><h3 class="mb-ttl">${MB_P[M.plan].nm} 멤버십을 ${q.nm} 멤버십으로 바꿀까요?</h3>
    <dl class="mb-sum"><div><dt>바꿀 멤버십</dt><dd><b>${q.nm} 멤버십 · ${won(q.won)} / ${q.per}</b></dd></div>
      <div><dt>적용 시점</dt><dd><b>${up ? '바로' : `연간 멤버십 만료일(${mbDot(M.end)})`}</b></dd></div>
      <div><dt>지금 낼 금액</dt><dd><b${up ? ' class="mb-amt"' : ''}>${up ? `차액 ${won(diff)}` : '없음'}</b></dd></div></dl>
    <p class="mb-info">${up ? '지금 차액이 결제되고 바로 연간 멤버십으로 바뀌어요.<br>오늘 안에는 변경을 취소하고 월간으로 되돌릴 수 있어요.' : '만료일까지는 연간 혜택이 그대로 유지돼요.<br>만료일에 월 요금이 결제되면서 월간 멤버십으로 바뀌어요.<br>만료일 전까지 예약을 취소할 수 있어요.'}</p></div>
    <div class="mb-col">${mbAgree()}${MB_MINOR}
    <div class="mb-pact"><button type="button" class="btn line sm" data-mb="close">닫기</button><button type="button" class="btn ink sm" data-mb="chg"${ok && !M.busy ? '' : ' disabled'}>${M.busy ? mbSpin('결제 중이에요') : up ? `${won(diff)} 결제하기` : '변경 예약하기'}</button></div>
    ${ok || M.busy ? '' : '<p class="mb-why r">필수 약관에 동의해야 멤버십을 바꿀 수 있어요</p>'}</div></div>`;
}
/* 정기결제 해지 = 따로 페이지(#profile/quit — 사용자 지정 2026-12-03, 전에는 카드 안에서 펼침). 폭은 알림 목록과 같은 .msg, 해지 내용만:
   ← 멤버십 · 제목 · 안내 · 지금 멤버십 · 이용 가능일 · (변경 예약 취소 안내) · 해지 사유(선택, 하나) · 상세 사유(선택 — 2026-12-09 「상세 의견」에서 이름 바꿈, 탈퇴 · 환불과 같게) → [해지 안 함] [해지하기] */
function renderMbQuit() {
  const M = S.mb, p = MB_P[M.plan];
  view.innerHTML = `<article class="msg mbq"><a class="msg-back" href="#profile">${I.left}<span>멤버십</span></a>
    <h1>정기결제를 해지할까요?</h1>
    <p class="mbq-d">해지해도 멤버십 만료일까지 이용할 수 있어요. 학습 내역·스킬 데이터는 그대로 유지돼요.</p>
    <dl class="mb-sum mbq-sum"><div><dt>멤버십</dt><dd><b>${mbName(M.plan)}</b><span>${won(p.won)} / ${p.per}</span></dd></div><div><dt>이용 가능일</dt><dd><b>${M.end}까지</b></dd></div></dl>
    ${M.rsv ? '<p class="mb-info warn mbq-w">해지하면 월간 멤버십 변경 예약도 함께 취소돼요</p>' : ''}
    <div class="mb-fs mbq-fs"><p class="mb-l" id="mbWhyT">해지 사유 <small>선택</small></p><div class="mb-whys" role="radiogroup" aria-labelledby="mbWhyT">${MB_WHY.map((t, i) => `<button type="button" class="mb-ro${M.why === i ? ' on' : ''}" role="radio" aria-checked="${M.why === i}" data-mb="why:${i}"><i class="mb-rd" aria-hidden="true"></i>${t}</button>`).join('')}</div></div>
    <label class="mb-fs mbq-fs"><span class="mb-l">상세 사유 <small>선택</small></span><textarea class="mb-ta" data-mbopn maxlength="500" rows="4" placeholder="서비스를 더 낫게 만드는 데 참고할게요">${esc(M.opn)}</textarea></label>
    <div class="mbq-act"><button type="button" class="btn line" data-mb="close">해지 안 함</button><button type="button" class="btn ink" data-mb="quit">해지하기</button></div></article>`;
}
/* 회원 탈퇴 = 따로 페이지(#profile/leave — 사용자 지정 2026-12-03): 정기결제 해지 페이지(.mbq)와 같은 결. 정책서 「(완)회원탈퇴」 §2 · §4 · §6 단계(2026-12-04 채움):
   ① 들어온 때 차단 사유가 있으면(겹치면 먼저 걸리는 하나만 — 구독중 → 결제 확인 필요 → 환불 진행 중 → 결제 결과 확인 중 → 월간 해지예약 → 연간 해지예약)
      상태별 안내 + [취소] · 다음 행동 버튼만(사유 · 본인 확인 폼 없음)
   ② 미구독 = 탈퇴 전 확인(노란 톤) · 탈퇴 사유(하나, 필수) · 상세 사유(선택, 0/500 — 2026-12-08 「상세 의견」에서 이름 바꿈) · 본인 확인(이메일 계정 = 비밀번호 · 보기 토글, 소셜 전용 = 생략)
      → [탈퇴하기](사유 + 비밀번호를 넣어야 켜짐, 비밀번호가 틀리면 칸 아래 오류) → 최종 확인 모달 [취소] [탈퇴하기](누르면 잠깐 처리 중 · 중복 차단)
   ③ 탈퇴 완료(#bye) = 자동 로그아웃 + 완료 안내 「탈퇴를 마쳤어요」 + [홈으로 가기]
   웹 결제만 다룸(앱 스토어 결제 안내 · 버튼은 앱 화면 몫). [구매내역으로 이동] = 구매내역 화면(#purchases, 연간 해지예약 = 그 연간 결제 건 주문 상세로 바로, 2026-12-06) */
const LV_WHY = ['자주 이용하지 않아서', '원하는 콘텐츠가 없어서', '다른 서비스를 이용할 예정이어서', '개인정보 보호를 위해', '기타'];
const LV_CHK = ['학습이력·진도율, 스킬포인트·스킬 데이터가 삭제돼요', '수강증·오픈배지, 마이클래스 데이터가 삭제돼요', '결제·거래 기록은 관련 법령에 따라 일정 기간 보관돼요'];
const LV_SNS = ['카카오', '네이버', '애플', '구글'];
const lvFresh = (o = {}) => Object.assign({ why: null, opn: '', pw: '', err: '', sns: LV_SNS.includes(lgLast()), hold: '', d7: false }, o);   // sns = 소셜 전용 계정(마지막 로그인 수단으로 봄) · hold = 환불 진행 중(refund) / 결제 결과 확인 중(paying) · d7 = 연간 결제 후 7일 이내
const lvBlock = () => {   // 정책서 §4-1 · §4-5 — 겹치면 위에서부터 먼저 걸리는 하나
  const M = S.mb, L = S.lv || {};
  if (M.st === 'on') return 'sub';
  if (M.st === 'pay') return 'pay';
  if (L.hold === 'refund') return 'refund';
  if (L.hold === 'paying') return 'paying';
  if (M.st === 'quit') return M.plan === 'm' ? 'mq' : L.d7 ? 'yq7' : 'yq';
  return '';
};
const LV_BLK = {   // 정책서 §6 문구 그대로 — [제목(첫 문장), 설명, 다음 행동(ms = 멤버십 구독 관리 · buy = 구매내역 · cs = 고객행복센터)]
  sub: ['구독 중에는 탈퇴할 수 없어요', '멤버십을 해지한 뒤 다시 시도해 주세요', 'ms'],
  pay: ['결제 확인이 필요한 구독이에요', '결제 수단을 확인해 해지하거나, 구독이 만료된 뒤 탈퇴할 수 있어요', 'ms'],
  refund: ['진행 중인 환불이 끝난 뒤 탈퇴할 수 있어요', '', 'buy'],
  paying: ['진행 중인 결제가 확인된 뒤 탈퇴할 수 있어요', '하루가 지나도 계속되면 고객행복센터로 문의해 주세요', 'buy'],
  mq: ['월간 멤버십 이용 중에는 탈퇴할 수 없어요', end => `${end}에 구독 기간이 끝나요. 그 뒤에 탈퇴할 수 있어요.`, 'ms'],
  yq: ['연간 멤버십 이용 중에는 탈퇴할 수 없어요', '남은 기간 환불을 신청하고 환불이 완료되면 멤버십이 끝나 탈퇴할 수 있어요. 환불할 금액이 없으면 멤버십이 끝난 뒤 탈퇴할 수 있어요.', 'buy'],
  yq7: ['연간 멤버십 이용 중에는 탈퇴할 수 없어요', '결제 후 7일 이내라 남은 기간 환불은 고객행복센터로 문의해 주세요. 환불이 완료되면 멤버십이 끝나 탈퇴할 수 있어요.', 'cs'],
};
const LV_GO = {
  ms: '<button type="button" class="btn ink" data-lvms>멤버십 구독 관리로 이동</button>',
  buy: '<button type="button" class="btn ink" data-lvbuy>구매내역으로 이동</button>',
  cs: '<a class="btn ink" href="https://www.hunet.co.kr/CustomerCenter/Index" target="_blank" rel="noopener noreferrer">고객행복센터 문의</a>',
};
function lvSum() {   // 차단 안내 아래 지금 멤버십(구독중 · 결제 확인 필요 · 해지예약일 때)
  const M = S.mb; if (!mbMem()) return '';
  const bd = M.st === 'pay' ? mbBd('pay', '결제 확인 필요') : M.st === 'quit' ? mbBd('blue', '해지예약') : mbBd('on', '구독중');
  const [dt, dd] = M.st === 'on' ? ['다음 결제일', M.next] : [M.st === 'pay' ? '서비스 이용 가능일' : '이용 가능일', M.end + '까지'];
  return `<dl class="mb-sum mbq-sum lvq-sum"><div><dt>멤버십</dt><dd><span class="lvq-ms"><b>${mbName(M.plan)}</b>${bd}</span></dd></div><div><dt>${dt}</dt><dd><b>${dd}</b></dd></div></dl>`;
}
const lvReady = L => L.why !== null && (L.sns || !!L.pw);
function renderLeave() {
  const L = S.lv || (S.lv = lvFresh()), back = `<a class="msg-back" href="#profile">${I.left}<span>회원정보</span></a>`, b = lvBlock();
  if (b) {   // ① 탈퇴 차단
    const [t, d, nx] = LV_BLK[b], dd = typeof d === 'function' ? d(S.mb.end) : d;
    view.innerHTML = `<article class="msg mbq lvq lvq-blk">${back}
      <h1>${t}</h1>${dd ? `<p class="mbq-d">${dd}</p>` : ''}${lvSum()}
      <div class="mbq-act"><a class="btn line" href="#profile">취소</a>${LV_GO[nx]}</div></article>`;
    return;
  }
  const id = L.sns ? '' : `<div class="mb-fs mbq-fs lvq-id"><p class="mb-l" id="lvIdT">본인 확인</p><p class="lvq-idd" id="lvIdD">탈퇴하려면 비밀번호를 한 번 더 입력해 주세요</p>
      <div class="lg-f cur lg-pw lvq-pw${L.err ? ' err' : ''}"><small id="lvPwLab">비밀번호</small><div class="lg-nrow"><input data-lvpw type="password" maxlength="32" autocomplete="current-password" aria-labelledby="lvIdT lvPwLab" aria-describedby="lvIdD lvPwErr" placeholder="비밀번호" value="${esc(L.pw)}"><button type="button" class="lg-eye" data-lveye aria-label="비밀번호 보기" aria-pressed="false">${LG_EYE[0]}</button><button type="button" class="lg-clr" data-lvclr aria-label="비밀번호 지우기"${L.pw ? '' : ' hidden'}>${LG_CLR}</button></div><span class="lg-err" id="lvPwErr" role="alert"${L.err ? '' : ' hidden'}>${L.err}</span></div></div>`;
  view.innerHTML = `<article class="msg mbq lvq">${back}
    <h1>회원 탈퇴할까요?</h1>
    <p class="mbq-d">탈퇴하면 이 계정으로 다시 로그인할 수 없어요</p>
    <section class="lvq-chk" aria-labelledby="lvChkT"><p class="lvq-ct" id="lvChkT">탈퇴 전 아래 내용을 꼭 확인해요</p><ul>${LV_CHK.map(t => `<li>${t}</li>`).join('')}</ul></section>
    <div class="mb-fs mbq-fs"><p class="mb-l" id="lvWhyT">탈퇴 사유</p><div class="mb-whys" role="radiogroup" aria-labelledby="lvWhyT">${LV_WHY.map((t, i) => `<button type="button" class="mb-ro${L.why === i ? ' on' : ''}" role="radio" aria-checked="${L.why === i}" data-lvwhy="${i}"><i class="mb-rd" aria-hidden="true"></i>${t}</button>`).join('')}</div></div>
    <label class="mb-fs mbq-fs"><span class="mb-l">상세 사유 <small>선택</small></span><span class="lvq-ta"><textarea class="mb-ta" data-lvopn maxlength="500" rows="4" placeholder="서비스를 더 낫게 만드는 데 참고할게요" aria-describedby="lvCnt">${esc(L.opn)}</textarea><small class="lvq-cnt" id="lvCnt">${L.opn.length}/500</small></span></label>
    ${id}
    <div class="mbq-act"><a class="btn line" href="#profile">취소</a><button type="button" class="btn ink" data-lvgo${lvReady(L) ? '' : ' disabled'}>탈퇴하기</button></div></article>`;
  if (L.ask) { L.ask = false; requestAnimationFrame(lvConfirm); }   // 다이렉트 네비 '최종 확인' = 그린 뒤 모달까지
}
const lvSync = () => { const g = document.querySelector('[data-lvgo]'); if (g) g.disabled = !lvReady(S.lv); };
function lvPwErr(m) {   // 비밀번호 칸 아래 오류(정책서 §6 「비밀번호가 올바르지 않아요.」) — 다시 입력하면 지움
  S.lv.err = m; const f = document.querySelector('.lvq-pw'), e = document.getElementById('lvPwErr'); if (!f || !e) return;
  f.classList.toggle('err', !!m); e.hidden = !m; e.textContent = m;
}
function lvOut() {   // 탈퇴 확정 = 계정 삭제 · 자동 로그아웃(정책서 §4-6 · §4-8) — 멤버십 · 커리어 등 이 계정 값도 처음으로
  S.lv = null; S.auth = false; S.panel = 'dash'; S.nudged = false; S.careers = []; S.fresh = false; S.later = false; S.joined = false; S.mb = mbFresh('none'); S.bye = true;
  S.gxIntroDone = false; S.gxGoal = null; try { localStorage.removeItem(GX_LAST_K); } catch (e) {}
}
function lvConfirm() {   // 최종 확인 모달(정책서 §2 · §6) — [탈퇴하기]를 누르면 처리 중(중복 차단) → 탈퇴 완료
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt rs-nf lv-x" role="alertdialog" aria-modal="true" aria-labelledby="lvXT" aria-describedby="lvXD">
    <div class="rs-nf-b"><h2 id="lvXT">탈퇴할까요?</h2><p id="lvXD">탈퇴하면 프로필과 그동안 작성한 댓글·후기가 모두 삭제되고, 삭제된 정보는 되돌릴 수 없어요</p></div>
    <footer class="flt-f"><button type="button" class="btn line" data-lvxno>취소</button><button type="button" class="btn ink" data-lvxok>탈퇴하기</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  let busy = false;
  const key = e => { if (e.key === 'Escape' && !busy) close(); };
  const close = () => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); };
  o.onclick = e => { if (e.target === o && !busy) close(); };
  o.querySelector('[data-lvxno]').onclick = () => { if (!busy) { close(); const g = document.querySelector('[data-lvgo]'); if (g) g.focus(); } };
  const ok = o.querySelector('[data-lvxok]');
  ok.onclick = () => {
    if (busy) return; busy = true; ok.disabled = true; ok.setAttribute('aria-busy', 'true'); ok.textContent = '탈퇴하는 중…'; o.querySelector('[data-lvxno]').disabled = true;
    setTimeout(() => { close(); lvOut(); go('bye'); }, 700);
  };
  document.addEventListener('keydown', key); ok.focus();
}
function renderBye() {   // 탈퇴 완료 안내(정책서 §6 「탈퇴를 마쳤어요. 계정과 데이터를 삭제했어요.」 + 단일 버튼 [홈으로 가기], §4-8)
  if (!S.bye) return go('guest');
  S.auth = false;
  view.innerHTML = `<article class="msg mbq lvq lvq-done"><span class="lvq-ic" aria-hidden="true">${ic('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 28)}</span>
    <h1>탈퇴를 마쳤어요</h1><p class="mbq-d">계정과 데이터를 삭제했어요</p>
    <div class="mbq-act"><button type="button" class="btn ink" data-lvhome>홈으로 가기</button></div></article>`;
}
document.addEventListener('input', e => {
  if (e.target.matches('[data-lvopn]')) { S.lv.opn = e.target.value; const c = document.getElementById('lvCnt'); if (c) c.textContent = `${e.target.value.length}/500`; }
  if (e.target.matches('[data-lvpw]')) { S.lv.pw = e.target.value; const c = document.querySelector('[data-lvclr]'); if (c) c.hidden = !e.target.value; if (S.lv.err) lvPwErr(''); lvSync(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-lvpw]')) { const g = document.querySelector('[data-lvgo]'); if (g && !g.disabled) g.click(); } });
document.addEventListener('click', e => {
  const r = e.target.closest('[data-lvwhy]');
  if (r) { S.lv.why = +r.dataset.lvwhy; r.parentElement.querySelectorAll('[data-lvwhy]').forEach(b => { const on = b === r; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); lvSync(); return; }
  const eye = e.target.closest('[data-lveye]');
  if (eye) { const inp = document.querySelector('[data-lvpw]'), show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; eye.innerHTML = LG_EYE[show ? 1 : 0]; eye.setAttribute('aria-pressed', String(show)); eye.setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기'); inp.focus(); return; }
  if (e.target.closest('[data-lvclr]')) { const inp = document.querySelector('[data-lvpw]'); inp.value = ''; S.lv.pw = ''; e.target.closest('[data-lvclr]').hidden = true; lvPwErr(''); lvSync(); inp.focus(); return; }
  if (e.target.closest('[data-lvgo]')) {
    const L = S.lv; if (!lvReady(L)) return;
    if (!L.sns && !lgPwOk(L.pw)) { lvPwErr('비밀번호가 올바르지 않아요'); const i = document.querySelector('[data-lvpw]'); if (i) i.focus(); return; }   // 동작 메모: 로그인과 같이 가입 규칙(영문 · 숫자 8자 이상)에 맞으면 맞는 비밀번호로 봄
    return lvConfirm();
  }
  if (e.target.closest('[data-lvms]')) { S.lv = null; S.pfTab = 'ms'; S.pfEdit = null; return go('profile'); }
  if (e.target.closest('[data-lvbuy]')) { S.lv = null; const y = odMb().find(o => o.cur && o.plan === '연간'); go(y ? 'purchases/' + y.no : 'purchases'); return; }   // 2026-12-06: 구매내역(연간 해지예약 = 그 연간 결제 건 주문 상세로 바로)
  if (e.target.closest('[data-lvhome]')) { S.bye = false; go('guest'); }
});
/* 비밀번호 변경 = 따로 페이지(#profile/pw — 사용자 지정 2026-12-04): 기본 정보 아이디 줄 [비밀번호 변경]으로 들어옴. 회원 탈퇴 · 정기결제 해지 페이지(.mbq)와 같은 틀.
   현재 비밀번호 | 구분선 | 새 비밀번호 → 새 비밀번호 확인 → 규칙 세 줄 체크(기존안 문구: 영문, 숫자를 포함해요 · 8자 이상 32자 이하 · 이전에 사용한 비밀번호와 다르게 — 셋째 줄은 현재 비밀번호와 비교, 공백 불가)
   → [비밀번호 변경](셋을 채우고 규칙 · 일치가 맞아야 켜짐) → 잠깐 처리 중(중복 차단)
   → 현재 비밀번호가 틀리면 그 칸 아래 「비밀번호가 올바르지 않아요.」 / 새 비밀번호가 현재와 같으면 「현재 비밀번호와 같아요. …」
   → 바꾸면 회원정보로 돌아가 토스트 + 알림함 '계정' 카드, 로그인은 그대로. 소셜 전용 계정은 비밀번호가 없어 버튼 대신 안내 한 줄(이 주소로 와도 회원정보로).
   동작 메모(화면에는 안 보임): 로그인 · 탈퇴와 같이 가입 규칙에 맞으면 맞는 현재 비밀번호로 봄 */
const pfSns = () => S.pfSns ?? LV_SNS.includes(lgLast());   // 소셜 전용 계정(마지막 로그인 수단으로 봄 — 회원 탈퇴와 같은 기준)
const pwFresh = (o = {}) => Object.assign({ cur: '', np: '', np2: '', err: {}, busy: false }, o);
const pwReady = P => !!P.cur && lgPwOk(P.np) && P.np === P.np2;
/* 새 비밀번호 조건 = 칸 아래 회색 안내 한 줄 + 틀릴 때만 빨간 오류(2026-12-05 사용자 지정 — 확인 칸 아래 체크 목록 3줄 대신, A안). 오류는 칸을 벗어날 때 처음 보이고, 그 뒤로는 입력할 때마다 다시 판단 */
const PW_HINT = PW_HINT_DIFF;
const pwNpMsg = P => pwRuleMsg(P.np) || (P.np && P.np === P.cur ? PW_SAME : '');
const PW_SAME = '현재 비밀번호와 같아요. 다른 비밀번호로 만들어 주세요.', PW_BAD = '비밀번호가 올바르지 않아요', PW_MIS = '비밀번호가 일치하지 않아요';
function renderPw() {
  const P = S.pw || (S.pw = pwFresh());
  const fld = (k, lab, ac, extra = '') => `<div class="lg-f cur lg-pw pwc-f${P.err[k] ? ' err' : ''}" data-pwf="${k}"><small id="pwLab-${k}">${lab}</small><div class="lg-nrow"><input data-pwc="${k}" type="password" maxlength="32" autocomplete="${ac}" aria-labelledby="pwLab-${k}" aria-describedby="${k === 'np' ? 'pwRule ' : ''}pwErr-${k}" placeholder="${lab}" value="${esc(P[k])}"><button type="button" class="lg-eye" data-pweye aria-label="비밀번호 보기" aria-pressed="false">${LG_EYE[0]}</button><button type="button" class="lg-clr" data-pwclr aria-label="${lab} 지우기"${P[k] ? '' : ' hidden'}>${LG_CLR}</button></div>${extra}<span class="lg-err" id="pwErr-${k}" role="alert"${P.err[k] ? '' : ' hidden'}>${P.err[k] || ''}</span></div>`;
  view.innerHTML = `<article class="msg mbq pwc"><a class="msg-back" href="${S.pwFrom ? '#settings/security' : '#profile'}">${I.left}<span>${S.pwFrom ? '보안설정' : '회원정보'}</span></a>
    <h1>비밀번호 변경</h1>
    <p class="mbq-d"><b>${esc(NAME)}</b> 님, 새 비밀번호를 만들어요.<br>변경 후에는 새 비밀번호로 로그인할 수 있어요.</p>
    <p class="pwc-at">마지막 변경 ${S.me.pwAt}</p>
    <div class="lg-fs">${fld('cur', '현재 비밀번호', 'current-password')}</div>
    <div class="lg-fs pwc-new">${fld('np', '새 비밀번호', 'new-password', `<p class="pwc-hint" id="pwRule">${PW_HINT}</p>`)}${fld('np2', '새 비밀번호 확인', 'new-password')}</div>
    <div class="mbq-act"><a class="btn line" href="#profile">취소</a><button type="button" class="btn ink" data-pwgo${pwReady(P) && !P.busy ? '' : ' disabled'}>비밀번호 변경</button></div></article>`;
}
function pwErr(k, m) {   // 칸 아래 오류 — 다시 입력하면 지움
  S.pw.err[k] = m; const f = document.querySelector(`.pwc-f[data-pwf="${k}"]`), e = document.getElementById('pwErr-' + k); if (!f || !e) return;
  f.classList.toggle('err', !!m); e.hidden = !m; e.textContent = m || '';
}
const pwSync = () => { const g = document.querySelector('[data-pwgo]'); if (g && !S.pw.busy) g.disabled = !pwReady(S.pw); };
const pwMis = (force) => { const P = S.pw, f = document.activeElement && document.activeElement.dataset.pwc === 'np2'; return !!P.np2 && P.np2 !== P.np && (force || P.np2.length >= P.np.length || !f); };   // 확인 칸은 다 친 뒤 · 칸을 벗어난 뒤에만 불일치 알림
document.addEventListener('input', e => {
  const inp = e.target.closest('[data-pwc]'); if (!inp || !S.pw) return;
  const k = inp.dataset.pwc, P = S.pw;
  if (/\s/.test(inp.value)) inp.value = inp.value.replace(/\s/g, '');   // 공백은 쓸 수 없음
  P[k] = inp.value; const c = inp.parentElement.querySelector('[data-pwclr]'); if (c) c.hidden = !inp.value;
  if (k === 'cur' && P.err.cur) pwErr('cur', '');
  if (k === 'np' && P.err.np) pwErr('np', pwNpMsg(P));   // 한 번 오류가 난 뒤에는 입력하며 바로 다시 판단(맞으면 사라짐)
  if (k === 'cur' && P.err.np === PW_SAME) pwErr('np', pwNpMsg(P));
  if (k !== 'cur') pwErr('np2', pwMis() ? PW_MIS : '');
  pwSync();
});
document.addEventListener('focusout', e => { if (e.target.matches?.('[data-pwc="np2"]') && S.pw) pwErr('np2', pwMis(true) ? PW_MIS : ''); if (e.target.matches?.('[data-pwc="np"]') && S.pw) pwErr('np', pwNpMsg(S.pw)); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-pwc]')) { e.preventDefault(); const g = document.querySelector('[data-pwgo]'); if (g && !g.disabled) g.click(); } });
document.addEventListener('click', e => {
  if (!S.pw || !e.target.closest('.pwc')) return;
  const eye = e.target.closest('[data-pweye]');
  if (eye) { const inp = eye.parentElement.querySelector('[data-pwc]'), show = inp.type === 'password', a = inp.selectionStart, b = inp.selectionEnd; inp.type = show ? 'text' : 'password'; eye.innerHTML = LG_EYE[show ? 1 : 0]; eye.setAttribute('aria-pressed', String(show)); eye.setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기'); inp.focus(); try { inp.setSelectionRange(a, b); } catch (x) {} return; }
  const clr = e.target.closest('[data-pwclr]');
  if (clr) { const inp = clr.parentElement.querySelector('[data-pwc]'); inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); return; }
  const g = e.target.closest('[data-pwgo]'); if (!g) return;
  const P = S.pw; if (P.busy || !pwReady(P)) return;
  P.busy = true; g.disabled = true; g.setAttribute('aria-busy', 'true'); g.textContent = '바꾸는 중…';
  setTimeout(() => {
    P.busy = false;
    const bad = !lgPwOk(P.cur) ? ['cur', PW_BAD] : P.np === P.cur ? ['np', PW_SAME] : null;
    if (bad) { P.err[bad[0]] = bad[1]; renderPw(); document.querySelector(`[data-pwc="${bad[0]}"]`)?.focus(); return; }
    const d = new Date(), sec = !!S.pwFrom; S.me.pwAt = ymd(d); S.pw = null; if (sec) S.secFocus = '[data-secpw]'; else S.pfFocus = '.pf-pwb';
    NOTI.unshift({ id: 'pw' + d.getTime(), type: '계정', title: '비밀번호가 변경됐어요', time: '오늘 ' + ymd(d, 1).slice(11), read: false,
      body: [`${ymd(d, 1)}에 ${sec ? '보안설정' : '회원정보'}에서 비밀번호를 바꿨어요.`, '직접 바꾸지 않았다면 고객행복센터로 바로 알려 주세요.'] });
    syncLnbPanel(); syncTopM();
    go(sec ? 'settings/security' : 'profile'); toast('비밀번호를 바꿨어요');
  }, 700);
});
/* 현재 플랜 정보 — 상태별 카드(정책서 §5-1): 미구독 · 구독 만료 · 무료체험 중 · 구독중(변경예약 · 변경 당일) · 결제 확인 필요 · 해지예약 */
function mbCard() {
  const M = S.mb, p = MB_P[M.plan];
  /* 2026-12-09(사용자 지정 · 모든 기기): 상태 칩 = 카드 맨 오른쪽 위(이름 줄 끝, 구독중 + 변경예약은 함께), 멤버십명 · 가격 · 날짜(다음 결제일 · 이용 가능일 · 만료일) = 로고 옆 같은 왼쪽 선에 차례로.
     전에는 칩이 이름 위, 날짜는 PC 오른쪽 크게 · 모바일 카드 왼쪽 끝 — 날짜가 두드러질 필요 없어 PC도 모바일처럼 왼쪽 아래 */
  const top = (bd, nm, sub, dates = '') => `<div class="mb-top"><span class="mb-logo" aria-hidden="true">${HU_APP}</span><div class="mb-nm"><div class="mb-nh"><b>${nm}</b>${bd ? `<span class="mb-bds">${bd}</span>` : ''}</div>${sub ? `<small>${sub}</small>` : ''}${dates}</div></div>`;
  const rows = r => `<dl class="mb-rows">${r.map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const note = (t, btn, cls = '') => `<div class="mb-note ${cls}"><p>${t}</p>${btn ? `<div class="mb-nb">${btn}</div>` : ''}</div>`;
  const ask = (q, no, yes, act) => `<div class="mb-note ask" role="group"><p>${q}</p><div class="mb-nb"><button type="button" class="btn line sm" data-mb="no">${no}</button><button type="button" class="btn ink sm" data-mb="${act}">${yes}</button></div></div>`;
  let h;
  if (M.st === 'none') h = top('', '이용 중인 멤버십이 없어요', `월 ${won(MB_P.m.won)}부터 마이크로러닝을 무제한으로 학습할 수 있어요`) + mbJoin(false, false);   // 미구독 = 가입 창을 펼친 모습이 기본(사용자 지정 2026-12-03 — 버튼만 있으면 어색해서)
  else if (M.st === 'exp') h = top(mbBd('off', '구독 만료'), mbName(M.plan), '', rows([['만료일', M.end]]))
    + (M.open === 'join' ? mbJoin() : note('이용 중인 멤버십이 없어요<small>다시 시작하면 멈춘 곳부터 이어서 볼 수 있어요</small>', '<button type="button" class="btn ink sm" data-mb="open:join">멤버십 다시 시작하기</button>'));
  else if (M.st === 'trial') h = top(mbBd('trial', `무료체험 중<span class="mb-dd">D-${M.dday}</span>`), '무료체험', `${M.end}까지 이용할 수 있어요`)   // D-day = 칩 안(2026-12-09 사용자 지정)
    + (M.open === 'join' ? mbJoin(true) : '<div class="mb-act end"><button type="button" class="btn ink sm" data-mb="open:join">멤버십 가입하기</button></div>');   // [멤버십 가입하기] = 오른쪽 끝
  else {
    const bd = M.st === 'pay' ? mbBd('pay', '결제 확인 필요') : M.st === 'quit' ? mbBd('blue', '해지예약') : mbBd('on', '구독중') + (M.rsv ? mbBd('blue', '변경예약') : '');
    h = top(bd, mbName(M.plan), `${won(p.won)} / ${p.per}`, rows([M.st === 'pay' ? ['서비스 이용 가능일', M.end] : M.st === 'quit' ? ['이용 가능일', M.end] : ['다음 결제일', M.next]]));   // 날짜 = 가격 아래 같은 왼쪽 선(2026-12-09 — 12-04의 PC 오른쪽 큰 날짜에서 옮김)
    if (M.st === 'pay') h += note(`결제가 되지 않았어요. ${M.end}까지 이용할 수 있어요. 결제 수단을 확인해 주세요.<small>${M.tries}</small>`, '<button type="button" class="btn ink sm" data-mb="card">결제 수단 확인</button>', 'warn');
    else if (M.st === 'quit') h += M.ask === 'unquit' ? ask('해지 예약을 취소할까요?', '아니요', '해지 예약 취소', 'unquit') : note('다음 결제일부터 결제되지 않아요<small>이용 가능일까지 혜택은 그대로 유지돼요</small>', '<button type="button" class="btn line sm" data-mb="ask:unquit">해지 예약 취소</button>');
    else if (M.rsv) h += note('연간 멤버십 만료일에 월간 멤버십으로 바뀌어요', '<button type="button" class="btn line sm" data-mb="unrsv">예약 취소</button>');
    else if (M.up) h += M.ask === 'undo' ? ask('변경을 취소하고 월간으로 되돌릴까요?<small>결제한 차액은 환불돼요</small>', '아니요', '월간으로 되돌리기', 'undo') : note('오늘 안에는 변경을 취소하고 월간으로 되돌릴 수 있어요', '<button type="button" class="btn line sm" data-mb="ask:undo">변경 취소</button>');
    if (M.st !== 'quit') h += M.open === 'chg' ? mbChg()
      : `<div class="mb-act">${M.st === 'on' && !M.rsv && !M.up ? '<button type="button" class="btn line sm" data-mb="open:chg">멤버십 변경</button>' : ''}<button type="button" class="pf-txt mb-quit" data-mb="open:quit">정기결제 해지</button></div>`;
  }
  /* 2026-12-09(사용자 지정 — 모바일 · 태블릿 세로): 현재 플랜 정보만 단독 상자 — 지금 플랜(.mb-cur)과 그 아래 펼친 가입 · 변경 창(.mb-pane, 늘 맨 끝)을 나눠 담음.
     PC · 태블릿 가로는 .mb-cur = display:contents라 모양 그대로 */
  const i = h.indexOf('<div class="mb-pane');
  return `<div class="mb-card${i < 0 ? '' : ' has-pane'}"><div class="mb-cur">${i < 0 ? h : h.slice(0, i)}</div>${i < 0 ? '' : h.slice(i)}</div>`;
}
/* 결제 수단 — 구독중 · 변경예약 · 결제 확인 필요 · 해지예약에서만. [변경] = 바로 결제창(카드 등록). 해지예약은 [변경] 없음, 결제 확인 필요는 [삭제]도 */
function mbPm() {
  const M = S.mb; if (!['on', 'pay', 'quit'].includes(M.st)) return '';
  const btn = M.st === 'quit' || M.ask === 'del' ? '' : `<div class="mb-nb"><button type="button" class="btn line sm" data-mb="card">${M.card ? '변경' : '카드 등록'}</button>${M.st === 'pay' && M.card ? '<button type="button" class="btn line sm" data-mb="ask:del">삭제</button>' : ''}</div>`;
  return `<h2 class="pf-sub">결제 수단</h2><div class="mb-pm"><div class="mb-pmr"><i class="mb-pmi">${I_CARD}</i><div class="mb-pmt"><b>${M.card || '등록된 카드가 없어요'}</b><small>${M.st === 'quit' ? '해지 예약을 취소하면 바꿀 수 있어요' : M.card ? '신용·체크카드 정기결제' : '카드를 등록하면 바로 다시 결제해요'}</small></div>${btn}</div>
    ${M.ask === 'del' ? '<div class="mb-note ask"><p>카드 정보를 삭제할까요?</p><div class="mb-nb"><button type="button" class="btn line sm" data-mb="no">삭제 안 함</button><button type="button" class="btn ink sm" data-mb="del">삭제하기</button></div></div>' : ''}</div>`;
}
/* 멤버십 이용내역 — 결제 한 건이 한 줄(멤버십 · 이용 기간 · 결제내역 보기). 미구독 · 무료체험은 이력이 없어 숨김 */
const mbHist = () => !S.mb.hist.length ? '' : `<h2 class="pf-sub">멤버십 이용내역</h2><ul class="mb-hist">${S.mb.hist.map(([nm, per, cur], i) => `<li><span class="mb-hn"><b>HU 멤버십 ${nm}</b>${cur ? '<em class="mb-use">이용중</em>' : ''}</span><span class="mb-hp">${per}</span><button type="button" class="pf-txt" data-mb="buy:${i}" aria-haspopup="dialog">결제내역 보기</button></li>`).join('')}</ul>`;
/* 다른 휴넷 멤버십(정책서 §9) — 상태 + 바깥 링크만. 구독중 = 멤버십명 · 이용 중인 혜택 · 바로가기 · 관리 안내 / 미구독 = 한 줄 소개 · 혜택 · 알아보기(서비스 소개) */
const MB_OT = [
  { k: 'ceo', nm: '휴넷CEO', st: 'off', cp: '국내 최고 경영자 씽크탱크, 휴넷CEO', url: 'https://ceo.hunet.co.kr/membership/intro',
    ben: ['프리미엄 아티클·인사이트 영상 매일 업데이트', 'CEO 칼럼·경영 필독서 리뷰·위클리 브리프', '필독서 정기배송 및 먼슬리 조찬 포럼(Premium)'] },
  { k: 'lj', nm: '리더십저니', st: 'on', plan: '리더십저니 연간 멤버십', cp: '리더의 성장을 위한 맞춤형 솔루션, 리더십저니', url: 'https://leadership.hunet.co.kr/journey/intro',
    ben: ['데일리 리더십 팁·트렌드와 리더 전용 커뮤니티', '전문 코치진의 개인·그룹 맞춤형 온라인 코칭', '리더 필독서 정기 배송'] },
];
const mbOt = o => S.mb.otFail.includes(o.k) ? mbOtErr(o) : `<article class="mb-ot hp-${o.k}"><header class="mb-oh"><span class="hp-logo">${HUNET_MARK}</span><b>${o.nm}</b>${o.st === 'on' ? mbBd('on', '구독중') : mbBd('off', '미구독')}</header>
  <p class="mb-ocp">${o.st === 'on' ? o.plan : o.cp}</p>${o.st === 'on' ? '<p class="mb-ol">이용 중인 혜택</p>' : ''}
  <ul class="mb-oben">${o.ben.map(t => `<li>${t}</li>`).join('')}</ul>
  <div class="mb-ofo">${o.st === 'on' ? `<small>가입·변경·해지는 ${o.nm}에서 관리해요</small>` : ''}<a class="btn line sm" href="${o.url}" target="_blank" rel="noopener">${o.nm} ${o.st === 'on' ? '바로가기' : '알아보기'}${I.out}</a></div></article>`;   // 버튼은 두 카드 모두 맨 아래(관리 안내는 버튼 위)
/* 다른 휴넷 멤버십 상태 조회 실패(정책서 §9 · §12 로딩 · 조회 실패) — 그 카드에만 「상태를 불러오지 못했어요」 + [다시 시도], 다른 카드는 그대로. 다시 시도 = 불러오는 동안 버튼 잠금 → 성공하면 원래 카드 */
const mbOtErr = o => { const busy = S.mb.otBusy === o.k;
  return `<article class="mb-ot hp-${o.k} err"><header class="mb-oh"><span class="hp-logo">${HUNET_MARK}</span><b>${o.nm}</b></header>
  <div class="mb-oerr" role="status"><p>상태를 불러오지 못했어요</p><button type="button" class="btn line sm" data-mb="otry:${o.k}"${busy ? ' disabled aria-busy="true"' : ''}>${busy ? mbSpin('불러오는 중이에요') : '다시 시도'}</button></div></article>`; };
/* 가입 완료(정책서 ③) — 같은 페이지 맨 위에 띄움: 완료 문구 · 멤버십 정보 · 추천 콘텐츠 1~3개(대표 커리어 → 인기 콘텐츠로 채움) · 콘텐츠 더 둘러보기 (+ 온보딩 안 한 회원은 프로필 완성하기) */
function mbDone() {   // 모양 = 홈 개인 커리어 큐레이션 상자(forme · fm-box · fm-h · 강의 카드 card()) — 사용자 지정 2026-12-03
  const M = S.mb, used = new Set();
  const mem = c => info(c.cd).pr.t === 'mem';   // 정책서 ③: 멤버십으로 볼 수 있는 콘텐츠만(무료 · 단건 결제 콘텐츠는 넣지 않음)
  const rc = [...(S.careers[0] ? match([S.careers[0]], 40, used).filter(mem) : []), ...match(['커뮤니케이션', '엑셀', '리더십'], 40, used).filter(mem)].slice(0, 3);
  return `<section class="mb-done forme" aria-labelledby="mbDoneT"><div class="fm-box"><div class="sec-h"><div class="fm-h"><img class="fm-av" src="${AV}" alt="${NAME} 프로필"><div><h2 id="mbDoneT"><b>${mbName(M.plan)}</b>을 시작했어요</h2><p>멤버십 기간 동안 콘텐츠를 무제한으로 학습해 보세요</p></div></div>
    <div class="sec-r"><button type="button" class="flt-x" data-mb="done" aria-label="닫기">${I.x}</button></div></div>
    ${rc.length ? `<div class="mb-rc">${rc.map(c => card(c)).join('')}</div>` : ''}
    <div class="mb-dact">${homeLater() ? '<p>맞춤형 콘텐츠와 스킬을 보고 싶다면? <a class="pf-txt" href="#mycareer">프로필 완성하기</a></p>' : ''}<a class="btn ink sm" href="#contents">콘텐츠 더 둘러보기</a>${S.mbFrom || (S.auth && !S.fresh && mcLearn().length) ? '<button type="button" class="btn line sm" data-mbback>이어서 학습하기</button>' : ''}</div></div></section>`;   /* 2026-12-08(사용자 지정 · 검토 댓글 「가입 완료 후 이전에 보던 콘텐츠로 돌아가는 링크」): [콘텐츠 더 둘러보기] 옆 [이어서 학습하기]
     = 콘텐츠(정보 패널 · 크게 보기)에서 가입하러 왔으면 그 콘텐츠로 돌아감(패널은 다시 열림, S.mbFrom), 아니면 가장 최근 학습 중인 콘텐츠(크게 보기), 둘 다 없으면 버튼 없음 */
}
const MB_OT_ON = false;   // '다른 휴넷 멤버십'(휴넷CEO · 리더십저니) 구역 — 사용자 지정 2026-12-03: 우선 숨김, 다시 보여 달라고 할 때 true로(코드 · 조회 실패 상태는 그대로 둠)
const mbPage = () => `<div class="mb">${S.mb.done ? mbDone() : ''}<h2 class="pf-sub">현재 플랜 정보</h2>${mbCard()}${mbPm()}${mbHist()}
  ${MB_OT_ON ? `<h2 class="pf-sub">다른 휴넷 멤버십</h2><div class="mb-svc">${MB_OT.map(mbOt).join('')}</div>` : ''}</div>`;
/* 다시 그리기 — 이미 열려 있던 판(가입 · 변경 창, 카드 안 확인, 가입 완료)은 등장 효과(pfLift)를 다시 틀지 않음: 멤버십 고르기 · 약관 체크 때마다 판이 튀던 현상 */
const MB_ANI = '#view .mb-pane, #view .mb-note.ask, #view .mb-done', mbAk = el => el.id || el.className;
const mbRe = sel => { const y = scrollY, my = mainEl.scrollTop, had = new Set([...document.querySelectorAll(MB_ANI)].map(mbAk));
  renderProfile(current[1]); mainEl.scrollTop = my; scrollTo(0, y);
  document.querySelectorAll(MB_ANI).forEach(el => { if (had.has(mbAk(el))) el.getAnimations().forEach(a => a.finish()); });
  const el = sel && document.querySelector('#view ' + sel); if (el) el.focus({ preventScroll: true }); };
/* 결제창(결제 대행사 창 자리) — 가입 결제 · 카드 등록 · 카드 등록 뒤 바로 재결제(결제 확인 필요). 카드사만 고르고, 카드 정보는 받지 않음. 바깥 클릭 · Esc로 닫히지 않음 — [취소]는 상태 그대로 돌아감 */
function mbPG(mode) {
  const M = S.mb, join = mode === 'join', p = MB_P[M.pick];
  document.querySelectorAll('.pg-ov').forEach(x => x.remove());
  const o = document.createElement('div'); o.className = 'flt-ov pg-ov';
  const sum = join ? `<div><dt>상품명</dt><dd>${mbName(M.pick)}</dd></div><div><dt>결제 방식</dt><dd>정기결제 · ${p.cyc}</dd></div><div class="pg-tot"><dt>결제 금액</dt><dd>${won(p.won)}</dd></div>`
    : `<div><dt>사용처</dt><dd>HU 멤버십 정기결제</dd></div><div><dt>${mode === 'retry' ? '등록한 뒤' : '결제'}</dt><dd>${mode === 'retry' ? `바로 다시 결제(${won(MB_P[M.plan].won)})` : '지금 결제되지 않아요'}</dd></div>`;
  o.innerHTML = `<div class="flt pg" role="dialog" aria-modal="true" aria-labelledby="pgT"><div class="pg-h"><b id="pgT">${join ? '카드 결제' : '카드 등록'}</b><span>신용·체크카드</span></div>
    <div class="pg-b"><dl class="pg-sum">${sum}</dl><p class="pg-l" id="pgCT">카드사 선택</p>
      <div class="pg-cards" role="radiogroup" aria-labelledby="pgCT">${PG_CARDS.map((n, i) => `<button type="button" role="radio" aria-checked="${!i}" class="${i ? '' : 'on'}" data-pgc>${n}</button>`).join('')}</div>
      <p class="pg-note">카드사 인증을 마치면 ${join ? '결제가' : '등록이'} 끝나요</p></div>
    <footer class="flt-f"><button type="button" class="btn line" data-pgx>취소</button><button type="button" class="btn ink" data-pgok>${join ? `${won(p.won)} 결제하기` : '카드 등록하기'}</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock'); M.pg = mode;
  const key = e => { if (e.key !== 'Tab') return; const f = [...o.querySelectorAll('button:not([disabled])')], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } };
  const close = () => { M.pg = null; o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); };
  o.querySelector('.pg-cards').onclick = e => { const b = e.target.closest('[data-pgc]'); if (!b) return; o.querySelectorAll('[data-pgc]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); };
  o.querySelector('[data-pgx]').onclick = () => { close(); M.busy = false; mbRe(join ? '[data-mb="pay"]' : '[data-mb="card"]'); };
  o.querySelector('[data-pgok]').onclick = e => { const b = e.currentTarget, cn = o.querySelector('[data-pgc].on').textContent; b.disabled = true; o.querySelector('[data-pgx]').disabled = true; b.innerHTML = mbSpin(join || mode === 'retry' ? '결제 중이에요' : '등록 중이에요');
    setTimeout(() => { close(); mbPGDone(mode, cn); }, 900); };
  document.addEventListener('keydown', key);
  requestAnimationFrame(() => o.querySelector('[data-pgok]').focus());
}
function mbPGDone(mode, cn) {
  const M = S.mb, card = `${cn} **** ${mode === 'join' ? '7310' : '4021'}`, past = M.hist.map(([n, p]) => [n, p]);
  M.busy = false;
  if (mode === 'join') {   // 결제 성공 = 구독중(무료체험은 이때 끝남) + 맨 위 가입 완료
    const y = M.pick === 'y';
    Object.assign(M, { st: 'on', plan: M.pick, rsv: false, up: false, card, fail: false, done: true, open: null, ask: null, since: '2026년 12월 3일', next: y ? '2027년 12월 3일' : '2027년 1월 3일', end: y ? '2027년 12월 2일' : '2027년 1월 2일',
      hist: [[MB_P[M.pick].nm, y ? '2026.12.03 ~ 2027.12.02' : '2026.12.03 ~ 2027.01.02', 1], ...past] });
    renderProfile(); renderDash(); document.querySelector('#view .mb-done .flt-x')?.focus({ preventScroll: true }); mainEl.scrollTop = 0; scrollTo(0, 0); mbMkt();
  } else if (mode === 'retry') {   // 결제 확인 필요에서 카드 등록 → 바로 재결제 성공 → 구독중(갱신일은 원래 날짜 기준)
    Object.assign(M, { st: 'on', card, ask: null, tries: null, next: '2026년 12월 21일', end: '2026년 12월 20일', hist: [['월간', '2026.11.21 ~ 2026.12.20', 1], ...past] });
    mbRe('[data-mb="card"]'); toast('결제가 완료됐어요. 멤버십이 그대로 이어져요.');
  } else { M.card = card; mbRe('[data-mb="card"]'); toast(`결제 수단을 변경했어요. 다음 결제일(${mbDot(M.next)})부터 새 카드로 결제돼요.`); }
}
/* 약관 전문 보기 — 로그인 약관 보기 창과 같은 틀. [동의하기] = 그 항목 체크 */
const MB_DOC = [
  lgP('이 약관은 주식회사 휴넷(이하 "회사")이 제공하는 HU 멤버십 등 유료서비스의 이용 조건과 절차를 정합니다.')
    + lgA('제1조 정기결제', lgP('멤버십은 회원이 고른 주기(월간 · 연간)마다 같은 금액이 등록한 카드로 자동 결제됩니다. 결제일은 처음 결제한 날과 같은 날짜이며, 그 날짜가 없는 달은 그달 말일에 결제됩니다.'))
    + lgA('제2조 해지', lgP('회원은 언제든지 정기결제를 해지할 수 있습니다. 해지하면 다음 결제일부터 결제되지 않으며, 이미 결제한 기간이 끝날 때까지 멤버십을 이용할 수 있습니다.'))
    + lgA('제3조 멤버십 변경', lgP('월간 멤버십을 연간 멤버십으로 바꾸면 바로 적용되고 차액이 결제됩니다. 연간 멤버십을 월간 멤버십으로 바꾸면 연간 멤버십 만료일에 적용됩니다.'))
    + lgA('제4조 청약철회 및 환불', lgP('청약철회와 환불은 취소·환불 정책을 따릅니다.')),
  null,   // 서비스 이용약관 = 가입 때 동의한 이용약관(LG_DOC)
  lgP('회사는 멤버십 결제와 정기결제를 위해 아래 정보를 처리합니다.')
    + lgA('1. 처리하는 정보', lgP('카드사 이름, 카드번호 마지막 네 자리, 결제 승인 번호, 결제 일시와 금액. 카드번호 전체 · 유효기간 · CVC는 결제 대행사만 처리하며 회사에 저장되지 않습니다.'))
    + lgA('2. 보유 기간', lgP('전자상거래 등에서의 소비자보호에 관한 법률에 따라 대금 결제와 재화 등의 공급에 관한 기록은 5년간 보관합니다.')),
  lgP('멤버십 결제의 취소와 환불 기준입니다.')
    + lgA('1. 결제 취소', lgP('결제 후 7일 이내이고 멤버십 콘텐츠를 이용하지 않았다면 결제를 취소하고 전액 환불받을 수 있습니다.'))
    + lgA('2. 이용 후 환불', lgP('콘텐츠를 이용한 뒤에는 이용한 기간을 공제한 금액을 환불합니다. 연간 멤버십은 이용한 기간을 월간 정상가로 계산해 공제합니다.'))
    + lgA('3. 환불 방법', lgP('결제한 카드로 취소 처리하며, 카드사에 따라 영업일 기준 3~7일이 걸릴 수 있습니다.')),
];
function mbDoc(k) {
  const M = S.mb, mkt = k === 'mkt', i = +k, n = mkt ? '마케팅 정보 수신 동의' : MB_TERMS[i];
  const body = mkt ? LG_DOC['마케팅 정보 수신 동의(이메일 · 문자)'] : MB_DOC[i] || LG_DOC['휴넷 유니버시티 이용약관'];
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt lg-doc" role="dialog" aria-modal="true" aria-labelledby="mbDocT">
    <header class="flt-h"><b id="mbDocT">${n}</b><button type="button" class="flt-x" data-dclose aria-label="닫기">${I.x}</button></header>
    <div class="flt-b lg-doc-b" tabindex="0"><p class="lg-doc-meta"><em class="${mkt ? 'opt' : 'req'}">${mkt ? '선택' : '필수'}</em><span>시행일 ${LG_DOC_DATE}</span></p>${body}</div>
    <footer class="flt-f"><button type="button" class="btn ink" data-dok>${(mkt ? M.mkt : M.ag[i]) ? '확인' : '동의하기'}</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') return close(false); if (e.key !== 'Tab') return; const f = [...o.querySelectorAll('button, [tabindex="0"]')], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } };
  const close = ok => { if (ok) { if (mkt) M.mkt = true; else M.ag[i] = true; } o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); mbRe(`[data-mb="doc:${k}"]`); };
  o.onclick = e => { if (e.target === o) close(false); };
  o.querySelector('[data-dclose]').onclick = () => close(false);
  o.querySelector('[data-dok]').onclick = () => close(true);
  document.addEventListener('keydown', key);
  requestAnimationFrame(() => o.querySelector('[data-dclose]').focus());
}
/* 결제내역 모달 — 이용내역 한 줄 = 결제 한 건. 구매내역 정책 §4-1 「멤버십 결제완료」 주문 상세의 항목을 모달로 간단히 보여 줌
   (상태 · 주문번호 · 멤버십명 · 멤버십 기간 · 결제일 · 결제 수단 · 결제 금액 + 영수증 보기). 월간 → 연간 변경 줄 = 차액 결제 */
function mbBill(i) {
  const d = odMb()[i], app = d.src !== 'web', R = (t, v) => `<div><dt>${t}</dt><dd>${v}</dd></div>`;
  const rf = d.st === 'rfing' ? R('환불 신청일', d.rfi.req) + R('환불 예상 금액', `<b>${won(d.rfi.amt)}</b>`)
    : d.st === 'rfd' ? (d.rfi.store ? R('환불 방식', 'App Store 환불') : R('환불 신청일', d.rfi.req)) + R('환불 금액', `<b>${won(d.rfi.amt)}</b>`) + R('환불 처리일', d.rfi.done) : '';
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt mb-bill" role="dialog" aria-modal="true" aria-labelledby="mbBillT">
    <header class="flt-h"><b id="mbBillT">결제내역</b><button type="button" class="flt-x" data-bx aria-label="닫기">${I.x}</button></header>
    <div class="flt-b"><div class="mb-bh"><em class="ms-st ${OD_ST[d.st][1]}">${OD_ST[d.st][0]}</em><span>주문번호 ${d.no}</span></div>
      <h3 class="mb-ttl">${d.title}</h3>
      <dl class="mb-bl">${R('멤버십 기간', d.mb.per)}${R('결제일', d.at)}${R('결제 수단', d.pay)}
        ${R('결제 금액', `<b>${won(d.amt)}</b>${d.chg ? '<small>월간 → 연간 변경 차액</small>' : ''}`)}${rf}</dl>
      ${app ? '<p class="mb-info">앱에서 결제한 상품의 영수증은 App Store에서 볼 수 있어요</p>' : ''}</div>
    <footer class="flt-f">${app ? '' : '<button type="button" class="btn line" data-brc>영수증 보기</button>'}<button type="button" class="btn ink" data-bx>확인</button><button type="button" class="mb-all" data-ball>구매내역에서 더보기</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') return close(); if (e.key !== 'Tab') return; const f = [...o.querySelectorAll('button')], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } };
  const close = () => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); document.querySelector(`#view [data-mb="buy:${i}"]`)?.focus(); };
  o.onclick = e => { if (e.target === o || e.target.closest('[data-bx]')) close(); else if (e.target.closest('[data-brc]')) toast('영수증은 준비 중이에요');
    else if (e.target.closest('[data-ball]')) { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); S.odTab = '멤버십'; S.odPer = '전체'; S.odShown = 20; go('purchases/' + encodeURIComponent(d.no)); } };   // 2026-12-08(사용자 지정): 「구매내역에서 더보기」 = 구매내역 멤버십의 그 결제 건 주문 상세로(전에는 「구매내역에서 전체 보기」 → 구매내역 멤버십 탭 목록, 2026-12-06)
  document.addEventListener('keydown', key);
  requestAnimationFrame(() => o.querySelector('.flt-x').focus());
}
function mbAct(a, v) {
  const M = S.mb, sel = `[data-mb="${a}${v != null ? ':' + v : ''}"]`, ok = M.ag.every(Boolean);
  switch (a) {
    case 'pick': M.pick = v; break;
    case 'ag': if (v === 'all') M.ag = M.ag.map(() => !ok); else if (v === 'mkt') M.mkt = !M.mkt; else M.ag[+v] = !M.ag[+v]; break;
    case 'doc': return mbDoc(v);
    case 'pay': if (!ok || M.busy) return; M.busy = true; mbRe(); return mbPG('join');
    case 'open': if (v === 'quit') { Object.assign(M, { open: null, ask: null, why: null, opn: '' }); return go('profile/quit'); }
      M.open = M.open === v ? null : v; Object.assign(M, { ask: null, ag: [false, false, false, false], mkt: false, why: null, opn: '' }); mbRe();
      return document.querySelector('#mbPane, #mbJoin')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    case 'close': if (current[1] === 'quit') { S.mbFocus = '[data-mb="open:quit"]'; return go('profile'); }
      { const k = M.open; M.open = null; return mbRe(`[data-mb="open:${k}"]`); }
    case 'chg': if (!ok || M.busy) return;
      if (M.plan === 'y') { Object.assign(M, { rsv: true, open: null }); mbRe(); toast('월간 멤버십 변경을 예약했어요'); return mbMkt(true); }
      M.busy = true; mbRe();
      return setTimeout(() => { M.prev = { plan: M.plan, next: M.next, end: M.end, hist: M.hist };
        Object.assign(M, { busy: false, open: null, plan: 'y', up: true, next: '2027년 12월 3일', end: '2027년 12월 2일', hist: [['연간', '2026.12.03 ~ 2027.12.02', 1], ['월간', '2026.11.21 ~ 2026.12.03'], ...M.hist.slice(1)] });
        mbRe(); toast('연간 멤버십으로 바꿨어요'); mbMkt(true); }, 900);
    case 'quit': Object.assign(M, { from: M.st, st: 'quit', rsv: false, up: false, open: null, ask: null }); S.mbFocus = '[data-mb="ask:unquit"]'; go('profile'); return toast(`정기결제 해지가 예약됐어요. ${mbDot(M.end)}까지 이용할 수 있어요.`);
    case 'why': M.why = +v; break;
    case 'ask': M.ask = v; return mbRe('[data-mb="no"]');
    case 'no': { const k = M.ask; M.ask = null; return mbRe(`[data-mb="ask:${k}"]`); }
    case 'undo': Object.assign(M, M.prev, { up: false, ask: null, prev: null }); mbRe(); return toast('월간 멤버십으로 되돌렸어요');
    case 'unquit': Object.assign(M, { st: M.from || 'on', from: null, ask: null }); mbRe(); return toast('멤버십이 유지돼요');
    case 'unrsv': M.rsv = false; mbRe(); return toast('변경 예약을 취소했어요');
    case 'del': Object.assign(M, { card: '', ask: null }); mbRe('[data-mb="card"]'); return toast('카드 정보를 삭제했어요');
    case 'card': return mbPG(M.st === 'pay' ? 'retry' : 'card');
    case 'otry': if (M.otBusy) return; M.otBusy = v; mbRe(`[data-mb="otry:${v}"]`);
      return setTimeout(() => { M.otBusy = null; M.otFail = M.otFail.filter(k => k !== v); mbRe(`.hp-${v} .mb-ofo .btn`); }, 800);
    case 'buy': return mbBill(+v);
    case 'done': M.done = false; return mbRe();
  }
  mbRe(sel);
}
document.addEventListener('click', e => {
  if (current[0] !== 'profile' || S.pfTab !== 'ms') return;
  const t = e.target.closest('[data-mb]'); if (!t || !t.closest('#view') || t.disabled) return;
  const [a, v] = t.dataset.mb.split(':'); mbAct(a, v);
});
document.addEventListener('input', e => { if (e.target.matches('[data-mbopn]')) S.mb.opn = e.target.value; });
/* 다이렉트 네비 — 상태 이름표(맞는 항목 표시용) */
const mbKey = () => { const M = S.mb; return M.st + (M.rsv ? '-rsv' : '') + (M.up ? '-up' : '') + (M.open ? '-' + M.open : '') + (M.done ? '-done' : '') + (M.fail ? '-fail' : '') + (M.pg ? '-pg' : '') + (M.otFail.length ? '-otfail' : ''); };
const mbDn = (k, o) => () => { pfDn('ms'); S.mb = mbFresh(k, o); };
/* 2026-12-07(사용자 지정 — 추가 제안): 회원정보 기본 정보 머리의 커리어 칩(이름 아래)을 누르면 「마이커리어 바꾸기」 창.
   검색 칸(칠 때마다 바로 — 커리어 · 직군 · 스킬 이름) + 커리어 목록(지금 마이커리어 맨 위 · 같은 직군 · 다른 직군), 하나 골라 [바꾸기] = 바로 바뀜(crSet — 정보 패널 '이 커리어로 바꾸기'와 같음) + 토스트.
   창 모양 = 필터 창(.flt) 틀, 검색 칸 = 상세 필터 스킬 검색 칸과 같은 부품 */
function pfCrPick(opener) {
  const cur = S.careers[0] || (S.later ? '' : '서비스 기획자'), cc = careerOf(cur), o = document.createElement('div'); o.className = 'flt-ov'; let pick = '';
  o.innerHTML = `<div class="flt crp" role="dialog" aria-modal="true" aria-labelledby="crpT">
    <header class="flt-h"><b id="crpT">마이커리어 바꾸기</b><button type="button" class="flt-x" data-crpx aria-label="닫기">${I.x}</button></header>
    <div class="flt-b"><p class="crp-d">마이커리어는 하나만 정할 수 있어요. 바꾸면 목표 커리어 · 마이 스킬 · 맞춤 추천이 새 커리어 기준으로 바뀌어요.</p>
      <div class="ft-skq crp-q">${I.search}<input id="crpQ" type="text" inputmode="search" placeholder="커리어 · 직군 · 스킬로 찾기" autocomplete="off" spellcheck="false" aria-label="커리어 찾기" aria-controls="crpL"><button type="button" class="ft-skqx" data-crpqx aria-label="검색어 지우기">${I.x}</button></div>
      <div class="crp-l" id="crpL" role="listbox" aria-label="커리어"></div></div>
    <footer class="flt-f"><button type="button" class="btn line" data-crpno>취소</button><button type="button" class="btn ink" data-crpok disabled>바꾸기</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const q = o.querySelector('#crpQ'), L = o.querySelector('#crpL'), ok = o.querySelector('[data-crpok]');
  const row = c => { const now = c.k === cur, on = pick === c.k; return `<button type="button" class="crp-o${on ? ' on' : ''}${now ? ' now' : ''}" role="option" aria-selected="${on}"${now ? ' aria-disabled="true"' : ''} data-crk="${esc(c.k)}">${CI(c.tags[0], 20)}<span class="crp-n">${esc(c.k)}</span><small>${esc(c.fam)}</small>${now ? '<em class="crp-now">지금</em>' : `<i class="crp-ck" aria-hidden="true">${on ? I.check : ''}</i>`}</button>`; };
  const draw = () => {
    const v = q.value.trim(); q.closest('.crp-q').classList.toggle('has-v', !!q.value);
    if (v) { const L2 = CAREERS.filter(c => c.k.includes(v) || c.fam.includes(v) || c.pool.some(k => k.includes(v))); L.innerHTML = L2.length ? L2.map(row).join('') : `<p class="ft-skno">‘${esc(v)}’에 맞는 커리어가 없어요</p>`; }
    else { const same = cc ? CAREERS.filter(c => c.fam === cc.fam && c.k !== cur) : [], rest = CAREERS.filter(c => c.k !== cur && !same.includes(c));
      L.innerHTML = (cc ? `<p class="crp-h">지금 마이커리어</p>${row(cc)}` : '') + (same.length ? `<p class="crp-h">같은 직군 · ${esc(cc.fam)}</p>${same.map(row).join('')}` : '') + `<p class="crp-h">${cc ? '다른 직군' : '커리어'}</p>${rest.map(row).join('')}`; }
    ok.disabled = !pick || pick === cur;
  };
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const close = () => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key, true); if (opener && opener.isConnected) opener.focus(); };
  o.onclick = e => { if (e.target === o) close(); };
  o.querySelector('[data-crpx]').onclick = close; o.querySelector('[data-crpno]').onclick = close;
  q.oninput = draw;
  const qx = o.querySelector('[data-crpqx]'); qx.onmousedown = e => e.preventDefault(); qx.onclick = () => { q.value = ''; draw(); q.focus(); };
  L.onclick = e => { const b = e.target.closest('[data-crk]'); if (!b || b.classList.contains('now')) return; pick = pick === b.dataset.crk ? '' : b.dataset.crk; const y = L.parentElement.scrollTop; draw(); L.parentElement.scrollTop = y; if (!e.detail) L.querySelector(`[data-crk="${CSS.escape(b.dataset.crk)}"]`)?.focus({ preventScroll: true }); };   // 키보드로 골랐을 때만 포커스 되돌림
  ok.onclick = () => { if (!pick || pick === cur) return; const k = pick; close(); crSet(k); S.later = false; renderDash(); if (current[0] === 'profile') { const y = mainEl.scrollTop; renderProfile(current[1]); mainEl.scrollTop = y; } toast(`마이커리어를 ${k}${josa(k, '으로', '로')} 바꿨어요`); };
  document.addEventListener('keydown', key, true); draw(); requestAnimationFrame(() => q.focus());
}
document.addEventListener('click', e => { const b = e.target.closest('[data-pfcr]'); if (b) pfCrPick(b); });
function renderProfile(arg) {
  if (!S.auth) return go('login');
  if (arg === 'quit') { S.pfTab = 'ms'; S.pfEdit = null; return ['on', 'pay'].includes(S.mb.st) ? renderMbQuit() : go('profile'); }
  if (arg === 'leave') { S.pfTab = 'info'; S.pfEdit = null; return renderLeave(); }
  if (arg === 'pw') { S.pfTab = 'info'; S.pfEdit = null; return pfSns() ? go('profile') : renderPw(); }
  S.pw = null; S.pwFrom = null;   // 비밀번호 변경 페이지에서 나오면 입력값은 버림
  if (S.pfTab === 'buy') S.pfTab = 'info';   // 구매내역은 마이클래스 쪽 화면(#purchases)으로 옮김(2026-12-06)
  const tab = S.pfTab || 'info', ed = S.pfEdit;
  const eact = (k, on = true) => `<div class="pf-eact"><button class="pf-cancel" data-pfc>취소</button><button class="pf-save" data-pfs="${k}"${on ? '' : ' disabled'}>저장</button></div>`;
  const tile = ([k, l, ph]) => ed === k
    ? (k === 'addr' ? pfAddrEdit(eact) : `<div class="pf-tile edit"><label class="pf-l" for="pfIn">${l}</label>${pfFld(k === 'phone' ? 'type="tel" inputmode="numeric" maxlength="13" autocomplete="tel-national"' : `type="text" maxlength="${k === 'name' ? 40 : 30}" autocomplete="name" aria-describedby="pfErr pfHelp"`, S.pfV ?? S.me[k] ?? '', ph, l)}${k === 'name' ? '<p class="pf-help" id="pfHelp">증명서를 발급할 때 표시되는 이름이에요. 배송 상품의 주문자명, 결제 영수증에도 쓰여요.</p>' : ''}${eact(k, false)}</div>`)
    : `<button class="pf-tile" data-pfe="${k}" aria-label="${l} ${S.me[k] ? '변경' : '등록'}"><span class="pf-l">${l}${k === 'name' ? '<span class="pf-hint">증명서에 표시되는 실명</span>' : ''}</span>${S.me[k] ? `<b class="pf-val">${esc(pfShow(k, S.me[k]))}</b>` : '<span class="pf-val none">등록하기</span>'}<i class="pf-ed">${I.pencil}</i></button>`;
  const cr = S.careers[0] || (S.later ? '' : '서비스 기획자');   // 커리어 없음(나중에 하기) = '등록하기' → 마이커리어
  const crChip = cr ? `<button type="button" class="chip pf-cr pf-crb" data-pfcr aria-haspopup="dialog" aria-label="마이커리어 ${esc(cr)} 바꾸기" title="마이커리어 바꾸기">${CI('', 16)}${esc(cr)}${I.down}</button>` : `<a class="chip pf-cr none" href="#mycareer" aria-label="커리어 등록하기">${CI('', 16)}등록하기</a>`;
  const who = ed === 'nick'   // 닉네임 바꾸기 = 가입 닉네임 칸과 같은 모양 · 같은 제한(2~10자 · 한글 · 영문 · 숫자 · 금칙어, 글자 수, 다시 만들기)
    ? `<div class="pf-who pf-nedit"><div class="lg-f cur lg-nick"><small id="pfNickLab">닉네임</small><div class="lg-nrow">${ic('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', 20)}<input id="pfNick" type="text" maxlength="10" autocomplete="nickname" autocapitalize="none" spellcheck="false" aria-labelledby="pfNickLab" aria-describedby="pfNickMsg" placeholder="닉네임" value="${esc(NAME)}"><button type="button" class="lg-eye lg-regen" data-pfregen aria-label="닉네임 다시 만들기" title="다시 만들기">${LG_REGEN}</button></div>
        <div class="lg-nmeta"><span class="lg-nmsg" id="pfNickMsg" aria-live="polite">${PF_NICK_RULE}</span><span class="lg-ncnt" id="pfNickCnt">${NAME.length}/10</span></div></div>${eact('nick', false)}</div>`
    : `<div class="pf-who"><div class="pf-nm"><b>${esc(NAME)}</b><button type="button" class="pf-ned" data-pfe="nick" aria-label="닉네임 바꾸기" title="닉네임 바꾸기">${I.pencil}</button></div><span>${esc(S.me.email)}</span><span class="pf-tags">${crChip}</span></div>`;
  const M = S.mb, mem = mbMem();   // 멤버십 = 프로필 오른쪽 끝 간결한 버튼(사용자 지정 2026-12-03 — 이름 아래 칩에서 옮김, 아이콘 없이): 상태 배지(멤버십 탭과 같은 색) + 멤버십 이름 + 화살표 → 멤버십 탭
  const mbBtn = `<button type="button" class="pf-mb${mem ? '' : ' none'}" data-pftab="ms" title="${mem ? '멤버십 정보 보기' : '멤버십 가입하기'}">${mem ? (M.st === 'pay' ? mbBd('pay', '결제 확인 필요') : M.st === 'quit' ? mbBd('blue', '해지예약') : mbBd('on', '구독중')) : ''}<b>${mem ? mbName(M.plan) : '멤버십 가입하기'}</b>${I.right}</button>`;   // 2026-12-04 아이콘 · 두 줄 카드로 올렸다가 사용자 지정으로 원래대로(로고 없이 배지 + 이름 + 화살표)
  const info = `<section class="pf-head">
      <div class="pf-av"><img src="${AV}" alt="프로필 사진"><button class="pf-cam" data-pfpic aria-label="프로필 사진 바꾸기" title="사진 바꾸기">${I.camera}</button></div>
      ${who}
      <div class="pf-act">${mbBtn}${AV !== AV0 ? '<button class="pf-txt" data-pfdef>기본 사진으로</button>' : ''}</div>
      <input type="file" id="pfFile" accept="image/*" hidden>
    </section>
    <h2 class="pf-sub">기본 정보</h2>
    <div class="pf-grid"><div class="pf-tile ro pf-id"><span class="pf-l">아이디</span><b class="pf-val">${esc(S.me.email)}</b>${pfSns() ? `<span class="pf-nopw">${(w => `${esc(w)}${(w.charCodeAt(w.length - 1) - 0xAC00) % 28 === 8 ? '로' : josa(w, '으로', '로')}`)(lgLast() || '소셜 계정')} 가입한 계정이라 비밀번호가 없어요.</span>` : '<a class="pf-pwb" href="#profile/pw">비밀번호 변경</a>'}</div>${PF_F.map(tile).join('')}</div>
    <h2 class="pf-sub">계정</h2>
    <div class="pf-grid">${PF_ACC.map(([k, l, v]) => `<div class="pf-tile ro"><span class="pf-l">${l}</span>${k === 'pw' ? `<span class="pf-val sub">${v}</span>` : `<b class="pf-val">${v}</b>`}</div>`).join('')}</div>
    <div class="pf-out">${logoutBtn}<button class="pf-txt" data-pfout>회원 탈퇴</button></div>`;   // 109차: 설정 항목은 설정 화면(#settings)으로 옮김
  view.innerHTML = `<article class="msg pf">${mcBack('profile')}<h1>회원정보</h1>
    <nav class="pf-tabs" role="tablist"><button role="tab" class="${tab === 'info' ? 'on' : ''}" aria-selected="${tab === 'info'}" data-pftab="info">기본 정보</button><button role="tab" class="${tab === 'ms' ? 'on' : ''}" aria-selected="${tab === 'ms'}" data-pftab="ms">멤버십</button></nav>
    ${tab === 'ms' ? mbPage() : info}</article>`;
  pfBind();
  if (S.pfPc != null && tab !== 'ms') { const q = S.pfPc; S.pfPc = null; pfAddrModal(q); }
  if (tab === 'ms' && S.mb.pgAuto) { const m = S.mb.pgAuto; S.mb.pgAuto = null; mbPG(m); }   // 다이렉트 네비 '결제창'
  if (tab !== 'ms' && S.pfFocus) { document.querySelector('#view ' + S.pfFocus)?.focus({ preventScroll: true }); S.pfFocus = null; }   // 비밀번호 변경을 마치고 돌아올 때
  if (tab === 'ms' && S.mbFocus) { document.querySelector('#view ' + S.mbFocus)?.focus({ preventScroll: true }); S.mbFocus = null; }   // 해지 페이지에서 돌아올 때
}
/* 회원정보 입력 칸 = 로그인 칸 양식(밑줄 · 값이 있으면 오른쪽 X로 한 번에 지우기 · 칸 아래 빨간 안내) */
const pfFld = (attr, v, ph, l) => `<div class="lg-f cur pf-f"><div class="lg-nrow"><input id="pfIn" ${attr} value="${esc(v)}" placeholder="${ph}"${attr.includes('aria-describedby') ? '' : ' aria-describedby="pfErr"'}><button type="button" class="lg-clr" data-lgclr aria-label="${l} 지우기"${v ? '' : ' hidden'}>${LG_CLR}</button></div><p class="lg-err" id="pfErr" role="alert" hidden></p></div>`;
function pfAddrEdit(eact) {   // 주소 칸 — 주소 검색 창에서 고른 기본 주소 + 상세 주소 입력
  const p = S.pfA.pick;
  return `<div class="pf-tile edit pf-addr"><label class="pf-l" for="pfIn">주소</label>
    <div class="pf-apick"><span class="pf-azip">${p.zip}</span><b>${esc(p.base)}</b><button type="button" class="pf-txt" data-pfpc>다시 검색</button></div>
    ${pfFld('type="text" maxlength="50" autocomplete="address-line2"', S.pfA.det, '상세 주소를 입력해 주세요 (선택)', '상세 주소')}${eact('addr', pfAddrDirty())}</div>`;
}
/* 주소 검색 창(바깥 우편번호 서비스 자리) — 검색 칸 + 처음엔 tip, 검색하면 결과(우편번호 · 도로명 · 지번), 고르면 닫히고 주소 칸에서 상세 주소 입력 */
let PC = null;   // 열린 주소 검색 창 { q, res }
function pfAddrModal(q = '', onPick) {   // onPick = 주문서 교재 배송지처럼 다른 곳에서 쓸 때(고른 주소를 넘김)
  document.querySelectorAll('.pc-ov').forEach(x => x.remove());
  const opener = document.activeElement, o = document.createElement('div'); o.className = 'flt-ov pc-ov';
  o.innerHTML = `<div class="flt pc" role="dialog" aria-modal="true" aria-labelledby="pcT"><div class="flt-h"><b id="pcT">주소 검색</b><button type="button" class="flt-x" data-pcx aria-label="닫기">${I.x}</button></div>
    <div class="pc-b"><form class="pc-q" role="search"><input id="pcQ" type="search" enterkeyhint="search" autocomplete="off" placeholder="예) 디지털로 300, 구로동 123-4" aria-label="도로명, 지번으로 주소 검색" value="${esc(q)}"><button type="submit" aria-label="검색">${I.search}</button></form><div class="pc-r" id="pcR" aria-live="polite"></div></div></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const inp = o.querySelector('#pcQ'), out = o.querySelector('#pcR');
  PC = { q, res: null };
  const draw = () => {
    const R = PC.res;
    out.innerHTML = R === null
      ? `<div class="pc-tip"><b>tip</b><p>아래와 같은 조합으로 검색하면 더 정확한 결과를 찾을 수 있어요</p><dl><dt>도로명 + 건물번호</dt><dd>예) 디지털로 300, 판교역로 235</dd><dt>지역명(동 · 리) + 번지</dt><dd>예) 구로동 123-4, 삼평동 681</dd></dl></div>`
      : R.length ? `<p class="pc-n">검색 결과 <b>${R.length}</b>건</p><ul class="pc-l">${R.map((r, i) => `<li><button type="button" data-pcpick="${i}"><span class="pc-zip">${r[0]}</span><span class="pc-a"><em>도로명</em>${esc(r[1])}</span><span class="pc-a j"><em>지번</em>${esc(r[2])}</span></button></li>`).join('')}</ul>`
      : pfNorm(PC.q).length < 2 ? '<p class="pc-none">검색어를 2자 이상 입력해 주세요</p>' : NORES('sm');   // 결과 없음 = 어디서나 같은 안내(V5 4차)
  };
  const run = () => { PC.q = inp.value.trim(); PC.res = PC.q ? pfFind(PC.q) : null; draw(); };
  const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
  const close = () => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key, true); PC = null; if (opener && opener.isConnected) opener.focus(); };
  o.querySelector('form').onsubmit = e => { e.preventDefault(); run(); };
  o.onclick = e => {
    if (e.target === o || e.target.closest('[data-pcx]')) return close();
    const b = e.target.closest('[data-pcpick]'); if (!b) return;
    const r = PC.res[+b.dataset.pcpick]; close();
    if (onPick) return onPick(r);
    S.pfEdit = 'addr'; S.pfA = { pick: { zip: r[0], base: r[1] }, det: '' }; renderProfile();
  };
  document.addEventListener('keydown', key, true);
  if (q) run(); else draw();
  requestAnimationFrame(() => inp.focus());
}
function pfBind() {   // 그린 뒤 입력 칸 연결 · 포커스
  const end = el => { el.focus(); const n = el.value.length; try { el.setSelectionRange(n, n); } catch (x) {} };
  const nk = document.getElementById('pfNick');
  if (nk) {   // 가입 닉네임 단계와 같은 확인: 한글 조합이 끝난 뒤 · 공백 · 기호는 지우고 알림 · 10자 넘으면 말없이 자름 · 지금 닉네임과 같으면 저장 꺼짐
    const msg = document.getElementById('pfNickMsg'), cnt = document.getElementById('pfNickCnt'), sv = document.querySelector('[data-pfs="nick"]'), regen = document.querySelector('[data-pfregen]'), f = nk.closest('.lg-f');
    const set = (t, c) => { msg.textContent = t; msg.className = 'lg-nmsg' + (c ? ' ' + c : ''); f.classList.toggle('err', c === 'bad'); };
    const check = () => {
      const raw = nk.value, kept = raw.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣA-Za-z0-9]/g, ''), v = kept.slice(0, 10);
      if (v !== raw) nk.value = v;
      cnt.textContent = `${v.length}/10`;
      const m = kept !== raw ? '닉네임에 사용할 수 없는 문자가 있어요. (한글·영문·숫자만)' : lgNickMsg(v);
      sv.disabled = !!m || v === NAME;
      if (m) set(m, 'bad'); else if (v === NAME) set(PF_NICK_RULE, ''); else set('사용할 수 있는 닉네임이에요', 'ok');
    };
    nk.oninput = e => { if (e.isComposing) { cnt.textContent = `${Math.min(nk.value.length, 10)}/10`; return; } check(); };
    nk.addEventListener('compositionend', check);
    regen.onclick = () => { regen.disabled = true; regen.classList.remove('spin'); void regen.offsetWidth; regen.classList.add('spin'); nk.value = lgNickGen(nk.value); check(); setTimeout(() => { regen.disabled = false; }, 400); };
    return end(nk);
  }
  pfEnter = null;
  const inp = document.getElementById('pfIn'); if (!inp) return;
  /* 이름 · 휴대폰 · 상세 주소: 쓸 수 없는 글자는 입력하는 동안 바로, 형식(빈칸 · 글자 수 · 번호 형식)은 칸을 벗어나거나 Enter일 때 칸 아래에 알림 → 고치면 바로 지움.
     [저장]은 형식에 맞고 바뀐 것이 있을 때만 켜짐 */
  const k = S.pfEdit, f = inp.closest('.lg-f'), clr = f.querySelector('[data-lgclr]'), err = document.getElementById('pfErr'), sv = document.querySelector(`#view [data-pfs="${k}"]`);
  let kind = '';   // 지금 보이는 안내: now(바로) · late(칸을 벗어나거나 Enter 때)
  const show = (m, kd = '') => { kind = m ? kd : ''; err.textContent = m || ''; err.hidden = !m; f.classList.toggle('err', !!m); };
  const same = () => k === 'addr' ? !pfAddrDirty() : k === 'phone' ? telFmt(telDig(inp.value)) === S.me.phone : inp.value.trim().replace(/\s+/g, ' ') === (S.me[k] || '');
  const sync = () => { clr.hidden = !inp.value; if (k === 'addr') S.pfA.det = inp.value; const r = pfRule(k, inp.value); sv.disabled = !!r || same(); return r; };
  const onType = extra => {
    const r = sync();
    if (extra) return show(extra, 'now');
    if (r && r[1]) return show(r[0], 'now');
    if (kind === 'now' || !r || !inp.value.trim()) return show('');
    if (kind === 'late') show(r[0], 'late');
  };
  const onLeave = () => { const r = sync(); if (r && inp.value.trim()) show(r[0], r[1] ? 'now' : 'late'); };
  inp.oninput = e => {
    if (k === 'phone') {   // 숫자만 · '-' 저절로 · 커서는 같은 숫자 뒤에
      const raw = inp.value, bad = /[^\d\s-]/.test(raw), before = raw.slice(0, inp.selectionStart).replace(/\D/g, '').length, fv = telFmt(telDig(raw));
      if (fv !== raw) { inp.value = fv; let i = 0, c = 0; while (i < fv.length && c < before) { if (/\d/.test(fv[i])) c++; i++; } try { inp.setSelectionRange(i, i); } catch (x) {} }
      return onType(bad ? '숫자만 입력할 수 있어요' : '');
    }
    if (e.isComposing) { clr.hidden = !inp.value; return; }
    onType();
  };
  inp.addEventListener('compositionend', () => onType());
  inp.onblur = onLeave;
  clr.onmousedown = e => e.preventDefault();
  clr.onclick = () => { inp.value = ''; onType(); inp.focus(); };
  pfEnter = () => { const r = sync(); if (r) return show(r[0], r[1] ? 'now' : 'late'); if (!sv.disabled) pfSave(k); };
  end(inp);
  if (S.pfV != null) { S.pfV = null; onLeave(); } else sync();
}
let pfEnter = null;
/* 104차: 설정(옆 칸 설정 패널에 있던 항목) = 회원정보 '계정' 아래, '로그아웃' 위 — 기본 정보 · 계정과 같은 큰 박스, 마우스를 올린 줄만 흰 바탕 */
const pfSw = (k, t, d = '') => `<button class="pf-tile pf-sw" data-set="${k}" role="switch" aria-checked="${!!S.set[k]}"><span class="pf-l">${t}</span>${d ? `<span class="pf-d">${d}</span>` : ''}<span class="sw ${S.set[k] ? 'on' : ''}" aria-hidden="true"></span></button>`;
const pfPick = (t, items, k, attr) => `<div class="pf-tile pf-pick"><span class="pf-l">${t}</span>${pills(items, S.set[k], attr)}</div>`;
/* 설정 › 알림 받기(사용자 지정 2026-12-04): 알림은 모두 알림함으로 받고, 이메일로 함께 받을지만 고름 → 받는 곳 표(알림함 · 이메일).
   마케팅 · 혜택은 수신 동의(선택)해야 받고, 동의해야 이메일도 고를 수 있음. 메일 받지 않는 시간 = 오후 6시 ~ 오전 9시 안에서 시작 · 끝 시각을 고름.
   학습 · 글자 크기 · 개인정보 항목은 없앰(화면 = 테마만) */
const ST_H = [18, 19, 20, 21, 22, 23, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const stH = h => `${h >= 12 ? '오후' : '오전'} ${h % 12 || 12}시`;
const stSw = (k, label, off, attr = 'data-stm') => `<button type="button" class="st-sw" ${attr}="${k}" role="switch" aria-checked="${!!S.set[k] && !off}" aria-label="${label}"${off ? ' disabled' : ''}><span class="sw ${S.set[k] && !off ? 'on' : ''}" aria-hidden="true"></span></button>`;
const ST_NT = [['mailLearn', '학습 활동 알림', '학습 리마인더 · 스킬 획득'], ['mailMb', '멤버십 · 결제 · 이용권 알림', '멤버십 갱신 · 만료 예고 · 무료체험 종료']];
/* 2026-12-06(사용자 지정): 설정 › 화면 › 테마 = 실제로 적용 — 라이트 · 다크 · 시스템(기기 설정 따라감). <html data-theme="dark|light">로 HDS 다크 토큰을 켬, 이 브라우저에 기억 */
const thmMQ = matchMedia('(prefers-color-scheme: dark)');
function thmApply() { const t = S.set.theme, dark = t === '다크' || (t === '시스템' && thmMQ.matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; document.documentElement.style.colorScheme = dark ? 'dark' : 'light'; try { localStorage.setItem('hu-v5-theme', t); } catch (e) {} }
try { const v = localStorage.getItem('hu-v5-theme'); if (['라이트', '다크', '시스템'].includes(v)) S.set.theme = v; } catch (e) {}
thmApply(); thmMQ.addEventListener?.('change', () => { if (S.set.theme === '시스템') thmApply(); });
addEventListener('storage', e => { if (e.key !== 'hu-v5-theme' || !['라이트', '다크', '시스템'].includes(e.newValue)) return; S.set.theme = e.newValue; thmApply(); window.thmSync?.(); if (current[0] === 'settings' && !document.body.classList.contains('app-host')) pfRe(); });   // 앱 폰 틀 안팎(같은 저장값) — 한쪽에서 테마를 바꾸면 다른 쪽도
const ST_THM = [['라이트', '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>'], ['다크', '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>'], ['시스템', '']];   // 테마 = 아이콘 + 글자 버튼(시스템은 글자만, 사용자 지정 2026-12-04)
function pfSettings() {
  const Q = S.set, fi = ST_H.indexOf(Q.qFrom), always = `<span class="st-al">${I.check}항상</span>`;
  const row = (t, d, box, mail) => `<div class="st-nr"><div><b>${t}</b><small>${d}</small></div><div class="st-c">${box}</div><div class="st-c">${mail}</div></div>`;
  const opt = (hs, v) => hs.map(h => `<option value="${h}"${h === v ? ' selected' : ''}>${stH(h)}</option>`).join('');
  return `<h2 class="pf-sub" id="pfSet">알림 받기</h2><p class="st-lead">알림은 모두 알림함으로 받아요. 이메일로 함께 받을 알림만 켜 주세요.</p>
    <div class="st-nt"><div class="st-nh" aria-hidden="true"><span></span><span>알림함</span><span>이메일</span></div>
      ${ST_NT.map(([k, t, d]) => row(t, d, always, stSw(k, `${t} 이메일로 함께 받기`))).join('')}
      ${row('마케팅 · 혜택 알림', '새 콘텐츠 · 기획전 · 이벤트 소식 · 수신 동의(선택)', stSw('mkt', '마케팅 · 혜택 알림 받기(수신 동의)', false, 'data-set'), stSw('mailMkt', '마케팅 · 혜택 알림 이메일로 함께 받기', !Q.mkt))}</div>
    <div class="st-nt st-q"><div class="st-qr"><div><b>메일 받지 않는 시간</b><small>${Q.quiet ? '이 시간에는 안내 메일을 보내지 않고, 끝나는 시각에 모아서 보내요. 결제 · 보안 메일은 그대로 받아요.' : '켜면 정해 둔 시간에는 안내 메일을 받지 않아요'}</small></div>${stSw('quiet', '메일 받지 않는 시간')}</div>
      ${Q.quiet ? `<div class="st-qt"><select data-qt="qFrom" aria-label="메일 받지 않는 시간 시작">${opt(ST_H.slice(0, -1), Q.qFrom)}</select><span>부터</span><select data-qt="qTo" aria-label="메일 받지 않는 시간 끝">${opt(ST_H.slice(fi + 1), Q.qTo)}</select><span>까지</span></div>` : ''}</div>
    <p class="st-note">${ic('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 16)}결제·환불·과정 완료·계정·보안·약관 변경·고객센터 문의 답변 알림은 항상 받아요</p>
    <h2 class="pf-sub">로그인</h2>
    ${S.app ? `<div class="st-nt st-q"><a class="st-qr st-lk" href="#settings/security"><div><b>보안설정</b><small>자동 로그인 · 패스키 · 비밀번호 변경</small></div>${I.right}</a></div>` : `<div class="st-nt st-q"><div class="st-qr"><div><b>이 기기에서 자동 로그인</b><small>${Q.auto ? '이 기기에서는 로그아웃하기 전까지 로그인 상태가 유지돼요. 다른 기기에는 적용되지 않아요.' : '이 기기에만 적용돼요. 켜 두면 로그아웃하기 전까지 다시 로그인하지 않아도 돼요.'}</small></div>${stSw('auto', '이 기기에서 자동 로그인', false, 'data-sta')}</div></div>`}
    <h2 class="pf-sub">화면</h2><div class="pf-grid st-one"><div class="pf-tile pf-pick"><span class="pf-l" id="stThmL">테마</span><div class="st-thm" role="radiogroup" aria-labelledby="stThmL">${ST_THM.map(([t, g]) => `<button type="button" class="${Q.theme === t ? 'on' : ''}" role="radio" aria-checked="${Q.theme === t}" data-thm="${t}">${g ? ic(g, 18) : ''}${t}</button>`).join('')}</div></div></div>`;
}
const mcBack = pg => S.mcFrom === pg ? `<a class="msg-back" href="#dashboard">${I.left}<span>마이클래스</span></a>` : '';   // 2026-12-07: 마이클래스 프로필 상자(기본 정보 · 멤버십 칩 · 설정)에서 들어왔을 때만
function renderSettings(arg) {   // 109차: 설정 = 별도 화면 — 알림 받기 · 화면(2026-12-04 학습 · 개인정보 없앰)
  if (!S.auth) return go('login');
  S.pwFrom = null;
  if (S.alAsk) { S.alAsk = false; requestAnimationFrame(autoAsk); }   // 다이렉트 네비 '자동 로그인 켜기 확인'
  if (arg === 'security') return S.app ? renderSecurity() : go('settings');   // 보안설정 = 앱 화면에만(웹은 설정 › 로그인 구역 그대로)
  view.innerHTML = `<article class="msg pf st">${mcBack('settings') || (S.setFrom ? `<a class="msg-back" href="#noti">${I.left}<span>알림</span></a>` : '')}<h1>설정</h1>${''/* 2026-12-09(사용자 지정): 제목 아래 부가 설명(st-intro) 없앰 — 설정 · 보안설정 · 구매내역 모두, PC · 모바일 모두 */}${pfSettings()}</article>`;
}
const pfRe = () => current[0] === 'settings' ? renderSettings(current[1]) : renderProfile();

/* 2026-12-07: 앱 보안설정(「HU 계정·보안 설정 정책서」 §3 ~ §6 — 앱 화면에만 패스키 줄이 있어 웹과 갈림). 앱 설정 › 로그인 › 보안설정으로 들어옴.
   자동 로그인(켤 때 공용 기기 주의 확인 — 웹과 같은 창) · 패스키(생체 인증) · 비밀번호 변경(소셜 전용 계정은 숨기지 않고 꺼 둠 + 까닭).
   패스키가 켜져 있으면(ENABLED) 자동 로그인 스위치는 지금 값 그대로 잠그고 줄 아래에 까닭(§4).
   패스키 켜기: 처음 = 기기 등록 창(OS — 앱 몫이라 여기서는 잠깐 기다림으로 대신) → 됨 = 켜짐 / 안 됨 = 줄 아래 안내 · 등록했다가 끈 것 = 기기 인증 → 켜짐. 끄기 = 바로 꺼짐 */
const snsVia = () => { const w = LV_SNS.includes(lgLast()) ? lgLast() : '카카오'; return w + ((w.charCodeAt(w.length - 1) - 0xAC00) % 28 === 8 ? '로' : josa(w, '으로', '로')); };
const PK_ERR = { fail: '패스키를 등록하지 못했어요. 다시 시도해 주세요.', none: '기기에 등록된 패스키가 없어요. 기기 설정에서 패스키를 먼저 등록해 주세요.' };
function renderSecurity() {
  const lock = S.pk === 'on', au = !!S.set.auto, sns = pfSns();
  view.innerHTML = `<article class="msg pf st sec"><a class="msg-back" href="#settings">${I.left}<span>설정</span></a><h1>보안설정</h1>
    <h2 class="pf-sub">로그인</h2>
    <div class="st-nt st-q">
      <div class="st-qr"><div><b>자동 로그인</b><small id="secAuD">${lock ? '패스키를 쓰는 동안에는 바꿀 수 없어요' : au ? '로그아웃하기 전까지 로그인 상태가 유지돼요' : '켜 두면 다음에도 로그인 상태가 유지돼요'}</small></div><button type="button" class="st-sw" data-sta="auto" role="switch" aria-checked="${au}" aria-label="자동 로그인" aria-describedby="secAuD"${lock ? ' disabled' : ''}><span class="sw ${au ? 'on' : ''}" aria-hidden="true"></span></button></div>
      <div class="st-qr"><div><b>패스키(생체 인증)</b><small id="secPkD">기기 지문 · 얼굴로 빠르게 로그인해요</small>${S.pkErr ? `<p class="lg-err st-err" id="secPkErr" role="alert">${PK_ERR[S.pkErr]}</p>` : ''}</div><button type="button" class="st-sw" data-pk role="switch" aria-checked="${lock}" aria-label="패스키(생체 인증)" aria-describedby="secPkD${S.pkErr ? ' secPkErr' : ''}"><span class="sw ${lock ? 'on' : ''}" aria-hidden="true"></span></button></div>
    </div>
    <h2 class="pf-sub">비밀번호</h2>
    <div class="st-nt st-q">${sns ? `<div class="st-qr st-lk dis" role="link" aria-disabled="true"><div><b>비밀번호 변경</b><small>${esc(snsVia())} 가입한 계정이라 비밀번호가 없어요</small></div>${I.right}</div>`
      : `<a class="st-qr st-lk" href="#profile/pw" data-secpw><div><b>비밀번호 변경</b><small>마지막 변경 ${S.me.pwAt}</small></div>${I.right}</a>`}</div>
    <p class="st-note">${ic('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 16)}비밀번호를 바꾸면 모든 기기에서 다시 로그인해야 해요</p>
  </article>`;
  if (S.secFocus) { document.querySelector('#view ' + S.secFocus)?.focus({ preventScroll: true }); S.secFocus = null; }   // 비밀번호 변경을 마치고 돌아올 때
}
function pkToggle(btn) {
  if (btn.getAttribute('aria-busy')) return;
  if (S.pk === 'on') { S.pk = 'off'; S.pkErr = ''; renderSecurity(); document.querySelector('#view [data-pk]')?.focus(); return toast('패스키를 껐어요'); }
  btn.setAttribute('aria-busy', 'true'); btn.querySelector('.sw').classList.add('on');   // 기기 등록 · 인증 창(OS)이 떠 있는 동안
  setTimeout(() => {
    if (current[0] !== 'settings' || current[1] !== 'security') return;
    const r = S.pk === 'not' ? S.pkSim : '';   // 동작 메모: 처음 등록만 실패 · 등록 없음을 흉내(다이렉트 네비)
    if (r) { S.pkErr = r; if (r === 'fail') S.pk = 'off'; S.pkSim = ''; renderSecurity(); document.querySelector('#view [data-pk]')?.focus(); return; }
    const first = S.pk === 'not'; S.pk = 'on'; S.pkErr = ''; renderSecurity(); document.querySelector('#view [data-pk]')?.focus();
    toast(first ? '패스키를 등록했어요' : '패스키를 켰어요');
  }, 800);
}
/* 「(완) 알림설정」 §4-3 · §4-4 · §6: 마케팅 정보 수신 동의 토글은 켤 때 · 끌 때 모두 확인 팝업 → [동의하기]/[끄기] 하면 바뀌고
   처리 결과를 바로 알림(정보통신망법 §50⑧ — 전송자 HU · 처리 사실 · 처리 일시) = 토스트 + 같은 내용을 알림함 카드로(알림 정책서 A-08 · A-09) */
const ymd = (d, hm) => `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}` + (hm ? ` ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : '');
function mktDone(on) {   // 동의 · 철회를 반영하고 처리 결과 고지(토스트 + 알림함 카드) — 설정 토글과 가입 · 전환 약관 동의에서 같이 씀
  const d = new Date(), msg = on ? '마케팅 정보 수신에 동의했어요' : '마케팅 정보 수신을 껐어요';
  S.set.mkt = on; if (!on) S.set.mailMkt = false;
  NOTI.unshift({ id: 'mk' + d.getTime(), type: '계정', title: msg, time: '오늘 ' + ymd(d, 1).slice(11), read: false,
    body: [`HU가 ${ymd(d, 1)}에 처리했어요.`, on ? '설정 > 알림 받기에서 언제든 끌 수 있어요.' : '다시 받으려면 설정 > 알림 받기에서 동의해 주세요.'] });
  syncLnbPanel(); syncTopM();
  toast(`${ic('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 18)}<span><em>[HU] ${ymd(d)}</em>${msg}.</span>`, 1);
}
/* 설정 › 로그인 › 이 기기에서 자동 로그인(사용자 지정 2026-12-04 — V5에는 보안설정 화면이 없어 설정 안 '로그인' 구역으로).
   이 기기(브라우저)에만 적용 · 켤 때 공용 기기 주의 확인 팝업 [취소] [켜기], 끌 때는 바로 꺼짐 + 토스트 */
function autoSet(on) {
  S.set.auto = on; try { localStorage.setItem('hu-v5-autologin', on ? '1' : '0'); } catch (e) {}
  pfRe(); document.querySelector('#view [data-sta]')?.focus();
  toast(on ? '이 기기에서 자동 로그인을 켰어요' : '이 기기에서 자동 로그인을 껐어요');
}
function autoAsk() {
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt rs-nf" role="alertdialog" aria-modal="true" aria-labelledby="alT" aria-describedby="alD">
    <div class="rs-nf-b"><h2 id="alT">자동 로그인을 켤까요?</h2><p id="alD">공용 기기에서는 자동 로그인을 사용하지 않는 걸 권장해요. 켜면 이 기기에서는 로그아웃하기 전까지 로그인 상태가 유지돼요.</p></div>
    <footer class="flt-f"><button type="button" class="btn line" data-nfback>취소</button><button type="button" class="btn ink" data-alok>켜기</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') close(false); };
  const close = ok => {
    o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key);
    if (ok) return autoSet(true);
    document.querySelector('#view [data-sta]')?.focus();
  };
  o.onclick = e => { if (e.target === o) close(false); };
  o.querySelector('[data-nfback]').onclick = () => close(false);
  o.querySelector('[data-alok]').onclick = () => close(true);
  document.addEventListener('keydown', key); requestAnimationFrame(() => o.querySelector('[data-nfback]').focus());   // 처음 포커스 = 취소(마케팅 동의 팝업과 같음)
}
function mktAsk() {
  const on = !S.set.mkt;
  const T = on ? ['마케팅 정보를 받을까요?', '휴넷 HU가 새 콘텐츠·기획전·이벤트 소식을 보내요. 설정에서 언제든 끌 수 있어요.', '동의하기']
    : ['마케팅 정보 수신을 끌까요?', '혜택·이벤트 소식을 받을 수 없어요. 다시 받으려면 동의를 새로 해야 해요.', '끄기'];
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt rs-nf" role="alertdialog" aria-modal="true" aria-labelledby="mkT" aria-describedby="mkD">
    <div class="rs-nf-b"><h2 id="mkT">${T[0]}</h2><p id="mkD">${T[1]}</p></div>
    <footer class="flt-f"><button type="button" class="btn line" data-nfback>취소</button><button type="button" class="btn ink" data-mkok>${T[2]}</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') close(false); };
  const close = ok => {
    o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key);
    if (ok) { mktDone(on); pfRe(); }
    const b = document.querySelector('#view [data-set="mkt"]'); if (b) b.focus();
  };
  o.onclick = e => { if (e.target === o) close(false); };
  o.querySelector('[data-nfback]').onclick = () => close(false);
  o.querySelector('[data-mkok]').onclick = () => close(true);
  document.addEventListener('keydown', key);
  requestAnimationFrame(() => o.querySelector('[data-nfback]').focus());
}
document.addEventListener('change', e => {   // 메일 받지 않는 시간: 시작을 끝 뒤로 옮기면 끝을 한 시간 뒤로
  const sel = e.target.closest('[data-qt]'); if (!sel || current[0] !== 'settings') return;
  const k = sel.dataset.qt; S.set[k] = +sel.value;
  if (ST_H.indexOf(S.set.qTo) <= ST_H.indexOf(S.set.qFrom)) S.set.qTo = ST_H[ST_H.indexOf(S.set.qFrom) + 1];
  pfRe(); document.querySelector(`#view [data-qt="${k}"]`)?.focus();
  toast(`${stH(S.set.qFrom)}부터 ${stH(S.set.qTo)}까지 메일을 받지 않아요`);
});
function doLogout() { S.auth = false; S.panel = 'dash'; S.nudged = false; S.careers = []; S.fresh = false; S.later = false; S.joined = false; toast('로그아웃했어요'); go('guest'); }
function pfSave(k) {
  if (k === 'nick') {   // 닉네임 = 화면 전체에 쓰는 이름(NAME)
    const v = document.getElementById('pfNick').value; if (lgNickMsg(v) || v === NAME) return;
    NAME = v; S.pfEdit = null; renderChrome(current[0]); renderDash(); renderProfile(); toast('닉네임을 저장했어요'); return;
  }
  const inp = document.getElementById('pfIn'), l = PF_F.find(f => f[0] === k)[1], raw = inp ? inp.value : '';
  if (pfRule(k, raw)) return;
  if (k === 'addr') { if (!pfAddrDirty()) return; S.me.addr = { ...S.pfA.pick, det: raw.trim().replace(/\s+/g, ' ') }; }   // 우편번호 + 기본 주소 + 상세 주소
  else S.me[k] = k === 'phone' ? telFmt(telDig(raw)) : raw.trim().replace(/\s+/g, ' ');
  S.pfEdit = null;
  renderProfile(); toast(`${l}${josa(l, '을', '를')} 저장했어요`);
}
document.addEventListener('click', e => {
  if (current[0] !== 'profile' && current[0] !== 'settings') return;
  const t = e.target.closest('[data-pfe],[data-pfc],[data-pfs],[data-pfpc],[data-pfpic],[data-pfdef],[data-pfset],[data-pfout],[data-pftab],[data-set],[data-stm],[data-sta],[data-pk],[data-secpw],[data-daily],[data-thm],[data-font],[data-pfpriv],[data-logout]'); if (!t || !t.closest('#view')) return; const d = t.dataset;
  if (d.sta) { if (t.disabled) return; if (S.set.auto) return autoSet(false); return autoAsk(); }
  if ('pk' in d) return pkToggle(t);   // 앱 보안설정 › 패스키
  if ('secpw' in d) { S.pwFrom = 'sec'; return; }   // 앱 보안설정 › 비밀번호 변경(주소 이동은 그대로) — 뒤로 · 마치면 보안설정으로   // 설정 › 로그인: 이 기기에서 자동 로그인(켤 때 공용 기기 주의 팝업)
  if (d.stm) { if (t.disabled) return; S.set[d.stm] = !S.set[d.stm]; pfRe(); document.querySelector(`#view [data-stm="${d.stm}"]`)?.focus(); return; }   // 설정 › 알림 받기: 이메일로 함께 받기 · 메일 받지 않는 시간
  if (d.set) { if (d.set === 'mkt') return mktAsk(); S.set[d.set] = !S.set[d.set]; pfRe(); return; }   // 104차: 설정 항목(109차: 설정 화면에서도)
  if (d.daily || d.thm || d.font) { const k = d.daily ? 'daily' : d.thm ? 'theme' : 'font'; S.set[k] = d.daily || d.thm || d.font; if (d.thm) { thmApply(); window.thmSync?.(); } pfRe(); if (d.thm) document.querySelector(`#view [data-thm="${d.thm}"]`)?.focus(); toast('설정을 바꿨어요'); return; }
  if ('pfpriv' in d) { toast('개인정보 처리방침은 준비 중이에요'); return; }
  if ('logout' in d) { doLogout(); return; }
  if (d.pftab) { S.pfTab = d.pftab; S.pfEdit = null; renderProfile(); }
  else if (d.pfe === 'addr') { const a = S.me.addr; if (!a) return pfAddrModal(); S.pfEdit = 'addr'; S.pfA = { pick: { zip: a.zip, base: a.base }, det: a.det || '' }; renderProfile(); }   // 미등록 = 바로 주소 검색 창 · 등록됨 = 주소 칸(상세 주소만 고치거나 다시 검색)
  else if (d.pfe) { S.pfEdit = d.pfe; renderProfile(); }
  else if ('pfc' in d) { S.pfEdit = null; renderProfile(); }
  else if (d.pfs) { if (!t.disabled) pfSave(d.pfs); }
  else if ('pfpc' in d) pfAddrModal();
  else if ('pfpic' in d) document.getElementById('pfFile').click();
  else if ('pfdef' in d) { AV = AV0; renderChrome(current[0]); renderDash(); renderProfile(); toast('기본 사진으로 바꿨어요'); }
  else if ('pfset' in d) openPanel('set');
  else if ('pfout' in d) { S.lv = lvFresh(); go('profile/leave'); }
});
document.addEventListener('change', e => {
  if (e.target.id !== 'pfFile' || !e.target.files[0]) return;
  const r = new FileReader(); r.onload = () => { AV = r.result; renderChrome(current[0]); renderDash(); renderProfile(); toast('프로필 사진을 바꿨어요'); }; r.readAsDataURL(e.target.files[0]);
});
document.addEventListener('keydown', e => {
  const id = e.target.id; if (id !== 'pfIn' && id !== 'pfNick') return;
  if (e.key === 'Escape') { e.preventDefault(); S.pfEdit = null; renderProfile(); return; }
  if (e.key !== 'Enter' || e.isComposing) return;
  e.preventDefault();
  if (id === 'pfIn' && pfEnter) return pfEnter();
  const sv = document.querySelector(`#view [data-pfs="${S.pfEdit}"]`); if (sv && !sv.disabled) pfSave(S.pfEdit);
});
/* 44차(추가 제안): AI 튜터 아이런(iLearn) — GNB 오른쪽 끝 'iLearn에게 물어보기'. 누르면 화면을 갈라 오른쪽에 아이런 창이 열림(참고: showcaseall.labs.hunet.com).
   로고는 참고 페이지의 iLearn 로고(보라 육각형 마크 + 글자) 그대로. 답변은 시안용 예시(추천 질문만 대답) */
const IL_P = '<path d="M5.54774 12.5304C6.13554 12.1935 6.81229 12.084 7.46888 12.2171C7.42997 12.4105 7.40982 12.6081 7.40982 12.8049V19.2278C7.40982 19.7345 7.68288 20.2065 8.12339 20.4602L13.6985 23.6703C13.9369 23.8082 14.1953 23.9122 14.4642 23.9808C14.8074 24.0702 15.1569 24.0993 15.5002 24.0702L12.4569 25.8225C11.6065 26.3133 10.5504 26.3133 9.69991 25.8225L4.12685 22.6125C3.78362 22.415 3.57031 22.0462 3.57031 21.6504V15.2268C3.57031 14.3715 3.974 13.5667 4.6431 13.0496L5.54774 12.5297V12.5304ZM18.5907 14.7208V20.7035C18.5907 21.5589 18.1891 22.363 17.5221 22.878L16.6133 23.4006C16.0456 23.7264 15.389 23.8394 14.7505 23.725V17.1427C14.7512 16.3643 14.3315 15.6393 13.6555 15.2504L8.46246 12.2601C8.22414 12.1228 7.96636 12.0182 7.69678 11.9496C7.36605 11.8636 7.02976 11.8331 6.69834 11.8574L8.77929 10.6388L9.70199 10.1078C10.5524 9.61706 11.6092 9.61706 12.459 10.1078L17.652 13.0981C18.2315 13.4315 18.5907 14.0533 18.5907 14.7201V14.7208ZM18.4086 14.8567L17.7298 14.6917C16.9801 14.5094 16.3944 13.9258 16.2117 13.1771L16.0463 12.4999L15.8809 13.1771C15.6982 13.9251 15.1132 14.5094 14.3628 14.6917L13.6839 14.8567L14.3628 15.0217C15.1125 15.204 15.6982 15.7876 15.8809 16.5362L16.0463 17.2134L16.2117 16.5362C16.3944 15.7883 16.9794 15.204 17.7298 15.0217L18.4086 14.8567Z" fill="#784AF6"/><path d="M11.4092 15.7738L11.5346 15.2588L11.6601 15.7738C11.7987 16.3429 12.243 16.7872 12.8121 16.9258L13.327 17.0513L12.8121 17.1768C12.243 17.3154 11.7987 17.7597 11.6601 18.3288L11.5346 18.8438L11.4092 18.3288C11.2705 17.7597 10.8262 17.3154 10.2572 17.1768L9.74219 17.0513L10.2572 16.9258C10.8262 16.7872 11.2705 16.3429 11.4092 15.7738Z" fill="#784AF6"/><path d="M12.9802 18.8288L13.0383 18.5913L13.0965 18.8288C13.1602 19.0912 13.3658 19.2969 13.6282 19.3606L13.8657 19.4187L13.6282 19.4769C13.3658 19.5406 13.1602 19.7462 13.0965 20.0086L13.0383 20.2461L12.9802 20.0086C12.9165 19.7462 12.7108 19.5406 12.4484 19.4769L12.2109 19.4187L12.4484 19.3606C12.7108 19.2969 12.9165 19.0912 12.9802 18.8288Z" fill="#784AF6"/>', IL_C = '<path d="M58.9921 15.6254V16.2277C59.2399 15.9885 59.5389 15.7962 59.8892 15.651C60.2481 15.5057 60.5899 15.4331 60.9146 15.4331C61.5639 15.4331 62.1022 15.5698 62.5295 15.8432C62.9567 16.1081 63.2942 16.467 63.542 16.9198C63.6787 17.1762 63.7684 17.4624 63.8111 17.7785C63.8624 18.0947 63.888 18.4322 63.888 18.791V22.8026H62.2347V18.791C62.2347 18.5603 62.2176 18.3467 62.1834 18.1502C62.1492 17.9452 62.1065 17.7785 62.0552 17.6504C61.9613 17.4026 61.816 17.2061 61.6195 17.0608C61.423 16.9156 61.188 16.8429 60.9146 16.8429C60.701 16.8429 60.4959 16.8857 60.2994 16.9711C60.1029 17.0565 59.9234 17.1719 59.7611 17.3171C59.5987 17.4539 59.462 17.6205 59.3509 17.817C59.2399 18.005 59.1587 18.2058 59.1074 18.4194C59.0733 18.5561 59.0433 18.7398 59.0177 18.9705C59.0006 19.2012 58.9921 19.4917 58.9921 19.842V22.8026H57.3516V15.6254H58.9921Z" fill="currentColor"/><path d="M56.1669 16.8941C55.6286 16.8684 55.1629 17.0009 54.7699 17.2914C54.3768 17.5734 54.1248 17.9493 54.0137 18.4192C53.9795 18.556 53.9496 18.7397 53.924 18.9704C53.9069 19.2011 53.8983 19.4916 53.8983 19.8419V22.8025H52.2578V15.6252H53.8983V16.2276C54.1974 15.9456 54.5434 15.7449 54.9365 15.6252C55.3381 15.5056 55.7482 15.4458 56.1669 15.4458V16.8941Z" fill="currentColor"/><path d="M49.1403 19.214C49.1403 18.838 49.089 18.5005 48.9865 18.2015C48.8839 17.9024 48.7387 17.6504 48.5507 17.4453C48.3713 17.2402 48.1534 17.0864 47.8971 16.9839C47.6493 16.8728 47.3801 16.8173 47.0896 16.8173C46.7991 16.8173 46.5257 16.8771 46.2693 16.9967C46.0216 17.1078 45.8037 17.2701 45.6157 17.4838C45.4363 17.6974 45.2953 17.9494 45.1928 18.2399C45.0902 18.5304 45.039 18.8551 45.039 19.214C45.039 19.5729 45.0902 19.8975 45.1928 20.1881C45.2953 20.4786 45.4363 20.7306 45.6157 20.9442C45.8037 21.1578 46.0216 21.3245 46.2693 21.4441C46.5257 21.5552 46.7991 21.6107 47.0896 21.6107C47.3801 21.6107 47.6493 21.5594 47.8971 21.4569C48.1534 21.3458 48.3713 21.1877 48.5507 20.9827C48.7387 20.7776 48.8839 20.5256 48.9865 20.2265C49.089 19.9274 49.1403 19.5899 49.1403 19.214ZM50.7936 15.6254V22.8026H49.1531V22.1234C48.9224 22.3968 48.6148 22.6104 48.2303 22.7642C47.8543 22.918 47.4741 22.9949 47.0896 22.9949C46.5513 22.9949 46.0557 22.9052 45.6029 22.7257C45.1586 22.5378 44.7698 22.2814 44.4366 21.9567C44.1119 21.6235 43.8556 21.2262 43.6676 20.7648C43.4882 20.2949 43.3984 19.7779 43.3984 19.214C43.3984 18.6501 43.4882 18.1374 43.6676 17.676C43.8556 17.2061 44.1119 16.8088 44.4366 16.4841C44.7698 16.1508 45.1586 15.8945 45.6029 15.7151C46.0557 15.5271 46.5513 15.4331 47.0896 15.4331C47.4741 15.4331 47.8501 15.5015 48.2175 15.6382C48.5849 15.7749 48.8967 15.9671 49.1531 16.2149V15.6254H50.7936Z" fill="currentColor"/><path d="M42.4669 21.2006C42.108 21.7474 41.6423 22.1832 41.0698 22.5079C40.5059 22.8325 39.8907 22.9949 39.2243 22.9949C38.6945 22.9949 38.2075 22.9052 37.7632 22.7257C37.3274 22.5378 36.9515 22.2814 36.6353 21.9567C36.3192 21.6235 36.0757 21.2262 35.9048 20.7648C35.7339 20.2949 35.6484 19.7779 35.6484 19.214C35.6484 18.6501 35.7382 18.1374 35.9176 17.676C36.097 17.2061 36.3405 16.8088 36.6481 16.4841C36.9643 16.1508 37.3317 15.8945 37.7504 15.7151C38.1776 15.5271 38.6304 15.4331 39.1089 15.4331C39.613 15.4331 40.0744 15.5228 40.4931 15.7023C40.9203 15.8817 41.2877 16.1337 41.5953 16.4584C41.9029 16.7746 42.1422 17.1548 42.3131 17.5991C42.4839 18.0349 42.5694 18.5176 42.5694 19.0474V19.8292H37.3659C37.4 20.077 37.4684 20.3077 37.5709 20.5213C37.682 20.7349 37.8144 20.9229 37.9682 21.0852C38.1306 21.2476 38.3186 21.3757 38.5322 21.4697C38.7458 21.5637 38.9765 21.6107 39.2243 21.6107C39.66 21.6107 40.0573 21.4868 40.4162 21.239C40.7836 20.9912 41.0698 20.6751 41.2749 20.2906L42.4669 21.2006ZM40.8776 18.4706C40.7836 17.9921 40.5828 17.5991 40.2752 17.2915C39.9676 16.9754 39.5789 16.8173 39.1089 16.8173C38.6731 16.8173 38.2972 16.9668 37.9811 17.2659C37.6649 17.5564 37.4556 17.958 37.353 18.4706H40.8776Z" fill="currentColor"/><path d="M30.1527 21.3672H35.1896V22.8026H28.4609V13.062H30.1527V21.3672Z" fill="currentColor"/><path d="M26.9205 15.6256V22.8028H25.28V15.6256H26.9205ZM25.2031 13.0366V14.8309H26.9974V13.0366H25.2031Z" fill="currentColor"/>';
const IL_LOGO = `<svg class="il-logo" width="68" height="36" viewBox="0 0 68 36" fill="none" aria-hidden="true">${IL_C}${IL_P}</svg>`;
const IL_MARK = `<svg class="il-mark" viewBox="3.2 9.4 15.8 17.2" fill="none" aria-hidden="true">${IL_P}</svg>`;
const ilBtn = () => `<button class="il-btn ${S.il ? 'on' : ''}" data-il aria-label="iLearn에게 물어보기" aria-expanded="${!!S.il}"><i class="il-glow" aria-hidden="true"></i><i class="il-face" aria-hidden="true"></i><i class="il-hit" aria-hidden="true"></i>${IL_MARK}${IL_LOGO}<span class="il-tx">에게 물어보기</span><i class="il-ring" aria-hidden="true"></i></button>`;   // 층: 빛(뒤) · 흰 면 · 마우스 영역 · 내용 · 흐르는 테두리(앞) — showcase 버튼과 같은 구성
S.il = false; S.ilLog = [];
const ilCareer = () => S.careers[0] || '서비스 기획자';
const ilQs = () => ['내 커리어에 맞는 강의 추천해 줘', `${ilCareer()}에게 필요한 스킬은?`, '스킬 포인트는 어떻게 쌓여?', '스킬 갤럭시는 어떻게 봐?', '멤버십 혜택이 뭐야?'];
function ilAnswer(q) {
  const k = ilCareer();
  if (/강의 추천/.test(q)) return `<p>${esc(k)} 목표에 맞춰 같은 목표의 학습자가 많이 듣는 강의예요</p><ul class="il-l">${POP_PICKS.slice(0, 3).map(cd => { const c = course(cd); return c ? `<li><a href="#c/${cd}">${esc(c.title)}</a></li>` : ''; }).join('')}</ul>`;
  if (/필요한 스킬/.test(q)) { const c = careerOf(k); return `<p>${esc(k)}에게 많이 쓰이는 스킬이에요. 눌러서 바로 볼 수 있어요.</p><ul class="il-l">${(c ? c.pool.slice(0, 5) : []).map(x => `<li><a href="#skills/${encodeURIComponent(x)}">${esc(x)}</a></li>`).join('')}</ul>`; }
  if (/스킬 포인트/.test(q)) return '<p>강의를 마치면 그 강의에 붙은 스킬마다 포인트가 쌓여요. 지금 <b>4,740pt</b>로, 같은 커리어 학습자 중 <b>상위 18%</b>예요.</p>';
  if (/갤럭시/.test(q)) return '<p>홈 맨 위 스킬 갤럭시는 나를 가운데에 두고 스킬 · 콘텐츠 · 커리어가 이어진 모습이에요. 점을 누르면 그쪽으로 펼쳐지고, 휠로 확대 · 축소해요.</p>';
  if (/멤버십/.test(q)) return '<p>멤버십이면 HU 멤버십 콘텐츠와 HU+ 구독서비스(휴넷CEO · 리더십저니)를 함께 볼 수 있어요</p>';
  return '<p>실제 답변은 아직 준비 중이에요. 위의 추천 질문을 눌러 보세요.</p>';
}
function ilRender() {
  const el = document.getElementById('il'); if (!el) return;
  const d = new Date(), day = '일월화수목금토'[d.getDay()], date = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}(${day})`;
  el.innerHTML = `<header class="il-h"><span class="il-ttl">${IL_MARK}<b>AI 튜터 아이런</b></span><button class="il-x" data-ilx aria-label="아이런 닫기">${I.x}</button></header>
    <div class="il-b" id="ilB"><p class="il-note">대화 내용은 서비스 품질 개선을 위해 확인될 수 있어요. 민감한 개인정보는 입력하지 말아 주시고, 답변은 참고용으로만 써 주세요.</p>
      <p class="il-date">${date}</p>
      <div class="il-m il-bot">${IL_MARK}<div><p>${S.auth ? `${NAME}님, ` : ''}안녕하세요!<br>AI 튜터 아이런(iLearn)이에요 😊</p><p>학습과 커리어에 대해 궁금한 것을 물어보세요</p>
        <div class="il-qs">${ilQs().map(q => `<button type="button" data-ilq="${esc(q)}">"${esc(q)}"</button>`).join('')}</div></div></div>
      ${S.ilLog.map(m => m.me ? `<div class="il-m il-me"><p>${esc(m.t)}</p></div>` : `<div class="il-m il-bot">${IL_MARK}<div>${m.h}</div></div>`).join('')}</div>
    <form class="il-f" id="ilF"><textarea id="ilIn" rows="2" placeholder="학습 · 커리어에 대해 궁금한 것을 물어보세요" aria-label="아이런에게 물어보기"></textarea><button class="il-send" aria-label="보내기">${ic('<path d="M12 19V5M6 11l6-6 6 6"/>', 18)}</button></form>`;
  const b = document.getElementById('ilB'); b.scrollTop = b.scrollHeight;
}
function ilAsk(q) { q = q.trim(); if (!q) return; S.ilLog.push({ me: true, t: q }, { h: ilAnswer(q) }); ilRender(); }
function ilSet(on) {
  const el = document.getElementById('il'); if (!el || S.il === on) return;
  S.il = on; document.body.classList.toggle('il-on', on);
  document.querySelectorAll('[data-il]').forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-expanded', on); });
  if (on) {
    ilRender(); el.hidden = false; requestAnimationFrame(() => el.classList.add('in'));
    if (S.auth && wide() && S.dash !== 'closed') { S.ilDash = S.dash; setDash('closed'); try { localStorage.setItem('hu-v5-dash', S.ilDash); } catch (e) {} }   // 화면을 가를 자리를 만들려고 마이 대시보드는 접어 둠(닫으면 되돌림). 저장값은 그대로 두어 새로고침해도 접힌 채 남지 않게
    setTimeout(() => { const t = document.getElementById('ilIn'); if (t && vp() !== 'mo') t.focus(); }, 300);
  } else {
    el.classList.remove('in'); setTimeout(() => { if (!S.il) el.hidden = true; }, 450);
    if (S.ilDash) { const m = S.ilDash; S.ilDash = null; if (S.auth && wide() && S.dash === 'closed') setDash(m === 'full' ? 'open' : m); }
  }
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-il]')) { ilSet(!S.il); return; }
  if (e.target.closest('[data-ilx]')) { ilSet(false); return; }
  const q = e.target.closest('[data-ilq]'); if (q) ilAsk(q.dataset.ilq);
});
document.addEventListener('submit', e => { if (e.target.id !== 'ilF') return; e.preventDefault(); ilAsk(document.getElementById('ilIn').value); });
document.addEventListener('keydown', e => {
  if (e.target.id === 'ilIn' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ilAsk(e.target.value); }
  else if (e.key === 'Escape' && S.il && !document.getElementById('fltOv')) ilSet(false);
});
/* 33차: 메뉴 줄(목록 위 분류 · 2뎁스) — 줄바꿈 대신 한 줄로 옆으로 넘기고, 넘칠 때만 양 끝에 흐림 + 화살표(누르면 70%씩 밀기).
   화면을 다시 그려도(스킬·커리어는 고를 때마다 다시 그림) 넘긴 위치를 기억하고, 고른 항목이 가려지면 보이게 옮긴다 */
const HS_X = {};
function hsUp(el) {
  const inn = document.createElement('div'); inn.className = 'hs-in';
  while (el.firstChild) inn.appendChild(el.firstChild);
  el.classList.add('hs'); el.append(inn);
  el.insertAdjacentHTML('beforeend', `<button class="hs-b l" aria-label="앞 메뉴 보기" tabindex="-1">${I.left}</button><button class="hs-b r" aria-label="뒤 메뉴 보기" tabindex="-1">${I.right}</button>`);
  const key = current[0] + (el.classList.contains('cat2-in') ? ':c2:' + S.cat : ':bar');
  const sync = () => { const max = inn.scrollWidth - inn.clientWidth; el.classList.toggle('can-l', inn.scrollLeft > 2); el.classList.toggle('can-r', inn.scrollLeft < max - 2); };
  const show = (b, smooth) => { const ir = inn.getBoundingClientRect(), br = b.getBoundingClientRect(), pad = 44;
    const d = br.left < ir.left + pad ? br.left - ir.left - pad : br.right > ir.right - pad ? br.right - ir.right + pad : 0; if (d) inn.scrollBy({ left: d, behavior: smooth ? 'smooth' : 'auto' }); };
  el.querySelector('.hs-b.l').onclick = e => { e.stopPropagation(); inn.scrollBy({ left: -inn.clientWidth * .7, behavior: 'smooth' }); };
  el.querySelector('.hs-b.r').onclick = e => { e.stopPropagation(); inn.scrollBy({ left: inn.clientWidth * .7, behavior: 'smooth' }); };
  inn.addEventListener('scroll', () => { HS_X[key] = inn.scrollLeft; sync(); }, { passive: true });
  inn.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b, true); });
  new ResizeObserver(sync).observe(inn);
  inn.scrollLeft = HS_X[key] || 0; const on = inn.querySelector('.on'); if (on) show(on, false);
  sync();
}
new MutationObserver(() => view.querySelectorAll('.bar-f>.pills:first-child:not(.hs), .cat2-in:not(.hs)').forEach(hsUp)).observe(view, { childList: true, subtree: true });
/* 2026-12-07(사용자 지정): 모바일 아래 메뉴가 스크롤에 따라 작아지던 움직임(33차) 없앰 — 바닥에 붙은 고정 바 */
function render() {
  if (document.body.classList.contains('vp-on')) return;   // 해상도 미리보기 중 = 바깥은 그리지 않음(틀 안이 화면)
  const [p, ...rest] = location.hash.slice(1).split('/'), arg = rest.length ? decodeURIComponent(rest.join('/')) : '';
  /* V5 4차(사용자 지정 2026-12-04): 스킬 · 커리어 목록 · 상세(#skills · #careers)는 이전 버전 화면이라 V5에서 쓰지 않음 — 어디서 이 주소로 와도(남은 링크 · 갤럭시 등)
     화면을 바꾸지 않고, 보던 화면(없으면 홈) 그대로 두고 상세 대신 오른쪽 정보 패널(스킬 · 커리어)을 연다 */
  if (p === 'skills' || p === 'careers') {
    const back = current[0] && current[0] !== 'skills' && current[0] !== 'careers' ? current[0] + (current[1] ? '/' + encodeURIComponent(current[1]) : '') : (S.auth ? 'home' : 'guest'), key = arg ? p + '/' + encodeURIComponent(arg) : '';
    history.replaceState(null, '', '#' + back); if (!current[0] || current[0] !== back.split('/')[0]) render();
    if (key && (p === 'skills' ? skillOf(arg) : careerOf(arg))) requestAnimationFrame(() => { if (current[0] === 'galaxy') return gxFocus(key); if (!(PK && PK.key === key && PK.sec.classList.contains('peeking'))) openPeek(pkDock(), key); });
    return;
  }
  const page = ROUTES[p] ? p : 'guest';
  if (INAPP && page !== 'settings' && page !== 'profile') { try { parent.location.hash = location.hash; } catch (e) {} return; }   // 앱 폰 틀 안: 설정 · 회원정보 밖으로 가면 틀을 닫고 바깥(웹)에서 그 화면
  mnavClose();   // 2026-12-07: 전체 메뉴에서 화면을 고르면 메뉴는 닫힘
  closeFinder();   // 2026-12-07: 모바일 찾기 화면은 화면이 바뀌면 닫힘(아래 메뉴 「찾기」는 콘텐츠 목록을 그린 뒤 다시 엶)
  if (page !== 'building') { buildT.forEach(clearTimeout); buildT = []; }
  if (['home', 'myclass', 'onboard', 'mycareer', 'pickcareer', 'building', 'profile', 'settings', 'dashboard', 'myskills', 'mycourses', 'mygalaxy', 'purchases', 'order'].includes(page)) S.auth = true;
  if (page === 'pickcareer' && current[0] !== 'pickcareer') { S.pcWas = [...S.careers]; S.cq = ''; }   // 2026-12-09: 홈 커리어 선택하기 — [취소]로 되돌릴 마이커리어 · 검색칸은 비우고 시작
  if (page === 'dashboard' && current[0] && current[0] !== 'dashboard') S.dashFrom = current[0] + (current[1] ? '/' + encodeURIComponent(current[1]) : '');   // 66차: 마이 대시보드 화면에 들어오기 전 화면
  if (page === 'noti' || page === 'profile' || page === 'settings') S.panel = 'dash';   // 104차: 알림 · 설정 옆 칸 패널은 쓰지 않음
  if (page === 'login' && current[0] !== 'login') S.lgFrom = current[0] ? current[0] + (current[1] ? '/' + encodeURIComponent(current[1]) : '') : null;   // 2026-12-07: 로그인 X로 돌아갈 화면
  if (page === 'login' && current[0] !== 'login' && !S.lgArm) S.lgRet = null; S.lgArm = false;   // 다른 길로 로그인 화면에 오면 돌아갈 곳 없음
  if (page === 'login') S.afterLogin = current[0] === 'galaxy' ? 'galaxy' : ['onboard', 'mycareer', 'building', 'login'].includes(current[0]) ? S.afterLogin : null;   // 75차: 갤럭시 화면에서 로그인하러 가면 끝난 뒤 갤럭시로 돌아온다
  const wasAuth = S.auth;
  if (page === 'guest' || page === 'login') S.auth = false;
  if ((wasAuth && !S.auth) || (page === 'galaxy' && !S.auth && current[0] !== 'galaxy' && !S.gxFocus)) { S.gxIntroDone = false; S.gxGoal = null; try { localStorage.removeItem(GX_LAST_K); } catch (e) {} }   // 110차: 로그아웃하거나 로그인 전 상태로 갤럭시 화면에 들어오면 늘 이용 안내(온보딩)부터('갤럭시에서 보기'로 온 경우만 빼고)
  if (['home', 'myclass', 'dashboard', 'myskills', 'mycourses', 'mygalaxy', 'profile', 'settings', 'noti'].includes(page) && S.auth && !S.careers.length && !S.later) S.careers = [...CR_DEF];   // 최초 로그인 = 마이커리어(서비스 기획자) — 마이커리어는 늘 한 개(사용자 지정 2026-12-04)
  document.body.classList.toggle('bare', ['login', 'onboard', 'mycareer', 'pickcareer', 'building'].includes(page));
  if (S.dash === 'full' && current[0] && (current[0] !== page || current[1] !== arg)) S.dash = 'open';   // 다른 화면으로 가면 크게 보기는 풀린다
  if (page !== 'search' && page !== 'srskills' && page !== 'srcareers') S.srRet = null;
  if (page !== 'dashboard') S.rdMany = false;
  if (page !== 'reviews') { S.rvSort = null; S.rvShown = null; }   // 스파이더 '스킬 많은 분야' 예시 스킬은 마이클래스를 떠나면 없앰
  if (page === 'dashboard' && current[0] !== 'dashboard') S.skView = 'list';   // V5 4차(사용자 지정 2026-12-04): 마이클래스 마이 스킬은 들어올 때마다 늘 목록 보기가 기본(스파이더로 바꿔도 다음에 들어오면 목록)   // 통합검색 ↔ 스킬 전체보기 사이에서만 보던 자리로
  current = [page, arg];
  if (page !== 'galaxy') S.gxFrom = null;   // 103차: 갤럭시 패널 '← 목록' 버튼은 정보 패널에서 갤럭시로 들어온 동안만
  { const dk = document.getElementById('pkDock'); if (dk && dk.classList.contains('peeking')) { dk.classList.remove('peeking'); if (PK && PK.sec === dk) PK = null; } }   // 마이클래스 · 마이 스킬 전체의 정보 패널은 화면을 떠나면 닫힘
  S.dov = false; document.body.classList.remove('dov-open', 'pk-open', 'm-search'); document.documentElement.classList.remove('lock');   // 화면이 바뀌면 서랍·시트·검색 칸은 닫는다
  if (S.fromPeek && location.hash.slice(1) !== S.fromPeek.key && location.hash.slice(1) !== S.fromPeek.from) S.fromPeek = null;
  renderAll(); mainEl.scrollTop = 0; window.scrollTo(0, 0);
  if (S.fromPeek && location.hash.slice(1) === S.fromPeek.key) { const shrink = `<button class="btn line sm ic-only" data-shrink title="패널로 줄이기" aria-label="목록 옆 패널로 줄이기">${I.shrink}</button>`, dr = view.querySelector('.dt-top .dt-r'); if (dr) dr.insertAdjacentHTML('afterbegin', shrink); else view.insertAdjacentHTML('afterbegin', `<div class="dt-tools">${shrink}</div>`); }   // 107차: 상세 위 줄이 있으면 그 오른쪽(갤럭시 버튼 앞)에   // 2026-12-07(사용자 지정): 「패널로 줄이기」 글자 버튼 → 정보 패널 크게 보기와 같은 아이콘 버튼   // 상세 = 줄이기 버튼
  if (S.reopen) { const f = S.reopen; S.reopen = null; if (!onHome()) requestAnimationFrame(() => {   // 목록으로 돌아오면 같은 항목의 패널을 다시 연다
    const card = document.querySelector(`.sec :is(.card,.pv)[data-go="${CSS.escape(f.key)}"]`), sec = card ? card.closest('.sec') : document.querySelector(`[data-pkey="${CSS.escape(f.key)}"]`) ? pkDock() : document.querySelector('.sec.list') || document.querySelector('.sec');
    if (!sec) return; mainEl.scrollTop = f.top || 0; openPeek(sec, f.key); if (dnLast >= 0 && dnOn(DNI[dnLast])) { dnCur = dnLast; dnList(); } }); }   // 패널을 연 뒤 다이렉트 네비 표시도 맞춤(유형별 정보 패널 씬)
  dnSync();   // 다이렉트 네비: 지금 화면 표시
}
document.addEventListener('click', e => {
  const sv = e.target.closest('[data-save]');
  if (sv) { e.stopPropagation(); const k = sv.dataset.save; if (!S.auth) { lgGate({ sel: lgSel(sv, 'data-save') }); return; }
    if (k.startsWith('s:')) { const s = k.slice(2); S.liked.has(s) ? S.liked.delete(s) : S.liked.add(s); }
    else if (k.startsWith('k:')) { const c = k.slice(2); if (!S.careers.includes(c)) crAsk(c, sv); return; }   // 마이커리어는 늘 한 개 — 정하기 · 바꾸기만(빼기 없음), 바꿀 때는 되물음
    else { S.saved.has(k) ? S.saved.delete(k) : S.saved.add(k); }
    if (sv.closest('.sec, .peek, .sr-l, .lkh')) {   // 목록·패널 안에서는 그 자리만 바꾼다(패널이 닫히지 않게)
      document.querySelectorAll('.card [data-save]').forEach(b => b.classList.toggle('on', savedOn(b.dataset.save)));
      if (PK && PK.sec.isConnected) { const y = PK.sec.querySelector(':scope > .peek .pk-b')?.scrollTop || 0; peekDraw(); const b2 = PK.sec.querySelector(':scope > .peek .pk-b'); if (b2) b2.scrollTop = y; }   // 칩 줄의 찜을 눌러도 읽던 자리 그대로
      renderDash();
      if (current[0] === 'myskills') { const y = mainEl.scrollTop; renderMySkills(); mainEl.scrollTop = y; }
      if (current[0] === 'mycourses') { const y = mainEl.scrollTop; renderMyCourses(); mainEl.scrollTop = y; }   // 정보 패널에서 관심 목록을 켜고 끄면 나의 학습 전체도 바로
      if (current[0] === 'search' || current[0] === 'srskills') { const y = mainEl.scrollTop, f = sv.closest('.sr-l') ? k : null; (current[0] === 'search' ? renderSearch : renderSrSkills)(S.q); mainEl.scrollTop = y; if (f) (view.querySelector(`.sr-l [data-save="${CSS.escape(f)}"]`) || view.querySelector('[data-srlkf]'))?.focus(); }   // 통합검색 줄 핀 = 그 자리에서 켜고 끔
    } else renderAll();
    return; }
  const gg = e.target.closest('[data-gxgo]');
  if (gg) { const id = gg.dataset.gxgo; if (gg.hasAttribute('data-gxhome') || !GX.doc) { go(S.auth ? 'home' : 'guest'); return; }   // 대시보드에서 고르면 갤럭시가 그 노드로 이동
    const it = GX.doc.querySelector(`#list .item[data-id="${CSS.escape(id)}"]`); if (it) it.click(); const fr = document.getElementById('gxF'); if (fr && document.getElementById('gx').classList.contains('gx-mini')) gxOpen(); if (S.dov) dovSet(false); mainEl.scrollTo({ top: 0, behavior: 'smooth' }); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const mt = e.target.closest('[data-mctab]'); if (mt) { S.mcTab = mt.dataset.mctab; go('mycourses'); return; }   // 2026-12-04: 옛 '전체 보기'도 나의 학습 전체로
  const rb = e.target.closest('[data-rail]');
  if (rb) { const tr = rb.closest('.sec, .dtp-recs').querySelector('.rail-track'); if (tr) railGo(tr, +rb.dataset.rail); return; }
  const pkb = e.target.closest('[data-pkey]'), ib = e.target.closest('a,button'); if (pkb && (!ib || ib === pkb || !pkb.contains(ib))) { pkOpenKey(pkb.dataset.pkey); return; }   // 카드 안 버튼(담기 등)은 패널을 열지 않음   // 마이클래스 · 마이 스킬 전체 스킬 → 오른쪽 정보 패널
  const pn = e.target.closest('[data-pk]');
  if (pn) { const v = pn.dataset.pk; if (v === 'x') closePeek(PK.sec); else if (v === 'back') { if (PK.hist && PK.hist.length) { PK.key = PK.hist.pop(); PK.i = PK.keys.indexOf(PK.key); peekDraw(); } } else if (v === 'gx') gxWarp(PK.key); else if (v === 'full') { S.fromPeek = { from: location.hash.slice(1) || 'contents', key: PK.key, top: mainEl.scrollTop }; go(PK.key); } else stepPeek(+v); return; }
  if (e.target.closest('[data-shrink]')) { const f = S.fromPeek; S.fromPeek = null; S.reopen = f; go(f.from); return; }
  const pp = e.target.closest('[data-peek]');
  if (pp && pp.closest('.dtp')) { const k = pp.dataset.peek; if (k.startsWith('c/')) go(k); else pkOpenKey(k); return; }   // 크게 보기 화면 안: 콘텐츠 = 그 상세로 · 스킬 · 커리어 = 오른쪽 정보 패널
  if (pp && PK) { const key = pp.dataset.peek; if (key === PK.key) return; (PK.hist = PK.hist || []).push(PK.key); PK.key = key; PK.i = PK.keys.indexOf(key); peekDraw(); return; }
  if (e.target.closest('[data-pmbuy]')) { if (S.auth) toast('주문서로 이어져요'); else { const b = e.target.closest('[data-pmbuy]'); lgGate({ sel: b.closest('.peek') ? '.peek .pk-act [data-pmbuy]' : '.dtp .pk-act [data-pmbuy]' }); } return; }   // 프리미엄 신청하기(로그아웃) → 로그인 → 보던 패널로 돌아와 주문서로(정책서 프리미엄 §7)
  if (e.target.closest('[data-apply]')) { if (S.auth) toast('학습 화면으로 이어져요'); else { const b = e.target.closest('[data-apply]'); lgGate({ sel: b.closest('.pk-act, .dtp-hs') ? (b.closest('.peek') ? '.peek .pk-act [data-apply]' : '.dtp .pk-act [data-apply]') : null }); } return; }   // 2026-12-06: 로그인 전 [학습하기] → 로그인 → 보던 화면 + 그 정보 패널로 돌아옴(lgBack)
  const t = e.target.closest('[data-go]'); if (!t || e.target.closest('a,button')) return;
  const sec = (t.classList.contains('card') || t.classList.contains('pv')) && t.closest('.sec');   // 2026-12-05: 프리미엄 화면 세로 카드(.pv)도 정보 패널로(홈에서는 상세)   // 87차: 이번 주 인기 콘텐츠 카드도 오른쪽 정보 패널로(바로 상세로 가던 것 바꿈)
  if (sec && !onHome()) { if (PK && PK.sec === sec && PK.key === t.dataset.go && sec.classList.contains('peeking')) closePeek(sec); else openPeek(sec, t.dataset.go); return; }
  go(t.dataset.go);
});
document.getElementById('scrim').onclick = () => { if (S.dov) dovSet(false); if (PK && PK.sec.isConnected) closePeek(PK.sec); };
addEventListener('keydown', e => { if (e.key === 'Escape' && S.dov) dovSet(false); });
/* 다이렉트 네비(프로토타입 도구 · V5 4차, 예전 버전 전환 막대를 대신함): 마우스를 브라우저 아래 끝에 0.5초 머물면 아래에서 올라옴(사용자 지정 — 전에는 1.5초)(터치 화면은 '바로 가기' 손잡이).
   화면을 묶음별 · 순서대로 바로 열어 봄 — 로그인 단계처럼 주소가 같은 화면은 그 상태를 만들어 그림. ‹ › 또는 ← → = 이전 · 다음 화면(← →는 네비가 닫혀 있어도, 2026-12-09), Esc = 닫기.
   묶음 · 항목은 DN에 한 줄씩 더하면 됨: [이름, '#주소'] 또는 [이름, 로그인 단계, 준비(L), 그린 뒤(), 맞는지()] */
const DN_MEM = 'kim.hunet@example.com', DN_NEW = 'new.user@example.com';
const dnType = (sel, v) => { const i = document.querySelector('#lgStep ' + sel); if (i) { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); } };
const dnJoin = L => { L.email = DN_NEW; L.jvMail = DN_NEW; L.pw = 'hunet2026'; L.nick = lgNickGen(); };
const dnRs = L => { L.email = DN_MEM; L.rs = rsFreshR(L); };
const dnFd = o => L => { L.fd = Object.assign(fdFresh(), o); };
const dnF = (k, v) => () => S.lg.fd && S.lg.fd[k] === v;
const DN_CVM = LG_LEGACY.hunet1234.mail;
const dnCv = (id = 'hunet1234', o = {}) => L => { L.conv = true; L.email = id; cvInit(L); Object.assign(L.cv, o); if (L.cv.sent && !L.cv.ok) rsSend(L.cv); };
const lvDn = (k, o = {}) => () => { pfDn('info'); const { mb, ...lv } = o; S.mb = mbFresh(k, mb || {}); S.lv = lvFresh(Object.assign({ sns: false }, lv)); };   // 회원 탈퇴: 멤버십 상태 + 탈퇴 화면 값
const lvAt = b => current[0] === 'profile' && current[1] === 'leave' && !!S.lv && lvBlock() === b;
/* 다이렉트 네비 '콘텐츠' — 유형별 정보 패널 바로 가기(사용자 지정 2026-12-05): 콘텐츠 목록 + 그 유형 콘텐츠의 정보 패널을 바로 열어 둠(로그인 · 멤버십 상태는 그대로) */
const dnPk = (ty, f) => { let cd = null; const pick = () => cd || (cd = (ALL.find(x => info(x.cd).type === ty && (!f || f(x.cd))) || ALL.find(x => info(x.cd).type === ty)).cd);
  return [() => { S.reopen = { key: `c/${pick()}`, top: 0 }; }, null, () => !!(PK && PK.key === `c/${pick()}` && PK.sec.classList.contains('peeking'))]; };
/* 2026-12-06(사용자 지정): 콘텐츠 상태별 정보 패널 씬 — st(cd) = 상태 만들기, t(cd) = 그 상태가 맞는지(다이렉트 네비 표시용) */
const dnS = (ty, f, st, t = () => true) => { let cd = null; const pick = () => cd || (cd = (ALL.find(x => info(x.cd).type === ty && (!f || f(x.cd))) || ALL.find(x => info(x.cd).type === ty)).cd);
  return [() => { st(pick()); S.reopen = { key: `c/${pick()}`, top: 0 }; }, null, () => !!(PK && PK.key === `c/${pick()}` && PK.sec.classList.contains('peeking')) && t(pick())]; };
const dnRst = () => { S.auth = true; S.done = new Set(); S.ended = new Set(); S.mb = mbFresh('none'); };
const isMem = cd => info(cd).pr.t === 'mem', notFree = cd => info(cd).pr.t !== 'free';
const dnLkCd = ty => (ALL.find(x => x.type === ty && notFree(x.cd)) || ALL.find(x => x.type === ty) || {}).cd;   // 다이렉트 네비 크게 보기: 그 유형의 멤버십 전용(잠기는) 콘텐츠
/* 다이렉트 네비 콘텐츠 상태(2026-12-06): out = 로그아웃 · gen = 일반 회원(로그인 · 멤버십 없음) · mem = 멤버십 회원 */
const dnA = k => { dnRst(); S.flt.lk = false; S.pmSt = {}; S.pmOwn = {}; S.curCase = null; if (k === 'out') S.auth = false; if (k === 'mem') S.mb = mbFresh('y'); };
const dnT = k => k === 'out' ? !S.auth : k === 'gen' ? S.auth && !mbMem() : S.auth && mbMem();
const dnC = (k, ty, f, st, t) => dnS(ty, f, cd => { dnA(k); if (st) st(cd); }, cd => dnT(k) && (!t || t(cd)));
/* 2026-12-08(사용자 지정): 스킬 정보 패널 학습 기록 씬 — 멤버십 회원 · 기본 마이커리어로 기록이 가장 많은 스킬(그 스킬을 주는 콘텐츠가 기록에 있는 것)을 골라,
   그 학습 완료 콘텐츠의 정보 패널을 연 뒤 「학습을 완료하면 이런 스킬을 얻어요」의 그 스킬을 눌러 스킬 정보 패널로(뒤로 가기 = 콘텐츠 패널) */
const dnSkH = () => [() => { dnA('mem'); S.fresh = false; S.careers = [...CR_DEF]; S.crNew = new Set(); let best = null;
    skHistAll().m.forEach((H, k) => { const h = H.find(x => !pmOf(x.c.cd) && info(x.c.cd).type === '과정' && info(x.c.cd).sks.includes(k)); if (h && (!best || H.length > best[2])) best = [k, h.c.cd, H.length]; });
    if (!best) return; const [k, cd] = best; S.dnSkH = 'skills/' + encodeURIComponent(k); S.reopen = { key: `c/${cd}`, top: 0 };
    let n = 0; const tap = () => { const b = document.querySelector(`.peek .pk-s .sk-tag[data-peek="${CSS.escape(S.dnSkH)}"]`); if (b && PK && PK.key === `c/${cd}`) b.click(); else if (n++ < 100) setTimeout(tap, 50); }; setTimeout(tap, 100); },
  null, () => dnT('mem') && !!(PK && S.dnSkH && PK.key === S.dnSkH && PK.sec.classList.contains('peeking'))];
/* 커리큘럼 C안 케이스(2026-12-08 사용자 지정): 같은 과정(일반 회원 — 미리보기가 보임)에 CASE별 예시 데이터를 넣어 정보 패널 · 크게 보기로 봄 */
const CC_CD = 'HLSP91107';
const dnCc = k => dnC('gen', '과정', cd => cd === CC_CD, cd => { S.curCase = { cd, k }; }, () => !!S.curCase && S.curCase.k === k);
const T2_CD = (ALL.find(x => { const f = info(x.cd); return f.type === '과정' && f.showRate && f.pr.t !== 'free' && tchN(x.cd) === 2 && hasIntro(x.cd) && !/북러닝|도서/.test(course(x.cd).title); }) || {}).cd, T5_CD = (ALL.find(x => { const f = info(x.cd); return f.type === '과정' && f.showRate && f.pr.t !== 'free' && tchN(x.cd) === 5 && hasIntro(x.cd) && !/북러닝|도서/.test(course(x.cd).title); }) || {}).cd;   // 강사 여러 명 과정(2026-12-08 — 소개 글 있음, 일반 회원)
const CC_TP_CD = (ALL.find(x => { const f = info(x.cd); return f.type === '과정' && f.showRate && f.pr.t !== 'free' && ccHasTp(x.cd); }) || {}).cd;   // 주제가 있는 실제 과정(일반 회원 — 미리보기 보임)
const dnP = (k, cd, st, own) => [() => { dnA(k); if (st) S.pmSt = { [cd]: st }; if (own) S.pmOwn = { [cd]: own }; S.reopen = { key: `c/${cd}`, top: 0 }; }, null,
  () => { const p = pmOf(cd); return !!(PK && PK.key === `c/${cd}` && PK.sec.classList.contains('peeking')) && dnT(k) && pmSt(p) === (st || p.st) && (pmOwn(p) || null) === (own || null); }];
/* ===== 결제 · 구매내역(2026-12-06 사용자 지정 — 톤 = 설정 · 회원정보 · 마이클래스 화면과 같은 부품) =====
   흐름은 정책서 그대로: 「(완)결제화면」 · 「(완) 구매내역」 · 「(완)결제 정책」
   · 주문서(#order/과정코드) — 콘텐츠 · 과정 · 프리미엄 정보 패널/크게 보기 [구매하기]에서만 들어옴(독립 진입 없음, 장바구니 없음 = 주문 1건에 상품 1개)
     위 → 아래: 주문 상품 → (교재 있는 과정 · 프리미엄) 교재 배송지 → 결제 수단(카드 → 간편결제 → 가상계좌, 처음엔 아무것도 안 고름) → (간편결제) 현금영수증 → 안내사항(미성년자 · 환불 안내 접힘)
     → 결제 금액 + 동의 한 줄(체크 없음) + [결제하기](결제 수단을 골라야 켜짐 · 간편결제는 페이까지) → 고객행복센터 안내. 1차 = 정가 · 할인 · 쿠폰 줄 없음
   · [결제하기] → 결제창(KCP 자리, 카드사 · 할부 / 간편결제 / 은행 · 입금자명 · 현금영수증) → 결제 완료(#order/코드/done) · 가상계좌 = 입금 대기(#order/코드/vbank)
     결제창 취소 = 토스트 + 주문서 그대로, 실패 = 주문서 위 배너(별도 화면 없음, 입력값 유지), 결제대기 주문이 있는 상품 = 팝업으로 막음
   · 구매내역(#purchases) = 마이클래스 쪽 화면(마이클래스 프로필 상자 아이콘에서 들어옴 — 정책서는 설정 팝업 왼쪽 메뉴 3번째, 흔한 구조인 '마이페이지 안 주문 내역'으로 옮김, 2026-12-06 사용자 지정)
     → 주문 상세(#purchases/주문번호) → 환불 신청(#purchases/refund/주문번호) · 주문 취소(결제대기) · 계좌 다시 입력(가상계좌 환불 계좌 불일치) */
const OD_PAY = [['card', '신용/체크카드'], ['easy', '간편결제'], ['vbank', '가상계좌']];
const OD_EASY = [['kakao', '카카오페이', 'pay'], ['naver', '네이버페이', 'N'], ['toss', '토스페이', 'T']];
const OD_BANK = ['국민은행', '신한은행', '우리은행', '하나은행', 'NH농협은행', 'IBK기업은행', '카카오뱅크', '토스뱅크'];
const OD_INST = ['일시불', '2개월', '3개월', '6개월', '12개월'];
const OD_FAIL = {   // 결제 정책 §4 — 결제사 오류 코드는 보이지 않고 유형별 안내
  limit: '카드 한도나 사용 횟수를 초과했어요. 다른 카드로 다시 시도하거나 카드사에 문의해 주세요.',
  money: '잔액이 부족해요. 잔액을 충전하거나 다른 결제수단으로 다시 시도해 주세요.',
  card: '이 카드로는 결제할 수 없어요. 카드사에 문의하거나 다른 카드를 사용해 주세요.',
  input: '카드 정보가 맞지 않아요. 카드번호·비밀번호 등을 확인하고 다시 시도해 주세요.',
  inst: '선택한 할부로 결제할 수 없는 카드예요. 일시불이나 다른 할부 개월로 다시 시도해 주세요.',
  temp: '일시적인 오류가 생겼어요. 잠시 후 다시 시도해 주세요. 계속 문제가 생기면 고객행복센터로 문의해 주세요.' };
const OD_BAN = {   // 결제화면 §5 · §8 — 한 줄짜리 상단 배너(실패 두 줄 배너와 따로)
  policy: '일시적인 오류로 결제를 진행하지 못했어요. 잠시 후 다시 시도해 주세요.', terms: '약관이 바뀌었어요. 바뀐 약관을 확인하고 다시 결제해 주세요.',
  ended: '판매가 종료된 상품이에요', full: '정원이 모두 찼어요', closed: '모집이 끝난 과정이에요', pre: '아직 모집 전인 과정이에요' };
const OD_BLOCK = ['ended', 'full', 'closed', 'pre'];   // 결제하기 막힘
const OD_RFTXT = {   // 결제화면 §8 환불 안내(기본 접힘) — 2026-12-06(사용자 지정): 문장 → 항목(한 항목 = 한 문장, 마침표 없음)
  course: ['결제일로부터 7일 안에, 아직 학습을 시작하지 않았다면 전액 환불돼요', '영상을 재생하거나 아티클·자료를 열어 학습을 시작한 뒤에는 환불되지 않아요(부분 환불 없음)', '상세 페이지만 본 것은 학습 시작으로 보지 않아요'],
  book: ['결제일로부터 7일 안에, 아직 학습을 시작하지 않았다면 환불돼요', '교재를 이미 받으셨다면 교재비를 뺀 금액이 환불돼요', '영상을 재생하거나 아티클·자료를 열어 학습을 시작한 뒤에는 환불되지 않아요', '상세 페이지만 본 것은 학습 시작으로 보지 않아요'],
  prem: ['개강 전에는 전액 환불돼요', '개강 후에는 7일 안에 학습을 시작하지 않았다면 전액 환불돼요', '학습을 시작했거나 개강 후 7일이 지나면 환불되지 않아요', '교재를 이미 받으셨다면 교재비를 뺀 금액이 환불돼요'] };
const OD_ST = { paid: ['결제완료', 'on'], wait: ['결제대기', 'pay'], rfing: ['환불진행중', 'blue'], rfd: ['환불완료', 'off'], cxl: ['취소완료', 'off'] };
const OD_WHY = ['단순 변심', '실수로 구매했어요', '같은 콘텐츠를 이미 갖고 있어요', '다른 콘텐츠를 구매하려고요', '콘텐츠 설명이 실제와 다른 것 같아요', '기타'];
const OD_CS = 'https://www.hunet.co.kr/CustomerCenter/Index';
const odCsBtn = (t = '고객행복센터 문의') => `<a class="btn line od-csb" href="${OD_CS}" target="_blank" rel="noopener noreferrer">${t}</a>`;
const OD_WARN = ic('<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.01"/>', 20);
const OD_COPY = ic('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>', 16);
const odImg = cd => pmOf(cd) ? `img/premium/${cd}.webp` : `https://hunetdown.cdn.hunet.co.kr/cms/thumbnail/elearning/${cd}.png`;
const odBook = cd => { const c = course(cd), p = pmOf(cd); return p ? `${p.nm} 워크북` : c.title.replace(/\[[^\]]*\]\s*/g, '').replace(/\([^)]*\)/g, '').trim(); };
const odDue = d => { const x = new Date(d.getTime() + 864e5); return `${x.getMonth() + 1}월 ${x.getDate()}일 밤 12시`; };   // 가상계좌 입금 기한 = 발급일 다음 날 밤 12시
const odTel = v => { const d = v.replace(/\D/g, '').slice(0, 11); return d.length < 4 ? d : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`; };
function odProd(cd) {   // 주문 상품 요약 — 썸네일 · 상품명 · 이용 기간 · 금액(1차 = 판매가 한 줄)
  const c = course(cd); if (!c) return null;
  const p = pmOf(cd), f = info(cd), book = hasBook(cd);
  if (p) return { cd, p, title: p.nm, amt: p.now, book, lines: [`2026.${p.open} 개강`, `개강일부터 ${p.months}개월 학습`, ...(book ? ['교재 제공'] : [])] };
  if (f.pr.t !== 'paid') return null;
  return { cd, title: c.title, amt: f.pr.now, book, lines: ['서비스를 제공하는 기간까지 이용', ...(book ? ['교재 제공'] : [])] };
}
const odFresh = cd => ({ cd, from: 'contents', pay: null, easy: null, cr: 'inc', crv: '', err: null, ban: null, busy: false, res: null, sErr: {},
  ship: { name: S.me.name || '', tel: S.me.phone || '', zip: S.me.addr ? S.me.addr.zip : '', base: S.me.addr ? S.me.addr.base : '', det: S.me.addr ? S.me.addr.det || '' : '' } });   // 회원정보 주소가 있으면 미리 채움(주문서에서 고친 값은 회원정보에 저장하지 않음)
function odStart(cd) {   // [구매하기] → 주문서. 보던 화면 · 열려 있던 정보 패널은 [← 이전 화면]으로 돌아갈 때 다시 엶
  S.odRe = PK && PK.sec.isConnected && PK.key ? { key: PK.key, top: mainEl.scrollTop } : null;
  S.od = odFresh(cd); S.od.from = location.hash.slice(1) || 'contents';
  go('order/' + cd);
}
const odBack = () => { const f = (S.od && S.od.from) || 'contents'; if (S.odRe) { S.reopen = S.odRe; S.odRe = null; } go(f); };
function odRe(sel) { const y = mainEl.scrollTop; renderOrder(current[1]); mainEl.scrollTop = y; if (sel) document.querySelector('#view ' + sel)?.focus({ preventScroll: true }); }
function renderOrder(arg) {
  if (!S.auth) return go('login');
  const [cd, step] = String(arg || '').split('/'), P = odProd(cd);
  if (!P) return go('contents');
  if (!S.od || S.od.cd !== cd) S.od = odFresh(cd);
  const O = S.od;
  if (step === 'done' || step === 'vbank') return O.res ? (step === 'done' ? odDoneView(P, O.res) : odVbView(P, O.res)) : go('order/' + cd);
  if (P.p) { const st = pmSt(P.p); if (!['open', 'soon'].includes(st)) O.ban = st; else if (OD_BLOCK.includes(O.ban)) O.ban = null; }   // 프리미엄 = 모집 중 · 마감 임박만
  else if (isEnded(cd)) O.ban = 'ended';
  const block = OD_BLOCK.includes(O.ban), off = !O.pay || (O.pay === 'easy' && !O.easy) || block || O.busy;
  const ban = O.err ? `<div class="od-ban" role="alert">${OD_WARN}<div><b>결제에 실패했어요. 다시 시도해 주세요.</b><p>${OD_FAIL[O.err]}</p></div></div>`
    : O.ban ? `<div class="od-ban${block ? ' end' : ''}" role="alert">${OD_WARN}<div><b>${OD_BAN[O.ban]}</b></div></div>` : '';
  const sh = O.ship, se = O.sErr || {}, fld = (k, l, attr, v, ph) => `<label class="od-fl"><span class="mb-l">${l}</span><input class="od-in${se[k] ? ' bad' : ''}" data-odf="${k}" ${attr} value="${esc(v)}" placeholder="${ph}" aria-invalid="${!!se[k]}">${se[k] ? `<small class="od-er">${se[k]}</small>` : ''}</label>`;
  const ship = !P.book ? '' : `<section class="od-s"><h2 class="od-h">교재 배송지</h2>
      <div class="od-fs">${fld('name', '받는 사람', 'type="text" maxlength="40" autocomplete="name"', sh.name, '이름을 입력해 주세요')}${fld('tel', '연락처', 'type="tel" inputmode="numeric" maxlength="13" autocomplete="tel-national"', sh.tel, '휴대폰 번호를 입력해 주세요')}
        <div class="od-fl"><span class="mb-l">주소</span><div class="od-ad"><button type="button" class="od-in od-adb${se.addr ? ' bad' : ''}" data-odaddr aria-invalid="${!!se.addr}">${sh.base ? `<span class="od-zip num">${sh.zip}</span><span>${esc(sh.base)}</span>` : '<span class="ph">주소를 검색해 주세요</span>'}</button><button type="button" class="btn line od-adf" data-odaddr>주소 찾기</button></div>${se.addr ? `<small class="od-er">${se.addr}</small>` : ''}</div>
        ${fld('det', '상세 주소', 'type="text" maxlength="50" autocomplete="address-line2"', sh.det, '동 · 호수 등 상세 주소를 입력해 주세요')}</div>
      <p class="mb-info od-sn">${P.p ? '교재는 개강일에 맞춰 보내 드려요. 받으신 뒤 취소하면 교재비를 뺀 금액이 환불돼요.' : '교재는 결제가 끝나면 보내 드려요. 받으신 뒤 취소하면 교재비를 뺀 금액이 환불돼요.'}</p></section>`;
  const exp = O.pay === 'card' ? '<p class="mb-info od-x">카드사 · 할부 · 카드번호는 결제창에서 입력해요. HU에는 저장되지 않아요.</p>'
    : O.pay === 'easy' ? `<div class="od-ez" role="radiogroup" aria-label="간편결제 고르기">${OD_EASY.map(([k, n, m]) => `<button type="button" class="od-ezi${O.easy === k ? ' on' : ''}" role="radio" aria-checked="${O.easy === k}" data-odez="${k}"><span class="od-lg ${k}" aria-hidden="true">${m}</span>${n}${O.easy === k ? `<i class="od-ck">${I.check}</i>` : ''}</button>`).join('')}</div>`
    : O.pay === 'vbank' ? `<p class="mb-info od-x">은행 선택, 입금자명, 현금영수증은 결제창에서 입력해요. 발급일 다음 날 밤 12시까지 입금하시면 학습이 열려요.</p>` : '';
  const cr = O.pay !== 'easy' ? '' : `<section class="od-s"><h2 class="od-h">현금영수증</h2>
      <div class="od-seg" role="radiogroup" aria-label="현금영수증 용도">${[['inc', '소득공제용'], ['biz', '지출증빙용']].map(([k, t]) => `<button type="button" class="${O.cr === k ? 'on' : ''}" role="radio" aria-checked="${O.cr === k}" data-odcr="${k}">${t}</button>`).join('')}</div>
      ${fld('crv', O.cr === 'inc' ? '휴대폰 번호' : '사업자등록번호', `type="text" inputmode="numeric" maxlength="${O.cr === 'inc' ? 11 : 10}"`, O.crv, O.cr === 'inc' ? '- 없이 숫자만 입력해 주세요 (선택)' : '- 없이 숫자 10자리 (선택)')}
      <p class="mb-info">페이 머니나 연결된 계좌로 결제한 금액만 발급돼요. 카드로 결제하면 매출전표로 갈음해요.</p></section>`;
  view.innerHTML = `<article class="msg od"><a class="msg-back" href="javascript:void 0" data-odback>${I.left}<span>이전 화면</span></a>
    <h1>주문/결제</h1>${ban}
    <section class="od-s od-s1"><h2 class="od-h">주문 상품</h2><div class="od-prod"><span class="od-th${P.p ? ' pm' : ''}"><img src="${odImg(cd)}" alt="" decoding="async"></span><div class="od-pi"><b>${esc(P.title)}</b>${P.lines.map(t => `<span>${t}</span>`).join('')}<strong class="num">${won(P.amt)}</strong></div></div></section>
    ${ship}
    <section class="od-s"><h2 class="od-h" id="odPayT">결제 수단</h2>
      <div class="od-pays" role="radiogroup" aria-labelledby="odPayT">${OD_PAY.map(([k, t]) => `<button type="button" class="od-pm${O.pay === k ? ' on' : ''}" role="radio" aria-checked="${O.pay === k}" data-odpm="${k}"${O.busy ? ' disabled' : ''}>${t}</button>`).join('')}</div>${exp}</section>
    ${cr}
    <section class="od-s"><h2 class="od-h">안내사항</h2><p class="mb-info">만 19세 미만 미성년자의 계약은 법정대리인의 동의 없이 체결된 경우 취소될 수 있어요</p>
      <details class="od-rf"><summary>환불 안내<span>자세히 보기${I.down}</span></summary><ul>${OD_RFTXT[P.p ? 'prem' : P.book ? 'book' : 'course'].map(t => `<li>${t}</li>`).join('')}</ul></details></section>
    <div class="od-bar"><div class="od-tot"><span>결제 금액</span><b class="num">${won(P.amt)}</b></div>
      <p class="od-ag">주문 내용을 확인했고 <button type="button" class="od-lk" data-oddoc>취소·환불 정책</button>에 동의합니다</p>
      <button type="button" class="btn ink od-go" data-odpay${off ? ' disabled' : ''}>${O.busy ? mbSpin('결제 진행 중입니다') : '결제하기'}</button></div>
    <p class="od-cs">계속 문제가 발생하면 고객행복센터로 문의해 주세요<a href="${OD_CS}" target="_blank" rel="noopener noreferrer">고객행복센터 문의하기${I.right}</a></p></article>`;
}
function odShipErr(s) {   // 교재 배송지 — 모두 필수(정책서 §2-1), 상세 주소 50자 · 쓸 수 있는 글자 = 회원정보와 같음
  const e = {};
  if (!s.name.trim()) e.name = '받는 사람을 입력해 주세요';
  if (!s.tel.trim()) e.tel = '연락처를 입력해 주세요'; else if (!/^01[016789]-\d{3,4}-\d{4}$/.test(s.tel)) e.tel = '올바른 휴대폰 번호 형식이 아니에요';
  if (!s.base) e.addr = '교재를 받을 주소를 입력해 주세요';
  if (!s.det.trim()) e.det = '상세 주소를 입력해 주세요'; else if (/[^가-힣a-zA-Z0-9\s\-,.#()/~]/.test(s.det)) e.det = '상세 주소에 사용할 수 없는 문자가 있어요';
  return e;
}
function odPay() {
  const O = S.od, P = odProd(O.cd); if (!P || O.busy) return;
  if (P.book) { O.sErr = odShipErr(O.ship); const k = Object.keys(O.sErr)[0]; if (k) { odRe(k === 'addr' ? '.od-adb' : `[data-odf="${k}"]`); toast(k === 'addr' || k === 'det' ? '교재를 받을 주소를 입력해 주세요' : O.sErr[k]); return; } }
  if (odAll().some(o => o.cd === O.cd && o.st === 'wait')) return odPending();   // 결제대기 주문이 있는 상품 = 결제창을 열지 않음(정책서 §9)
  O.busy = true; O.err = null; if (O.ban === 'policy' || O.ban === 'terms') O.ban = null; odRe();
  setTimeout(() => { if (current[0] === 'order' && S.od === O) odPG(); }, 300);
}
function odAsk({ t, d = '', no = '취소', ok, onOk, opener, cls = '' }) {   // 확인 창(.flt.rs-nf) — 결제 · 구매내역 공용
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt rs-nf ${cls}" role="alertdialog" aria-modal="true" aria-labelledby="odaT"${d ? ' aria-describedby="odaD"' : ''}><div class="rs-nf-b"><h2 id="odaT">${t}</h2>${d ? `<p id="odaD">${d}</p>` : ''}</div>
    <footer class="flt-f"><button type="button" class="btn line" data-odano>${no}</button><button type="button" class="btn ink" data-odaok>${ok}</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(false); } };
  const close = y => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); if (y) onOk(); else if (opener && opener.isConnected) opener.focus(); };
  o.onclick = e => { if (e.target === o || e.target.closest('[data-odano]')) close(false); else if (e.target.closest('[data-odaok]')) close(true); };
  document.addEventListener('keydown', key); requestAnimationFrame(() => o.querySelector('[data-odano]').focus());
}
const odPending = () => odAsk({ t: '이미 주문하신 건이 있어요', d: '구매내역에서 주문을 확인해 주세요', no: '닫기', ok: '구매내역 보기', opener: document.querySelector('#view [data-odpay]'),
  onOk: () => { const w = odAll().find(o => o.cd === S.od.cd && o.st === 'wait'); go(w ? 'purchases/' + w.no : 'purchases'); } });
function odDoc() {   // 취소·환불 정책 전문(멤버십 약관 창과 같은 틀 · 확인만)
  const o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt lg-doc" role="dialog" aria-modal="true" aria-labelledby="odDocT"><header class="flt-h"><b id="odDocT">취소·환불 정책</b><button type="button" class="flt-x" data-dclose aria-label="닫기">${I.x}</button></header>
    <div class="flt-b lg-doc-b" tabindex="0"><p class="lg-doc-meta"><span>시행일 ${LG_DOC_DATE}</span></p>${MB_DOC[3] || ''}</div><footer class="flt-f"><button type="button" class="btn ink" data-dclose>확인</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const key = e => { if (e.key === 'Escape') close(); };
  const close = () => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); document.querySelector('#view [data-oddoc]')?.focus(); };
  o.onclick = e => { if (e.target === o || e.target.closest('[data-dclose]')) close(); };
  document.addEventListener('keydown', key); requestAnimationFrame(() => o.querySelector('.flt-x').focus());
}
/* 결제창(KCP 자리 — 멤버십 결제창과 같은 틀). 카드 = 카드사 · 할부 / 간편결제 = 그 페이 인증 / 가상계좌 = 은행 · 입금자명 · 현금영수증(우리 주문서에서는 받지 않음) */
function odPG() {
  const O = S.od, P = odProd(O.cd), m = O.pay, ez = OD_EASY.find(x => x[0] === O.easy);
  document.querySelectorAll('.pg-ov').forEach(x => x.remove());
  const o = document.createElement('div'); o.className = 'flt-ov pg-ov';
  const body = m === 'card' ? `<p class="pg-l" id="odCT">카드사 선택</p><div class="pg-cards" role="radiogroup" aria-labelledby="odCT">${PG_CARDS.map((n, i) => `<button type="button" role="radio" aria-checked="${!i}" class="${i ? '' : 'on'}" data-pgc>${n}</button>`).join('')}</div>
        <label class="pg-l od-pgl" for="odInst">할부</label><select id="odInst" class="od-in od-sel">${OD_INST.map(t => `<option>${t}</option>`).join('')}</select><p class="pg-note">체크카드는 일시불만 돼요. 카드사 인증을 마치면 결제가 끝나요</p>`
    : m === 'easy' ? `<div class="od-pgez"><span class="od-lg ${ez[0]}" aria-hidden="true">${ez[2]}</span><b>${ez[1]}</b><p>${ez[1]} 앱에서 인증을 마치면 결제가 끝나요</p></div>`
    : `<p class="pg-l" id="odBT">입금 은행</p><div class="pg-cards" role="radiogroup" aria-labelledby="odBT">${OD_BANK.map((n, i) => `<button type="button" role="radio" aria-checked="${!i}" class="${i ? '' : 'on'}" data-pgc>${n}</button>`).join('')}</div>
        <label class="pg-l od-pgl" for="odPayer">입금자명</label><input id="odPayer" class="od-in" value="${esc(S.me.name || NAME)}" maxlength="20">
        <p class="pg-l od-pgl">현금영수증</p><div class="od-seg sm" role="radiogroup" aria-label="현금영수증">${['신청 안 함', '소득공제용', '지출증빙용'].map((t, i) => `<button type="button" class="${i ? '' : 'on'}" role="radio" aria-checked="${!i}" data-pgcr>${t}</button>`).join('')}</div>`;
  o.innerHTML = `<div class="flt pg od-pg" role="dialog" aria-modal="true" aria-labelledby="pgT"><div class="pg-h"><b id="pgT">${m === 'card' ? '카드 결제' : m === 'easy' ? '간편결제' : '가상계좌 발급'}</b><span>KCP</span></div>
    <div class="pg-b"><dl class="pg-sum"><div><dt>상품명</dt><dd>${esc(P.title)}</dd></div><div class="pg-tot"><dt>결제 금액</dt><dd>${won(P.amt)}</dd></div></dl>${body}</div>
    <footer class="flt-f"><button type="button" class="btn line" data-pgx>취소</button><button type="button" class="btn ink" data-pgok>${m === 'vbank' ? '계좌 발급받기' : `${won(P.amt)} 결제하기`}</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const close = () => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') cancel(); };
  const cancel = () => { close(); O.busy = false; odRe('[data-odpay]'); toast('결제를 취소했어요. 이어서 진행할 수 있어요.'); };   // 결제창 이탈 · 취소 = 실패가 아님(주문을 만들지 않음)
  o.onclick = e => {
    const c = e.target.closest('[data-pgc], [data-pgcr]'); if (c) { const a = c.hasAttribute('data-pgc') ? '[data-pgc]' : '[data-pgcr]'; c.parentElement.querySelectorAll(a).forEach(x => { x.classList.toggle('on', x === c); x.setAttribute('aria-checked', x === c); }); return; }
    if (e.target.closest('[data-pgx]')) return cancel();
    const ok = e.target.closest('[data-pgok]'); if (!ok) return;
    const pick = o.querySelector('[data-pgc].on')?.textContent, payer = (o.querySelector('#odPayer')?.value || '').trim() || NAME;
    ok.disabled = true; o.querySelector('[data-pgx]').disabled = true; ok.innerHTML = mbSpin(m === 'vbank' ? '발급 중이에요' : '결제 중이에요');
    setTimeout(() => { close(); odOk(m === 'card' ? { card: pick } : m === 'easy' ? { easy: ez[1] } : { bank: pick, payer }); }, 900);
  };
  document.addEventListener('keydown', key); requestAnimationFrame(() => o.querySelector('[data-pgok]').focus());
}
function odOk(r) {   // 결제 성공 → 결제 완료 / 가상계좌 발급 → 입금 대기
  const O = S.od, P = odProd(O.cd), now = new Date(), at = ymd(now, 1), no = `HU-${ymd(now).replace(/\./g, '')}-${100000 + hash(O.cd + now.getTime()) % 900000}`;
  const ship = P.book ? { st: 'ready', book: odBook(O.cd), name: O.ship.name, tel: O.ship.tel, addr: `(${O.ship.zip}) ${O.ship.base} ${O.ship.det}`.trim() } : null;
  const base = { no, cd: O.cd, kind: P.p ? 'prem' : 'course', title: P.title, amt: P.amt, ord: at, src: 'web', ship, open: P.p ? `2026.${P.p.open}` : '' };
  odAll(); O.busy = false;
  if (r.bank) {
    const acct = `${String(hash(no) % 9e7 + 1e7)}-${String(hash(no + 'a') % 9e5 + 1e5)}`;
    O.res = Object.assign(base, { st: 'wait', pay: `가상계좌(${r.bank})`, vb: { bank: r.bank, acct, name: r.payer, due: odDue(now) } });
    S.orders.unshift(O.res); location.replace(`#order/${O.cd}/vbank`); return;
  }
  O.res = Object.assign(base, { st: 'paid', at, rf: 'ok', pay: r.card ? `${r.card} **** ${String(hash(no) % 9000 + 1000)}` : r.easy });
  S.orders.unshift(O.res);
  if (P.p) (S.pmOwn = S.pmOwn || {})[O.cd] = 'wait'; else (S.bought = S.bought || new Set()).add(O.cd);   // 프리미엄 = 개강 전(신청 완료) · 과정 = 바로 학습
  location.replace(`#order/${O.cd}/done`);   // 완료 뒤 뒤로 가기로 주문서에 돌아가 같은 결제를 다시 하지 않게
}
const odRow = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
function odDoneView(P, r) {   // 결제화면 §3 — 결과 + 주문 요약 다섯 줄 + 이메일 · 영수증 안내 + CTA(프리미엄 개강 전 = [신청 내역 보기]만)
  const pre = r.kind === 'prem';
  view.innerHTML = `<article class="msg od od-res"><div class="od-rh"><h1>결제가 완료됐어요</h1><b class="od-amt num">${won(r.amt)}</b></div>
    <dl class="od-dl">${odRow('주문번호', `<span class="num">${r.no}</span>`)}${odRow('상품명', esc(r.title))}${odRow('결제 수단', r.pay)}${odRow('결제 일시', `<span class="num">${r.at}</span>`)}${odRow('결제 금액', `<b class="num">${won(r.amt)}</b>`)}</dl>
    <p class="mb-info od-mail">${pre ? '결제 내역을 가입하신 이메일로 보냈어요' : '결제 내역을 가입하신 이메일로 보냈어요. 영수증은 구매내역에서 볼 수 있어요.'}</p>
    <div class="od-cta">${pre ? `<button type="button" class="btn ink" data-odgo="${r.no}">신청 내역 보기</button>` : `<button type="button" class="btn ink" data-odlearn>학습 시작하기</button><button type="button" class="btn line" data-odgo="">구매내역 보기</button>`}</div></article>`;
}
function odVbView(P, r) {   // 결제화면 §4 — 완료 화면이 아님(성공 문구 · 학습 시작 없음)
  view.innerHTML = `<article class="msg od od-res"><div class="od-rh"><h1>입금하실 계좌가 발급됐어요</h1><b class="od-amt num">${won(r.amt)}</b></div>
    <dl class="od-dl">${odRow('주문번호', `<span class="num">${r.no}</span>`)}${odRow('입금 은행', r.vb.bank)}${odRow('계좌번호', `<span class="od-cp"><span class="num">${r.vb.acct}</span><button type="button" class="btn line sm" data-odcopy="${r.vb.acct}" data-odcpt="계좌번호를 복사했어요">${OD_COPY}복사</button></span>`)}${odRow('예금주', '(주)휴넷')}${odRow('입금자명', esc(r.vb.name))}</dl>
    <p class="mb-info warn od-due">${r.vb.due}까지 입금해 주세요. 기한까지 입금하지 않으면 자동으로 취소돼요. 입금 전에는 학습이 열리지 않아요.</p>
    <div class="od-cta"><button type="button" class="btn ink" data-odback>확인</button></div></article>`;
}
/* ----- 구매내역 ----- */
function odSeed() {   // 예시 주문 — 정책서 주문 상태 5종 · 환불 판정 경우를 한 번씩
  const L = ALL.map(x => x.cd).filter(cd => { const f = info(cd); return f.type === '과정' && f.pr.t === 'paid' && !pmOf(cd); });
  const nb = L.filter(cd => !hasBook(cd)), wb = L.filter(cd => hasBook(cd)), A = cd => info(cd).pr.now, who = S.me.name || '김휴넷', addr = '(08378) 서울 구로구 디지털로 26길 5 에이스하이엔드타워 1차 8층';
  const mk = (cd, o) => Object.assign({ cd, kind: 'course', title: course(cd).title, amt: A(cd), src: 'web', ship: null }, o);
  const pm = PREM_HOME[0];
  return [
    mk(nb[2], { no: 'HU-20261206-297013', ord: '2026.12.06 09:20', st: 'wait', pay: '가상계좌(국민은행)', vb: { bank: '국민은행', acct: '94370201-428115', name: who, due: '12월 7일 밤 12시' } }),
    mk(nb[0], { no: 'HU-20261205-384751', ord: '2026.12.05 14:32', at: '2026.12.05 14:32', st: 'paid', pay: '국민카드 **** 9856', rf: 'ok' }),
    { no: 'HU-20261204-512083', cd: pm.cd, kind: 'prem', title: pm.nm, amt: pm.now, ord: '2026.12.04 10:12', at: '2026.12.04 10:12', st: 'paid', pay: '신한카드 **** 1234', src: 'web', rf: 'ok', open: `2026.${pm.open}`,
      ship: { st: 'ready', book: `${pm.nm} 워크북`, name: who, tel: '010-2468-1357', addr } },
    mk(nb[5], { no: 'HU-20261203-640218', ord: '2026.12.03 21:05', at: '2026.12.04 08:41', st: 'paid', pay: '가상계좌(신한은행)', rf: 'ok' }),
    mk(nb[1], { no: 'HU-20261201-518429', ord: '2026.12.01 19:09', at: '2026.12.01 19:09', st: 'rfing', pay: '신한카드 **** 1234', rfi: { req: '2026.12.03', amt: A(nb[1]) } }),
    mk(nb[6], { no: 'HU-20261130-731560', ord: '2026.11.30 11:47', at: '2026.11.30 15:02', st: 'rfing', pay: '가상계좌(우리은행)', rfi: { req: '2026.12.02', amt: A(nb[6]) }, acctErr: true }),
    mk(wb[0], { no: 'HU-20261128-205947', ord: '2026.11.28 16:20', at: '2026.11.28 16:20', st: 'paid', pay: '카카오페이', rf: 'started',
      ship: { st: 'sent', book: odBook(wb[0]), name: who, tel: '010-2468-1357', addr, sent: '2026.11.29', courier: 'CJ대한통운', inv: '682910345521' } }),
    mk(nb[3], { no: 'HU-20261120-118302', ord: '2026.11.20 13:15', at: '2026.11.20 13:15', st: 'paid', pay: '현대카드 **** 4410', rf: 'd7' }),
    mk(nb[7], { no: 'HU-20261115-402917', ord: '2026.11.15 22:41', at: '2026.11.15 22:41', st: 'paid', pay: 'App Store', src: 'app', rf: 'app' }),
    mk(nb[4], { no: 'HU-20261110-876154', ord: '2026.11.10 08:55', at: '2026.11.10 08:55', st: 'rfd', pay: '네이버페이', rfi: { req: '2026.11.12', amt: A(nb[4]), done: '2026.11.14 14:00' } }),
    mk(nb[8], { no: 'HU-20261102-339470', ord: '2026.11.02 18:30', st: 'cxl', pay: '가상계좌(하나은행)', cxl: { why: '입금 기한 초과', at: '2026.11.04 00:00' } }),
    mk(nb[9], { no: 'HU-20260710-563208', ord: '2026.07.10 16:23', at: '2026.07.10 16:23', st: 'paid', pay: '삼성카드 **** 2087', rf: 'started' }),
    mk(nb[10], { no: 'HU-20260521-904416', ord: '2026.05.21 10:02', at: '2026.05.21 10:02', st: 'rfd', pay: '롯데카드 **** 6631', rfi: { req: '2026.05.23', amt: A(nb[10]), done: '2026.05.27 11:20' } })];
}
const OD_TODAY = new Date(2026, 11, 6);   // 예시 기준일(환불 판정용)
const odH = per => [...per].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const odMbNo = per => `HU-${per.split(' ~ ')[0].replace(/\./g, '')}-${odH(per) % 900000 + 100000}`;   // 결제내역 창과 같은 주문번호
function odMb() {   // 멤버십 결제 건 = 멤버십 이용내역 한 줄 한 건(결제내역 창과 같은 값) — 결제완료 · 환불진행중 · 환불완료만
  const M = S.mb, X = S.odMbX || (S.odMbX = {});   // X = 이 화면에서 환불을 신청한 멤버십 결제 건
  /* 2026-12-06(사용자 지정): 지금 멤버십이 아닌 회원(이용내역 없음)도 구매내역에는 예전 멤버십 결제 건 예시가 보이게 — 연간 구독중 예시에서 이용 중인 줄만 뺀 것 */
  const H = M.hist.length ? M.hist : S.odNoMb ? [] : MB_SCN.y.hist.slice(1);
  return H.map(([nm, per, cur, x = {}], i) => {
    const nx = H[i + 1], st = per.split(' ~ ')[0], chg = nm === '연간' && !!nx && nx[0] === '월간' && nx[1].split(' ~ ')[1] === st;
    const h = odH(per), at = `${st} ${String(9 + h % 12).padStart(2, '0')}:${String(h % 60).padStart(2, '0')}`, amt = chg ? MB_P.y.won - MB_P.m.won : MB_P[nm === '연간' ? 'y' : 'm'].won;
    /* 환불 판정(구매내역 §5-1, 1차): 결제 후 7일 안 · 월→연 변경 차액 = 고객행복센터 안내 / 7일 지난 월간 = 환불 불가 /
       이용 중인 연간 = 잔여 환불(이용한 날 × 월간 정상가 일 단가를 뺀 금액, 0 이하면 환불할 금액 없음) / 끝난 연간 = 환불할 금액 없음 */
    const [y, m, d] = st.split('.').map(Number), days = Math.floor((OD_TODAY - new Date(y, m - 1, d)) / 864e5);
    let rf = 'none0', rfAmt = 0;
    if (days <= 7 || chg) rf = 'cs'; else if (nm === '월간') rf = 'd7';
    else if (cur) { rfAmt = amt - Math.ceil(MB_P.m.won * 12 / 365 * days); rf = rfAmt > 0 ? 'ok' : 'none0'; }
    const no = odMbNo(per), o = { no, kind: 'mb', title: `HU 멤버십 ${nm}`, mb: { nm: `${nm} 멤버십`, per }, amt, rfAmt, cur: !!cur, plan: nm,
      ord: at, at, st: x.st || 'paid', pay: x.pay || M.card || '국민카드 **** 9856', src: x.src || 'web', rf, chg, rfi: x.rfi };
    return X[no] ? Object.assign(o, X[no]) : o;
  });
}
const odAll = () => { if (!S.orders) S.orders = odSeed(); return [...S.orders, ...odMb()].sort((a, b) => b.ord.localeCompare(a.ord)); };
const odFind = no => odAll().find(o => o.no === no);
const odBd = o => `${o.kind === 'mb' ? '<em class="ms-st trial">멤버십</em>' : ''}<em class="ms-st ${OD_ST[o.st][1]}">${OD_ST[o.st][0]}</em>`;
const OD_PER = ['전체', '최근 3개월', '최근 6개월', '기간 직접 선택'];
const OD_WON = ic('<circle cx="12" cy="12" r="9.5"/><path stroke-width="1.5" d="M7.75 7.5l2 9 2.25-6.25 2.25 6.25 2-9M6.9 10.85h10.2M6.9 13.55h10.2"/>', 20);   // 2026-12-08(사용자 지정): 마이클래스 프로필 오른쪽 구매내역 아이콘 = 한화 원(₩). 2026-12-09(사용자 지정): ₩를 동그라미 안에(동전 모양, 안쪽 ₩는 선 1.5로 가늘게 — 20px에서 두 줄이 뭉치지 않게)
const OD_RCPT = ic('<path d="M6 3.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>', 20);
/* 구매내역 목록(#purchases) — 마이클래스 '나의 학습 전체' · 증명서 목록과 같은 틀: ← 마이클래스 · 제목 → 인사 배너 → 머리 줄(고스트 탭 전체 · 과정 · 멤버십 | 기간 드롭다운 · 최신순)
   → 게시판형 줄. 기간 = 콘텐츠 목록 [인기순]과 같은 드롭다운(전체 · 최근 3개월 · 최근 6개월 · 기간 직접 선택 — 직접 선택이면 날짜 두 칸) */
function renderPurchases(arg) {
  if (!S.auth) return go('login');
  if (arg && arg.startsWith('refund/')) return renderOdRefund(arg.slice(7));
  if (arg) return renderOdDetail(arg);
  const all = odAll(), tab = S.odTab || '전체', per = S.odPer || '전체', rg = S.odRg || ['2026-09-01', '2026-12-06'];
  const cut = per === '최근 3개월' ? '2026.09.06' : per === '최근 6개월' ? '2026.06.06' : '';
  const L = all.filter(o => (tab === '전체' || (tab === '멤버십') === (o.kind === 'mb'))
    && (!cut || o.ord >= cut) && (per !== '기간 직접 선택' || (o.ord.slice(0, 10) >= rg[0].replace(/-/g, '.') && o.ord.slice(0, 10) <= rg[1].replace(/-/g, '.'))));
  const n = S.odShown || 20, rows = L.slice(0, n).map(o => `<button type="button" class="nl-it od-it" data-odgo="${o.no}">${o.kind === 'mb' ? `<span class="od-tb mb" aria-hidden="true">${HU_APP}</span>` : `<span class="od-tb"><img src="${odImg(o.cd)}" alt="" loading="lazy"></span>`}
      <span class="nl-b"><b>${esc(o.title)}</b><small><span class="num">${o.ord.slice(0, 10)}</span><i aria-hidden="true">·</i><span class="num">${won(o.amt)}</span></small></span><span class="od-bds">${odBd(o)}${o.acctErr && o.st === 'rfing' ? '<span class="od-sub">계좌 확인 필요</span>' : ''}</span>${I.right}</button>`).join('');
  const tabs = `<div class="msa-f"><div class="pills od-tabs ut" role="group" aria-label="구매내역 종류">${['전체', '과정', '멤버십'].map(t => `<button type="button" class="pill${tab === t ? ' on' : ''}" data-odtab="${t}" aria-pressed="${tab === t}">${t}</button>`).join('')}</div></div>`;
  const body = !all.length ? `<div class="od-empty"><span class="nores-ic">${OD_RCPT}</span><b>구매 내역이 없어요</b><a class="btn line" href="#contents">콘텐츠 둘러보기</a></div>`
    : `${tabs}<div class="msa-hd no-t od-lh"><p class="msa-sum">주문 <b class="num">${L.length}</b></p><div class="msa-hr">${ddPill('odper', per === '전체' ? '전체 기간' : per, OD_PER.map(t => [t, t === '전체' ? '전체 기간' : t]), per, per !== '전체', true)}</div></div>
    ${per === '기간 직접 선택' ? `<div class="od-rg"><input type="date" class="od-in" data-odrg="0" value="${rg[0]}" aria-label="시작일"><span aria-hidden="true">~</span><input type="date" class="od-in" data-odrg="1" value="${rg[1]}" aria-label="종료일"></div>` : ''}
    ${L.length ? `<div class="nl-box od-list">${rows}</div>${L.length > n ? `<div class="more"><button type="button" class="btn line od-more" data-odmore>더보기 <span class="num">${n} / ${L.length}</span></button></div>` : ''}` : `<p class="od-none">${per === '전체' ? `${tab} 구매 내역이 없어요` : '선택한 기간에 구매 내역이 없어요'}</p>`}`;
  view.innerHTML = `<article class="msg msa od od-pl"><a class="msg-back" href="#dashboard">${I.left}<span>마이클래스</span></a><h1>구매내역</h1>${body}</article>`;
}
function odListRe(sel) { const y = mainEl.scrollTop; renderPurchases(''); mainEl.scrollTop = y; if (sel) document.querySelector('#view ' + sel)?.focus({ preventScroll: true }); }
DD_SET.odper = v => { S.odPer = v; S.odShown = 20; odListRe(v === '기간 직접 선택' ? '[data-odrg="0"]' : ''); };
function renderOdDetail(no) {   // 구매내역 §4 — 카드(상태 · 주문번호 · 상품명 · 결제 정보) → 상태별 상자 → 환불 안내 → 버튼(카드 밖, 전체 폭으로 세로로)
  const o = odFind(no); if (!o) return go('purchases');
  const web = o.src === 'web';
  const pay = o.at ? odRow('결제일', `<span class="num">${o.at}</span>`) : '';
  const head = o.kind === 'mb' ? `<dl class="od-dl">${odRow('멤버십명', o.mb.nm)}${odRow('멤버십 기간', `<span class="num">${o.mb.per}</span>`)}</dl>` : `<h2 class="odd-t">${esc(o.title)}</h2>${o.kind === 'prem' ? `<p class="odd-sub">${o.open} 개강</p>` : ''}`;
  const box = (t, rows, tail = '') => `<section class="odd-box"><h3>${t}</h3>${rows ? `<dl class="od-dl">${rows}</dl>` : ''}${tail}</section>`;
  let extra = '';
  if (o.st === 'wait') extra += o.src === 'app' ? `<p class="mb-info warn">결제를 확인하고 있어요. 계속되면 고객행복센터로 문의해 주세요.</p>`
    : box('입금 대기', odRow('입금 은행', o.vb.bank) + odRow('가상계좌', `<span class="od-cp"><span class="num">${o.vb.acct}</span><button type="button" class="btn line sm" data-odcopy="${o.vb.acct}" data-odcpt="계좌번호를 복사했어요">${OD_COPY}복사</button></span>`) + odRow('입금자', esc(o.vb.name)) + odRow('입금 기한', o.vb.due) + odRow('입금할 금액', `<b class="num">${won(o.amt)}</b>`),
      `<p class="mb-info">${o.vb.due}까지 입금해 주세요. 기한이 지나면 자동 취소돼요.</p><button type="button" class="btn line odd-cxl" data-odcxl="${o.no}">주문 취소</button>`);
  if (o.st === 'rfing') extra += (o.acctErr ? `<div class="mb-info warn odd-ae"><p>입력하신 계좌로 환불하지 못했어요. 은행·계좌번호·예금주를 확인하고 다시 입력해 주세요.</p><button type="button" class="btn line" data-odacct="${o.no}">계좌 다시 입력</button></div>` : '')
    + box('환불진행중', odRow('환불 신청일', `<span class="num">${o.rfi.req}</span>`) + odRow(`환불 예상 금액<button type="button" class="od-tip" data-odtip aria-expanded="false" aria-label="환불 예상 금액 안내">${ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>', 16)}</button>`, `<b class="num">${won(o.rfi.amt)}</b>`),
      '<p class="od-tipb" hidden>실제 환불 금액은 검토 결과에 따라 달라질 수 있어요</p>');
  if (o.st === 'rfd') extra += o.rfi.store ? box('환불완료', odRow('환불 방식', 'App Store 환불') + odRow('환불 금액', `<b class="num">${won(o.rfi.amt)}</b>`) + odRow('환불 처리일', `<span class="num">${o.rfi.done}</span>`), '<p class="mb-info">App Store에서 환불한 결제예요. 환불과 함께 멤버십 이용이 끝났어요.</p>')
    : box('환불완료', odRow('환불 신청일', `<span class="num">${o.rfi.req}</span>`) + odRow('환불 금액', `<b class="num">${won(o.rfi.amt)}</b>`) + odRow('환불 처리일', `<span class="num">${o.rfi.done}</span>`), '<p class="mb-info">결제수단에 따라 실제 환불까지 며칠 더 걸릴 수 있어요</p>');
  if (o.st === 'cxl') extra += box('취소 정보', (o.cxl.why ? odRow('취소 사유', o.cxl.why) : '') + odRow('취소 일시', `<span class="num">${o.cxl.at}</span>`));
  const sh = o.ship;
  if (sh && o.st !== 'wait' && !(sh.st === 'ready' && ['cxl', 'rfd'].includes(o.st)))   // 교재 배송 — 입금 확인 뒤부터 · 발송 전에 취소 · 환불된 주문은 숨김
    extra += box('교재 배송', odRow('배송 상태', sh.st === 'sent' ? '<b>발송 완료</b>' : '<b>배송 준비 중</b>') + odRow('도서명', esc(sh.book)) + odRow('받는 사람', esc(sh.name)) + odRow('배송지', esc(sh.addr))
      + (sh.st === 'sent' ? odRow('발송일', `<span class="num">${sh.sent}</span>`) + odRow('운송장 번호', `<span class="od-cp"><span>${sh.courier} <span class="num">${sh.inv}</span></span><button type="button" class="btn line sm" data-odcopy="${sh.inv}" data-odcpt="운송장 번호를 복사했어요">${OD_COPY}복사</button></span>`) : ''),
      sh.st === 'ready' ? `<p class="mb-info">${o.kind === 'prem' ? '교재는 개강일에 맞춰 보내 드려요. 배송지를 바꾸려면 발송 전에 고객행복센터로 문의해 주세요.' : '배송지를 바꾸려면 발송 전에 고객행복센터로 문의해 주세요'}</p>` : '');
  /* 환불 판정(구매내역 §5-1 · §9) — 화면에서 신청 · 환불 불가 · 고객행복센터 안내 · 스토어 안내 */
  const RF_NO = { started: '학습을 시작한 뒤에는 환불되지 않아요.', d7: '결제일로부터 7일이 지났어요.', d7p: '개강일로부터 7일이 지났어요.', none0: '환불할 금액이 없어요.' };
  let note = '', canRf = false;
  if (o.st === 'paid') {
    if (!web) note = '<div class="odd-note"><p>앱에서 결제한 상품은 App Store에서 환불을 신청해 주세요</p><p>앱에서 결제한 상품의 영수증은 App Store에서 볼 수 있어요</p></div>';
    else if (o.rf === 'ok') canRf = true;
    else if (o.rf === 'cs') note = `<div class="odd-note"><p>환불은 고객행복센터로 문의해 주세요</p>${odCsBtn()}</div>`;
    else if (RF_NO[o.rf]) note = `<div class="odd-note"><p><b>이 상품은 환불할 수 없어요.</b> ${RF_NO[o.rf]}</p>${odCsBtn()}</div>`;
  }
  const btns = [web && ['paid', 'rfing', 'rfd'].includes(o.st) ? '<button type="button" class="btn line" data-odrc>영수증 보기</button>' : '',
    canRf ? `<button type="button" class="btn ink" data-odrf="${o.no}">환불 신청</button>` : '',
    o.st === 'paid' && o.kind === 'course' ? '<button type="button" class="btn line" data-odlearn>학습 바로가기</button>' : ''].join('');
  view.innerHTML = `<article class="msg od odd"><a class="msg-back" href="javascript:void 0" data-odlist>${I.left}<span>구매내역</span></a><h1>주문 상세</h1>
    <section class="odd-card"><div class="odd-top"><span class="od-bds">${odBd(o)}</span><span class="odd-no">주문번호 <span class="num">${o.no}</span></span></div>${head}
      <dl class="od-dl">${pay}${odRow('결제 수단', o.pay)}${odRow('결제 금액', `<b class="num">${won(o.amt)}</b>${o.chg ? '<small>월간 → 연간 변경 차액</small>' : ''}`)}</dl></section>
    ${extra}${note}${btns ? `<div class="odd-act">${btns}</div>` : ''}
</article>`;
}
function renderOdRefund(no) {   // 구매내역 §5-2 — 신청하면 되돌릴 수 없음 · 사유 하나(필수) · 상세 사유(선택, 500자 — 2026-12-08 검토 댓글로 「상세 의견」에서 이름 바꿈) · 가상계좌 = 환불 받을 계좌(필수)
  const o = odFind(no); if (!o || o.st !== 'paid' || o.rf !== 'ok' || o.src !== 'web') return go('purchases/' + no);
  const R = S.odRf && S.odRf.no === no ? S.odRf : (S.odRf = { no, why: null, opn: '', bank: '', acct: '', holder: '' });
  const vb = o.pay.startsWith('가상계좌'), sent = o.ship && o.ship.st === 'sent';
  const txt = o.kind === 'mb' ? '이용한 기간을 월간 정상가로 계산해 뺀 금액이 환불돼요. 환불하면 멤버십이 끝나요.' : o.kind === 'prem' ? (sent ? '교재를 이미 받으셨다면 교재비를 뺀 금액이 환불돼요. 환불하면 이 과정을 더는 학습할 수 없어요.' : '환불하면 이 과정을 더는 학습할 수 없어요')
    : o.ship ? '결제일로부터 7일 안이고 아직 학습을 시작하지 않아 환불할 수 있어요. 교재를 이미 받으셨다면 교재비를 뺀 금액이 환불돼요. 환불하면 이 콘텐츠를 더는 학습할 수 없어요.'
    : '결제일로부터 7일 안이고 아직 학습을 시작하지 않아 환불할 수 있어요. 환불하면 이 콘텐츠를 더는 학습할 수 없어요.';
  const ok = R.why != null && (!vb || (R.bank && R.acct.length >= 8 && R.holder.trim()));
  view.innerHTML = `<article class="msg od odr"><a class="msg-back" href="#purchases/${encodeURIComponent(no)}">${I.left}<span>주문 상세</span></a><h1>환불 신청</h1>
    <section class="odd-card"><h2 class="odd-t">${esc(o.title)}</h2><p class="odd-sub"><span class="num">${o.at.slice(0, 10)}</span> 결제 · <span class="num">${won(o.amt)}</span></p>
      <dl class="od-dl odr-amt">${odRow('환불 예상 금액', `<b class="num">${won(o.rfAmt || o.amt)}</b>`)}</dl><p class="mb-info">실제 환불 금액은 검토 결과에 따라 달라질 수 있어요</p></section>
    <p class="mb-info odr-txt">${txt}</p>
    <p class="mb-info warn">신청하면 되돌릴 수 없어요. 취소하시려면 고객행복센터로 문의해 주세요.</p>
    <div class="mb-fs mbq-fs"><p class="mb-l" id="odWhyT">환불 사유 <small>필수</small></p><div class="mb-whys" role="radiogroup" aria-labelledby="odWhyT">${OD_WHY.map((t, i) => `<button type="button" class="mb-ro${R.why === i ? ' on' : ''}" role="radio" aria-checked="${R.why === i}" data-odwhy="${i}"><i class="mb-rd" aria-hidden="true"></i>${t}</button>`).join('')}</div>${R.why == null ? '<small class="od-hint">환불 사유를 선택해 주세요</small>' : ''}</div>
    <label class="mb-fs mbq-fs"><span class="mb-l">상세 사유 <small>선택</small></span><textarea class="mb-ta" data-odopn maxlength="500" rows="4" placeholder="서비스를 더 낫게 만드는 데 참고할게요">${esc(R.opn)}</textarea></label>
    ${vb ? `<div class="mb-fs mbq-fs"><p class="mb-l">환불 받을 계좌 <small>필수</small></p>${odAcctFields(R)}</div>` : ''}
    <div class="mbq-act"><button type="button" class="btn line" data-odstop="${no}">취소</button><button type="button" class="btn ink" data-odrfgo="${no}"${ok ? '' : ' disabled'}>환불 신청하기</button></div></article>`;
}
const odAcctFields = R => `<div class="od-acct"><select class="od-in od-sel" data-odac="bank" aria-label="은행"><option value="">은행을 선택해 주세요</option>${OD_BANK.map(b => `<option${R.bank === b ? ' selected' : ''}>${b}</option>`).join('')}</select>
  <input class="od-in" data-odac="acct" inputmode="numeric" maxlength="16" placeholder="계좌번호(- 없이 숫자만)" value="${esc(R.acct)}" aria-label="계좌번호"><input class="od-in" data-odac="holder" maxlength="20" placeholder="예금주" value="${esc(R.holder)}" aria-label="예금주"></div>`;
function odAcctModal(no) {   // 가상계좌 환불 계좌 불일치 → 계좌 다시 입력(구매내역 §4-3)
  const R = { bank: '', acct: '', holder: '' }, o = document.createElement('div'); o.className = 'flt-ov';
  o.innerHTML = `<div class="flt mb-bill od-am" role="dialog" aria-modal="true" aria-labelledby="odAmT"><header class="flt-h"><b id="odAmT">환불 받을 계좌</b><button type="button" class="flt-x" data-amx aria-label="닫기">${I.x}</button></header>
    <div class="flt-b">${odAcctFields(R)}</div><footer class="flt-f"><button type="button" class="btn line" data-amx>닫기</button><button type="button" class="btn ink" data-amok disabled>다시 요청하기</button></footer></div>`;
  document.body.appendChild(o); document.body.classList.add('flt-lock');
  const okB = o.querySelector('[data-amok]'), chk = () => { okB.disabled = !(R.bank && R.acct.length >= 8 && R.holder.trim()); };
  const key = e => { if (e.key === 'Escape') close(); };
  const close = () => { o.remove(); document.body.classList.remove('flt-lock'); document.removeEventListener('keydown', key); document.querySelector('#view [data-odacct]')?.focus(); };
  o.addEventListener('input', e => { const f = e.target.closest('[data-odac]'); if (!f) return; if (f.dataset.odac === 'acct') f.value = f.value.replace(/\D/g, ''); R[f.dataset.odac] = f.value; chk(); });
  o.addEventListener('change', e => { const f = e.target.closest('[data-odac]'); if (f) { R[f.dataset.odac] = f.value; chk(); } });
  o.onclick = e => { if (e.target === o || e.target.closest('[data-amx]')) return close();
    if (e.target.closest('[data-amok]')) { const x = odFind(no); if (x) x.acctErr = false; close(); renderOdDetail(no); toast('입력한 계좌로 환불을 다시 요청했어요'); } };
  document.addEventListener('keydown', key); requestAnimationFrame(() => o.querySelector('[data-odac="bank"]').focus());
}
const odCopy = (v, t) => { try { navigator.clipboard.writeText(v).catch(() => {}); } catch (_) {} toast(t); };
/* 결제 · 구매내역 화면 안 동작 */
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-buy]')) { const b = t.closest('[data-buy]'); e.preventDefault(); if (!S.auth) { lgGate({ sel: b.closest('.peek') ? '.peek .pk-act [data-buy]' : '.dtp .pk-act [data-buy]' }); return; } odStart(b.dataset.buy); return; }
  if (!t.closest('#view .od')) return;
  const q = s => t.closest(s);
  if (q('[data-odback]')) { e.preventDefault(); return odBack(); }
  if (q('[data-odpm]')) { const O = S.od, v = q('[data-odpm]').dataset.odpm; if (O.busy) return; O.pay = v; odRe(`[data-odpm="${v}"]`); return; }
  if (q('[data-odez]')) { const v = q('[data-odez]').dataset.odez; S.od.easy = v; odRe(`[data-odez="${v}"]`); return; }
  if (q('[data-odcr]')) { const v = q('[data-odcr]').dataset.odcr; S.od.cr = v; S.od.crv = ''; odRe(`[data-odcr="${v}"]`); return; }
  if (q('[data-odaddr]')) { const O = S.od; pfAddrModal('', r => { O.ship.zip = r[0]; O.ship.base = r[1]; delete O.sErr.addr; odRe('[data-odf="det"]'); }); return; }
  if (q('[data-oddoc]')) return odDoc();
  if (q('[data-odpay]')) return odPay();
  if (q('[data-odlearn]')) { S.mcTab = '학습 중'; return go('mycourses'); }
  if (q('[data-odgo]')) { const n = q('[data-odgo]').dataset.odgo; return go(n ? 'purchases/' + encodeURIComponent(n) : 'purchases'); }
  if (q('[data-odcopy]')) { const b = q('[data-odcopy]'); return odCopy(b.dataset.odcopy, b.dataset.odcpt); }
  if (q('[data-odlist]')) { e.preventDefault(); return go('purchases'); }
  if (q('[data-odtab]')) { S.odTab = q('[data-odtab]').dataset.odtab; S.odShown = 20; return odListRe(`[data-odtab="${S.odTab}"]`); }
  if (q('[data-odmore]')) { S.odShown = (S.odShown || 20) + 20; return odListRe(); }
  if (q('[data-odrc]')) return toast('영수증은 준비 중이에요');
  if (q('[data-odtip]')) { const b = q('[data-odtip]'), p = view.querySelector('.od-tipb'); if (p) { p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); } return; }
  if (q('[data-odrf]')) { S.odRf = null; return go('purchases/refund/' + encodeURIComponent(q('[data-odrf]').dataset.odrf)); }
  if (q('[data-odwhy]')) { S.odRf.why = +q('[data-odwhy]').dataset.odwhy; const y = mainEl.scrollTop; renderOdRefund(S.odRf.no); mainEl.scrollTop = y; document.querySelector(`#view [data-odwhy="${S.odRf.why}"]`)?.focus({ preventScroll: true }); return; }
  if (q('[data-odstop]')) { const n = q('[data-odstop]').dataset.odstop; S.odRf = null; return go('purchases/' + encodeURIComponent(n)); }
  if (q('[data-odrfgo]')) { const b = q('[data-odrfgo]'), n = b.dataset.odrfgo; odAsk({ t: '환불을 신청할까요?', d: '신청하면 되돌릴 수 없어요. 취소하시려면 고객행복센터로 문의해 주세요.', ok: '환불 신청하기', opener: b,
      onOk: () => { const o = odFind(n), d = new Date(), v = { st: 'rfing', rfi: { req: ymd(d), amt: o.rfAmt || o.amt } }; if (o.kind === 'mb') (S.odMbX = S.odMbX || {})[n] = v; else Object.assign(o, v); S.odRf = null; go('purchases/' + encodeURIComponent(n)); toast('환불 신청이 접수됐어요'); } }); return; }
  if (q('[data-odcxl]')) { const b = q('[data-odcxl]'), n = b.dataset.odcxl; odAsk({ t: '주문을 취소할까요?', no: '아니요', ok: '주문 취소', opener: b,
      onOk: () => { const o = odFind(n); if (o) { o.st = 'cxl'; o.cxl = { why: '사용자 취소', at: ymd(new Date(), 1) }; } renderOdDetail(n); toast('주문이 취소됐어요'); } }); return; }
  if (q('[data-odacct]')) return odAcctModal(q('[data-odacct]').dataset.odacct);
});
document.addEventListener('input', e => {
  const f = e.target.closest('#view .od [data-odf], #view .od [data-odac], #view .od [data-odopn], #view [data-odrg]'); if (!f) return;
  if (f.dataset.odf) { const O = S.od, k = f.dataset.odf;
    if (k === 'tel') { f.value = odTel(f.value); O.ship.tel = f.value; } else if (k === 'crv') { f.value = f.value.replace(/\D/g, ''); O.crv = f.value; } else O.ship[k] = f.value;
    if (O.sErr[k]) { delete O.sErr[k]; f.classList.remove('bad'); f.removeAttribute('aria-invalid'); f.parentElement.querySelector('.od-er')?.remove(); } return; }
  if (f.dataset.odrg) { const r = S.odRg || ['2026-09-01', '2026-12-06']; r[+f.dataset.odrg] = f.value; S.odRg = r; return; }
  const R = S.odRf; if (!R) return;
  if (f.hasAttribute('data-odopn')) { R.opn = f.value; return; }
  if (f.dataset.odac === 'acct') f.value = f.value.replace(/\D/g, '');
  R[f.dataset.odac] = f.value; odRfChk();
});
document.addEventListener('change', e => {
  const f = e.target.closest('#view [data-odrg], #view .od select[data-odac]'); if (!f) return;
  if (f.dataset.odrg) { odListRe(); return; }
  if (S.odRf) { S.odRf[f.dataset.odac] = f.value; odRfChk(); }
});
const odRfChk = () => { const R = S.odRf, o = R && odFind(R.no), b = document.querySelector('#view [data-odrfgo]'); if (!o || !b) return; const vb = o.pay.startsWith('가상계좌'); b.disabled = !(R.why != null && (!vb || (R.bank && R.acct.length >= 8 && R.holder.trim()))); };
/* 다이렉트 네비 '결제' 묶음 */
const OD_DEMO = (() => { const L = ALL.map(x => x.cd).filter(cd => { const f = info(cd); return f.type === '과정' && f.pr.t === 'paid' && !pmOf(cd); }); return { c: L.find(cd => !hasBook(cd)), b: L.find(cd => hasBook(cd)), p: (PREM_HOME.find(p => p.st === 'open') || PREM_HOME[0]).cd }; })();
const odDn = (k, o = {}) => () => { S.auth = true; S.orders = null; S.odMbX = {}; const cd = OD_DEMO[k]; S.od = Object.assign(odFresh(cd), { from: 'contents' }, o); S.od.ship = Object.assign(odFresh(cd).ship, o.ship || {}); S.od.sErr = { ...(o.sErr || {}) };
  S.pmOwn = Object.assign({}, S.pmOwn); delete S.pmOwn[cd]; if (S.bought) S.bought.delete(cd); if (k === 'p') S.pmSt = Object.assign({}, S.pmSt, { [cd]: o.pst || 'open' }); };
const odDnRes = (k, st) => () => { odDn(k)(); const P = odProd(OD_DEMO[k]), now = new Date();
  S.od.res = st === 'wait' ? { no: 'HU-20261206-583112', cd: P.cd, kind: P.p ? 'prem' : 'course', title: P.title, amt: P.amt, ord: ymd(now, 1), st: 'wait', pay: '가상계좌(국민은행)', vb: { bank: '국민은행', acct: '94370201-583112', name: S.me.name || NAME, due: odDue(now) } }
    : { no: P.p ? 'HU-20261206-583120' : 'HU-20261206-583117', cd: P.cd, kind: P.p ? 'prem' : 'course', title: P.title, amt: P.amt, ord: ymd(now, 1), at: ymd(now, 1), st: 'paid', pay: '국민카드 **** 9856' }; };
const odDnNo = f => () => { S.auth = true; S.orders = null; S.odMbX = {}; S.odNoMb = false; S.odShown = 20; S.odRf = null; S.odTab = '전체'; S.odPer = '전체'; S.mb = mbFresh('y'); if (f) f(); };
/* 멤버십 결제 건 예시(구매내역 §2 · §5-1 · §7) — 연간 구독중 이용내역(MB_SCN.y)의 n번째 줄 · 다른 멤버십 상태 */
const OD_MBY = MB_SCN.y.hist.map(h => odMbNo(h[1]));
const OD_MBM7 = { st: 'on', plan: 'm', since: '2026년 12월 2일', next: '2027년 1월 2일', end: '2027년 1월 1일', hist: [['월간', '2026.12.02 ~ 2027.01.01', 1], ['월간', '2026.11.02 ~ 2026.12.01'], ['월간', '2026.10.02 ~ 2026.11.01']] };
const OD_MBCHG = { st: 'on', plan: 'y', up: false, next: '2027년 11월 21일', end: '2027년 11월 20일', hist: [['연간', '2026.11.21 ~ 2027.11.20', 1], ['월간', '2026.10.21 ~ 2026.11.21'], ['월간', '2026.09.21 ~ 2026.10.20']] };
const odDnMb = (no, f) => ['#purchases/' + no, odDnNo(f), null, () => current[0] === 'purchases' && current[1] === no];
const OD_SHIP = { name: '김휴넷', tel: '010-2468-1357', zip: '08378', base: '서울 구로구 디지털로 26길 5 에이스하이엔드타워 1차', det: '8층' };
const odAt = () => current[0] === 'order' && !!S.od && !current[1].includes('/');

S.bought = S.bought || new Set();
const DN = [
  /* 2026-12-08(사용자 지정): 묶음 순서 = 주요 화면 → 계정(로그인 · 가입 · 휴넷 아이디 전환 · 비밀번호 재설정 · 휴넷 계정 찾기 · 마이클래스 · 회원정보 · 설정 · 회원 탈퇴) → 콘텐츠 · 커리큘럼 · 모달 → 멤버십 · 결제 */
  ['주요 화면', [['비로그인 홈', '#guest'], ['로그인 홈', '#home', () => { S.later = false; S.careers = [...CR_DEF]; S.crNew = new Set(); }, null, () => !homeLater() && !document.querySelector('.evp-ov')], ['로그인 홈 · 이벤트 팝업', '#home', () => { S.later = false; S.careers = [...CR_DEF]; S.crNew = new Set(); S.evSeen = false; document.querySelector('.evp-ov [data-evx]')?.click(); try { localStorage.removeItem(EVP_KEY); } catch (e) {} }, null, () => !!document.querySelector('.evp-ov')], ['로그인 홈 · 커리어 없음', '#home', () => { S.careers = []; S.later = true; }, null, homeLater], ['로그인 홈 · 커리어 선택하기(취소)', '#pickcareer', () => { S.careers = []; S.later = true; }],   ['프리미엄', '#premium'], ['통합검색 · 결과 많음', `#search/${encodeURIComponent('기획')}`, () => { S.srTab = '전체'; }, null, () => current[0] === 'search' && S.srTab === '전체' && S.q === '기획'], ['통합검색 · 결과 적음', `#search/${encodeURIComponent('예산')}`, () => { S.srTab = '전체'; }, null, () => current[0] === 'search' && S.srTab === '전체' && S.q === '예산'], ['통합검색 · 콘텐츠 탭(유형 칩)', `#search/${encodeURIComponent('리더십')}`, () => { S.srTab = '콘텐츠'; S.srTy = '전체'; }, null, () => current[0] === 'search' && S.srTab === '콘텐츠'], ['통합검색 · 스킬 전체보기', `#srskills/${encodeURIComponent('디자인')}`, () => { S.srOwn = false; S.srCr = ''; S.srLk = false; S.srY = 0; }, null, () => !S.srOwn && !S.srCr && !S.srLk], ['통합검색 · 스킬 전체보기 · 보유 스킬', `#srskills/${encodeURIComponent('디자인')}`, () => { S.auth = true; S.srOwn = true; S.srCr = ''; S.srLk = false; S.srY = 0; }, null, () => !!S.srOwn && !S.srCr], ['통합검색 · 스킬 전체보기 · 커리어 고름', `#srskills/${encodeURIComponent('디자인')}`, () => { S.srOwn = false; S.srCr = 'UX 디자이너'; S.srLk = false; S.srY = 0; }, null, () => !!S.srCr], ['통합검색 · 커리어 전체보기', `#srcareers/${encodeURIComponent('기획')}`, () => { S.srY = 0; }], ['통합검색 · 스킬 전체보기 · 관심 스킬만', `#srskills/${encodeURIComponent('데이터')}`, () => { S.auth = true; S.srOwn = false; S.srCr = ''; S.srLk = true; S.srLkQ = '데이터'; S.srY = 0; }, null, () => !!S.srLk]]],
  ['로그인 · 가입', [   // 2026-12-08(사용자 지정): 유저 흐름 순서 — 방법 고르기 → SNS → 이메일 로그인 → 회원가입(이메일 → 인증 → 비밀번호 → 닉네임 → 약관) → 온보딩 → 마이커리어 → 갤럭시 만들기. 갈래 화면은 갈라지는 화면 바로 뒤
    ['방법 고르기', '#login'],
    ['SNS · 휴넷 계정 확인', 'snsq', L => snsPrep(L, '카카오')],
    ['SNS 가입(닉네임 · 약관)', 'sns', L => snsPrep(L, '카카오')],
    ['이메일 로그인', 'email', null, null, () => !S.lg.join && !S.lg.dup && !S.lg.pwNew && !S.lg.pwBad && (!S.lg.email || S.lg.email.includes('@'))],
    ['이메일 로그인 · 실패', 'email', L => { L.email = DN_MEM; }, () => { dnType('[data-lgin="pw"]', 'hunet12'); lgNext(); }, () => !S.lg.join && !!S.lg.pwBad && S.lg.email.includes('@')],
    ['회원가입', 'email', L => { L.join = true; }, null, () => !!S.lg.join],
    ['회원가입 · 가입된 이메일', 'email', L => { L.email = DN_MEM; L.dup = DN_MEM; }, null, () => !S.lg.join && !!S.lg.dup],
    ['이메일 인증', 'verify', L => { L.join = true; L.email = DN_NEW; L.jv = {}; rsSend(L.jv); }],
    ['비밀번호 만들기', 'newpw', L => { L.join = true; L.email = DN_NEW; L.jvMail = DN_NEW; }],
    ['닉네임', 'nick', L => { L.join = true; dnJoin(L); }],
    ['약관 동의', 'agree', L => { L.join = true; dnJoin(L); }, null, () => !S.lg.conv],
    ['약관 보기', 'agree', L => { L.join = true; dnJoin(L); }, () => lgDoc(0), () => !S.lg.conv],
    ['온보딩 · 가입 직후', '#onboard', () => { S.joined = true; }, null, () => !!S.joined], ['온보딩', '#onboard', () => { S.joined = false; }, null, () => !S.joined], ['마이커리어', '#mycareer'], ['갤럭시 만들기', '#building']]],
  ['휴넷 아이디 전환', [
    ['휴넷 아이디로 로그인', 'email', L => { L.email = 'hunet1234'; }, null, () => !S.lg.join && !S.lg.pwBad && !!S.lg.email && !S.lg.email.includes('@')],
    ['휴넷 아이디로 로그인 · 실패', 'email', L => { L.email = 'hunet9999'; }, () => { dnType('[data-lgin="pw"]', 'hunet2026'); lgNext(); }, () => !S.lg.join && !!S.lg.pwBad && !S.lg.email.includes('@')],
    ['이메일 고르기', 'cv1', dnCv(), null, () => !!S.lg.cv && S.lg.cv.avail && S.lg.cv.pick === 'old'],
    ['다른 이메일 입력', 'cv1', dnCv('hunet1234', { pick: 'new' }), null, () => !!S.lg.cv && S.lg.cv.avail && S.lg.cv.pick === 'new'],
    ['쓸 수 없는 이메일', 'cv1', dnCv('hunet5678'), null, () => !!S.lg.cv && !S.lg.cv.avail],
    ['나가기 확인', 'cv1', dnCv(), () => cvExit()],
    ['인증번호(다른 이메일)', 'cv2', dnCv('hunet1234', { pick: 'new', email: DN_NEW, sent: DN_NEW }), null, () => !!S.lg.cv && !S.lg.cv.lock],
    ['인증번호 · 시간 지남', 'cv2', L => { dnCv('hunet1234', { pick: 'new', email: DN_NEW, sent: DN_NEW })(L); L.cv.exp = Date.now() - 1000; L.cv.lock = 'time'; }, null, () => !!S.lg.cv && S.lg.cv.lock === 'time'],   // 2026-12-04: 시간이 지나거나 5번 틀리면 [인증번호 다시 받기]
    ['인증번호 · 5번 틀림', 'cv2', L => { dnCv('hunet1234', { pick: 'new', email: DN_NEW, sent: DN_NEW })(L); L.cv.tries = 5; L.cv.lock = 'tries'; }, null, () => !!S.lg.cv && S.lg.cv.lock === 'tries'],
    ['비밀번호 만들기', 'cv3', dnCv('hunet1234', { sent: DN_CVM, ok: DN_CVM })],
    ['약관 동의', 'agree', dnCv('hunet1234', { sent: DN_CVM, ok: DN_CVM }), null, () => !!S.lg.conv],
    ['전환 완료', 'cvdone', dnCv('hunet1234', { sent: DN_CVM, ok: DN_CVM })]]],
  ['비밀번호 재설정', [
    ['이메일 입력', 'rs1', dnRs],
    ['가입 안 된 이메일', 'rs1', L => { dnRs(L); L.rs.email = DN_NEW; }, () => rsNext()],   // 버튼을 누른 것처럼(안내 창 + 칸 아래 안내 + 버튼 꺼짐)
    ['인증번호', 'rs2', L => { dnRs(L); rsSend(L.rs); }],
    ['새 비밀번호', 'rs3', dnRs],
    ['같은 비밀번호', 'rs3', L => { dnRs(L); L.rs.np = L.rs.np2 = RS_OLD; }, () => rsNext()],
    ['변경 완료 · 로그인', 'email', L => { L.email = DN_MEM; L.pwNew = true; }, null, () => !!S.lg.pwNew]]],
  ['휴넷 계정 찾기', [
    ['아이디 찾기', 'fd', dnFd({}), null, () => dnF('mode', 'id')() && dnF('via', 'mail')()],
    ['휴대폰 번호로', 'fd', dnFd({ via: 'tel' }), null, dnF('via', 'tel')],
    ['일치 계정 없음', 'fd', dnFd({ name: '홍길동', mail: DN_NEW }), () => rsNext()],
    ['아이디 결과', 'fd2', dnFd({ name: '김휴넷', mail: 'kim@example.com', found: 'hunet1234' }), null, dnF('mode', 'id')],
    ['비밀번호 찾기', 'fd', dnFd({ mode: 'pw' }), null, dnF('mode', 'pw')],
    ['임시 비밀번호 안내', 'fd2', dnFd({ mode: 'pw', id: 'hunet1234', name: '김휴넷', mail: 'kim@example.com', found: 'hunet1234' }), null, dnF('mode', 'pw')]]],
  ['마이클래스', [   // 마이클래스 화면 묶음(사용자 지정 2026-12-04 — 전에는 '주요 화면' 안에 섞여 있었음)   // 왼쪽 메뉴 프로필 '마이클래스'와 같은 화면(학습 현황 · 마이 스킬 · 나의 학습 — 전에는 모바일 아래 메뉴용 강의 목록 #myclass로 감, 2026-12-04 바로잡음. 모바일은 #dashboard가 #myclass + 서랍으로 넘어감)
    ['마이클래스', '#dashboard', () => { S.panel = 'dash'; S.rdMany = false; S.careers = [...CR_DEF]; S.crNew = new Set(); S.mskOpen = false; S.skView = 'list'; S.skT = ''; }, null, () => !S.mskOpen && S.skView !== 'radar' && S.skT !== 'etc'],
    ['마이클래스 · 마이 스킬 펼침', '#dashboard', () => { S.panel = 'dash'; S.rdMany = false; S.careers = [...CR_DEF]; S.crNew = new Set(); S.mskOpen = true; S.skView = 'list'; S.skT = ''; }, null, () => !!S.mskOpen && S.skView !== 'radar' && S.skT !== 'etc'],
    ['마이클래스 · 마이 스킬 그 외 스킬', '#dashboard', () => { S.panel = 'dash'; S.rdMany = false; S.careers = [...CR_DEF]; S.crNew = new Set(); S.mskOpen = false; S.skView = 'list'; S.skT = 'etc'; }, null, () => S.skView !== 'radar' && S.skT === 'etc'],
    ['마이클래스 · 마이 스킬 스파이더', '#dashboard', () => { S.panel = 'dash'; S.careers = [...CR_DEF]; S.crNew = new Set(); S.skView = 'radar'; S.skT = ''; S.rdG = null; S.rdMany = false; }, null, () => S.skView === 'radar' && S.skT !== 'etc' && !S.rdMany && (!S.rdG || S.rdG === 'pm')],
    ['마이클래스 · 마이 스킬 스파이더 · 분야 누름', '#dashboard', () => { S.panel = 'dash'; S.careers = [...CR_DEF]; S.crNew = new Set(); S.skView = 'radar'; S.skT = ''; S.rdG = 'data'; S.rdMany = false; }, null, () => S.skView === 'radar' && S.skT !== 'etc' && !S.rdMany && !!S.rdG && S.rdG !== 'pm'],   // 2026-12-05(사용자 지정): 분야 이름을 누른 뒤(데이터) — 오른쪽 목록이 그 분야로
    ['마이클래스 · 마이 스킬 스파이더 · 스킬 많은 분야(스크롤)', '#dashboard', () => { S.panel = 'dash'; S.careers = [...CR_DEF]; S.crNew = new Set(); S.skView = 'radar'; S.skT = ''; S.rdG = 'pm'; S.rdMany = true; }, null, () => S.skView === 'radar' && !!S.rdMany],   // 2026-12-05(사용자 지정): 오른쪽 목록이 넘쳐 스크롤이 생기는 경우(PM 13개 — 예시 스킬 6개를 더함)
    ['나의 갤럭시', '#mygalaxy', () => { S.careers = [...CR_DEF]; S.crNew = new Set(); }, null, () => current[0] === 'mygalaxy'],
    ['마이 스킬 전체', '#myskills', () => { S.careers = [...CR_DEF]; S.crNew = new Set(); S.mskF = '전체'; S.skT = ''; S.skHide = new Set(); S.mskHidOpen = false; }, null, () => current[0] === 'myskills' && S.mskF !== MSA_LK && S.skT !== 'etc' && !(S.skHide && S.skHide.size)],
    ['마이 스킬 전체 · 그 외 스킬', '#myskills', () => { S.careers = [...CR_DEF]; S.crNew = new Set(); S.mskF = '전체'; S.skT = 'etc'; S.skHide = new Set(); S.mskHidOpen = false; }, null, () => current[0] === 'myskills' && S.mskF !== MSA_LK && S.skT === 'etc'],
    ['마이 스킬 전체 · 관심 스킬', '#myskills', () => { S.careers = [...CR_DEF]; S.crNew = new Set(); S.mskF = MSA_LK; S.skHide = new Set(); S.mskHidOpen = false; if (!S.liked.size) S.liked = new Set(['코칭', '데이터 시각화']); }, null, () => current[0] === 'myskills' && S.mskF === MSA_LK],
    ['마이 스킬 전체 · 숨긴 스킬', '#myskills', () => { S.careers = [...CR_DEF]; S.crNew = new Set(); S.mskF = '전체'; S.skT = ''; S.skHide = new Set(['비즈니스 커뮤니케이션', '협상']); S.mskHidOpen = true; }, null, () => current[0] === 'myskills' && !!(S.skHide && S.skHide.size)],
    ['나의 학습 전체', '#mycourses', () => { S.careers = [...CR_DEF]; S.mcTab = '학습 중'; }, null, () => current[0] === 'mycourses' && !current[1] && !['관심 목록', '증명서'].includes(S.mcTab)],   // 추가 제안(사용자 지정 2026-12-04) — 마이클래스 '나의 학습' 전체보기
    ['나의 학습 전체 · 관심 목록', '#mycourses', () => { S.careers = [...CR_DEF]; S.mcTab = '관심 목록'; if (S.saved.size < 3) S.saved = new Set(['HLAP21002', 'HLSP91107', 'HLAP01419']); }, null, () => current[0] === 'mycourses' && !current[1] && S.mcTab === '관심 목록'],
    ['나의 학습 전체 · 증명서(수강증)', '#mycourses', () => { S.careers = [...CR_DEF]; S.mcTab = '증명서'; S.cvT = 'pdf'; }, null, () => current[0] === 'mycourses' && !current[1] && S.mcTab === '증명서' && S.cvT !== 'badge'],   // 정책서 「(완) 증명서 관리」 기준(2026-12-04)
    ['나의 학습 전체 · 증명서(오픈배지)', '#mycourses', () => { S.careers = [...CR_DEF]; S.mcTab = '증명서'; S.cvT = 'badge'; }, null, () => current[0] === 'mycourses' && !current[1] && S.mcTab === '증명서' && S.cvT === 'badge'],
    ['수강증 보기', '#mycourses/HLSP78181', () => { S.careers = [...CR_DEF]; S.mcTab = '증명서'; S.cvT = 'pdf'; S.cvAsk = false; S.cvFrom = '#mycourses'; if (!S.me.name) S.me.name = '김휴넷'; }, null, () => current[0] === 'mycourses' && !!current[1] && !!S.me.name],
    ['수강증 보기 · 이름 입력', '#mycourses/HLSP78181', () => { S.careers = [...CR_DEF]; S.mcTab = '증명서'; S.cvT = 'pdf'; S.cvFrom = '#mycourses'; S.me.name = ''; }, null, () => current[0] === 'mycourses' && !!current[1] && !S.me.name]]],
  ['회원정보 · 설정', [
    ['기본 정보', '#profile', () => pfDn('info'), null, () => current[1] !== 'pw' && S.pfTab !== 'ms' && !S.pfEdit && !pfSns()],
    ['기본 정보(소셜 계정)', '#profile', () => pfDn('info', null, { sns: true }), null, () => current[1] !== 'pw' && S.pfTab !== 'ms' && !S.pfEdit && pfSns()],
    ['비밀번호 변경', '#profile/pw', () => pfDn('info'), null, () => current[0] === 'profile' && current[1] === 'pw' && !!S.pw && !S.pw.err.cur && !S.pw.err.np],
    ['비밀번호 변경 · 현재 비밀번호 틀림', '#profile/pw', () => { pfDn('info'); S.pw = pwFresh({ cur: 'hunet12', np: 'hunet2027', np2: 'hunet2027', err: { cur: PW_BAD } }); }, null, () => current[1] === 'pw' && !!S.pw && !!S.pw.err.cur],
    ['비밀번호 변경 · 현재와 같음', '#profile/pw', () => { pfDn('info'); S.pw = pwFresh({ cur: 'hunet2026', np: 'hunet2026', np2: 'hunet2026', err: { np: PW_SAME } }); }, null, () => current[1] === 'pw' && !!S.pw && !!S.pw.err.np],
    ['닉네임 바꾸기', '#profile', () => pfDn('info', 'nick'), null, () => S.pfTab !== 'ms' && S.pfEdit === 'nick'],
    ['이름 등록', '#profile', () => pfDn('info', 'name'), null, () => S.pfTab !== 'ms' && S.pfEdit === 'name' && !pfErrOn()],
    ['이름 형식 오류', '#profile', () => pfDn('info', 'name', { v: '김휴넷1' }), null, () => S.pfTab !== 'ms' && S.pfEdit === 'name' && pfErrOn()],
    ['휴대폰 번호 바꾸기', '#profile', () => pfDn('info', 'phone'), null, () => S.pfTab !== 'ms' && S.pfEdit === 'phone' && !pfErrOn()],
    ['휴대폰 번호 형식 오류', '#profile', () => pfDn('info', 'phone', { v: '010-123-45' }), null, () => S.pfTab !== 'ms' && S.pfEdit === 'phone' && pfErrOn()],
    ['주소 검색', '#profile', () => pfDn('info', null, { pc: '' }), null, () => !!PC && PC.res === null],
    ['주소 검색 결과', '#profile', () => pfDn('info', null, { pc: '디지털로' }), null, () => !!PC && !!PC.res],
    ['상세 주소 입력', '#profile', () => pfDn('info', 'addr', { pick: { zip: '08390', base: '서울 구로구 디지털로 300' } }), null, () => !PC && S.pfTab !== 'ms' && S.pfEdit === 'addr'],
    ['설정', '#settings', () => { S.auth = true; S.app = false; }, null, () => current[0] === 'settings' && !current[1] && !S.app && !document.getElementById('alT')],
    ['설정 · 자동 로그인 켜기 확인', '#settings', () => { S.auth = true; S.app = false; S.set.auto = false; S.alAsk = true; }, null, () => !!document.getElementById('alT')],
    ['설정(앱)', '#settings', () => { S.auth = true; S.app = true; }, null, () => current[0] === 'settings' && !current[1] && S.app],
    ['보안설정(앱)', '#settings/security', () => secDn(), null, () => current[1] === 'security' && S.pk !== 'on' && !S.pkErr && !pfSns() && !appQ('#alT')],
    ['보안설정 · 자동 로그인 켜기 확인(앱)', '#settings/security', () => { secDn(); S.set.auto = false; S.alAsk = true; }, null, () => current[1] === 'security' && !!appQ('#alT')],
    ['보안설정 · 패스키 켬(앱)', '#settings/security', () => secDn({ pk: 'on' }), null, () => current[1] === 'security' && S.pk === 'on'],
    ['보안설정 · 패스키 등록 실패(앱)', '#settings/security', () => secDn({ pk: 'off', err: 'fail' }), null, () => current[1] === 'security' && S.pkErr === 'fail'],
    ['보안설정 · 기기에 패스키 없음(앱)', '#settings/security', () => secDn({ err: 'none' }), null, () => current[1] === 'security' && S.pkErr === 'none'],
    ['보안설정 · 소셜 계정(앱)', '#settings/security', () => secDn({ sns: true }), null, () => current[1] === 'security' && pfSns() && S.pk !== 'on' && !S.pkErr],
    ['알림', '#noti', () => { S.auth = true; S.nf = '전체'; S.nUr = false; }, null, () => current[0] === 'noti' && !current[1] && !S.nUr && S.nf !== '계정'], ['알림 · 안 읽음만', '#noti', () => { S.auth = true; S.nf = '전체'; S.nUr = true; }, null, () => current[0] === 'noti' && !current[1] && !!S.nUr && S.nf !== '계정'], ['알림 · 빈 분류(계정)', '#noti', () => { S.auth = true; S.nf = '계정'; S.nUr = false; S.nlPage = 1; }, null, () => current[0] === 'noti' && !current[1] && S.nf === '계정']]],
  ['회원 탈퇴', [   // 정책서 「(완)회원탈퇴」 — 차단 사유는 겹치면 먼저 걸리는 하나만
    ['탈퇴하기(이메일 계정)', '#profile/leave', lvDn('none'), null, () => lvAt('') && !S.lv.sns && !S.lv.err],
    ['비밀번호 틀림', '#profile/leave', lvDn('none', { why: 0, pw: 'hunet12', err: '비밀번호가 올바르지 않아요' }), null, () => lvAt('') && !!S.lv.err],
    ['탈퇴하기(소셜 계정)', '#profile/leave', lvDn('none', { sns: true }), null, () => lvAt('') && S.lv.sns],
    ['최종 확인', '#profile/leave', lvDn('none', { why: 0, pw: 'hunet2026', ask: true }), null, () => !!document.querySelector('.lv-x')],
    ['탈퇴 완료', '#bye', () => lvOut()],
    ['차단 · 구독중', '#profile/leave', lvDn('m'), null, () => lvAt('sub')],
    ['차단 · 결제 확인 필요', '#profile/leave', lvDn('pay'), null, () => lvAt('pay')],
    ['차단 · 환불 진행 중', '#profile/leave', lvDn('exp', { hold: 'refund' }), null, () => lvAt('refund')],
    ['차단 · 결제 결과 확인 중', '#profile/leave', lvDn('exp', { hold: 'paying' }), null, () => lvAt('paying')],
    ['차단 · 월간 해지예약', '#profile/leave', lvDn('m', { mb: { st: 'quit', from: 'on' } }), null, () => lvAt('mq')],
    ['차단 · 연간 해지예약', '#profile/leave', lvDn('y', { mb: { st: 'quit', from: 'on' } }), null, () => lvAt('yq')],
    ['차단 · 연간 해지예약(결제 후 7일 이내)', '#profile/leave', lvDn('y', { mb: { st: 'quit', from: 'on' }, d7: true }), null, () => lvAt('yq7')]]],
  /* 2026-12-06(사용자 지정): 콘텐츠 = 로그아웃 · 일반 회원(로그인 · 멤버십 없음) · 멤버십 회원 세 묶음으로 나눠, 같은 화면을 상태별로 봄 */
  ['콘텐츠 · 로그아웃', [['콘텐츠 목록', '#contents', () => { dnA('out'); S.popOff = false; try { localStorage.removeItem(POP_OFF_K); } catch (e) {} }, null, () => dnT('out') && !popOff()], ['콘텐츠 목록 · 인기 콘텐츠 닫음', '#contents', () => { dnA('out'); S.popOff = true; }, null, () => dnT('out') && popOff()], ['찾기(모바일 전체 화면)', '#contents', () => { dnA('out'); S.fndOpen = true; }, null, () => dnT('out') && !!document.getElementById('fnd')],
    ['정보 패널 · 영상', '#contents', ...dnC('out', '영상', notFree)], ['정보 패널 · 과정', '#contents', ...dnC('out', '과정', cd => info(cd).showRate && hasBook(cd))], ['정보 패널 · 시리즈', '#contents', ...dnC('out', '시리즈')], ['정보 패널 · 아티클(잠금 · 로그인하기)', '#contents', ...dnC('out', '아티클', notFree)], ['정보 패널 · 아티클(무료 · 전문)', '#contents', ...dnC('out', '아티클', cd => info(cd).pr.t === 'free')], ['정보 패널 · 카드뉴스(잠금)', '#contents', ...dnC('out', '카드뉴스', notFree)],
    ['정보 패널 · 프리미엄(신청하기)', '#premium', ...dnP('out', 'HLAP20396')], ['정보 패널 · 프리미엄(정원 마감)', '#premium', ...dnP('out', 'HLSP82939')], ['크게 보기 · 과정', '#c/HLSP91107', () => dnA('out'), null, () => dnT('out') && current[0] === 'c' && current[1] === 'HLSP91107'], ['크게 보기 · 프리미엄', '#c/HLAP01992', () => dnA('out'), null, () => dnT('out') && current[0] === 'c' && current[1] === 'HLAP01992'], ['크게 보기 · 아티클(잠금 · 로그인하기)', `#c/${(ALL.find(x => x.type === '아티클' && notFree(x.cd)) || {}).cd}`, () => dnA('out'), null, () => dnT('out') && current[0] === 'c' && info(current[1]).type === '아티클'], ['크게 보기 · 카드뉴스(잠금 · 로그인하기)', `#c/${dnLkCd('카드뉴스')}`, () => { dnA('out'); S.cnLk = true; }, null, () => dnT('out') && current[0] === 'c' && info(current[1]).type === '카드뉴스']]],   // 2026-12-09(사용자 지정): 카드뉴스 크게 보기도 다이렉트 네비에(로그아웃 · 일반 회원 · 멤버십 회원)   // 2026-12-08(사용자 지정): 로그아웃 아티클 잠금 = 로그인하기
  ['콘텐츠 · 일반 회원', [['콘텐츠 목록', '#contents', () => dnA('gen'), null, () => dnT('gen') && current[0] === 'contents' && !S.flt.lk && !document.querySelector('.sec.peeking')],
    ['콘텐츠 목록 · 관심 목록만', '#contents', () => { dnA('gen'); S.flt.lk = true; if (S.saved.size < 3) S.saved = new Set(['HLAP21002', 'HLSP91107', 'HLAP01419']); }, null, () => dnT('gen') && current[0] === 'contents' && lkOn() && !document.querySelector('.sec.peeking')],
    ['정보 패널 · 영상 · 멤버십 전용(무료체험 전)', '#contents', ...dnC('gen', '영상', isMem, null, () => !trialDone())], ['정보 패널 · 영상 · 멤버십 전용(무료체험 사용함)', '#contents', ...dnC('gen', '영상', isMem, () => { S.mb.trUsed = true; }, () => trialDone())], ['정보 패널 · 영상 · 판매 종료', '#contents', ...dnC('gen', '영상', isMem, cd => S.ended.add(cd), isEnded)], ['정보 패널 · 영상 · 포함 과정(가격)', '#contents', ...dnC('gen', '영상', notFree, null, () => !!document.getElementById('pkInc'))],
    ['정보 패널 · 과정(구매하기)', '#contents', ...dnC('gen', '과정', cd => info(cd).showRate && hasBook(cd))], ['정보 패널 · 과정(교재 없음)', '#contents', ...dnC('gen', '과정', cd => info(cd).showRate && !hasBook(cd))], ['정보 패널 · 과정 · 커리큘럼 주제 있음', '#contents', ...dnC('gen', '과정', cd => cd === CC_TP_CD)], ['정보 패널 · 과정 · 강사 2명', '#contents', ...dnC('gen', '과정', cd => cd === T2_CD)], ['정보 패널 · 과정 · 강사 5명(3명 + 더 보기)', '#contents', ...dnC('gen', '과정', cd => cd === T5_CD, () => { S.tchOpen = null; }, () => S.tchOpen !== T5_CD)], ['정보 패널 · 과정 · 강사 5명 펼침', '#contents', ...dnC('gen', '과정', cd => cd === T5_CD, cd => { S.tchOpen = cd; }, cd => S.tchOpen === cd)], ['크게 보기 · 과정 · 커리큘럼 주제 있음', `#c/${CC_TP_CD}`, () => dnA('gen'), null, () => dnT('gen') && current[0] === 'c' && current[1] === CC_TP_CD], ['정보 패널 · 과정 · 판매 종료', '#contents', ...dnC('gen', '과정', cd => info(cd).showRate, cd => S.ended.add(cd), isEnded)],
    ['정보 패널 · 시리즈', '#contents', ...dnC('gen', '시리즈')], ['정보 패널 · 시리즈(6편 이상 · 목록 스크롤)', '#contents', ...dnC('gen', '시리즈', cd => srEps(cd).length >= 6)], ['정보 패널 · 시리즈(스킬 3줄 넘음 · 더보기)', '#contents', ...dnC('gen', '시리즈', (() => { let mx; return cd => srSks(cd).length >= (mx = mx || Math.max(...ALL.filter(x => info(x.cd).type === '시리즈').map(x => srSks(x.cd).length))); })())],   // 2026-12-08(사용자 지정): 스킬이 3줄을 넘어 「+N개 더보기」가 나오는 시리즈를 바로 보게 — 스킬이 가장 많은 시리즈
    ['정보 패널 · 아티클 · 잠금(무료체험 전)', '#contents', ...dnC('gen', '아티클', notFree, null, () => !trialDone())], ['정보 패널 · 아티클 · 잠금(무료체험 사용함)', '#contents', ...dnC('gen', '아티클', notFree, () => { S.mb.trUsed = true; }, () => trialDone())], ['정보 패널 · 카드뉴스 · 잠금(무료체험 전)', '#contents', ...dnC('gen', '카드뉴스', notFree, null, () => !trialDone())], ['정보 패널 · 카드뉴스 · 잠금(무료체험 사용함)', '#contents', ...dnC('gen', '카드뉴스', notFree, () => { S.mb.trUsed = true; }, () => trialDone())],
    ['정보 패널 · 프리미엄 · 모집 중(구매하기)', '#premium', ...dnP('gen', 'HLAP20396')], ['정보 패널 · 프리미엄 · 마감 임박', '#premium', ...dnP('gen', 'HLSP87152')], ['정보 패널 · 프리미엄 · 온·오프(오프라인 차시)', '#premium', ...dnP('gen', 'HLAP01992')], ['정보 패널 · 프리미엄 · 모집 예정', '#premium', ...dnP('gen', 'HLAP20396', 'pre')], ['정보 패널 · 프리미엄 · 모집 마감', '#premium', ...dnP('gen', 'HLAP20396', 'closed')], ['정보 패널 · 프리미엄 · 정원 마감', '#premium', ...dnP('gen', 'HLSP82939')], ['정보 패널 · 프리미엄 · 신청 완료(개강 대기)', '#premium', ...dnP('gen', 'HLAP20396', null, 'wait')], ['정보 패널 · 프리미엄 · 개강 후(학습하기)', '#premium', ...dnP('gen', 'HLAP20396', null, 'learn')],
    ['크게 보기 · 과정', '#c/HLSP91107', () => dnA('gen'), null, () => dnT('gen') && current[0] === 'c' && current[1] === 'HLSP91107'], ['크게 보기 · 과정 · 강사 5명', `#c/${T5_CD}`, () => { dnA('gen'); S.tchOpen = null; }, null, () => dnT('gen') && current[0] === 'c' && current[1] === T5_CD], ['크게 보기 · 프리미엄', '#c/HLAP01992', () => dnA('gen'), null, () => dnT('gen') && current[0] === 'c' && current[1] === 'HLAP01992'],
    ...['아티클', '카드뉴스'].flatMap(ty => [false, true].map(u => [`크게 보기 · ${ty} · 잠금(무료체험 ${u ? '사용함' : '전'})`, `#c/${dnLkCd(ty)}`, () => { dnA('gen'); if (u) S.mb.trUsed = true; if (ty === '카드뉴스') S.cnLk = true; }, null, () => dnT('gen') && current[0] === 'c' && info(current[1]).type === ty && trialDone() === u]))]],   // 2026-12-09(사용자 지정): 아티클 · 카드뉴스 크게 보기 잠금(무료체험 전 = [무료체험 시작하기] · 사용함 = [멤버십 가입하기])
  ['콘텐츠 · 멤버십 회원', [['콘텐츠 목록', '#contents', () => dnA('mem'), null, () => dnT('mem') && current[0] === 'contents' && !S.flt.lk && !document.querySelector('.sec.peeking')],
    ['정보 패널 · 영상(본편 재생)', '#contents', ...dnC('mem', '영상', isMem)], ['정보 패널 · 영상 · 학습 완료', '#contents', ...dnC('mem', '영상', isMem, cd => S.done.add(cd), isDone)], ['정보 패널 · 영상 · 강사 소개 있음', '#contents', ...dnC('mem', '영상', cd => hasIntro(cd))], ['정보 패널 · 영상 · 시리즈 회차(지금 보는 편)', '#contents', ...dnC('mem', '영상', cd => { const v = epSeries(cd); return !!v && v.pos >= 2; })], ['정보 패널 · 영상 · 포함 과정 6개 이상(더보기)', '#contents', ...dnC('mem', '영상', cd => incOf(cd).length >= 6, null, () => !!document.querySelector('#pkInc [data-pkmore]'))],
    ['정보 패널 · 과정(학습 중 · 진도)', '#contents', ...dnC('mem', '과정', cd => info(cd).showRate && info(cd).pr.t === 'mem')], ['정보 패널 · 과정 · 학습 완료', '#contents', ...dnC('mem', '과정', cd => info(cd).showRate && info(cd).pr.t === 'mem', cd => S.done.add(cd), isDone)], ['정보 패널 · 스킬 · 학습 기록(학습 완료 과정에서 스킬 누름)', '#contents', ...dnSkH()], ['정보 패널 · 과정 · 커리큘럼 주제 있음(학습 중 · 진도)', '#contents', ...dnC('mem', '과정', cd => info(cd).showRate && info(cd).pr.t === 'mem' && ccHasTp(cd))],
    ['정보 패널 · 유료 과정(멤버십도 구매)', '#contents', ...dnC('mem', '과정', cd => info(cd).pr.t === 'paid' && !pmOf(cd) && info(cd).showRate)],   // 2026-12-08: 유료(단건) 과정 = 멤버십 대상 아님
    ['정보 패널 · 시리즈', '#contents', ...dnC('mem', '시리즈')], ['정보 패널 · 아티클(전문)', '#contents', ...dnC('mem', '아티클', notFree)], ['정보 패널 · 카드뉴스(전체)', '#contents', ...dnC('mem', '카드뉴스', notFree)],
    ['정보 패널 · 프리미엄(멤버십도 따로 구매)', '#premium', ...dnP('mem', 'HLAP20396')], ['크게 보기 · 과정', '#c/HLSP91107', () => dnA('mem'), null, () => dnT('mem') && current[0] === 'c' && current[1] === 'HLSP91107'], ['크게 보기 · 아티클', `#c/${ALL.find(x => x.type === '아티클').cd}`, () => dnA('mem'), null, () => dnT('mem') && current[0] === 'c' && info(current[1]).type === '아티클'], ['크게 보기 · 카드뉴스(전체)', `#c/${dnLkCd('카드뉴스')}`, () => dnA('mem'), null, () => dnT('mem') && current[0] === 'c' && info(current[1]).type === '카드뉴스']]],   // 2026-12-05(사용자 지정): 콘텐츠 화면들 = 주요 화면에서 빼서 따로 묶음
  /* 2026-12-08(사용자 지정): 과정 커리큘럼 C안 — CASE마다 정보 패널 · 크게 보기. CASE 4(시험 · 과제 · 설문 — 장 이름 = 유형 이름이면 제목 없는 카드)는 데이터로 판단할 수 있는지 개발과 확인할 것 */
  ['커리큘럼', [['c1', 'CASE 1 · 기본(학습 › 장 › 절 + 시험 · 과제 · 설문)'], ['c2a', 'CASE 2-A · 절이 없을 때'], ['c2b', 'CASE 2-B · 장 · 절이 모두 없을 때'], ['c3', 'CASE 3 · 주제가 있는 과정'], ['c4a', 'CASE 4-A · 시험 · 과제 · 설문(이름 반복 = 제목 없는 카드)'], ['c4b', 'CASE 4-B · 시험 · 과제 · 설문(장 이름 따로)']].flatMap(([k, t]) => [
    [`정보 패널 · ${t}`, '#contents', ...dnCc(k)], [`크게 보기 · ${t}`, `#c/${CC_CD}`, () => { dnA('gen'); S.curCase = { cd: CC_CD, k }; }, null, () => dnT('gen') && current[0] === 'c' && current[1] === CC_CD && !!S.curCase && S.curCase.k === k]])],
  ['모달', [   // 2026-12-06(사용자 지정): 확인 창(.rs-nf) 8개를 한곳에서 — 각 창이 실제로 뜨는 화면 위에 띄움
    ['로그인 유도(로그아웃 · 학습하기)', '#contents', () => { S.auth = false; S.mb = mbFresh('none'); dnPk('시리즈')[0](); setTimeout(() => { if (!document.querySelector('.lgg')) lgGate({ sel: '.peek .pk-act [data-apply]' }); }, 900); }, null, () => !!document.querySelector('.lgg')],
    ['마이커리어 바꾸기', '#home', () => { S.auth = true; S.later = false; S.careers = [...CR_DEF]; setTimeout(() => { if (!document.getElementById('crxT')) crAsk('UX 디자이너', null); }, 900); }, null, () => !!document.getElementById('crxT')],
    ['가입한 계정 없음', 'rs1', L => { dnRs(L); L.rs.email = DN_NEW; }, () => rsNext(), () => !!document.getElementById('rsNfT')],
    ['회원 전환 나가기', 'cv1', dnCv(), () => cvExit(), () => !!document.getElementById('cvXT')],
    ['탈퇴 확인', '#profile/leave', lvDn('none', { why: 0, pw: 'hunet2026', ask: true }), null, () => !!document.querySelector('.lv-x')],
    ['자동 로그인 켜기', '#settings', () => { S.auth = true; S.app = false; S.set.auto = false; S.alAsk = true; }, null, () => !!document.getElementById('alT')],
    ['마케팅 수신 동의', '#settings', () => { S.auth = true; S.app = false; S.set.mkt = false; setTimeout(() => { if (!document.getElementById('mkT')) mktAsk(); }, 900); }, null, () => !!document.getElementById('mkT')],
    ['수강증 이름 확인', '#mycourses', () => { S.auth = true; S.careers = [...CR_DEF]; S.mcTab = '증명서'; S.cvT = 'pdf'; setTimeout(() => document.querySelector('[data-cvgo]')?.click(), 900); }, null, () => !!document.querySelector('.cvn')]]],
  ['멤버십', [   // V5 4차: 정책서 「(완)멤버십」 상태 · 동작을 한 페이지에서
    ['미구독 · 가입', '#profile', mbDn('none'), null, () => S.pfTab === 'ms' && mbKey() === 'none'],
    ['구독중', '#profile', mbDn('y'), null, () => S.pfTab === 'ms' && mbKey() === 'on'],
    ['결제창', '#profile', mbDn('none', { ag: [true, true, true, true], busy: true, pgAuto: 'join' }), null, () => S.pfTab === 'ms' && mbKey() === 'none-pg'],
    ['결제 실패', '#profile', mbDn('none', { fail: true }), null, () => S.pfTab === 'ms' && mbKey() === 'none-fail'],
    ['가입 완료', '#profile', () => { mbDn('y', { done: true, since: '2026년 12월 3일', next: '2027년 12월 3일', end: '2027년 12월 2일', card: '국민카드 **** 7310', hist: [['연간', '2026.12.03 ~ 2027.12.02', 1]] })(); S.mbFrom = null; }, null, () => S.pfTab === 'ms' && mbKey() === 'on-done' && !S.mbFrom],
    ['가입 완료 · 콘텐츠에서 가입(이어서 학습하기 = 보던 콘텐츠로)', '#profile', () => { mbDn('y', { done: true, since: '2026년 12월 8일', next: '2027년 12월 8일', end: '2027년 12월 7일', card: '국민카드 **** 7310', hist: [['연간', '2026.12.08 ~ 2027.12.07', 1]] })(); const cd = (ALL.find(x => info(x.cd).type === '과정' && info(x.cd).pr.t === 'mem' && info(x.cd).showRate) || {}).cd; S.mbFrom = { from: 'contents', key: 'c/' + cd, top: 0, cd }; }, null, () => S.pfTab === 'ms' && mbKey() === 'on-done' && !!S.mbFrom],
    ['멤버십 변경(월간 → 연간)', '#profile', mbDn('m', { open: 'chg' }), null, () => S.pfTab === 'ms' && mbKey() === 'on-chg' && S.mb.plan === 'm'],
    ['멤버십 변경(연간 → 월간)', '#profile', mbDn('y', { open: 'chg' }), null, () => S.pfTab === 'ms' && mbKey() === 'on-chg' && S.mb.plan === 'y'],
    ['변경 당일(되돌리기)', '#profile', mbDn('y', { up: true, next: '2027년 12월 3일', end: '2027년 12월 2일', prev: { plan: 'm', next: '2026년 12월 21일', end: '2026년 12월 20일', hist: MB_SCN.m.hist }, hist: [['연간', '2026.12.03 ~ 2027.12.02', 1], ['월간', '2026.11.21 ~ 2026.12.03'], ['월간', '2026.10.21 ~ 2026.11.20']] }), null, () => S.pfTab === 'ms' && mbKey().startsWith('on-up')],
    ['변경예약', '#profile', mbDn('y', { rsv: true }), null, () => S.pfTab === 'ms' && mbKey().startsWith('on-rsv')],
    ['정기결제 해지', '#profile/quit', mbDn('y'), null, () => current[0] === 'profile' && current[1] === 'quit'],
    ['해지예약', '#profile', mbDn('y', { st: 'quit', from: 'on' }), null, () => S.pfTab === 'ms' && mbKey() === 'quit'],
    ['결제 확인 필요', '#profile', mbDn('pay'), null, () => S.pfTab === 'ms' && mbKey().startsWith('pay')],
    ['구독 만료', '#profile', mbDn('exp'), null, () => S.pfTab === 'ms' && mbKey().startsWith('exp')],
    ['무료체험 중', '#profile', mbDn('trial'), null, () => S.pfTab === 'ms' && mbKey().startsWith('trial')],
    ...(MB_OT_ON ? [['다른 멤버십 조회 실패', '#profile', mbDn('y', { otFail: ['lj'] }), null, () => S.pfTab === 'ms' && mbKey().endsWith('-otfail')]] : [])]],
  ['결제', [   // 2026-12-06: 정책서 「(완)결제화면」 · 「(완) 구매내역」 — 주문서 → 결제창 → 완료 · 입금 대기 · 실패 / 구매내역 → 주문 상세 → 환불 신청
    ['주문서 · 결제 수단 고르기 전', '#order/' + OD_DEMO.c, odDn('c'), null, () => odAt() && S.od.cd === OD_DEMO.c && !S.od.pay && !S.od.err && !S.od.ban],
    ['주문서 · 신용/체크카드', '#order/' + OD_DEMO.c, odDn('c', { pay: 'card' }), null, () => odAt() && S.od.cd === OD_DEMO.c && S.od.pay === 'card' && !S.od.err && !S.od.ban && !document.querySelector('.od-pg, .rs-nf')],
    ['주문서 · 간편결제 · 현금영수증', '#order/' + OD_DEMO.c, odDn('c', { pay: 'easy', easy: 'naver' }), null, () => odAt() && S.od.pay === 'easy'],
    ['주문서 · 가상계좌', '#order/' + OD_DEMO.c, odDn('c', { pay: 'vbank' }), null, () => odAt() && S.od.cd === OD_DEMO.c && S.od.pay === 'vbank'],
    ['주문서 · 교재 배송지', '#order/' + OD_DEMO.b, odDn('b', { ship: OD_SHIP }), null, () => odAt() && S.od.cd === OD_DEMO.b && !Object.keys(S.od.sErr).length],
    ['주문서 · 교재 배송지 미입력', '#order/' + OD_DEMO.b, odDn('b', { pay: 'card', ship: { name: '', tel: '', zip: '', base: '', det: '' }, sErr: { name: '받는 사람을 입력해 주세요', tel: '연락처를 입력해 주세요', addr: '교재를 받을 주소를 입력해 주세요', det: '상세 주소를 입력해 주세요' } }), null, () => odAt() && Object.keys(S.od.sErr).length > 0],
    ['주문서 · 프리미엄', '#order/' + OD_DEMO.p, odDn('p', { ship: OD_SHIP }), null, () => odAt() && S.od.cd === OD_DEMO.p && !S.od.ban],
    ['주문서 · 프리미엄 정원 마감', '#order/' + OD_DEMO.p, odDn('p', { pst: 'full', pay: 'card', ship: OD_SHIP }), null, () => odAt() && S.od.ban === 'full'],
    ['결제창(카드)', '#order/' + OD_DEMO.c, () => { odDn('c', { pay: 'card' })(); setTimeout(() => { if (odAt() && !document.querySelector('.od-pg')) { S.od.busy = true; odRe(); odPG(); } }, 450); }, null, () => !!document.querySelector('.od-pg')],
    ['결제 실패(카드 한도)', '#order/' + OD_DEMO.c, odDn('c', { pay: 'card', err: 'limit' }), null, () => odAt() && S.od.err === 'limit'],
    ['결제 실패(일시적 오류)', '#order/' + OD_DEMO.c, odDn('c', { pay: 'card', ban: 'policy' }), null, () => odAt() && S.od.ban === 'policy'],
    ['입금 대기 주문 있음', '#order/' + OD_DEMO.c, () => { odDn('c', { pay: 'card' })(); const P = odProd(OD_DEMO.c); odAll(); S.orders.unshift({ no: 'HU-20261206-610025', cd: P.cd, kind: 'course', title: P.title, amt: P.amt, ord: '2026.12.06 08:10', st: 'wait', pay: '가상계좌(국민은행)', src: 'web', vb: { bank: '국민은행', acct: '94370201-610025', name: S.me.name || NAME, due: '12월 7일 밤 12시' } }); setTimeout(() => { if (odAt()) odPending(); }, 450); }, null, () => [...document.querySelectorAll('#odaT')].some(x => x.textContent.startsWith('이미 주문'))],
    ['결제 완료', '#order/' + OD_DEMO.c + '/done', odDnRes('c'), null, () => current[0] === 'order' && current[1].endsWith('/done') && S.od && S.od.res && S.od.res.kind === 'course'],
    ['결제 완료 · 프리미엄 개강 전', '#order/' + OD_DEMO.p + '/done', odDnRes('p'), null, () => current[0] === 'order' && current[1].endsWith('/done') && S.od && S.od.res && S.od.res.kind === 'prem'],
    ['가상계좌 입금 대기', '#order/' + OD_DEMO.c + '/vbank', odDnRes('c', 'wait'), null, () => current[0] === 'order' && current[1].endsWith('/vbank')],
    ['구매내역', '#purchases', odDnNo(), null, () => current[0] === 'purchases' && !current[1] && odAll().length > 0 && !document.querySelector('.dd2 .tdd-m:not([hidden])')],
    ['구매내역 · 기간 고르기', '#purchases', odDnNo(() => setTimeout(() => document.querySelector('#view [data-ddo="odper"]')?.click(), 450)), null, () => !!document.querySelector('[data-dd="odper"] .tdd-m:not([hidden])')],
    ['구매내역 · 멤버십 탭', '#purchases', odDnNo(() => { S.odTab = '멤버십'; }), null, () => current[0] === 'purchases' && !current[1] && S.odTab === '멤버십'],
    ['구매내역 · 빈 상태', '#purchases', odDnNo(() => { S.orders = []; S.mb = mbFresh('none'); S.odNoMb = true; }), null, () => current[0] === 'purchases' && !current[1] && !odAll().length],
    ['주문 상세 · 결제완료(환불 신청 가능)', '#purchases/HU-20261205-384751', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261205-384751'],
    ['주문 상세 · 프리미엄 개강 전 · 교재 배송 준비 중', '#purchases/HU-20261204-512083', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261204-512083'],
    ['주문 상세 · 결제대기(가상계좌)', '#purchases/HU-20261206-297013', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261206-297013' && !document.querySelector('.rs-nf')],
    ['주문 취소 확인', '#purchases/HU-20261206-297013', odDnNo(() => setTimeout(() => document.querySelector('#view [data-odcxl]')?.click(), 450)), null, () => [...document.querySelectorAll('#odaT')].some(x => x.textContent.startsWith('주문을'))],
    ['주문 상세 · 환불진행중', '#purchases/HU-20261201-518429', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261201-518429'],
    ['주문 상세 · 환불진행중(계좌 확인 필요)', '#purchases/HU-20261130-731560', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261130-731560' && !document.querySelector('.od-am')],
    ['계좌 다시 입력', '#purchases/HU-20261130-731560', odDnNo(() => setTimeout(() => document.querySelector('#view [data-odacct]')?.click(), 450)), null, () => !!document.querySelector('.od-am')],
    ['주문 상세 · 환불완료', '#purchases/HU-20261110-876154', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261110-876154'],
    ['주문 상세 · 취소완료', '#purchases/HU-20261102-339470', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261102-339470'],
    ['주문 상세 · 교재 발송 완료(환불 불가 · 학습 시작)', '#purchases/HU-20261128-205947', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261128-205947'],
    ['주문 상세 · 환불 불가(7일 지남)', '#purchases/HU-20261120-118302', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261120-118302'],
    ['주문 상세 · 앱 결제', '#purchases/HU-20261115-402917', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'HU-20261115-402917'],
    ['주문 상세 · 멤버십 연간 잔여 환불(환불 신청)', ...odDnMb(OD_MBY[0])],
    ['주문 상세 · 멤버십 연간 환불진행중', ...odDnMb(OD_MBY[0], () => { S.odMbX = { [OD_MBY[0]]: { st: 'rfing', rfi: { req: '2026.12.04', amt: odMb()[0].rfAmt } } }; })],
    ['주문 상세 · 멤버십 연간 7일 이내(고객행복센터 안내)', ...odDnMb(odMbNo('2026.12.03 ~ 2027.12.02'), () => { S.mb = mbFresh('y', { since: '2026년 12월 3일', next: '2027년 12월 3일', end: '2027년 12월 2일', hist: [['연간', '2026.12.03 ~ 2027.12.02', 1], ...MB_SCN.m.hist.map(([a, b]) => [a, b])] }); })],
    ['주문 상세 · 멤버십 월간 7일 이내(고객행복센터 안내)', ...odDnMb(odMbNo(OD_MBM7.hist[0][1]), () => { S.mb = mbFresh('m', OD_MBM7); })],
    ['주문 상세 · 멤버십 월간 7일 지남(환불 불가)', ...odDnMb(OD_MBY[1])],
    ['주문 상세 · 멤버십 월→연 변경 차액(고객행복센터 안내)', ...odDnMb(odMbNo(OD_MBCHG.hist[0][1]), () => { S.mb = mbFresh('y', OD_MBCHG); })],
    ['주문 상세 · 멤버십 끝난 연간(환불할 금액 없음)', ...odDnMb(OD_MBY[4])],
    ['주문 상세 · 멤버십 앱 결제(App Store 안내)', ...odDnMb(OD_MBY[2])],
    ['주문 상세 · 멤버십 스토어 환불(환불완료)', ...odDnMb(OD_MBY[3])],
    ['주문 상세 · 멤버십 잔여 환불 완료(환불완료)', ...odDnMb(OD_MBY[5])],
    ['환불 신청', '#purchases/refund/HU-20261205-384751', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'refund/HU-20261205-384751'],
    ['환불 신청 · 가상계좌(환불 받을 계좌)', '#purchases/refund/HU-20261203-640218', odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'refund/HU-20261203-640218'],
    ['환불 신청 · 연간 멤버십 잔여 환불', '#purchases/refund/' + OD_MBY[0], odDnNo(), null, () => current[0] === 'purchases' && current[1] === 'refund/' + OD_MBY[0]]]]
];
/* 2026-12-09(사용자 지정 — 콘텐츠 구역 항목이 많아져 보기 어려움): 콘텐츠 · 로그아웃 / 일반 회원 / 멤버십 회원 = 콘텐츠 유형별 줄(목록 · 영상 · 과정 · 스킬 · 시리즈 · 아티클 · 카드뉴스 · 프리미엄).
   줄 안은 정보 패널 먼저 · 크게 보기 뒤. 칩 = 줄 이름과 겹치는 앞말을 뺀 짧은 이름(전체 이름은 마우스를 올리면). 커리큘럼 = CASE별 줄(정보 패널 · 크게 보기 + 설명).
   항목 이름(n)은 그대로라 링크 복사 아이디(DN_ID) · 이름으로 찾는 코드는 같음. 번호 · ←/→ 순서도 이 줄 순서를 따름 */
const DN_ROW = ['목록', '영상', '과정', '스킬', '시리즈', '아티클', '카드뉴스', '프리미엄'];
/* 2026-12-09(사용자 지정 — 콘텐츠 구역처럼): 결제 = 단계별 줄(주문서 · 결제 · 구매내역 · 주문 상세 · 멤버십 주문 · 환불 신청). 항목 순서 · 이름은 그대로,
   칩 = 줄 이름 앞말을 뺀 짧은 이름(예 「주문서 · 가상계좌」 → 주문서 줄 「가상계좌」, 「주문 상세 · 멤버십 연간 환불진행중」 → 멤버십 주문 줄 「연간 환불진행중」, 앞말뿐이면 「기본」) */
const DN_PAY = [['주문서', /^주문서/], ['구매내역', /^구매내역/], ['멤버십 주문', /^주문 상세 · 멤버십/], ['주문 상세', /^(주문 상세|주문 취소 확인|계좌 다시 입력)/], ['환불 신청', /^환불 신청/], ['결제', /./]];
const dnRowed = g => g.startsWith('콘텐츠 · ') || g === '커리큘럼' || g === '결제';
const dnSec = (g, n) => { if (g === '결제') return DN_PAY.find(([, re]) => re.test(n))[0]; if (g === '커리큘럼') return (n.match(/CASE \S+/) || [''])[0]; if (/^(콘텐츠 목록|찾기)/.test(n)) return '목록';
  const b = n.replace(/^(정보 패널|크게 보기) · /, ''); return DN_ROW.find(t => t !== '목록' && t !== '과정' && b.startsWith(t)) || '과정'; };
const dnShort = (g, n, sec) => { if (g === '결제') { const p = n.match(/^(주문서|구매내역|주문 상세 · 멤버십|주문 상세|환불 신청)( · | |$)/); return p ? n.slice(p[0].length) || '기본' : n; } const big = n.startsWith('크게 보기'); if (g === '커리큘럼') return big ? '크게 보기' : '정보 패널'; if (sec === '목록') return n.replace(/^콘텐츠 목록( · )?/, '') || '기본';
  let b = n.replace(/^(정보 패널|크게 보기) · /, ''); if (b.startsWith(sec)) b = b.slice(sec.length); b = b.replace(/^ · /, ''); if (/^\(.*\)$/.test(b)) b = b.slice(1, -1);
  return big ? (b ? `크게 보기 · ${b}` : '크게 보기') : b || '기본'; };
DN.forEach(([g, a]) => { if (!dnRowed(g) || g === '커리큘럼' || g === '결제') return; const o = it => { const sec = dnSec(g, it[0]); return DN_ROW.indexOf(sec) * 3 + (!it[0].startsWith('크게 보기') ? 0 : dnShort(g, it[0], sec) === '크게 보기' ? 1 : 2); };   /* 정보 패널 → 크게 보기(기본) → 크게 보기 · 상태 */ a.sort((x, y) => o(x) - o(y)); });
const DNI = DN.flatMap(([g, a], gi) => a.map(([n, to, prep, after, test], k) => ({ gi, k, n, h: to.startsWith('#') ? to : '', s: to.startsWith('#') ? '' : to, prep, after, test })));
DNI.forEach(it => { const g = DN[it.gi][0]; if (!dnRowed(g)) return; it.sec = dnSec(g, it.n); it.sn = dnShort(g, it.n, it.sec); if (g === '커리큘럼') it.d = it.n.replace(/^(정보 패널|크게 보기) · CASE \S+ · /, ''); });
let dnCur = -1, dnG = 0, dnLast = -1, dnAt = 0;
/* 다이렉트 네비 링크 복사(2026-12-08 사용자 지정): 항목마다 링크 아이콘 → 「주소?dn=아이디#화면」 복사. 아이디 = 묶음 이름 + 항목 이름으로 만든 짧은 값(순서가 바뀌어도 그대로, 이름을 바꾸면 달라짐).
   그 링크로 들어오면 그 항목을 바로 엶(로그인 · 멤버십 · 정보 패널 같은 상태까지) — 연 뒤 주소의 ?dn은 뺌 */
const DN_ID = (() => { const seen = new Set(); return DNI.map(it => { let id = hash(DN[it.gi][0] + '|' + it.n).toString(36); while (seen.has(id)) id += 'x'; seen.add(id); return id; }); })();
const dnUrl = i => `${location.origin}${location.pathname}?dn=${DN_ID[i]}${DNI[i].h || '#login/email'}`;
const dnCopy = i => { const u = dnUrl(i), done = () => toast('링크를 복사했어요'), old = () => { const t = document.createElement('textarea'); t.value = u; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} t.remove(); done(); };
  try { navigator.clipboard.writeText(u).then(done, old); } catch (e) { old(); } };
const dnOn = it => { const h = location.hash || '#guest', base = s => s.split('/')[0];
  if (it.h) return (it.h === '#login' ? h === '#login' : base(h) === base(it.h)) && (!it.test || it.test());
  return h === '#login/email' && !!S.lg && S.lg.step === it.s && (!it.test || it.test()); };
/* 2026-12-13(사용자 지정): 해상도 미리보기 — 다이렉트 네비 [PC · TAB · MO] = 같은 페이지를 그 폭으로 다시 연 iframe(index.html?vp=1)을 회색 바탕 가운데에.
   폭 = 앞서 정한 확인 폭(PC 1280 · 태블릿 세로 768 · 모바일 375 — docs/2026-12-08-hds-semantic-design.md), 높이 = 태블릿 세로 1024 · 모바일 812(앱 폰 틀 · 흉내 화면과 같음) · PC는 창 높이.
   창보다 크면 비율로 줄여 한 화면에 다 보이게(배치는 그 폭 그대로). 다이렉트 네비 · ←/→ · 톤 · 다크는 바깥 것을 그대로 쓰고 틀 안 화면을 움직임.
   고른 버튼을 다시 누르면 원래 창으로(틀 안에서 보던 화면 그대로). 고른 폭은 이 브라우저에 기억(새로 고침해도 그대로) */
const VP = { pc: { w: 1280, h: 0, n: 'PC' }, tab: { w: 768, h: 1024, n: 'TAB' }, mo: { w: 375, h: 812, n: 'MO' } };
let vpMode = '', vpPend = -1;
const vpWin = () => { try { const w = document.querySelector('.vp-if')?.contentWindow; return w && typeof w.dnGo === 'function' ? w : null; } catch (e) { return null; } };
function vpFit() {
  const v = document.getElementById('vp'), m = VP[vpMode]; if (!v || !m) return;
  const aw = innerWidth - 48, ah = innerHeight - 48 - 32;   // 바깥 여백 24 · 위 이름표 줄(20 + 간격 12)
  const s = Math.min(1, aw / m.w, m.h ? ah / m.h : 1), h = m.h || Math.round(ah / s);
  v.style.setProperty('--vpw', m.w + 'px'); v.style.setProperty('--vph', h + 'px'); v.style.setProperty('--vps', s.toFixed(4));
  v.querySelector('.vp-lb').innerHTML = `<b>${m.n}</b><span class="num">${m.w} × ${h}</span>${s < 1 ? `<span class="num">${Math.round(s * 100)}%</span>` : ''}`;
}
addEventListener('resize', vpFit);
const vpBtns = () => document.querySelectorAll('[data-vpm]').forEach(b => { const on = b.dataset.vpm === vpMode; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
function vpSet(m) {
  if (INAPP || VPF) return;
  if (!VP[m] || m === vpMode) {   // 끔 → 틀 안에서 보던 화면을 원래 창에서 그대로
    if (!vpMode) return;
    const w = vpWin(), i = w ? w.dnNow() : -1, h = w ? w.location.hash : '';
    document.getElementById('vp')?.remove(); document.body.classList.remove('vp-on'); vpMode = ''; vpPend = -1;
    try { localStorage.setItem('hu-v5-vp', ''); } catch (e) {}
    vpBtns();
    if (i >= 0) dnGo(i); else if (h && h !== location.hash) location.hash = h; else render();
    return;
  }
  const was = vpMode; vpMode = m;
  try { localStorage.setItem('hu-v5-vp', m); } catch (e) {}
  if (!was) {   // 켬 → 지금 화면(네비 항목이면 그 상태까지)을 틀 안에서 다시 엶. 폭만 바꿀 때는 틀 크기만 바꿈(틀 안 화면 · 상태 그대로)
    const v = document.createElement('div'); v.id = 'vp'; v.className = 'vp';
    v.innerHTML = `<div class="vp-lb" aria-live="polite"></div><div class="vp-bx"><div class="vp-fr"><iframe class="vp-if" title="해상도 미리보기" src="index.html?vp=1${dnCur >= 0 ? '&dn=' + DN_ID[dnCur] : ''}${location.hash}"></iframe></div></div>`;
    document.body.appendChild(v); document.body.classList.add('vp-on');
    dnClean(); view.innerHTML = ''; mountGalaxy(false);   // 바깥 화면은 비움(가려진 채 창 · 이벤트 팝업이 ←/→를 먹거나 갤럭시가 돌지 않게) — 끄면 다시 그림
    v.querySelector('.vp-if').addEventListener('load', () => { const w = vpWin(); if (w && vpPend >= 0) { w.dnGo(vpPend); vpPend = -1; } dnSync(); });
  }
  vpFit(); vpBtns();
}
function dnList() {
  const dn = document.getElementById('dn'); if (!dn) { if (VPF) try { parent.dnSync?.(); } catch (e) {} return; }   // 해상도 미리보기 틀 안: 바깥 네비 표시를 맞춤
  dn.querySelectorAll('[data-dng]').forEach(b => b.setAttribute('aria-selected', String(+b.dataset.dng === dnG)));
  const chip = i => { const it = DNI[i]; return `<span class="dn-it${i === dnCur ? ' on' : ''}"><button type="button" data-dni="${i}"${i === dnCur ? ' aria-current="true"' : ''}${it.sn ? ` title="${it.n}" aria-label="${it.n}"` : ''}><span class="dn-k">${it.k + 1}</span><span class="dn-nm">${it.sn || it.n}</span></button><button type="button" class="dn-cp" data-dncp="${i}" aria-label="${it.n} 링크 복사" title="링크 복사">${ic(GL.link, 15)}</button></span>`; };
  const ids = DNI.map((it, i) => it.gi === dnG ? i : -1).filter(i => i >= 0), ll0 = dn.querySelector('.dn-l'), rowed = ids.length && DNI[ids[0]].sec;
  ll0.classList.toggle('rows', !!rowed);
  if (!rowed) ll0.innerHTML = ids.map(chip).join('');
  else { const rows = []; ids.forEach(i => { const r = rows[rows.length - 1]; if (r && r.sec === DNI[i].sec) r.ids.push(i); else rows.push({ sec: DNI[i].sec, ids: [i] }); });   // 유형별 줄(2026-12-09)
    ll0.innerHTML = rows.map(r => `<div class="dn-row" role="group" aria-label="${r.sec}"><span class="dn-sl">${r.sec}</span><div class="dn-rc">${r.ids.map(chip).join('')}${DNI[r.ids[0]].d ? `<span class="dn-d">${DNI[r.ids[0]].d}</span>` : ''}</div></div>`).join(''); }
  const c = dn.querySelector('.dn-n'); if (c) c.textContent = dnCur < 0 ? '' : `${dnCur + 1} / ${DNI.length}`;
  const gl = dn.querySelector('.dn-g'), gs = gl.querySelector('[aria-selected="true"]'); if (gs && gl.scrollWidth > gl.clientWidth) gl.scrollLeft = Math.max(0, gs.offsetLeft - (gl.clientWidth - gs.offsetWidth) / 2);   // 2026-12-07: 모바일 묶음 줄 = 가로 스크롤, 고른 묶음을 가운데로
  const ll = dn.querySelector('.dn-l'), lo = ll.querySelector('.on'); if (ll.scrollHeight > ll.clientHeight) { if (!lo) ll.scrollTop = 0; else if (lo.offsetTop < ll.scrollTop || lo.offsetTop + lo.offsetHeight > ll.scrollTop + ll.clientHeight) ll.scrollTop = Math.max(0, lo.offsetTop - 6); }   // 모바일 목록 = 세로 스크롤, 고른 항목이 보이게
}
const dnCurFix = () => { if (!(dnCur >= 0 && (dnOn(DNI[dnCur]) || (dnCur === dnLast && Date.now() - dnAt < 3000)))) dnCur = DNI.findIndex(dnOn); };   // 2026-12-06: 막 고른 씬은 3초 동안 그대로(모달 씬은 화면이 그려진 뒤 창이 늦게 떠서 그 사이 다른 씬으로 바뀌어 ←/→가 모달 씬을 건너뛰던 것)
window.dnNow = () => { dnCurFix(); return dnCur; };   // 해상도 미리보기: 바깥 네비가 틀 안의 지금 항목을 읽음
const vpPull = () => { const c = vpWin()?.dnNow(); if (typeof c === 'number') dnCur = c; };   // 해상도 미리보기 중 = 틀 안의 지금 항목을 바깥 네비로(틀 안에서 창이 뜨는 등 바깥이 모르게 바뀌어도)
function dnSync() {   // 지금 화면에 맞는 항목을 표시(눌러 연 항목이 아직 맞으면 그대로)
  if (vpMode) vpPull(); else dnCurFix();   // 해상도 미리보기 중 = 틀 안 화면 기준
  if (dnCur >= 0 && !document.getElementById('dn')?.matches(':hover')) dnG = DNI[dnCur].gi;
  dnList();
}
function dnClean() {   // 열린 창은 닫고(2026-12-13: 홈 이벤트 팝업도 — 전에는 다른 화면으로 가도 남아 있었음)
  document.querySelectorAll('.flt-ov, .evp-ov').forEach(o => { const x = o.querySelector('[data-nfback], .flt-x, [data-lggno], [data-crxno], [data-lvxno], [data-evx]'); if (x) x.click(); else o.remove(); });
  document.body.classList.remove('flt-lock'); clearInterval(RS_T); closeFinder();
}
function dnGo(i) {
  const it = DNI[i]; if (!it) return;
  if (vpMode) { dnCur = dnLast = i; dnG = it.gi; dnAt = Date.now(); const w = vpWin(); if (w) w.dnGo(i); else vpPend = i; return dnList(); }   // 해상도 미리보기 중 = 틀 안 화면을 엶(틀이 아직 안 떴으면 뜬 뒤에)
  dnCur = dnLast = i; S.appDn = DN_ID[i]; dnG = it.gi; dnAt = Date.now();
  dnClean();
  if (it.h) { if (it.prep) it.prep(); if (location.hash === it.h) render(); else location.hash = it.h; return dnList(); }
  const L = lgFresh(); L.rsFrom = 'pw'; if (it.prep) it.prep(L); L.step = it.s; S.lg = L;
  const run = () => { if (it.after && S.lg === L) it.after(); dnSync(); };
  if (location.hash === '#login/email' && document.getElementById('lgStep')) { lgDraw(); run(); }
  else { location.hash = '#login/email'; let n = 0; const wait = () => { if (document.getElementById('lgStep')) run(); else if (n++ < 40) setTimeout(wait, 25); }; setTimeout(wait, 0); }
  dnList();
}
/* 2026-12-09(사용자 지정): 키보드 ←/→ = 다이렉트 네비 순서대로 이전 · 다음 화면 — 네비가 닫혀(사라져) 있어도 같게(전에는 네비가 열려 있고 마우스가 그 위에 있을 때만).
   그대로 두는 것: 입력칸 · 선택 상자에서 누를 때, ⌘ · Ctrl · Alt · Shift와 함께 누를 때, 갤럭시 이용 안내(gxIntro)의 ←/→, ←/→를 먼저 쓰는 부품(이벤트 팝업 넘기기 · 인증번호 칸 등 — preventDefault한 것).
   정보 패널 넘기기는 ↑/↓. 앱 폰 틀(iframe) 안에서 누르면 바깥 페이지 네비로 넘김. 지금 화면이 네비 항목이 아니면 마지막으로 연 항목에서 이어 감 */
const dnStep = d => { if (vpMode) vpPull(); const c = dnCur >= 0 ? dnCur : dnLast; dnGo(Math.min(DNI.length - 1, Math.max(0, c + d))); };
if (!INAPP) window.dnStep = VPF ? d => parent.dnStep(d) : dnStep;   // 해상도 미리보기 틀 안 = 바깥 네비 순서로(바깥이 틀 안 화면을 엶)
const dnArrow = e => {
  if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || e.isComposing) return false;
  if (e.target.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])') || document.getElementById('gxIntro')) return false;
  const d = e.key === 'ArrowLeft' ? -1 : 1, top = INAPP || VPF ? window.parent : window;
  if (typeof top.dnStep !== 'function') return false;
  e.preventDefault(); top.dnStep(d); return true;
};
if (INAPP || VPF) addEventListener('keydown', dnArrow);
/* 해상도 미리보기 틀 안: 마우스 위치를 바깥으로 넘겨 아래 끝 80px에서 바깥 다이렉트 네비가 열리고 닫히게(틀 안에서는 바깥이 마우스를 못 봄) · 바로 가기 열기 버튼도 바깥 네비를 엶 */
if (VPF) {
  addEventListener('mousemove', e => { try { const r = frameElement.getBoundingClientRect(), k = r.width / innerWidth; parent.document.documentElement.dispatchEvent(new parent.MouseEvent('mousemove', { bubbles: true, clientX: r.left + e.clientX * k, clientY: r.top + e.clientY * k })); } catch (err) {} });
  document.addEventListener('click', e => { if (!e.target.closest('[data-dnopen]')) return; e.preventDefault(); try { parent.dnShow?.(); } catch (err) {} });
  const hashUp = () => { try { if (parent.location.hash !== location.hash) parent.history.replaceState(null, '', parent.location.pathname + parent.location.search + location.hash); } catch (e) {} };   // 바깥 주소창도 틀 안 화면 주소로(새로고침 · 주소 복사 때 같은 화면)
  addEventListener('hashchange', hashUp); hashUp();
}
(function dnInit() {
  if (INAPP || VPF) return;   // 앱 폰 틀 · 해상도 미리보기 틀 안에는 다이렉트 네비 없음(바깥에서만)
  const dn = document.createElement('div'); dn.id = 'dn'; dn.className = 'dn'; dn.setAttribute('role', 'navigation'); dn.setAttribute('aria-label', '바로 가기');
  dn.innerHTML = `<div class="dn-h"><button type="button" class="dn-ar" data-dnstep="-1" aria-label="이전 화면">${I.left}</button><button type="button" class="dn-ar" data-dnstep="1" aria-label="다음 화면">${I.right}</button><span class="dn-n" aria-live="polite"></span>
    <div class="dn-g" role="tablist" aria-label="화면 묶음">${DN.map(([g], i) => `<button type="button" role="tab" data-dng="${i}">${g}</button>`).join('')}</div>
    <div class="dn-vp" role="group" aria-label="해상도 미리보기">${Object.entries(VP).map(([k, v]) => `<button type="button" data-vpm="${k}" aria-pressed="false" title="${v.n} ${v.w}${v.h ? ' × ' + v.h : ''} — 다시 누르면 원래 창" aria-label="${v.n} ${v.w} 폭으로 보기">${v.n}</button>`).join('')}</div>
    <div class="tool-ac" role="group" aria-label="사이트 톤 바꾸기"><button data-accent="base" title="기본" aria-label="기본 톤"></button><button data-accent="red" title="레드" aria-label="레드 톤"></button><button data-accent="blue" title="블루" aria-label="블루 톤"></button><button data-accent="violet" title="보라" aria-label="보라 톤"></button></div><button type="button" class="dn-thm" data-dnthm aria-label="다크 모드로 보기" title="라이트 ↔ 다크"></button>
    <button type="button" class="dn-x" data-dnx aria-label="바로 가기 닫기">${I.x}</button></div>
    <div class="dn-l" role="group" aria-label="화면"></div>`;
  document.body.appendChild(dn);
  const tab = document.createElement('button'); tab.type = 'button'; tab.className = 'dn-tab'; tab.innerHTML = `${DN_ICO}<span>바로 가기</span>`; tab.setAttribute('aria-label', '바로 가기 열기');
  document.body.appendChild(tab);
  const shown = () => dn.classList.contains('show');
  const show = on => { dn.classList.toggle('show', on); tab.setAttribute('aria-expanded', String(on)); document.querySelectorAll('[data-dnopen]').forEach(b => b.setAttribute('aria-expanded', String(on))); if (on) dnSync(); };
  tab.onclick = () => { if (shown()) armed = false; show(!shown()); };
  window.dnShow = () => tab.onclick();   // 해상도 미리보기 틀 안의 바로 가기 열기 버튼
  document.addEventListener('click', e => { if (!e.target.closest('[data-dnopen]')) return; e.preventDefault(); if (shown()) armed = false; show(!shown()); });   // 2026-12-07: 모바일 아래 메뉴 오른쪽 구석 아이콘(renderChrome이 다시 그려도 되게 위임)
  const MO = () => innerWidth <= 767;
  /* 2026-12-09(사용자 지정): 모바일 테스트 — 화면 왼쪽 1/3의 빈 곳을 누르면 이전 화면, 오른쪽 1/3 = 다음 화면(다이렉트 네비 순서 · 키보드 ←/→와 같음), 가운데 1/3은 그대로.
     움직이지 않는 때: 누를 수 있는 것(링크 · 버튼 · 카드 · 입력칸 · 손가락 커서인 것)을 누를 때, 바로 가기 · 창 · 시트 · 글로벌 메뉴 · 펼친 메뉴가 열려 있을 때(그 누름은 닫기만), 끌거나 글자를 고를 때.
     판단은 누르는 순간(pointerdown — 바깥을 누르면 닫히는 것들보다 먼저), 이동은 그 누름의 click에서. 옮기면 그쪽 가장자리에 화살표 + 화면 이름이 잠깐 뜸 */
  const TAP_NO = 'a, button, input, textarea, select, label, summary, video, audio, iframe, [contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"]), [role="button"], [role="link"], [role="tab"], [role="option"], [role="menuitem"], [role="menuitemradio"], [role="checkbox"], [role="radio"], [role="switch"], [role="slider"], [data-go], [data-pkey], .dn-tab';
  const dnFx = d => {   // 넘긴 쪽 가장자리에 화살표 + 화면 이름 1초(누르기 · 밀기 같이 씀)
    document.querySelectorAll('.dn-tapfx').forEach(f => f.remove());
    const it = DNI[dnCur], f = document.createElement('div'); f.className = `dn-tapfx ${d < 0 ? 'l' : 'r'}`; f.setAttribute('aria-hidden', 'true');
    f.innerHTML = `${d < 0 ? I.left : I.right}${it ? `<b>${esc(it.n)}</b>` : ''}`; document.body.appendChild(f); setTimeout(() => f.remove(), 1000);
  };
  const DN_TAP = false;   // 2026-12-09(사용자 지정 「버튼을 누를 수가 없음」): 꺼 둠 — 다시 켜려면 true
  let tap = null;
  addEventListener('pointerdown', e => {
    tap = null; if (!DN_TAP || !MO() || !e.isPrimary) return;
    const t = e.target, b = document.body;
    if (!(t instanceof Element) || shown() || t.closest(TAP_NO) || getComputedStyle(t).cursor === 'pointer') return;
    if (document.documentElement.classList.contains('lock') || /\b(pk-open|mnav-open|m-search|dov-open|fnd-lock|flt-lock)\b/.test(b.className)) return;
    if ([...document.querySelectorAll('[aria-modal="true"], [role="dialog"], .flt-ov, [aria-haspopup][aria-expanded="true"]')].some(x => x.getClientRects().length)) return;
    tap = { x: e.clientX, y: e.clientY, t: Date.now() };
  }, true);
  document.addEventListener('click', e => {
    const p = tap; tap = null;
    if (!p || e.defaultPrevented || !MO() || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 10 || Date.now() - p.t > 700 || String(getSelection()).trim()) return;
    const x = e.clientX / innerWidth, d = x < 1 / 3 ? -1 : x > 2 / 3 ? 1 : 0; if (!d) return;
    dnStep(d); dnFx(d);
  });
  /* 2026-12-09(사용자 지정 「손가락으로 밀어서」 — 위 누르기 대신): 모바일 테스트 — 화면을 옆으로 밀면 다이렉트 네비 이전 · 다음 화면(키보드 ←/→와 같은 순서).
     오른쪽 → 왼쪽 = 다음, 왼쪽 → 오른쪽 = 이전. 가로 80px 넘게 · 가로가 세로의 2배 넘게 · 0.8초 안에 민 것만.
     넘기지 않는 때: 옆으로 넘기는 곳(카드 가로 목록 · 넘치는 탭 줄 등 가로 스크롤)에서 시작 · 화면 양 끝 24px 안에서 시작(사파리 가장자리 뒤로 가기와 겹침) ·
     입력칸 · 갤럭시 · 이벤트 팝업 넘기기 위 · 바로 가기 · 창 · 시트 · 글로벌 메뉴 · 정보 패널 · 펼친 메뉴가 열려 있을 때 · 두 손가락 */
  const DN_SWIPE = true, SW_NO = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), video, audio, iframe, #gx, .gx, .evp-vp, .dn, .dn-tab, .cnv-v';   // .cnv-v = 카드뉴스 카드(옆으로 밀면 카드 넘김, 2026-12-09)
  const hScroll = el => { for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) { const ox = getComputedStyle(n).overflowX; if ((ox === 'auto' || ox === 'scroll') && n.scrollWidth > n.clientWidth + 1) return true; } return false; };
  let sw = null;
  addEventListener('touchstart', e => {
    sw = null; if (!DN_SWIPE || !MO() || e.touches.length !== 1) return;
    const t = e.touches[0], el = e.target, b = document.body;
    if (t.clientX < 24 || t.clientX > innerWidth - 24) return;
    if (!(el instanceof Element) || shown() || el.closest(SW_NO) || hScroll(el)) return;
    if (document.documentElement.classList.contains('lock') || /\b(pk-open|mnav-open|m-search|dov-open|fnd-lock|flt-lock)\b/.test(b.className)) return;
    if ([...document.querySelectorAll('[aria-modal="true"], [role="dialog"], .flt-ov, [aria-haspopup][aria-expanded="true"]')].some(x => x.getClientRects().length)) return;
    sw = { x: t.clientX, y: t.clientY, t: Date.now() };
  }, { passive: true, capture: true });
  addEventListener('touchmove', e => { if (sw && e.touches.length !== 1) sw = null; }, { passive: true, capture: true });
  addEventListener('touchcancel', () => { sw = null; }, { passive: true, capture: true });
  addEventListener('touchend', e => {
    const p = sw; sw = null; if (!p || !MO() || e.touches.length) return;
    const c = e.changedTouches[0], dx = c.clientX - p.x, dy = c.clientY - p.y;
    if (Math.abs(dx) < 80 || Math.abs(dx) < Math.abs(dy) * 2 || Date.now() - p.t > 800 || String(getSelection()).trim()) return;
    const d = dx < 0 ? 1 : -1; dnStep(d); dnFx(d);
  }, { passive: true, capture: true });
  addEventListener('pointerdown', e => { if (!shown() || !MO() || dn.contains(e.target) || e.target.closest('[data-dnopen], .dn-tab')) return; show(false); }, true);   // 모바일: 바깥을 누르면 닫힘(PC에서 마우스가 벗어나면 닫히는 것과 같은 역할)
  dn.onclick = e => {
    const cp = e.target.closest('[data-dncp]'); if (cp) return dnCopy(+cp.dataset.dncp);
    const vb = e.target.closest('[data-vpm]'); if (vb) return vpSet(vb.dataset.vpm);
    const b = e.target.closest('[data-dni]'); if (b) return dnGo(+b.dataset.dni);
    const g = e.target.closest('[data-dng]'); if (g) { dnG = +g.dataset.dng; return dnList(); }
    const st = e.target.closest('[data-dnstep]'); if (st) { if (vpMode) vpPull(); return dnGo(Math.min(DNI.length - 1, Math.max(0, dnCur + +st.dataset.dnstep))); }
    if (e.target.closest('[data-dnx]')) { armed = false; show(false); }
  };
  // 아래 끝 80px 안으로 들어오면 바로 열림(2026-12-03 사용자 지정 — 기다림 0.5초 없앰 · 구역 24 → 80px) · 열린 뒤 막대를 벗어나면 0.7초 뒤 닫힘
  // 직접 닫은 뒤(닫기 · Esc · 바로 가기 탭)에는 마우스가 그 구역을 한 번 벗어났다 들어와야 다시 열림
  const DN_EDGE = 80;
  let downT = null, armed = true;
  addEventListener('mousemove', e => {
    if (MO() || e.sourceCapabilities?.firesTouchEvents) return;   // 2026-12-07: 모바일 폭 · 터치에서 생긴 마우스 이벤트는 무시(모바일은 아래 메뉴 아이콘으로만 엶)
    const r = dn.getBoundingClientRect(), edge = e.clientY >= innerHeight - DN_EDGE && e.clientX >= r.left && e.clientX <= r.right;   // 2026-12-05(사용자 지정): 아래 80px 중에서도 가운데 바로 가기 막대 가로폭 안에 마우스가 올 때만 열림
    if (shown()) {
      if (dn.contains(e.target) || edge) { clearTimeout(downT); downT = null; }
      else if (!downT) downT = setTimeout(() => { show(false); downT = null; }, 700);
      return;
    }
    if (!edge) { armed = true; return; }
    if (armed) show(true);
  });
  addEventListener('keydown', e => {
    if (dnArrow(e)) return;   // ←/→ = 네비가 열려 있든 닫혀 있든 이전 · 다음 화면
    if (!shown()) return;
    if (e.key === 'Escape' && !document.querySelector('.flt-ov')) { armed = false; return show(false); }
  });
})();
/* 사이트 톤 — 기본(지금) · 레드 · 블루 · 보라(다이렉트 네비 안 점) */
(function toolAccent() {
  const set = a => { if (a && a !== 'base') document.documentElement.dataset.ac = a; else delete document.documentElement.dataset.ac; document.querySelectorAll('.tool-ac button').forEach(b => b.classList.toggle('on', b.dataset.accent === (a || 'base'))); try { localStorage.setItem('hu-v5-accent', a || 'base'); } catch (e) {} };
  let a = 'base'; try { a = localStorage.getItem('hu-v5-accent') || 'base'; } catch (e) {}
  document.querySelectorAll('.tool-ac button').forEach(b => b.onclick = () => set(b.dataset.accent));
  const thmB = document.querySelector('[data-dnthm]'), thmSync = () => { const d = document.documentElement.dataset.theme === 'dark'; thmB.innerHTML = d ? ic('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>', 16) : ic('<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>', 16); thmB.setAttribute('aria-label', d ? '라이트 모드로 보기' : '다크 모드로 보기'); thmB.classList.toggle('on', d); };
  if (thmB) { thmSync(); thmB.onclick = () => { S.set.theme = document.documentElement.dataset.theme === 'dark' ? '라이트' : '다크'; thmApply(); thmSync(); if (current[0] === 'settings' && !document.body.classList.contains('app-host')) pfRe(); }; window.thmSync = thmSync; }   // 설정 › 테마와 같은 값(이 브라우저에 기억)
  set(a);
  addEventListener('storage', e => { if (e.key === 'hu-v5-accent' && e.newValue) set(e.newValue); });   // 앱 폰 틀 안팎 — 바깥에서 톤을 바꾸면 틀 안도
})();
/* 앱 폰 틀(바깥 페이지): 앱 상태(S.app)의 설정 · 회원정보 = 회색 바탕 가운데 폰 틀 안 iframe(index.html?inapp=1) — 모바일(~767)은 틀 없이 화면 전체.
   다이렉트 네비 상태(패스키 켬 · 실패 · 소셜 계정 · 자동 로그인 확인)는 고른 항목 아이디(S.appDn)를 ?dn=으로 넘겨 틀 안에서 다시 만듦 */
const AH_W = 375, AH_H = 812, AH_B = 12;   // 화면 폭 · 높이 · 테두리
const appQ = s => (document.querySelector('.ah-if')?.contentDocument || document).querySelector(s);   // 다이렉트 네비 앱 항목 표시용 — 틀 안 문서에서 찾기
function ahFit() { const ah = document.querySelector('.ah'); if (!ah) return; ah.style.setProperty('--ahs', Math.min(1, (innerHeight - 48) / (AH_H + AH_B * 2), (innerWidth - 32) / (AH_W + AH_B * 2)).toFixed(3)); }
addEventListener('resize', ahFit);
const AH_SB = `<div class="ah-sb" aria-hidden="true"><b>9:41</b><span>${ic('<path d="M3 17h2v3H3zM8 14h2v6H8zM13 11h2v9h-2zM18 7h2v13h-2z" fill="currentColor" stroke="none"/>', 18)}${ic('<path d="M2.5 9a14 14 0 0 1 19 0M5.8 12.4a9.3 9.3 0 0 1 12.4 0M9.1 15.8a4.6 4.6 0 0 1 5.8 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/>', 18)}<i class="ah-bt"><i></i></i></span></div>`;
function appHost(page, arg) {
  S.alAsk = false;   // 「보안설정 · 자동 로그인 켜기 확인(앱)」 = 틀 안에서 띄움(바깥에 남으면 웹 설정에서 잘못 뜸)
  const src = `index.html?inapp=1${S.appDn ? '&dn=' + S.appDn : ''}#${page}${arg ? '/' + encodeURIComponent(arg) : ''}`;
  view.innerHTML = `<div class="ah"><div class="ah-ph"><div class="ah-sc">${AH_SB}<iframe class="ah-if" title="앱 화면" src="${src}"></iframe></div></div></div>`;
  ahFit();
}
addEventListener('hashchange', render);
/* 처음 불러올 때는 전환 없이 제자리에(body.boot) — 첫 화면이 그려진 다음 프레임부터 보이고 전환을 켠다(render 전에 걸어 두어 오류가 나도 화면은 보이게) */
{ const unboot = () => document.body.classList.remove('boot'); requestAnimationFrame(() => requestAnimationFrame(unboot)); setTimeout(unboot, 400); }   // 화면 그리기 신호가 멈춘 환경(가려진 탭 등)에서도 늦어도 0.4초 뒤엔 보이게
if (!INAPP && !VPF && innerWidth > 767) { let m = ''; try { m = localStorage.getItem('hu-v5-vp') || ''; } catch (e) {} if (VP[m]) vpSet(m); }   // 해상도 미리보기: 지난번 고른 폭으로 다시(모바일 창에서는 안 켬) — 첫 render 전에(바깥은 그리지 않음)
render();
{ const u = new URL(location.href), q = u.searchParams.get('dn'), i = q ? DN_ID.indexOf(q) : -1; if (q) { u.searchParams.delete('dn'); history.replaceState(null, '', u.pathname + u.search + u.hash); } if (i >= 0) setTimeout(() => dnGo(i), 0); }   // 다이렉트 네비 링크(?dn=) → 그 항목을 바로 엶(앱 폰 틀 안의 ?inapp은 남김)
/* 101차: 목록(.main) 스크롤바 너비 → --sbw. 정보 패널 오른쪽 여백 = 12px + 스크롤바(스크롤바와 패널 사이가 위 · 아래 여백 12px과 같게) */
(() => { const m = document.querySelector('.main'); if (!m) return; const set = () => document.documentElement.style.setProperty('--sbw', Math.max(0, m.offsetWidth - m.clientWidth) + 'px'); set(); if (window.ResizeObserver) new ResizeObserver(set).observe(m); addEventListener('resize', set); })();
/* 댓글 입력칸: 글자 수 0/500 · 비면 등록 막힘(한글 조합 중 Enter 전송 없음 — 등록은 버튼으로만) */
document.addEventListener('input', e => { const ta = e.target.closest && e.target.closest('[data-cin]'); if (!ta) return; const box = ta.closest('.cmt-in'), cd = ta.closest('#pkCmt')?.dataset.cmt, n = ta.value.trim().length; box.querySelector('[data-ccnt]').textContent = ta.value.length;
  const rvB = box.querySelector('.rv-pick'); if (rvB) { const star = (S.cmtStar || {})[cd] ?? (((S.cmtEd || {})[cd] && cmtData(cd).find(x => x.id === S.cmtEd[cd])?.r) || 0); box.querySelector('[data-cpost]').disabled = !(star && n >= RV_MIN); const m = box.querySelector('.rv-min'); if (m) m.hidden = !(n > 0 && n < RV_MIN); }   // 리뷰 = 별점 + 10자 이상, 1~9자면 안내
  else box.querySelector('[data-cpost]').disabled = !n; });
