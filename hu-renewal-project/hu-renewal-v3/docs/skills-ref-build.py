import sys, re, json, collections
src, out = sys.argv[1], sys.argv[2]
rows=[l.rstrip('\n').split('\t') for l in open(src,encoding='utf-8') if l.strip()]
TW={'amber':'#F59E0B','blue':'#3B82F6','cyan':'#06B6D4','emerald':'#10B981','fuchsia':'#D946EF','indigo':'#6366F1','lime':'#84CC16','orange':'#F97316','pink':'#EC4899','purple':'#A855F7','rose':'#F43F5E','sky':'#0EA5E9','teal':'#14B8A6','violet':'#8B5CF6'}
G={ # lucide 아이콘 이름 → 우리 아이콘(GL) 이름
 'chart-bar':'bars','chart-column':'bars','target':'target','crosshair':'target','focus':'target','circle-dot':'target',
 'users':'users','users-round':'users','message-circle':'chat','message-square':'chat','messages-square':'chats','bot-message-square':'gpt',
 'search':'search','scan-search':'search','search-check':'search','search-code':'code','file-search':'search','megaphone':'mega','bell':'mega','bell-ring':'mega',
 'handshake':'link','link':'link','heart-handshake':'heart','hand-helping':'heart','hand-heart':'heart','hand':'heart','hand-coins':'coins','scale':'scale','gavel':'gavel',
 'chart-line':'linechart','chart-spline':'linechart','chart-area':'linechart','trending-up':'trend','chart-candlestick':'bars','chart-scatter':'donut',
 'book-open':'book','book':'book','book-text':'book','notebook-text':'book','notebook-pen':'edit','book-image':'book','bookmark':'book','lightbulb':'bulb',
 'presentation':'present','projector':'present','file-text':'file','file-stack':'file','file-check':'clipcheck','file-pen':'edit','file-badge':'file','file-plus':'file','file-input':'file','file-code':'code','file-terminal':'term','file-spreadsheet':'table',
 'sheet':'table','table':'table','table-2':'table','table-rows-split':'table','columns-3':'table','shield-check':'shield','shield':'shield','shield-alert':'shield','umbrella':'shield',
 'chart-pie':'pie','sparkles':'spark','wand-sparkles':'spark','wand':'spark','sun':'spark','compass':'compass','route':'route','milestone':'route','map':'map','map-pin':'map','pin':'map','navigation':'compass','navigation-2':'compass',
 'graduation-cap':'cap','school':'cap','smile':'smile','globe':'globe','languages':'globe','satellite':'globe','workflow':'flow','split':'flow','merge':'flow','combine':'flow','rocket':'rocket','mic':'mic','audio-waveform':'mic',
 'sprout':'sprout','leaf':'leaf','share-2':'share','send':'share','user':'user','person-standing':'user','accessibility':'user','user-plus':'user','user-check':'check','user-cog':'gear',
 'puzzle':'puzzle','blocks':'comps','shapes':'comps','diamond':'comps','crown':'crown','medal':'trophy','award':'trophy','trophy':'trophy','star':'star','thumbs-up':'check',
 'calendar':'cal','calendar-check':'cal','briefcase':'brief','briefcase-business':'brief','brain':'brain','brain-circuit':'brain','binoculars':'eye','telescope':'eye','eye':'eye','glasses':'eye',
 'smartphone':'phone','phone':'phone','tv':'monitor','monitor':'monitor','laptop':'monitor','app-window':'monitor','refresh-cw':'refresh','repeat':'cycle','shuffle':'refresh','replace':'refresh','replace-all':'refresh','arrow-right-left':'refresh',
 'pen-tool':'pen','pen-line':'edit','pen':'edit','pencil':'edit','pencil-ruler':'edit','highlighter':'edit','clipboard-pen':'clip','ruler':'edit','list-checks':'listcheck','list-todo':'listcheck','list-ordered':'sort','list-tree':'tree','folder-tree':'tree','clipboard-list':'clip','clipboard':'clip',
 'layers':'layers','layers-2':'layers','pyramid':'layers','id-card':'idcard','fingerprint':'idcard','badge-info':'idcard','clipboard-check':'clipcheck','circle-check':'check',
 'percent':'percent','divide':'percent','diff':'percent','minus':'percent','function-square':'sigma','square-function':'sigma','sigma':'sigma','kanban':'kanban','chart-gantt':'kanban','filter':'funnel',
 'package':'box','package-plus':'box','package-open':'box','package-check':'box','box':'box','boxes':'box','warehouse':'box','network':'nodes','chart-network':'nodes','wifi':'nodes','cpu':'chip','microchip':'chip',
 'server':'server','server-cog':'server','cloud':'server','cloud-cog':'server','database':'db','cylinder':'db','microscope':'flask','test-tube':'flask','flask-conical':'flask','beaker':'flask','atom':'flask','biohazard':'alert',
 'layout-grid':'apps','grid-2x2':'apps','layout-dashboard':'layout','layout-template':'layout','gallery-horizontal':'layout','frame':'layout','image':'layout','camera':'play','expand':'apps','move':'apps','mouse-pointer-click':'apps','touchpad':'apps',
 'heart':'heart','heart-pulse':'pulse','calculator':'calc','banknote':'cash','banknote-arrow-up':'cash','banknote-arrow-down':'cash','coins':'coins','piggy-bank':'wallet','dollar-sign':'coins','circle-dollar-sign':'coins','bitcoin':'coins',
 'store':'store','shopping-cart':'cart','shopping-basket':'cart','tag':'cart','ticket':'cart','gauge':'gauge','code':'code','keyboard':'code','video':'play','film':'play','clapperboard':'play',
 'lock':'lock','key':'lock','landmark':'landmark','building':'building','building-2':'building','factory':'building','house':'home','tent':'home','bed':'home','headset':'headset','headphones':'headset','concierge-bell':'headset',
 'mail':'mail','mail-open':'mail','inbox':'inbox','flag':'flag','anchor':'route','ship':'route','truck':'route','bus':'route','luggage':'route','cog':'gear','settings':'gear','wrench':'gear','hammer':'gear',
 'zap':'bolt','battery':'bolt','triangle-alert':'alert','siren':'alert','bug':'alert','ban':'alert','timer':'clock','clock':'clock','hourglass':'clock','type':'type','text':'type','text-quote':'feather','quote':'feather','pilcrow':'type','newspaper':'news',
 'scissors':'scissors','palette':'palette','swatch-book':'palette','pipette':'palette','chef-hat':'smile','cooking-pot':'smile','cup-soda':'smile','bot':'bot',
}
FAM=[ # 스킬 갈래 — 이름·영문(제목 대소문자 그대로)으로 판정, 위에서부터 먼저 맞는 것
 ('ai',r'언어 모델|Language Model|멀티모달|어텐션|트랜스포머|Multimodal|Attention|Transformer|AI|인공지능|생성형|머신러닝|딥러닝|LLM|GPT|챗봇|프롬프트|자연어|Machine Learning|Deep Learning|Artificial|Prompt|Chatbot|Natural Language'),
 ('law',r'법|규제|계약|컴플라이언스|소송|특허|지식재산|해고|Law|Legal|Regulat|Contract|Compliance|Patent|Litigation|Dismissal'),
 ('finance',r'감사|감가상각|차변|대변|수익 인식|화폐|Audit|Depreciation|Debit|Credit|Revenue Recognition|Money|재무|회계|세무|세금|원가|예산|자금|투자|재정|금융|가치평가|자산|분개|현금|소유권|경제 지표|암호화폐|Financ|Accounting|Tax|Budget|Invest|Valuation|Cost|Asset|Entries|Cash|Ownership|Economic|Cryptocurrency'),
 ('it',r'웹 스크래핑|멀티플랫폼|Web Scraping|Multiplatform|소프트웨어|프로그래밍|코딩|앱 개발|웹 개발|모바일 애플리케이션|iOS|안드로이드|프론트엔드|백엔드|클라우드|사이버|정보 보안|네트워크|서버|데이터베이스|Firebase|증강 현실|가상 현실|블록체인|앱스토어|푸시 기술|조건문|Software|Programming|Coding|App Development|Web Development|Mobile Application|IOS|Android|Frontend|Backend|Cloud|Cyber|Information Security|Network|Server|Database|Firebase|Augmented Reality|Virtual Reality|Blockchain|App Store|Push Technology|Conditional|Java|Python|React|DevOps|Kubernetes|Docker|Linux|API'),
 ('hr',r'다양성|업스킬링|역량|Diversity|Upskilling|Competenc|인재|채용|인사|고용|온보딩|신입사원|보상|급여|노무|직원|조직문화|노동|이력서|구조화된 인터뷰|면접|HR|Talent|Recruit|Employee|Onboard|Payroll|Compensation|Labor|Hiring|Workforce|Resume|Interview'),
 ('marketing',r'브랜드|브랜딩|마케팅|광고|캠페인|SEO|SNS|소셜|그로스|전환율|홍보|영업|세일즈|판매|전자상거래|키워드|리드|오디언스|소비자|Brand|Marketing|Advertis|Campaign|Growth|Conversion|Sales|Selling|Public Relations|E-Commerce|Keyword|Leads|Audience|Consumer'),
 ('cs',r'순추천|NPS|고객|CS|CX|서비스 품질|민원|승객|수하물|Customer|Client|Service Quality|Passenger|Baggage'),
 ('pm',r'제품|프로젝트|로드맵|애자일|스크럼|요구사항|PMO|Product|Project|Agile|Scrum|Requirement|Roadmap'),
 ('design',r'사용성|A/B 테스트|네비게이션|색상|Usability|A/B Test|Navigation|Color|디자인|UX|UI|사용자|프로토타입|그래픽|일러스트|타이포|페르소나|레이아웃|드로잉|Design|User|Prototyp|Graphic|Visual|Illustrat|Typograph|Persona|Layout|Drawing'),
 ('data',r'함수|VLOOKUP|PowerQuery|집계|차트|Function|Aggregate|Chart|데이터|통계|시각화|SQL|엑셀|대시보드|표준 편차|이상치|예측 모델|피벗|회귀|분포|Data|Statistic|Visualiz|Excel|Dashboard|Analytics|Standard Deviation|Outlier|Predictive|Pivot|Regression|Distribution'),
 ('health',r'손 위생|코호트|위생|Hygiene|Cohort|의료|헬스|건강|간호|약물|임상|환자|치료|Health|Medical|Clinical|Patient|Nursing|Pharma|Therapy'),
 ('scm',r'공급망|물류|재고|구매|조달|생산|품질|유통|수요 예측|Supply|Logistic|Inventory|Procure|Purchas|Quality|Production|Distribution|Demand Forecast'),
 ('edu',r'교육|강의|교수|이러닝|커리큘럼|퍼실리테이션|학습|지식 이전|Training|Teaching|Instruction|E-?learning|Curriculum|Education|Facilitat|Learning|Knowledge Transfer'),
 ('journalism',r'유튜브|YouTube|콘텐츠|영상|편집|미디어|저널|방송|기사|Content|Video|Media|Journal|Broadcast|Editing'),
 ('writing',r'작문|구술|Composition|Dictation|글쓰기|작성|문서|보고서|카피|스토리|요약|Writing|Report|Copy|Document|Story|Summar'),
 ('lead',r'비전|Vision|리더|코칭|멘토|동기|위임|임파워|팀 빌딩|팀빌딩|팀 효율|강화|Leader|Coach|Mentor|Motivat|Delegat|Empower|Team Building|Team Effectiveness|Reinforcement'),
 ('perform',r'성과|목표|OKR|KPI|평가|피드백|Performance|Goal|Evaluat|Feedback|Apprais'),
 ('collab',r'바디 랭귀지|Body Language|공감|친밀감|신뢰|Empathy|Rapport|Trust|커뮤니케이션|협상|협업|갈등|회의|발표|프레젠테이션|설득|대화|관계|네트워킹|경청|연설|스피치|수사학|Communicat|Negotiat|Collaborat|Conflict|Meeting|Presentation|Persua|Relationship|Networking|Listening|Speaking|Speech|Rhetoric'),
 ('lang',r'영어|중국어|일본어|스페인어|프랑스어|독일어|통역|번역|토플|토익|어학|외국어|발음|조음|음역|단어|문법|English|Chinese|Japanese|Spanish|French|German|Interpret|Translat|TOEFL|TOEIC|Language|Linguist|Pronunciation|Grammar|Vocabulary|Word Recognition|Word-Sense'),
 ('industry',r'디지털 전환|인더스트리|전기차|우주|플라즈마|Digital Transformation|Industry 4|Electric Vehicle|Space|Plasma|건설|부동산|반도체|화학|제조|공장|팩토리|에너지|은행|보험|호텔|항공|토지|구획|증류|가구|평탄화|보안|안전|Construction|Real Estate|Semiconductor|Chemical|Manufactur|Factory|Energy|Banking|Insurance|Hotel|Airline|Land|Zoning|Distillation|Furniture|Planarization|Security|Safety'),
 ('culture',r'음악|미술|역사|철학|문학|심리|문화|관광|요리|음식|메뉴|스타일링|사진|예술|와인|여행|지역사회|Music|Art|History|Philosoph|Literature|Psycholog|Culture|Tourism|Food|Cooking|Menu|Styling|Photograph|Wine|Travel|Community'),
 ('strategy',r'기업가|프랜차이즈|가치 사슬|타당성|환경 스캐닝|사회적 책임|Entrepreneur|Franchis|Value Chain|Feasibility|Environmental Scanning|Social Responsibility|전략|경영|사업|시장|비즈니스|경쟁|기획|ESG|공유 가치|Strateg|Management|Business|Market|Competit|Planning|ESG|Shared Value'),
 ('self',r'자기|스트레스|마음|커리어|습관|회복|감정|웰빙|책임감|민첩성|리터러시|Self|Stress|Career|Habit|Resilien|Emotion|Well-?being|Mindful|Accountab|Agility|Literacy'),
 ('problem',r'메타인지|윤리|도덕|연구|의사결정|Metacognition|Ethic|Moral|Research|Decision|문제|사고|창의|아이디어|혁신|분석|논리|Problem|Thinking|Creativ|Idea|Innovat|Analy|Logic'),
 ('work',r'업무|자동화|생산성|일정|우선순위|프로세스|진행 상황|체크리스트|기록|타임박싱|Productivity|Automation|Schedul|Priorit|Process|Progress|Checklist|Record|Timebox'),
]
ICON_FAM={ # 이름으로 분야를 못 정했을 때: 참고 데이터의 아이콘 이름(Lucide) 뜻으로 분야를 정함 — '기타' 분야는 두지 않음
 **{k:'data' for k in ['chart-bar','chart-line','chart-pie','chart-area','chart-scatter','chart-spline','chart-column','chart-network','network','sigma','function-square','square-function','table','table-2','table-rows-split','sheet','database','cylinder','file-spreadsheet','columns-3','divide','diff']},
 **{k:'collab' for k in ['users','users-round','user','user-check','user-plus','person-standing','handshake','heart-handshake','hand-helping','hand','message-circle','message-square','messages-square','mic','audio-waveform','share-2','send','presentation','projector','link','combine','merge','split','arrow-right-left','thumbs-up','accessibility']},
 **{k:'problem' for k in ['lightbulb','brain','brain-circuit','puzzle','search','scan-search','search-check','file-search','binoculars','telescope','eye','glasses','microscope','test-tube','flask-conical','beaker','atom','focus','expand','shuffle','replace','replace-all','circle-dot','diamond','blocks','shapes']},
 **{k:'edu' for k in ['book','book-open','book-text','book-image','bookmark','graduation-cap','school','notebook-text','notebook-pen','library']},
 **{k:'strategy' for k in ['target','crosshair','compass','route','milestone','map','map-pin','flag','navigation','navigation-2','globe','rocket','trending-up','pyramid','chart-gantt','satellite','anchor']},
 **{k:'law' for k in ['shield','shield-check','shield-alert','gavel','scale','lock','key','landmark','fingerprint','ban','siren']},
 **{k:'it' for k in ['code','search-code','file-code','file-terminal','laptop','smartphone','phone','monitor','tv','app-window','cpu','microchip','server','server-cog','cloud','cloud-cog','wifi','keyboard','mouse-pointer-click','touchpad','bug','bot','bot-message-square']},
 **{k:'ai' for k in ['sparkles','wand-sparkles','wand']},
 **{k:'self' for k in ['heart','hand-heart','smile','sprout','leaf','sun','umbrella','tent','bed','luggage']},
 **{k:'health' for k in ['heart-pulse','biohazard','cup-soda']},
 **{k:'finance' for k in ['coins','banknote','banknote-arrow-up','banknote-arrow-down','piggy-bank','dollar-sign','circle-dollar-sign','calculator','wallet','percent','chart-candlestick','bitcoin','hand-coins']},
 **{k:'scm' for k in ['package','package-plus','package-open','package-check','box','boxes','truck','ship','warehouse','bus']},
 **{k:'industry' for k in ['factory','building','building-2','house','cog','settings','wrench','hammer','battery','zap','chef-hat','cooking-pot','concierge-bell']},
 **{k:'design' for k in ['palette','pen-tool','frame','image','camera','layout-grid','layout-dashboard','layout-template','gallery-horizontal','grid-2x2','swatch-book','pipette','ruler','pencil-ruler','move']},
 **{k:'journalism' for k in ['film','video','clapperboard','newspaper']},
 **{k:'writing' for k in ['file-text','file-stack','file-pen','file-plus','file-input','file-badge','pen-line','pen','pencil','highlighter','type','text','text-quote','quote','pilcrow','clipboard-pen','mail','mail-open','inbox']},
 **{k:'lead' for k in ['crown','trophy','award','medal','star']},
 **{k:'marketing' for k in ['megaphone','store','shopping-cart','shopping-basket','tag','ticket','bell','bell-ring']},
 **{k:'cs' for k in ['headset','headphones']},
 **{k:'pm' for k in ['kanban','layers','layers-2','workflow','refresh-cw','repeat']},
 **{k:'lang' for k in ['languages']},
}
FAM_GLYPH={'etc':'star','lang':'globe','law':'gavel','it':'code','industry':'building','culture':'palette','ai':'spark','finance':'coins','hr':'idcard','marketing':'mega','cs':'headset','pm':'kanban','design':'pen','data':'bars','health':'pulse','scm':'box','edu':'cap','journalism':'news','writing':'file','lead':'compass','perform':'trend','collab':'chat','strategy':'brief','self':'sprout','problem':'bulb','work':'listcheck'}
def fam(k,e,ic=''):
    t=k+' '+e
    for g,p in FAM:
        if re.search(p,t): return g
    return ICON_FAM.get(ic,'work')
outrows=[]; unk=collections.Counter(); fc=collections.Counter()
for k,e,ic,col in rows:
    g=fam(k,e,ic); fc[g]+=1
    gl=G.get(ic)
    if not gl: unk[ic]+=1; gl=FAM_GLYPH[g]
    outrows.append([k,e,gl,TW.get(col,'#6B7280'),g,ic])
js='// HU 스킬 목록 참고 데이터 — hu.dev.hunet.com/skills (2026-11-30, 1,257개) 한글명·영문명·아이콘 이름(Lucide)·색(Tailwind 500)\n// [한글명, 영문명, 우리 아이콘(js GL), 색, 갈래(js SK 키), 원래 Lucide 아이콘 이름]. 갈래는 이름으로 판정(변환 규칙: docs/skills-ref-build.py)\nconst HU_SKILLS_REF = '+json.dumps(outrows,ensure_ascii=False,separators=(',',':')).replace('],[','],\n[')+';\n'
open(out,'w',encoding='utf-8').write(js)
print('rows',len(outrows),'families',dict(fc.most_common()),'unmapped icons',dict(unk))
print('glyphs used',sorted(set(r[2] for r in outrows)))
