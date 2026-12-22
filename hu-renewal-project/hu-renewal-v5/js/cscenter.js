/* 고객행복센터(#cscenter) — 공지사항 · FAQ · 1:1 문의 · 이벤트 · 원격 지원 (2026-12-21)
   화면 하나 = 이 파일 하나. 위쪽 바 · 왼쪽 메뉴 · 아래 메뉴 · 푸터는 V5 틀(renderChrome · ftShow)이 그리고, 여기서는 #view 안만 그린다.
   주소 = #cscenter/<메뉴>[/<화면>[/<번호>]] — 메뉴 notice · faq · inq · event · remote, 화면은 아래 VIEWS 의 첫 값.
   로그인 상태 = V5 S.auth (1:1 문의만 로그인 필요 — 비로그인이면 로그인 안내 → lgGo()).
   app.js 보다 먼저 불러오고(index.html), 전역에는 renderCs · csDn 두 개만 내놓는다(나머지는 이 안에서만) */
(() => {
const P = {
    chevR:'<path d="M9 5l7 7-7 7"/>', chevL:'<path d="M15 5l-7 7 7 7"/>', chevD:'<path d="M5 9l7 7 7-7"/>',
    search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    bell:'<path d="M6 9a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6zM10 19a2 2 0 004 0"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    building:'<path d="M5 21V4a1 1 0 011-1h12a1 1 0 011 1v17M3 21h18M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
    headset:'<path d="M22 17v-4c0-5.5228-4.4772-10-10-10S2 7.4772 2 13v4m5.5 4C6.1193 21 5 19.8807 5 18.5v-3C5 14.1193 6.1193 13 7.5 13s2.5 1.1193 2.5 2.5v3c0 1.3807-1.1193 2.5-2.5 2.5m9 0c-1.3807 0-2.5-1.1193-2.5-2.5v-3c0-1.3807 1.1193-2.5 2.5-2.5s2.5 1.1193 2.5 2.5v3c0 1.3807-1.1193 2.5-2.5 2.5"/>',
    gear:'<path d="M12 15c1.6569 0 3-1.3431 3-3s-1.3431-3-3-3-3 1.3431-3 3 1.3431 3 3 3"/><path d="M18.7273 14.7273a1.5 1.5 0 0 0 .3 1.6545l.0545.0546a1.818 1.818 0 0 1 0 2.5727 1.8184 1.8184 0 0 1-2.5727 0l-.0546-.0546a1.5 1.5 0 0 0-1.6545-.3 1.5 1.5 0 0 0-.9091 1.3728v.1545a1.8182 1.8182 0 1 1-3.6364 0V20.1a1.5 1.5 0 0 0-.9818-1.3727 1.5 1.5 0 0 0-1.6545.3l-.0546.0545a1.818 1.818 0 0 1-1.9826.3947 1.82 1.82 0 0 1-.59-.3947 1.818 1.818 0 0 1-.5333-1.2863 1.818 1.818 0 0 1 .5332-1.2864l.0545-.0546a1.5 1.5 0 0 0 .3-1.6545 1.5 1.5 0 0 0-1.3727-.9091h-.1545a1.818 1.818 0 0 1-1.2857-3.1038 1.818 1.818 0 0 1 1.2857-.5326H3.9a1.5 1.5 0 0 0 1.3727-.9818 1.5 1.5 0 0 0-.3-1.6545l-.0545-.0546a1.818 1.818 0 0 1 0-2.5727 1.818 1.818 0 0 1 2.5727 0l.0545.0545a1.5 1.5 0 0 0 1.6546.3h.0727a1.5 1.5 0 0 0 .9091-1.3727v-.1545a1.8182 1.8182 0 0 1 3.6364 0V3.9a1.5 1.5 0 0 0 .9091 1.3727 1.5 1.5 0 0 0 1.6545-.3l.0546-.0545a1.817 1.817 0 0 1 1.2863-.5333 1.818 1.818 0 0 1 1.2864.5333 1.819 1.819 0 0 1 .3946 1.9826 1.82 1.82 0 0 1-.3946.5901l-.0546.0545a1.501 1.501 0 0 0-.3 1.6546v.0727a1.5 1.5 0 0 0 1.3728.9091h.1545a1.8183 1.8183 0 0 1 0 3.6364H20.1a1.5 1.5 0 0 0-1.3727.9091"/>',
    atom:'<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/>',
    play:'<path d="M8 5.5l11 6.5-11 6.5z"/>',
    pHome:'<path d="M9 21v-7.4c0-.5601 0-.8401.109-1.054a1 1 0 0 1 .437-.437C9.76 12 10.04 12 10.6 12h2.8c.5601 0 .8401 0 1.054.109a1 1 0 0 1 .437.437c.109.2139.109.4939.109 1.054V21M11.0177 2.764 4.2354 8.0391c-.4534.3527-.68.529-.8434.7498a2 2 0 0 0-.318.6502C3 9.7035 3 9.9907 3 10.565V17.8c0 1.1201 0 1.6801.218 2.108.1917.3763.4977.6823.874.874C4.5198 21 5.08 21 6.2 21h11.6c1.1201 0 1.6802 0 2.108-.218a2 2 0 0 0 .874-.874C21 19.4801 21 18.9201 21 17.8v-7.2349c0-.5744 0-.8616-.074-1.126a2 2 0 0 0-.318-.6502c-.1633-.2208-.39-.3971-.8434-.7498L12.9823 2.764c-.3513-.2732-.527-.4099-.721-.4624a1 1 0 0 0-.5226 0c-.194.0525-.3697.1891-.721.4624"/>',
    pSearch:'<path d="m21 21-4.35-4.35M19 11c0 4.4183-3.5817 8-8 8s-8-3.5817-8-8 3.5817-8 8-8 8 3.5817 8 8"/>',
    pGalaxy:'<path d="M17.1153 15.3582c-.2707.306-.5547.6083-.8518.9053-4.2957 4.2958-9.6776 5.8787-12.0208 3.5356-1.6064-1.6065-1.3675-4.6411.3258-7.7749m2.3212-3.299c.2817-.3202.578-.6364.8885-.947 4.2958-4.2957 9.6777-5.8786 12.0209-3.5355 1.6075 1.6075 1.3671 4.6453-.3293 7.7813m-3.2063-4.2458c4.2958 4.2958 5.8787 9.6777 3.5356 12.0209s-7.7251.7602-12.0209-3.5356S1.8996 6.5859 4.2427 4.2427s7.7251-.7602 12.0208 3.5355M13.0001 12c0 .5523-.4478 1-1 1s-1-.4477-1-1 .4477-1 1-1 1 .4477 1 1"/>',
    pPlay:'<path d="M5 4.9895c0-.9711 0-1.4567.2025-1.7244a1 1 0 0 1 .7379-.395c.335-.02.739.2494 1.5471.7881l10.5156 7.0104c.6677.4451 1.0015.6677 1.1178.9482a1 1 0 0 1 0 .7662c-.1163.2805-.4501.503-1.1178.9482L7.4875 20.3415c-.808.5387-1.212.8081-1.5471.7881a1 1 0 0 1-.738-.3949C5 20.467 5 19.9814 5 19.0103z"/>',
    pTrophy:'<path d="M12 15c-3.3137 0-6-2.6863-6-6V3.4444c0-.4138 0-.6207.0603-.7864a1 1 0 0 1 .5977-.5977C6.8237 2 7.0306 2 7.4444 2h9.1112c.4138 0 .6207 0 .7864.0603a1 1 0 0 1 .5977.5977C18 2.8237 18 3.0306 18 3.4444V9c0 3.3137-2.6863 6-6 6m0 0v3m6-14h2.5c.4659 0 .6989 0 .8827.0761.245.1015.4397.2962.5412.5412C22 4.8011 22 5.0341 22 5.5V6c0 .93 0 1.395-.1022 1.7765a3 3 0 0 1-2.1213 2.1213C19.395 10 18.93 10 18 10M6 4H3.5c-.466 0-.699 0-.8827.0761a1 1 0 0 0-.5412.5412C2 4.8011 2 5.0341 2 5.5V6c0 .93 0 1.395.1022 1.7765a3 3 0 0 0 2.1213 2.1213C4.605 10 5.07 10 6 10m1.4444 12h9.1112A.4444.4444 0 0 0 17 21.5556C17 19.5919 15.4081 18 13.4444 18h-2.8888C8.5919 18 7 19.5919 7 21.5556c0 .2454.199.4444.4444.4444"/>',
    trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM7 6H4v1a3 3 0 003 3M17 6h3v1a3 3 0 01-3 3"/>',
    phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin:'<path d="M12 17v5M8 3h8l-1 7 3 3H6l3-3z"/>',
    imgPlus:'<path d="M20 12v6a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h7M16 5h6M19 2v6M4 17l5-5 4 4 2-2 4 4"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>',
    ext:'<path d="M7 17L17 7M8 7h9v9"/>',
    lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 118 0v3"/>',
    doc:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>',
    chat:'<path d="M4 5h16v11H9l-5 4z"/>',
    cal:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    check:'<path d="M5 13l4 4L19 7"/>',
    dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>',
    alert:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/>',
    gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4.5 8 8 12 8zM12 8s2-5 4.5-3.5S16 8 12 8z"/>',
    user:'<circle cx="12" cy="9" r="3.4"/><path d="M5.5 20a6.5 6.5 0 0113 0"/>',
    wrench:'<path d="M14.7 6.3a4 4 0 005 5l-9.4 9.4a2.1 2.1 0 01-3-3z"/><path d="M13 5l6 6"/>'
  };
  const csIc = (n, s = 20, w = 1.7) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  const NOTICES = (() => {
    const t = [
      ['','추석 연휴 고객행복센터 운영 안내','2026.12.14'],
      ['','개인정보 처리방침 개정 안내 (12/20 적용)','2026.12.10'],
      ['','서버 정기 점검 안내 (12/20 새벽 2시~4시)','2026.12.15'],
      ['','HU 연간 멤버십 이용 안내가 새로워졌어요','2026.12.12'],
      ['','모바일 앱 신규 버전 업데이트 안내','2026.12.08'],
      ['','이용약관 개정 사전 안내','2026.12.03'],
      ['','포인트 정책 변경 안내','2026.11.28'],
      ['','스킬갤럭시 베타 오픈 안내','2026.11.25'],
      ['','결제 수단 추가 안내 (간편결제)','2026.11.20'],
      ['','일부 영상 콘텐츠 재생 오류 조치 완료 안내','2026.11.17'],
      ['','HU 서비스 오픈 안내','2026.11.10'],
      ['','회원 등급 및 혜택 변경 안내','2026.11.04'],
      ['','고객행복센터 상담 시간 변경 안내','2026.10.30'],
      ['','로그인 방식 개선 안내 (소셜 로그인)','2026.10.24'],
      ['','학습 이수 기준 안내','2026.10.18'],
      ['','쿠폰 사용 방법 안내','2026.10.11'],
      ['','서버 정기 점검 안내 (10/5 새벽 2시~4시)','2026.10.02'],
      ['','이메일 수신 설정 변경 안내','2026.09.27'],
      ['','콘텐츠 환불 규정 안내','2026.09.19'],
      ['','영상 화질 선택 기능 추가 안내','2026.09.12'],
      ['','앱 푸시 알림 개선 안내','2026.09.05'],
      ['','기업교육 서비스 연동 안내','2026.08.29'],
      ['','서버 정기 점검 안내 (8/5 새벽 2시~4시)','2026.08.18'],
      ['','개인정보 처리방침 일부 개정 안내','2026.08.14'],
      ['','자주 묻는 질문 개편 안내','2026.08.01']
    ];
    const cat = x => /점검/.test(x) ? '점검' : /개정|약관|방침|정책|환불|이수 기준|규정/.test(x) ? '정책' : /결제|쿠폰|멤버십|포인트/.test(x) ? '결제' : '서비스';
    return t.map((x, i) => ({ id: i + 1, t: x[1], d: x[2], c: cat(x[1]), n: x[2] >= '2026.12.11' })).sort((a, b) => a.d < b.d ? 1 : -1);
  })();
  
  const FAQ_CATS = ['전체', '결제·환불', '계정·회원', '콘텐츠·학습', '기타'];
  const FAQS = [
    ['결제·환불','구독을 해지하면 환불되나요?','결제일 기준 7일 안에 이용하지 않았다면 전액 환불돼요. 그 뒤에는 이용한 기간만큼 뺀 금액이 환불돼요. 자세한 기준은 환불 정책에서 확인할 수 있어요.'],
    ['결제·환불','결제 수단을 바꿀 수 있나요?','설정 > 결제 수단 관리에서 언제든 바꿀 수 있어요. 바꾼 수단은 다음 결제일부터 적용돼요.'],
    ['결제·환불','영수증·세금계산서는 어디서 받나요?','마이클래스 > 구매 내역에서 결제 건을 선택하면 영수증을 내려받을 수 있어요. 세금계산서가 필요하면 1:1 문의로 사업자 정보를 알려 주세요.'],
    ['결제·환불','쿠폰이 적용되지 않아요','쿠폰마다 사용 가능한 콘텐츠와 기간이 달라요. 결제 화면에서 쿠폰 상세를 확인해도 해결되지 않으면 1:1 문의로 쿠폰 번호와 함께 알려 주세요.'],
    ['계정·회원','비밀번호를 잊어버렸어요','로그인 화면의 「비밀번호 찾기」에서 가입한 이메일로 재설정 링크를 받을 수 있어요. 소셜 로그인으로 가입했다면 해당 서비스에서 비밀번호를 관리해요.'],
    ['계정·회원','회원 탈퇴는 어떻게 하나요?','설정 > 회원정보 > 회원 탈퇴에서 진행할 수 있어요. 이용 중인 멤버십이 있으면 먼저 해지해야 해요.'],
    ['계정·회원','기존 휴넷 아이디로 로그인할 수 있나요?','기존 휴넷 회원은 이메일로 전환해 로그인할 수 있어요. 로그인 화면에서 「휴넷 아이디로 전환」을 눌러 안내에 따라 진행해 주세요.'],
    ['계정·회원','이메일 주소를 바꾸고 싶어요','설정 > 회원정보에서 이메일을 바꿀 수 있어요. 바꾼 이메일로 인증 메일이 가요.'],
    ['콘텐츠·학습','이수 기준이 궁금해요','과정마다 이수 기준이 달라요. 과정 상세의 「학습 안내」에서 진도율과 평가 기준을 확인할 수 있어요.'],
    ['콘텐츠·학습','모바일에서도 학습할 수 있나요?','네, 모바일 웹과 앱 모두에서 학습할 수 있어요. 학습 기록은 기기와 관계없이 이어져요.'],
    ['콘텐츠·학습','영상이 재생되지 않아요','네트워크 상태를 확인한 뒤 화질을 낮춰 보세요. 계속 재생되지 않으면 사용 중인 기기와 브라우저를 1:1 문의로 알려 주세요.'],
    ['콘텐츠·학습','이수증은 어디서 발급하나요?','이수한 과정은 마이클래스 > 학습 이력에서 이수증을 발급받을 수 있어요.'],
    ['기타','고객행복센터 상담 시간이 궁금해요','평일 09:00 ~ 18:00에 상담해요. 주말·공휴일에 남긴 문의는 다음 영업일부터 순차적으로 답변해 드려요.'],
    ['기타','기업교육과 개인 서비스는 무엇이 다른가요?','기업교육은 소속 회사에서 제공하는 학습이고, HU는 개인이 직접 신청해 학습하는 서비스예요. 두 서비스는 같은 계정으로 이용할 수 있어요.']
  ].map((x, i) => ({ id: i + 1, c: x[0], q: x[1], a: x[2] }));
  const FAQ_SUBS = { '결제·환불': ['환불·취소','결제 수단','증빙 서류','쿠폰'], '계정·회원': ['로그인','탈퇴','로그인','정보 변경'], '콘텐츠·학습': ['이수','학습 환경','학습 환경','이수'], '기타': ['이용 안내','서비스 소개'] };
  { const n = {}; FAQS.forEach(f => { n[f.c] = (n[f.c] || 0); f.s = (FAQ_SUBS[f.c] || [])[n[f.c]++ % (FAQ_SUBS[f.c] || [1]).length] || ''; }); }
  
  const INQ_TYPES = ['학습내용','학습장애','과제·시험·이수','학습 신청','결제·취소·환불','입금·입금확인','배송','이벤트·특강','웹사이트','기타','칭찬·불만','고객건의사항'];
  let INQS = [
    { id:1, ty:'결제·취소·환불', t:'결제 취소 요청 드려요', d:'2026.08.18', st:'wait', body:'8월 15일에 결제한 멤버십을 취소하고 싶어요. 아직 콘텐츠를 한 번도 학습하지 않았어요. 환불이 언제 되는지도 알려 주세요.' },
    { id:2, ty:'학습장애', t:'영상이 재생되지 않아요', d:'2026.08.12', st:'done', ad:'2026.08.13 10:24', body:'특정 콘텐츠만 재생 버튼을 눌러도 로딩이 계속돼요. 다른 영상은 잘 나와요.', ans:'불편을 드려 죄송해요. 해당 콘텐츠의 영상 파일을 다시 등록해 지금은 정상 재생돼요. 같은 증상이 계속되면 사용 중인 기기와 브라우저를 알려 주세요.' },
    { id:3, ty:'과제·시험·이수', t:'이수증 발급 문의', d:'2026.08.05', st:'done', ad:'2026.08.06 09:41', body:'과정을 모두 이수했는데 이수증 발급 버튼이 보이지 않아요.', ans:'확인해 보니 마지막 평가 반영이 늦어졌어요. 반영을 마쳤으니 마이클래스 > 학습 이력에서 이수증을 발급받을 수 있어요.' },
    { id:4, ty:'결제·취소·환불', t:'쿠폰이 적용되지 않아요', d:'2026.07.28', st:'done', ad:'2026.07.29 11:02', body:'결제 화면에서 쿠폰을 선택해도 금액이 그대로예요.', ans:'해당 쿠폰은 멤버십 결제에는 사용할 수 없는 쿠폰이에요. 사용 가능한 콘텐츠 범위를 쿠폰 상세에서 확인할 수 있도록 안내를 보강할게요.' },
    { id:5, ty:'기타', t:'회원정보 변경 문의', d:'2026.07.20', st:'done', ad:'2026.07.20 15:18', body:'가입할 때 입력한 휴대폰 번호를 바꾸고 싶어요.', ans:'설정 > 회원정보에서 휴대폰 번호를 직접 바꿀 수 있어요. 본인 인증을 한 번 더 진행해 주세요.' }
  ];
  
  const EVENTS = [
    { id:1, t:'2026 겨울 학습 챌린지', p:'2026.12.01 ~ 2026.12.31', k:'CHALLENGE', g:['#6541F2','#A78BFA'], n:true, d:'D-15', s:'매주 목표를 채우면 스킬 포인트를 드려요' },
    { id:2, t:'프리미엄 첫 구독 웰컴 쿠폰', p:'2026.12.05 ~ 2026.12.31', k:'COUPON', g:['#FA2E43','#FF8A5B'], n:true, d:'D-15', s:'첫 구독 시 쓸 수 있는 쿠폰을 드려요' },
    { id:3, t:'스킬 진단 참여 이벤트', p:'2026.12.01 ~ 2027.01.15', k:'SKILL', g:['#0066FF','#5BB1FF'], d:'D-30', s:'내 스킬을 진단하고 학습 지도를 받아 보세요' },
    { id:4, t:'친구 초대 이벤트', p:'2026.11.20 ~ 2027.01.31', k:'INVITE', g:['#00A86B','#7BE0B0'], d:'D-46', s:'친구와 함께 학습하면 혜택이 두 배예요' },
    { id:5, t:'학습 후기 작성 이벤트', p:'2026.11.01 ~ 2026.12.31', k:'REVIEW', g:['#FF7E33','#FFC27A'], d:'D-15' },
    { id:6, t:'커리어 갤럭시 오픈 기념 이벤트', p:'2026.11.10 ~ 2026.12.24', k:'OPEN', g:['#171719','#5B5E6B'], d:'D-8' },
    { id:7, t:'신규 가입 환영 이벤트', p:'2026.12.10 ~ 2027.01.10', k:'WELCOME', g:['#6541F2','#A78BFA'], n:true, s:'가입 후 7일 안에 첫 학습을 시작해 보세요' },
    { id:8, t:'연말 감사 이벤트', p:'2026.12.15 ~ 2026.12.31', k:'THANKS', g:['#FA2E43','#FF8A5B'], n:true },
    { id:9, t:'모바일 앱 첫 학습 이벤트', p:'2026.11.25 ~ 2027.01.25', k:'APP', g:['#0066FF','#5BB1FF'], s:'앱에서 처음 학습하면 쿠폰을 드려요' }
  ];
  /* 이벤트 상세 본문(시안용 예시 문구 · 제목·이미지와 맞춤) — 안내 / 참여 방법 / 유의사항 */
  const EV_BODY = {
    1:{ i:'겨울 동안 꾸준히 학습하면 스킬 포인트를 드려요. 매주 목표 학습 시간을 채우고 보상을 받아 보세요.', h:['이벤트 기간 중 매주 3개 이상의 콘텐츠를 학습해요.','마이클래스에서 주간 목표를 확인해요.','목표를 채우면 스킬 포인트가 자동으로 지급돼요.'], n:['이벤트 기간 중 멤버십을 해지하면 보상 대상에서 제외돼요.','부정한 방법으로 참여하면 보상이 회수될 수 있어요.'] },
    2:{ i:'프리미엄을 처음 구독하는 분께 웰컴 쿠폰을 드려요. 첫 구독을 위한 특별한 혜택을 놓치지 마세요.', h:['프리미엄 멤버십을 처음으로 구독해요.','구독이 완료되면 쿠폰이 자동으로 발급돼요.','마이클래스 > 쿠폰함에서 쿠폰을 확인해요.'], n:['이전에 프리미엄을 구독한 적이 있는 경우 대상에서 제외돼요.','쿠폰은 발급일로부터 정해진 기간 안에 사용해야 해요.'] },
    3:{ i:'내 스킬을 진단하고 학습 지도를 받아 보세요. 진단 결과에 맞는 학습 방향을 알려드려요.', h:['스킬갤럭시에서 스킬 진단을 시작해요.','진단 문항에 모두 답하고 결과를 확인해요.','결과에 맞는 학습 지도를 받아요.'], n:['진단은 이벤트 기간 중 1회만 참여할 수 있어요.','진단 결과는 마이 스킬에서 다시 볼 수 있어요.'] },
    4:{ i:'친구와 함께 학습하면 혜택이 두 배예요. 친구를 초대하고 함께 학습해 보세요.', h:['마이클래스에서 초대 링크를 복사해요.','친구가 링크로 가입하고 첫 학습을 시작해요.','두 사람 모두에게 혜택이 지급돼요.'], n:['본인 계정끼리의 초대는 인정되지 않아요.','부정한 방법으로 참여하면 혜택이 회수될 수 있어요.'] },
    5:{ i:'나의 학습 경험을 함께 나눠 주세요. 학습 후기를 남겨 주시면 참여 혜택을 드려요.', h:['수강을 마친 콘텐츠의 후기 작성 화면으로 이동해요.','별점과 후기를 작성해요.','작성이 완료되면 참여가 자동으로 접수돼요.'], n:['성의 없는 후기나 타인의 글을 옮겨 쓴 후기는 대상에서 제외될 수 있어요.','작성한 후기는 이벤트 종료 후에도 서비스에 표시될 수 있어요.'] },
    6:{ i:'커리어 갤럭시 오픈을 기념해 이벤트를 준비했어요. 나만의 커리어 갤럭시를 만들어 보세요.', h:['스킬갤럭시에서 커리어 갤럭시를 열어요.','목표 커리어를 고르고 나만의 갤럭시를 만들어요.','완료하면 참여가 자동으로 접수돼요.'], n:['이벤트는 사정에 따라 조기 종료될 수 있어요.','부정한 방법으로 참여하면 혜택이 회수될 수 있어요.'] },
    7:{ i:'HU에 오신 것을 환영해요. 가입 후 7일 안에 첫 학습을 시작하면 환영 혜택을 드려요.', h:['HU에 가입해요.','가입일로부터 7일 안에 원하는 콘텐츠를 학습해요.','첫 학습이 시작되면 혜택이 자동으로 지급돼요.'], n:['가입 후 7일이 지나면 대상에서 제외돼요.','중복 가입으로 확인되면 혜택이 회수될 수 있어요.'] },
    8:{ i:'한 해 동안 함께해 주셔서 감사해요. 연말을 맞아 감사의 마음을 담은 선물을 준비했어요.', h:['이벤트 기간 중 HU에 접속해요.','마이클래스에서 감사 선물을 확인해요.','받기 버튼을 눌러 선물을 받아요.'], n:['선물은 이벤트 기간 중 1회만 받을 수 있어요.','이벤트는 준비한 수량이 소진되면 종료될 수 있어요.'] },
    9:{ i:'모바일 앱에서 처음 학습하면 쿠폰을 드려요. 앱에서 편하게 학습을 시작해 보세요.', h:['HU 모바일 앱을 설치하고 로그인해요.','앱에서 원하는 콘텐츠를 학습해요.','첫 학습이 시작되면 쿠폰이 자동으로 발급돼요.'], n:['웹에서 학습한 기록은 앱 첫 학습으로 인정되지 않아요.','쿠폰은 발급일로부터 정해진 기간 안에 사용해야 해요.'] },
    11:{ i:'가을 동안 책 읽는 습관을 만들어 보는 독서 챌린지였어요. 참여해 주셔서 감사해요.', h:['이벤트 기간 중 독서 콘텐츠를 학습했어요.','마이클래스에서 독서 기록을 확인했어요.','목표를 채우면 보상이 지급됐어요.'], n:['이 이벤트는 종료되었어요.','보상 지급 내역은 마이클래스에서 확인할 수 있어요.'] },
    12:{ i:'HU 서비스 오픈을 기념해 쿠폰을 드렸던 이벤트예요. 참여해 주셔서 감사해요.', h:['이벤트 기간 중 HU에 가입했어요.','쿠폰이 자동으로 발급됐어요.','마이클래스 > 쿠폰함에서 쿠폰을 사용했어요.'], n:['이 이벤트는 종료되었어요.','발급된 쿠폰은 유효 기간이 지나면 사용할 수 없어요.'] },
    13:{ i:'여름 특강을 미리 신청할 수 있었던 이벤트예요. 참여해 주셔서 감사해요.', h:['이벤트 기간 중 원하는 여름 특강을 골랐어요.','신청서를 작성하고 제출했어요.','신청이 완료되면 안내를 받았어요.'], n:['이 이벤트는 종료되었어요.','특강 신청 내역은 마이클래스에서 확인할 수 있어요.'] }
  };
  const EVENTS_END = [
    { id:11, t:'2026 가을 독서 챌린지', p:'2026.09.01 ~ 2026.10.31', k:'CHALLENGE', g:['#6541F2','#A78BFA'] },
    { id:12, t:'HU 서비스 오픈 기념 쿠폰', p:'2026.08.01 ~ 2026.08.31', k:'OPEN', g:['#FA2E43','#FF8A5B'] },
    { id:13, t:'여름 특강 신청 이벤트', p:'2026.07.01 ~ 2026.08.15', k:'LECTURE', g:['#0066FF','#5BB1FF'] }
  ];
  
  /* ===== 상태 ===== */
  const CS = { page:'notice', view:'list', authed:true, pg:1, cat:'전체', sub:'전체', q:'', open:null, evt:'ing', cur:null, f:{ty:null,t:'',b:'',a:[],tried:false}, help:{} };
  const VIEWS = {
    notice:[['list','목록'],['empty','목록 · 비어 있음'],['detail','상세'],['error','상세 · 오류']],
    faq:[['list','목록'],['emptyq','검색 결과 없음'],['emptyCat','카테고리 비어 있음'],['emptyAll','전체 미등록'],['error','불러오기 오류']],
    inq:[['list','목록'],['empty','목록 · 비어 있음'],['guest','목록 · 비로그인'],['write','작성'],['writeErr','작성 · 오류'],['writeFile','작성 · 파일 용량 초과'],['writeFail','작성 · 제출 실패'],['detail','상세 · 답변 완료'],['detailWait','상세 · 접수 중']],
    event:[['list','목록 · 진행 중'],['listEnd','목록 · 종료'],['emptyIng','목록 · 진행 중 비어 있음'],['emptyEnd','목록 · 종료 비어 있음'],['detail','상세 · 진행 중'],['detailEnd','상세 · 종료']],
    remote:[['list','안내']]
  };
  const PAGES = [['notice','공지사항'],['faq','FAQ'],['inq','1:1 문의'],['event','이벤트'],['remote','원격 지원']];
  const PAGE_SIZE = 20;
  const NOTICE_PAGE = 20;
  const pager = (total, size = PAGE_SIZE) => { const n = Math.max(1, Math.ceil(total / size)); if (n < 2) return ''; let b = `<button ${CS.pg === 1 ? 'disabled' : ''} data-csa="pg:${CS.pg - 1}" aria-label="이전">${csIc('chevL',16)}</button>`; for (let i = 1; i <= n; i++) b += `<button class="${i === CS.pg ? 'cs-on' : ''}" data-csa="pg:${i}">${i}</button>`; return `<div class="cs-pg">${b}<button ${CS.pg === n ? 'disabled' : ''} data-csa="pg:${CS.pg + 1}" aria-label="다음">${csIc('chevR',16)}</button></div>`; };
  const isInner = () => ['detail','detailEnd','detailWait','write','writeErr','writeFile','writeFail','error'].includes(CS.view) && CS.page !== 'faq' && CS.page !== 'remote';
  const header = () => isInner() ? '' : `<div class="cs-ph"><div><h1>고객행복센터</h1><p class="cs-sub">궁금한 점을 빠르게 해결해 드려요</p></div>
    <div class="cs-contact">${csIc('phone',18,2.2)}<b>1588-6559</b><i></i><span>평일 09:00 ~ 18:00</span></div></div>
    <div class="cs-tabs${(CS.page === 'faq' && !(CS.q.trim() || CS.view === 'emptyq')) || CS.page === 'event' ? ' cs-has2' : ''}" role="tablist">${PAGES.map(p => `<button class="cs-tab ${CS.page === p[0] ? 'cs-on' : ''}" data-csa="page:${p[0]}">${p[1]}</button>`).join('')}</div>`;
  const back = (label, act) => `<button class="cs-back" data-csa="${act}">${csIc('chevL',20)}${label}</button>`;
  const emptyBox = (icn, h, p, acts = '') => `<div class="cs-empty"><div class="cs-ic">${csIc(icn,30,1.5)}</div><h3>${h}</h3><p>${p}</p>${acts ? `<div class="cs-acts">${acts}</div>` : ''}</div>`;
  const CS_IMG = cd => `https://hunetdown.cdn.hunet.co.kr/cms/thumbnail/elearning/${cd}.png`;   // 과정 코드로 AI 썸네일 주소(예시 이미지)
    const THUMBS = ['HLAP13198', 'HLAP14273', 'HLAP01993', 'HLSP89918', 'HLAP22130', 'HLSP88145', 'HLAP01428', 'HLAP01429', 'HLSP74446', 'HLSP89914', 'HLSP70602', 'HLSP20337'].map(CS_IMG), NOTICE_IMG = CS_IMG('HLAP20805');
  const EV_IMG = {1:'ev1-winter-challenge', 2:'ev2-welcome-coupon', 3:'ev3-skill-diagnosis', 4:'ev4-invite', 5:'ev5-review', 6:'ev6-career-galaxy', 7:'ev7-welcome-signup', 8:'ev8-year-end-thanks', 9:'ev9-app-first-study', 11:'ev11-autumn-reading', 12:'ev12-service-open-coupon', 13:'ev13-summer-lecture'};   // 제목에 맞게 만든 이벤트 이미지(img/event/)
  const imgOf = e => EV_IMG[e.id] ? `img/event/${EV_IMG[e.id]}.webp` : THUMBS[(e.id >= 11 ? e.id - 2 : e.id - 1) % THUMBS.length];
  const art = (e, cls) => `<div class="${cls}" style="background:var(--bg-faint) url('${imgOf(e)}') center/cover no-repeat" aria-hidden="true"></div>`;
  
  /* ===== 페이지별 ===== */
  function vNotice() {
    if (CS.view === 'empty') return emptyBox('doc', '등록된 공지사항이 없어요', '새로운 소식이 생기면 이곳에서 알려 드릴게요.');
    if (CS.view === 'error') return back('공지사항 목록', 'view:list') + emptyBox('alert', '공지사항을 찾을 수 없어요', '삭제되었거나 주소가 올바르지 않을 수 있어요.', `<button class="cs-btn cs-line" data-csa="view:list">목록으로</button>`);
    if (CS.view === 'detail') {
      const i = NOTICES.findIndex(n => n.id === (CS.cur || NOTICES[0].id)), n = NOTICES[i], pv = NOTICES[i - 1], nx = NOTICES[i + 1];
      return `${back('공지사항 목록', 'view:list')}
      <div class="cs-dh"><div class="cs-tags"><span class="cs-chip-s">${n.c}</span></div><h2>${n.t}</h2><div class="cs-dm"><span class="cs-num">${n.d}</span><span>휴넷 고객행복센터</span></div></div>
      <div class="cs-prose"><p>더 안정적인 서비스를 제공하려고 정기 점검을 진행해요.<br>점검 시간에는 로그인과 학습 서비스 이용이 잠시 제한돼요.</p>
        <ul><li>점검 일시 : 2026년 12월 20일(일) 02:00 ~ 04:00</li><li>점검 대상 : 웹 · 모바일 앱 전체</li></ul>
        <p>이용에 불편을 드려 죄송해요. 점검이 끝나면 바로 이용할 수 있어요.</p>
        ${i === 0 ? `<div class="cs-img"><div class="cs-hero" style="background:var(--bg-faint) url('${NOTICE_IMG}') center/cover no-repeat;aspect-ratio:16/9" aria-hidden="true"></div></div>` : ''}</div>
      <div class="cs-nav2">${pv ? `<a data-csa="open:${pv.id}"><em>이전 글</em><span>${pv.t}</span><small>${pv.d}</small></a>` : ''}${nx ? `<a data-csa="open:${nx.id}"><em>다음 글</em><span>${nx.t}</span><small>${nx.d}</small></a>` : ''}</div>
      <div class="cs-foot-act"><button class="cs-btn cs-line" data-csa="view:list">목록으로</button></div>`;
    }
    const arr = NOTICES, slice = arr.slice((CS.pg - 1) * NOTICE_PAGE, CS.pg * NOTICE_PAGE);
    const row = n => `<div class="cs-row ${n.n ? 'cs-new' : ''}" data-csa="open:${n.id}"><div class="cs-tt"><div class="cs-t"><span class="cs-x">${n.t}</span></div><div class="cs-m">${n.c} · <span class="cs-num">${n.d}</span></div></div><div class="cs-go">${n.n ? '<i class="cs-ndot" aria-label="새 글"></i>' : ''}${csIc('chevR',18)}</div></div>`;
    return `<div class="cs-toolbar"><span class="cs-cnt">전체 <b>${arr.length}</b></span></div><div class="cs-list">${slice.map(row).join('')}</div>${pager(arr.length, NOTICE_PAGE)}`;
  }
  function vFaq() {
    const ql = CS.q.trim().toLowerCase();
    const searching = ql.length > 0 || CS.view === 'emptyq';
    let items = FAQS.filter(f => searching ? (f.q + f.a).toLowerCase().includes(ql) : (CS.cat === '전체' || f.c === CS.cat));
    if (CS.view === 'emptyq' && !CS.q) { CS.q = '환불 기간'; items = []; }
    if (CS.view === 'error') return emptyBox('alert', 'FAQ를 불러오지 못했어요', '잠시 후 다시 시도해 주세요.', `<button class="cs-btn cs-line" data-csa="view:list">다시 시도</button>`);   // 2026-12-22: 오류 상태에 다시 시도 버튼(누르면 목록 다시 불러옴)
    if (CS.view === 'emptyCat' && CS.cat === '전체') CS.cat = '결제·환불';
    /* 2026-12-22: 칩 숫자 = 실제 개수 — 「카테고리 비어 있음」 상태에서는 그 카테고리 0, 전체는 나머지 합(전에는 목록이 비어도 14 · 4 · 4 · 4 · 2 그대로였음) */
    const gone = CS.view === 'emptyCat' ? CS.cat : null;
    const cnt = c => CS.view === 'emptyAll' ? 0 : FAQS.filter(f => f.c !== gone && (c === '전체' || f.c === c)).length;
    const tool = `<div class="cs-ftop">${searching ? '<div></div>' : `<div class="cs-fsub cs-fade">${FAQ_CATS.map(c => `<button class="cs-ft2 ${CS.cat === c ? 'cs-on' : ''}" data-csa="cat:${c}">${c} <i>${cnt(c)}</i></button>`).join('')}</div>`}
      <label class="cs-sbox">${csIc('search',18)}<input class="cs-faqq" value="${CS.q.replace(/"/g,'&quot;')}" placeholder="궁금한 내용을 검색해 보세요" /></label></div>`;
    if (CS.view === 'emptyAll') return tool + emptyBox('chat', '자주 묻는 질문을 준비 중이에요', '궁금한 점은 1:1 문의로 남겨 주세요.', `<button class="cs-btn cs-pri" data-csa="page:inq">1:1 문의하기</button>`);   // 2026-12-22: 막다른 화면에 다음 행동
    if (CS.view === 'emptyCat') return tool + emptyBox('chat', '해당 카테고리에 등록된 FAQ가 없어요', '다른 카테고리를 보거나 전체 질문을 확인해 보세요.', `<button class="cs-btn cs-line" data-csa="faqreset">전체 질문 보기</button>`);
    if (!items.length) return tool + emptyBox('search', `‘${CS.q || CS.cat}’에 대한 FAQ가 없어요`, '1:1 문의로 질문해 주세요.', `<button class="cs-btn cs-line" data-csa="faqreset">전체 질문 보기</button><button class="cs-btn cs-pri" data-csa="page:inq">1:1 문의하기</button>`);
    const slice = items;
    return tool + `<div class="cs-faq cs-list">${slice.map(f => `<div class="cs-item ${CS.open === f.id ? 'cs-open' : ''}"><button class="cs-q" data-csa="faq:${f.id}"><span><div class="cs-qt">${f.q}</div><div class="cs-cat">${f.c}</div></span><span class="cs-chev">${csIc('chevD',20)}</span></button><div class="cs-a"><div class="cs-box">${f.a}</div></div></div>`).join('')}</div>
    <div class="cs-banner"><span class="cs-tx">원하는 답을 찾지 못했나요?</span><button class="cs-lk" data-csa="page:inq">1:1 문의하기 ${csIc('chevR',14,2)}</button></div>`;
  }
  const statusPill = s => s === 'wait' ? '<span class="cs-pill cs-wait">접수 중</span>' : '<span class="cs-pill cs-done">답변 완료</span>';
  function vInq() {
    if (CS.view === 'guest') return emptyBox('lock', '로그인하면 문의 내역을 볼 수 있어요', '1:1 문의는 로그인한 회원만 이용할 수 있어요.<br>로그인 없이 FAQ에서 먼저 답을 찾아볼 수 있어요.', `<button class="cs-btn cs-line" data-csa="page:faq">FAQ 보기</button><button class="cs-btn cs-pri" data-csa="login">로그인하기</button>`);
    if (['write','writeErr','writeFile','writeFail'].includes(CS.view)) return vWrite();
    if (CS.view === 'detail' || CS.view === 'detailWait') {
      const q = CS.view === 'detailWait' ? INQS.find(x => x.st === 'wait') || INQS[0] : (INQS.find(x => x.id === CS.cur && x.st === 'done') || INQS.find(x => x.st === 'done'));
      const wait = CS.view === 'detailWait';
      return `${back('문의 목록', 'view:list')}
      <div class="cs-dh"><div class="cs-tags"><span class="cs-chip-s">${q.ty}</span>${statusPill(wait ? 'wait' : 'done')}</div><h2>${q.t}</h2><div class="cs-dm"><span>접수일</span><span class="cs-num">${q.d}</span></div></div>
      <div class="cs-prose" style="padding-bottom:var(--spacing-4)"><p>${q.body}</p></div>
      ${wait ? `<div class="cs-reply"><p><b>답변을 준비하고 있어요</b><br>평일 09:00~18:00 안에 순차적으로 답변해 드려요. 주말·공휴일에 남긴 문의는 다음 영업일부터 확인해요.</p></div>`
        : `<div class="cs-reply"><div class="cs-rh"><b>휴넷 고객행복센터</b><time>${q.ad}</time></div><p>${q.ans}</p></div>`}
      <div class="cs-foot-act"><button class="cs-btn cs-line" data-csa="view:list">목록으로</button></div>`;
    }
    const list = CS.view === 'empty' ? [] : INQS;
    const act = `<button class="cs-btn cs-line cs-sm" data-csa="view:write">문의하기</button>`;
    if (!list.length) return emptyBox('chat', '아직 문의 내역이 없어요', '궁금한 점이 있다면 편하게 문의해 주세요.<br>FAQ에서 먼저 답을 찾을 수도 있어요.', `<button class="cs-btn cs-line" data-csa="page:faq">FAQ 보기</button><button class="cs-btn cs-pri" data-csa="view:write">문의하기</button>`);
    return `<div class="cs-toolbar"><span class="cs-cnt">문의 내역 <b>${list.length}</b></span><div class="cs-tact">${act}</div></div>
    <div class="cs-list">${list.map(q => `<div class="cs-row" data-csa="inq:${q.id}"><div class="cs-tt"><div class="cs-t"><span class="cs-x">${q.t}</span></div><div class="cs-m">${q.ty} · <span class="cs-num">${q.d}</span></div></div><div class="cs-go">${statusPill(q.st)}${csIc('chevR',18)}</div></div>`).join('')}</div>`;
  }
  function vWrite() {
    const f = CS.f, tried = f.tried || CS.view === 'writeErr';
    if (CS.view === 'writeErr' && !f.tried) { f.ty = null; f.t = ''; f.b = ''; }
    if ((CS.view === 'writeFile' || CS.view === 'writeFail') && !f.t) { f.ty = '학습장애'; f.t = '영상이 재생되지 않아요'; f.b = '특정 콘텐츠만 재생 버튼을 눌러도 로딩이 계속돼요. 다른 영상은 잘 나와요.'; }
    const eT = tried && !f.ty, eTi = tried && f.t.trim().length < 2, eB = tried && f.b.trim().length < 10;
    const ok = f.ty && f.t.trim().length >= 2 && f.b.trim().length >= 10;
    return `${back('문의 목록', 'view:list')}
    <div class="cs-form"><div class="cs-fld"><div class="cs-lb">문의 유형</div><div class="cs-chips">${INQ_TYPES.map(t => `<button class="cs-chip ${f.ty === t ? 'cs-on' : ''}" data-csa="ty:${t}">${t}</button>`).join('')}</div>${eT ? '<div class="cs-fm"><span class="cs-e">문의 유형을 선택해 주세요</span></div>' : ''}</div>
    <div class="cs-fld mb-fs"><span class="mb-l">제목</span><span class="lvq-ta cs-one"><input class="cs-ft od-in ${eTi ? 'cs-err' : ''}" maxlength="100" placeholder="문의 제목을 입력해요" value="${f.t.replace(/"/g,'&quot;')}" /><small class="lvq-cnt cs-cT">${f.t.length}/100</small></span>${eTi ? '<div class="cs-fm"><span class="cs-e">제목을 2자 이상 입력해 주세요</span></div>' : ''}</div>
    <div class="cs-fld mb-fs"><span class="mb-l">내용</span><span class="lvq-ta"><textarea class="cs-fb mb-ta ${eB ? 'cs-err' : ''}" maxlength="1000" placeholder="문의 내용을 입력해요. 상황을 자세히 알려 주시면 더 빠르게 도와드릴 수 있어요.">${f.b}</textarea><small class="lvq-cnt cs-cB">${f.b.length}/1000</small></span>${eB ? '<div class="cs-fm"><span class="cs-e">내용을 10자 이상 입력해 주세요</span></div>' : ''}</div>
    <div class="cs-fld"><div class="cs-lb">첨부 파일 <span class="cs-opt">선택</span></div><div class="cs-attnote"><p>이미지 최대 3장 · 파일당 10MB · jpg, png</p><p>개인정보가 담긴 부분은 가리고 올려 주세요</p></div><div class="cs-atts">${[0,1,2].map(i => f.a[i] ? `<div class="cs-att cs-has" data-csa="attdel:${i}"><span>사진 ${i + 1}</span><i class="cs-x">${csIc('x',12,2.4)}</i></div>` : `<button class="cs-att" data-csa="attadd">${csIc('imgPlus',22,1.6)}<span>사진 추가</span></button>`).join('')}</div>${CS.view === 'writeFile' ? '<div class="cs-fm"><span class="cs-e">파일 크기 제한(10MB)을 초과했어요</span></div>' : ''}</div>
    <div class="cs-note">평일 09:00~18:00 안에 순차적으로 답변해 드려요.</div>
    <div class="cs-sub-act"><button class="cs-btn cs-line" data-csa="view:list">취소</button><button class="cs-btn cs-pri" data-csa="submit">문의 제출하기</button></div></div>`;
  }
  const evCard = (e, end) => `<div class="cs-card ${end ? 'cs-end' : ''}" data-csa="evt:${e.id}">${art(e, 'cs-th')}<div class="cs-ct"><div class="cs-n">${e.t}${e.n ? ' <i class="cs-ndot" aria-label="새 글"></i>' : ''}</div>${end ? '<span class="cs-pill cs-end">종료</span>' : ''}</div>${e.s ? `<div class="cs-sb">${e.s}</div>` : ''}<div class="cs-cp">${e.p}</div></div>`;
  function vEvent() {
    const segOf = (tab) => { const ci = CS.view === 'emptyIng' ? 0 : EVENTS.length, ce = CS.view === 'emptyEnd' ? 0 : EVENTS_END.length; return `<div class="cs-ftop"><div class="cs-fsub"><button class="cs-ft2 ${tab === 'ing' ? 'cs-on' : ''}" data-csa="evtab:ing">진행 중 <i>${ci}</i></button><button class="cs-ft2 ${tab === 'end' ? 'cs-on' : ''}" data-csa="evtab:end">종료 <i>${ce}</i></button></div></div>`; };
    if (CS.view === 'detail' || CS.view === 'detailEnd') {
      const e = CS.view === 'detailEnd' ? (EVENTS_END.find(x => x.id === CS.curEv) || EVENTS_END[0]) : (EVENTS.find(x => x.id === CS.curEv) || EVENTS[0]), isEnd = EVENTS_END.includes(e);
      return `${back('이벤트 목록', 'view:list')}<div class="cs-dh"><div class="cs-tags">${isEnd ? '<span class="cs-pill cs-end">종료</span>' : '<span class="cs-pill cs-d">진행 중</span>'}</div><h2>${e.t}</h2><div class="cs-dm"><span>이벤트 기간</span><span class="cs-num">${e.p}</span></div></div>
      <div class="cs-prose">${art(e, 'cs-hero' + (isEnd ? ' cs-dim' : ''))}<h4>이벤트 안내</h4><p>${(EV_BODY[e.id] || EV_BODY[1]).i}</p><h4>참여 방법</h4><ul>${(EV_BODY[e.id] || EV_BODY[1]).h.map(x => `<li>${x}</li>`).join('')}</ul><h4>유의사항</h4><ul>${(EV_BODY[e.id] || EV_BODY[1]).n.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="cs-foot-act"><button class="cs-btn cs-line" data-csa="view:list">목록으로</button></div>`;
    }
    const end = CS.view === 'listEnd' || CS.view === 'emptyEnd' || (CS.view === 'list' && CS.evt === 'end');
    const ing = !end;
    if (CS.view === 'emptyIng') return segOf('ing') + emptyBox('gift', '현재 진행 중인 이벤트가 없어요', '새 이벤트가 시작되면 알려드릴게요', `<button class="cs-btn cs-line" data-csa="evtab:end">종료된 이벤트 보기</button>`);
    if (CS.view === 'emptyEnd') return segOf('end') + emptyBox('gift', '종료된 이벤트가 없어요', '', `<button class="cs-btn cs-line" data-csa="evtab:ing">진행 중인 이벤트 보기</button>`);
    const evAll = ing ? EVENTS : EVENTS_END, evSize = 6, evSlice = evAll.slice((CS.pg - 1) * evSize, CS.pg * evSize);
    return segOf(ing ? 'ing' : 'end') + `<div class="cs-grid">${evSlice.map(e => evCard(e, !ing)).join('')}</div>${pager(evAll.length, evSize)}<div style="height:var(--spacing-6)"></div>`;
  }
  function vRemote() {
    return `<div class="cs-remote"><div class="cs-rcard cs-side"><div class="cs-lb" style="font-weight:var(--font-bold);font-size:var(--fs-m);line-height:var(--lh-body)">원격 지원 프로그램</div><div class="cs-srow"><div class="cs-urlbox"><span>hunet.co.kr/<wbr>CustomerCenter/<wbr>RemoteService</span>${csIc('ext',16)}</div><button class="cs-btn cs-pri" data-csa="toast:프로그램을 내려받고 있어요">${csIc('dl',18,1.9)}원격 지원 프로그램 내려받기</button></div></div><div class="cs-rcard"><h3>원격 지원으로 함께 해결해요</h3><p class="cs-d">상담원과 통화하면서 화면을 같이 보고 문제를 해결해요.</p>
    <ol class="cs-steps"><li><i>1</i><span>고객행복센터에 전화로 문의해요<b class="cs-tel">1588-6559</b><small>평일 09:00 ~ 18:00</small></span></li><li><i>2</i><span>원격 지원 프로그램을 내려받아요<small>상담원 안내를 받은 뒤에 실행해 주세요</small></span></li><li><i>3</i><span>상담원이 알려주는 번호를 입력해요<small>번호를 입력하면 상담원이 화면을 함께 볼 수 있어요</small></span></li></ol></div>
  </div>`;
  }
  
  /* ===== 렌더 ===== */

/* ===== V5 와 이어 붙이는 곳 ===== */
const csAfter = () => { const t = document.getElementById('toast'); if (CS.page === 'inq' && CS.view === 'writeFail') toast('문의 제출에 실패했어요. 다시 시도해 주세요'); else if (t && CS.toastKeep !== true) { /* 이전 토스트는 그대로 둠 */ } };
const csTo = (page, view = 'list', id) => go('cscenter/' + page + (view !== 'list' || id ? '/' + view : '') + (id ? '/' + id : ''));
function csFromArg(arg) {   // 주소 → 상태
  const [p, v, id] = (arg || '').split('/');
  CS.page = VIEWS[p] ? p : 'notice'; CS.view = 'list';
  if (v && VIEWS[CS.page].some(x => x[0] === v)) csSetView(v);
  if (id) { if (CS.page === 'notice') CS.cur = +id; else if (CS.page === 'inq') CS.cur = +id; else if (CS.page === 'event') CS.curEv = +id; }
}
function csSetView(val) {
  CS.view = val; CS.pg = 1; CS.open = null;
  if (['write', 'writeErr', 'writeFile', 'writeFail'].includes(val)) CS.f = { ty: null, t: '', b: '', a: [], tried: false };
  if (val === 'detail' && CS.page === 'inq') CS.cur = 2;
  if (CS.page === 'faq') CS.q = val === 'emptyq' ? '환불 기간' : '';
  if (CS.page === 'event') CS.evt = val === 'listEnd' || val === 'emptyEnd' ? 'end' : 'ing';
}
function csBody() { return ({ notice: vNotice, faq: vFaq, inq: vInq, event: vEvent, remote: vRemote })[CS.page](); }
function csDraw() {   // #view 안만 다시 그림(주소는 그대로 — 아코디언 · 입력 · 쪽 바꾸기)
  const guest = CS.page === 'inq' && !S.auth;
  if (guest) CS.view = 'guest';
  view.innerHTML = `<div class="cs">${header()}<div class="cs-body">${csBody()}</div></div>`;
  csAfter();
}
window.renderCs = arg => { csFromArg(arg); csDraw(); };
function csRedraw() { csDraw(); }

document.addEventListener('click', e => {
  const a = e.target.closest('[data-csa]'); if (!a) return;
  const [k, ...r] = a.dataset.csa.split(':'), val = r.join(':');
  switch (k) {
    case 'page': csTo(val); break;
    case 'view': csTo(CS.page, val); break;
    case 'open': CS.cur = +val; csTo('notice', 'detail', val); break;
    case 'inq': { const q = INQS.find(x => x.id === +val); CS.cur = +val; csTo('inq', q.st === 'wait' ? 'detailWait' : 'detail', val); break; }
    case 'evt': CS.curEv = +val; csTo('event', EVENTS_END.some(x => x.id === +val) ? 'detailEnd' : 'detail', val); break;
    case 'evtab': CS.evt = val; CS.view = 'list'; CS.pg = 1; csTo('event'); break;
    case 'pg': CS.pg = +val; csRedraw(); mainEl.scrollTop = 0; scrollTo(0, 0); break;
    case 'sub': CS.sub = val; CS.pg = 1; CS.open = null; csRedraw(); break;
    case 'cat': CS.cat = val; CS.sub = '전체'; CS.pg = 1; CS.open = null; if (['emptyq', 'emptyCat', 'emptyAll'].includes(CS.view)) CS.view = 'list'; csRedraw(); break;
    case 'faq': CS.open = CS.open === +val ? null : +val; csRedraw(); break;
    case 'faqreset': CS.q = ''; CS.cat = '전체'; CS.sub = '전체'; CS.view = 'list'; csRedraw(); break;
    case 'ty': CS.f.ty = val; csRedraw(); break;
    case 'attadd': if (CS.f.a.length < 3) { CS.f.a.push(1); csRedraw(); } break;
    case 'attdel': CS.f.a.splice(+val, 1); csRedraw(); break;
    case 'submit': {
      const f = CS.f; f.tried = true;
      if (f.ty && f.t.trim().length >= 2 && f.b.trim().length >= 10) { INQS.unshift({ id: Date.now(), ty: f.ty, t: f.t, d: '2026.12.16', st: 'wait', body: f.b }); CS.f = { ty: null, t: '', b: '', a: [], tried: false }; csTo('inq'); toast('문의를 등록했어요'); }
      else { csRedraw(); toast('입력한 내용을 확인해 주세요'); }
      break; }
    case 'del': INQS = INQS.filter(x => x.st !== 'wait'); csTo('inq'); toast('문의를 삭제했어요'); break;
    case 'login': lgGo(); break;
    case 'toast': toast(val); break;
  }
});
document.addEventListener('input', e => {
  const c = e.target.classList;
  if (c.contains('cs-faqq')) { CS.q = e.target.value; CS.pg = 1; CS.open = null; const p = e.target.selectionStart; csRedraw(); const inp = document.querySelector('.cs-faqq'); inp.focus(); inp.setSelectionRange(p, p); }
  if (c.contains('cs-ft')) { CS.f.t = e.target.value; document.querySelectorAll('.cs-cT').forEach(x => { x.textContent = CS.f.t.length + '/100'; }); }
  if (c.contains('cs-fb')) { CS.f.b = e.target.value; document.querySelectorAll('.cs-cB').forEach(x => { x.textContent = CS.f.b.length + '/1000'; }); }
});

/* 다이렉트 네비(DN) 묶음 — 로그인 상태 · 화면을 맞춰 주소로 보냄. 항목 = [이름, 주소, 준비, 뒤처리, 지금 화면인지] */
const csUrl = (p, v) => '#cscenter/' + p + (v && v !== 'list' ? '/' + v : '');
const csIs = (p, v) => () => current[0] === 'cscenter' && CS.page === p && CS.view === (v || 'list') && (p !== 'inq' || (v === 'guest') === !S.auth);
window.csDn = () => ['고객행복센터', PAGES.flatMap(([p]) => VIEWS[p].map(([v, n]) => [
  PAGES.find(x => x[0] === p)[1] + ' · ' + n,
  csUrl(p, v),
  () => { S.auth = v !== 'guest'; },
  null,
  csIs(p, v)
]))];
})();
