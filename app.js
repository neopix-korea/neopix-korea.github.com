const app = document.querySelector('#app');
const lessons = [
  ['제1강 - 바이브코딩', 'W6pXKyx7y3c'],
  ['제2강 - AI 작곡', 'NlVWvmfsPR8'],
  ['제3강 - AI 보이스 클론과 디지털 아바타 만들기', 'pqKbNFiGN2o'],
  ['제4강 - AI로 이미지와 영상 만들기', 'uvu4Jxh951I'],
  ['제5강 - AI 협업으로 나만의 디지털 프로필 만들기', 'fR5lsZL1uPY'],
  ['제6강 - AI로 나만의 홈페이지 만들기', 'jV3gYF-eTNk'],
  ['제7강 - Codex와 홈페이지 확장하기', '26ggzPHtsUw'],
  ['제8강 - 홈페이지 등록과 SEO·GEO', 'ISiKzJAX1lg'],
  ['제9강 - Python으로 데이터 분석하기', 'mTUxTboLl50'],
  ['제10강 - Teachable Machine으로 이미지 분류', '66830b1LAGc'],
  ['제11강 - 프롬프트 엔지니어링', 'myDsSueW_GY'],
  ['제12강 - AI의 역사와 Transformer', 'Yt0xewIvPlE'],
  ['제13강 - RAG · 내 자료를 참고하는 AI', 'GpB_J_Osxxk'],
  ['제14강 - AI 오케스트레이션', 'K2_Fo60VOxo'],
  ['제15강 - AI 캡스톤 프로젝트', 'u08UeZcxsOs'],
].map(([title, videoId], index) => ({
  number: index + 1, title: `메이크 ${index + 1}강`, topic: title, videoId,
  description: '아래에서 강의 영상을 시청하세요.',
  videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
}));

function renderHome() {
  app.innerHTML = `<section class="hero"><div><div class="eyebrow">AI BOOTCAMP · ONLINE CLASSROOM</div><h1>생각을 현실로 만드는<br>인공지능 <em>부트캠프.</em></h1><p class="intro">AI와 함께 만들고, 연결하고, 완성하세요.<br>세 개의 챕터를 따라 나만의 가능성을 넓혀가는 실습 중심 강의입니다.</p></div><div class="hero-art" aria-hidden="true"><div class="orbit"></div><div class="orbit second"></div><div class="art-core">AI</div><span class="art-tag tag-one">YOUR IDEAS, REALIZED ↗</span><span class="art-tag tag-two">✳ LEARN BY MAKING</span></div></section><section aria-labelledby="chapters-title"><div class="section-heading"><h2 id="chapters-title">우리의 학습 여정</h2><p>세 단계로 시작하는 AI 활용</p></div><div class="chapter-grid"><a class="chapter" href="make/index.html"><div class="chapter-visual"><span class="chapter-number">CHAPTER 01</span><span class="chapter-icon" aria-hidden="true">✳</span><strong>MAKE</strong></div><div class="chapter-body"><h3>AI로 직접 만들기</h3><p>아이디어를 표현하고 결과물을 만드는 첫걸음.<br>AI를 활용하는 즐거움을 실습으로 경험합니다.</p><div class="chapter-bottom"><span>전체 15강</span><span>강의 목록 보기 ↗</span></div></div></a><a class="chapter" href="connect/index.html"><div class="chapter-visual connect"><span class="chapter-number">CHAPTER 02</span><span class="chapter-icon" aria-hidden="true">⌘</span><strong>CONNECT</strong></div><div class="chapter-body"><h3>도구와 아이디어 연결하기</h3><p>AI·데이터·도구를 연결해<br>나의 업무 앱을 만듭니다.</p><div class="chapter-bottom"><span>전체 15강</span><span>강의 목록 보기 ↗</span></div></div></a><a class="chapter" href="build/index.html"><div class="chapter-visual build"><span class="chapter-number">CHAPTER 03</span><span class="chapter-icon" aria-hidden="true">▧</span><strong>BUILD</strong></div><div class="chapter-body"><h3>배운 것을 사업으로</h3><p>서비스·게임·영상·교육·굿즈까지<br>AI 결과물을 사업으로 연결합니다.</p><div class="chapter-bottom"><span>사업 아이템 15</span><span>전체 보기 ↗</span></div></div></a></div><aside class="note"><strong>수강 안내 ↗</strong><span>MAKE 챕터에서 1강부터 15강까지 강의 목록을 확인하세요. 각 강의실에서 강의 영상을 시청할 수 있습니다.</span></aside></section>`;
}

function classroomQr() {
  return `<section class="classroom-qr" aria-labelledby="qr-title"><div><div class="eyebrow">MAKE · CLASSROOM QR</div><h2 id="qr-title">실습을 시작하는 강의실 QR</h2><p>휴대폰 카메라로 QR코드를 스캔해 MAKE 강의실에 접속하세요.</p><a href="https://neopix-korea.github.io/make/index.html">MAKE 강의실 바로가기 ↗</a></div><button class="qr-expand" type="button" aria-haspopup="dialog"><img src="make/classroom-qr.png" width="144" height="144" alt="MAKE 강의실 접속 QR코드"><span>QR코드 확대보기 ⤢</span></button></section><dialog class="qr-dialog" aria-labelledby="qr-dialog-title"><button class="qr-close" type="button" autofocus aria-label="QR코드 확대보기 닫기">닫기 ×</button><h2 id="qr-dialog-title">MAKE 강의실 접속</h2><img src="make/classroom-qr.png" width="640" height="640" alt="https://neopix-korea.github.io/make/index.html 접속 QR코드"><p>휴대폰 카메라로 QR코드를 스캔하세요.</p></dialog>`;
}

function bindClassroomQr() {
  const dialog = app.querySelector('.qr-dialog');
  app.querySelector('.qr-expand').addEventListener('click', () => {
    dialog.showModal();
    document.body.classList.add('qr-open');
  });
  dialog.querySelector('.qr-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => document.body.classList.remove('qr-open'));
}

function professorIntro() {
  return `<section class="professor-intro" aria-labelledby="professor-title"><div class="professor-photo"><img src="make/professor-lee-hyun-goo.jpg" width="700" height="875" alt="이현구 교수 프로필 사진"></div><div class="professor-body"><div class="eyebrow">MEET YOUR PROFESSOR</div><h2 id="professor-title">교수소개 <strong>이현구</strong><span>Lee Hyun Goo</span></h2><p class="professor-role">연성대학교 경영학과 겸임교수 · 네오픽스코리아 대표</p><p class="professor-bio">상품기획과 전자상거래 현장의 경험을 바탕으로, AI와 마케팅·소비자 행동을 연구합니다. AI 창작물에 대한 소비자 인식, AI 윤리, 소버린 AI를 탐구하며 실무와 연구를 수업으로 연결합니다.</p><div class="professor-facts"><div><h3>주요 경력</h3><ul><li>연성대학교 경영학과 겸임교수 <span>2026.03.–</span></li><li>네오픽스코리아 대표 <span>2004–</span></li><li>중앙N남부법률사무소 마케팅 자문 <span>2023–</span></li></ul></div><div><h3>학력</h3><ul><li>세종대학교 경영학 박사</li><li>세종대학교 경영학 석사</li><li>아주대학교 경영학과 학사</li><li>한국방송통신대학교 법학과 학사</li></ul></div></div><p class="professor-message">“Spero, Spera — 나는 희망한다, 너도 희망하라.”<br><span>여러분의 꿈을 응원합니다.</span></p><div class="professor-award"><h3>수상</h3><p>2024 한국상품학회 추계학술대회 · IT상품분과 우수논문상 <a class="professor-source" href="https://magazine.hankyung.com/business/article/202411048741b" target="_blank" rel="noopener noreferrer">관련 기사 ↗</a></p></div><a class="professor-source" href="https://search.naver.com/search.naver?where=nexearch&amp;sm=tab_etc&amp;mra=bjky&amp;pkid=1&amp;os=32054718&amp;qvt=0&amp;query=%EC%9D%B4%ED%98%84%EA%B5%AC" target="_blank" rel="noopener noreferrer">네이버 인물정보 보기 · 상품기획자 이현구 ↗</a><span class="professor-source-divider" aria-hidden="true"> · </span><a class="professor-source" href="https://dept.yeonsung.ac.kr/business/cms/FR_CON/index.do?MENU_ID=70" target="_blank" rel="noopener noreferrer">연성대학교 교수소개 ↗</a></div></section>`;
}

function makeContents() {
  return `<section class="make-contents" aria-labelledby="make-contents-title"><div class="make-contents-heading"><div><div class="eyebrow">MAKE · CURRICULUM</div><h2 id="make-contents-title">강의 목차 <span>전체 15강</span></h2></div><p>제목을 누르면 해당 강의로 이동합니다.</p></div><ol class="make-contents-list">${lessons.map(lesson => `<li><a href="make/${String(lesson.number).padStart(2, '0')}/"><span class="make-contents-number">${String(lesson.number).padStart(2, '0')}</span><span>${lesson.topic.replace(/^제\d+강\s*-\s*/, '')}</span></a></li>`).join('')}</ol></section>`;
}

const makeStudentWorks = [
  {
    "name": "박보근",
    "url": "https://parkbokeun.github.io/",
    "title": "PLAY & SOUND",
    "image": "make/student-thumbnails/parkbokeun.webp"
  },
  {
    "name": "심희현",
    "url": "https://yeonsungai19-ops.github.io/",
    "title": "여행과 AI 창작 기록",
    "image": "make/student-thumbnails/simheeheon.webp"
  },
  {
    "name": "이보현",
    "url": "https://bohyeon04.github.io/",
    "title": "BOHYEON LAB",
    "image": "make/student-thumbnails/leebohyeon.webp"
  },
  {
    "name": "이혜정",
    "url": "https://heyjung00.github.io/",
    "title": "미니게임 & 음악",
    "image": "make/student-thumbnails/leehyejung.webp"
  },
  {
    "name": "정효주",
    "url": "https://yeonsungai27-art.github.io/",
    "title": "ZERO° · 작품 모음",
    "image": "make/student-thumbnails/junghyoju.webp"
  },
  {
    "name": "현예림",
    "url": "https://yeonsungai29-gif.github.io/game/",
    "title": "우사기의 작은 여행",
    "image": "make/student-thumbnails/hyunyerim.webp"
  }
];
function studentGallery() {
  return `<section class="make-student-gallery" id="student-gallery" aria-labelledby="student-gallery-title"><div class="section-heading"><h2 id="student-gallery-title">MAKE 수강생 작품</h2><p>직접 만든 홈페이지와 창작물을 만나보세요.</p></div><div class="make-student-grid">${makeStudentWorks.map(work => `<a class="make-student-card" href="${work.url}" target="_blank" rel="noopener noreferrer" aria-label="${work.name} · ${work.title} · 새 창에서 열기"><img src="${work.image}" width="960" height="600" alt="${work.name}의 ${work.title} 홈페이지 미리보기" loading="lazy"><div class="make-student-card-body"><div><h3>${work.name}</h3><p>${work.title}</p></div><span aria-hidden="true">↗</span></div></a>`).join('')}</div></section>`;
}

const ccStyle = `<style>
.lesson-thumbnail[src^="connect/"]{background:#111!important}.cc-tool{margin:36px 0}.cc-tool .section-heading{margin-bottom:16px}.cc-tool-card{max-width:620px}
.cc-section{margin:0 0 40px;padding:30px;background:#fff;border:1px solid var(--line);border-radius:16px}
.cc-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:8px}
.cc-heading h2{margin:10px 0 0;font-size:24px;line-height:1.4}
.cc-heading h2 span{margin-left:10px;font-size:12px;font-weight:500;color:var(--muted);white-space:nowrap}
.cc-heading p{margin:0;font-size:12px;line-height:1.7;color:var(--muted);max-width:360px}
.cc-part{margin-top:26px}.cc-part h3{margin:0 0 12px;font-size:13px;letter-spacing:.05em;color:#547b18;text-transform:uppercase}
.cc-list{list-style:none;margin:0;padding:0;display:grid;gap:9px}
.cc-list li{display:flex;gap:14px;align-items:flex-start;padding:14px 16px;border:1px solid var(--line);border-radius:12px;background:#fafbf8}
.cc-num{flex:0 0 34px;font-size:12px;font-weight:800;color:#547b18;font-variant-numeric:tabular-nums;padding-top:3px}
.cc-copy{display:flex;flex-direction:column;gap:3px;min-width:0}
.cc-title{font-size:15px;font-weight:700;line-height:1.45}
.cc-anchor{font-size:12.5px;color:var(--muted);line-height:1.5;overflow-wrap:anywhere}
.cc-note{margin-top:14px;font-size:12.5px;color:var(--muted)}
.cc-tools-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}
@media(max-width:620px){.cc-tools-grid{grid-template-columns:1fr}}
.cc-toolcard{display:flex;flex-direction:column;gap:6px;padding:16px;border:1px solid var(--line);border-radius:12px;background:#fff;text-decoration:none;color:inherit;transition:transform .15s,box-shadow .15s}
.cc-toolcard:hover{transform:translateY(-2px);box-shadow:0 8px 20px #17212610}
.cc-toolcard h4{margin:0;font-size:15px;color:var(--ink)}
.cc-toolcard p{margin:0;font-size:12px;color:var(--muted);line-height:1.5}
.cc-toolcard .tag{font-size:11px;color:#547b18;font-weight:700;margin-top:2px}
@media(max-width:760px){.cc-section{padding:22px 20px}.cc-heading{display:block}.cc-heading p{margin-top:8px}}
</style>`;

const connectParts = [
  ['1부 · 진짜 앱으로 만들기', [
    ['C01', '에이전틱 AI와 함께 일하기', 'VS Code·Codex·안티그래비티 — 맡기고, 확인하고, 되돌리기'],
    ['C02', '단체 문자 발송 프로그램 만들기', '화면·서버·데이터·AI를 하나로 — 문안 생성·검증·시험 발송'],
    ['C03', '로그인과 개인정보 지키기', '회원별 화면과 권한 — 고객 연락처 보호'],
    ['C04', '픽스올 — AI로 SNS 문구 만들고 발행 준비하기', '페이스북·인스타그램·스레드 매체별 문구'],
    ['C05', '나만의 텔레프롬프터 앱 만들기', '카메라를 보며 원고 읽기 — 자동 스크롤·촬영·영상 저장'],
  ]],
  ['2부 · 영상으로 모두 연결하기', [
    ['C06', '주제곡에 맞춰 영상을 잇다', 'Suno 주제곡 + Python으로 만든 XML·자막 + MCP 편집'],
    ['C07', '학습 영상을 학생에게 잇다', 'Flow 학습 영상 → 유튜브 → 교수용 홈페이지 → QR코드 → 메타버스'],
    ['C08', 'Flow로 손쉽게 수업 영상 만들기', '선생님이 직접 만드는 1분 수업 영상'],
  ]],
  ['3부 · AI에게 일 맡기기', [
    ['C09', '힉스필드·유니티·블렌더를 AI로 지휘하기', 'MCP와 에이전트로 만드는 자동차 광고'],
    ['C10', '내 자료로 답하는 AI 만들기 — RAG', '출처를 보여주는 챗봇'],
  ]],
  ['4부 · 바로 쓰는 연결 기술', [
    ['C11', 'API와 MCP로 세상과 연결하기', '주문을 내 양식의 엑셀로 — AI에게 말로 물어보기'],
    ['C12', '문서·이미지·음성을 자료로 바꾸기', '나의 자료 모음'],
    ['C13', 'Python 자동화와 바로 쓰는 연결 도구', '파일 일괄 변환기 + QR코드·키워드 분석·워드 클라우드·MP3 변환'],
    ['C14', '데이터베이스에 저장하고 다시 찾기', '문자·SNS 문안과 이력 보관함'],
    ['C15', '둘이 겨루는 오목 게임을 인터넷에 공개하기', '실시간 대전 게임 — 서버·턴 관리·배포'],
  ]],
];

const buildParts = [
  ['AI 실무·콘텐츠', [
    ['01', 'AI 캐릭터 영어회화 앱', '캐릭터와 따라 말하기 · 구독형 학습'],
    ['02', '브라우저 3D 교육 게임', '토익·비즈니스 영어 · 유니티 웹게임'],
    ['03', 'AI 아바타 강의영상 제작', '사진 한 장으로 강사 아바타 영상'],
    ['04', 'AI 보이스 클론 오디오북·나레이션', '내 목소리로 성우·오디오북'],
    ['05', 'AI 아나운서 뉴스 스튜디오', 'KVBS·남강TV 방식 영상뉴스 제작'],
    ['06', 'AI 전자책 자동 출판', 'AI 집필+조판 · 북앤픽스 출간'],
    ['07', '전문직 마케팅 자동화 키트', '변호사·병원 홈페이지+SNS+콘텐츠'],
    ['08', '캐릭터 3D 프린팅 굿즈 스토어', '피규어·키링 제작·판매'],
  ]],
  ['영상 제작', [
    ['09', '광고영상 제작', 'AI 숏폼 광고 기획·제작'],
    ['10', '상업영화 제작', 'AI 활용 영화 기획·제작'],
  ]],
  ['메타버스', [
    ['11', '메타버스 전시·홍보관', '브랜드·제품 3D 전시 공간'],
    ['12', '메타버스 역사·문화 체험관', '한국문화·세계사 체험 공간'],
    ['13', '메타버스 둘레길 걷기', '3D 산책·여가 공간'],
    ['14', '메타버스 여행사', '3D 여행지 체험·예약'],
    ['15', '메타버스 쇼핑몰', '3D 가상 매장·커머스'],
  ]],
];

function ccList(items) {
  return `<ol class="cc-list">${items.map(([no, title, anchor]) => `<li><span class="cc-num">${no}</span><span class="cc-copy"><span class="cc-title">${title}</span><span class="cc-anchor">${anchor}</span></span></li>`).join('')}</ol>`;
}

function connectQrMaker() {
  return `<section class="cc-tool make-student-gallery" aria-labelledby="cc-tool-title"><div class="section-heading"><h2 id="cc-tool-title">실습 도구</h2><p>중급 과정에서 바로 써 보는 마케팅·실무 도구입니다.</p></div><a class="make-student-card cc-tool-card" href="qr/index.html"><img src="connect/qr-maker-thumb.png" width="960" height="540" alt="QR 코드 만들기 도구 썸네일" loading="lazy"><div class="make-student-card-body"><div><h3>QR 코드 만들기</h3><p>주소 입력 → 복원 4단계 비교 → PNG 다운로드 · 관련 강 C07·C13</p></div><span aria-hidden="true">↗</span></div></a><div class="cc-tools-grid"><a class="cc-toolcard" href="group-maker/index.html"><h4>랜덤 조 편성기</h4><p>명단을 넣으면 인원을 고르게 나눠 조 편성</p><span class="tag">관련 강 · C01 · 수업·MT·모임</span></a><a class="cc-toolcard" href="prompter/index.html"><h4>프롬프터</h4><p>카메라를 보며 원고 읽기 · 원고 없는 영상 저장</p><span class="tag">관련 강 · C05</span></a><a class="cc-toolcard" href="ogg-mp3/index.html"><h4>Ogg → MP3 변환기</h4><p>Ogg 음원을 MP3로 변환·저장</p><span class="tag">관련 강 · C13</span></a><a class="cc-toolcard" href="keyword/index.html"><h4>키워드 분석 도구</h4><p>글에서 핵심어·빈도 추출</p><span class="tag">관련 강 · C13</span></a><a class="cc-toolcard" href="wordcloud/index.html"><h4>워드 클라우드 생성기</h4><p>자주 나온 낱말을 그림으로</p><span class="tag">관련 강 · C13</span></a></div></section>`;
}

const connectLessons = connectParts.flatMap(([part, items]) => items.map(([, topic, practice]) => ({ part, topic, practice })))
  .map((lesson, index) => ({ ...lesson, number: index + 1, code: String(index + 1).padStart(2, '0'), title: `커넥트 ${index + 1}강` }));

// 강별로 바로 써 보는 실습 도구. 공개된 도구만 넣는다.
const connectLessonTools = { 1: ['group-maker/index.html', '랜덤 조 편성기', '1강에서 만드는 첫 프로그램을 직접 써 보세요.'], 5: ['prompter/index.html', '프롬프터', '카메라를 보며 원고를 읽고, 원고 없는 영상만 저장해 보세요.'] };

function connectContents() {
  return `<section class="make-contents" aria-labelledby="connect-contents-title"><div class="make-contents-heading"><div><div class="eyebrow">CONNECT · CURRICULUM</div><h2 id="connect-contents-title">강의 목차 <span>전체 15강</span></h2></div><p>제목을 누르면 해당 강의로 이동합니다.</p></div><ol class="make-contents-list">${connectLessons.map(lesson => `<li><a href="connect/${lesson.code}/"><span class="make-contents-number">${lesson.code}</span><span>${lesson.topic}</span></a></li>`).join('')}</ol></section>`;
}

function connectQr() {
  return classroomQr().replaceAll('MAKE', 'CONNECT').replaceAll('make/', 'connect/');
}

function connectSubmission() {
  return `<section id="classroom-root" aria-labelledby="connect-work-title"><div class="work-heading"><div><div class="eyebrow">CONNECT · PRACTICE STUDIO</div><h2 id="connect-work-title">실습 과제와 작품 제출</h2><p>만든 프로그램과 영상을 제출하고 함께 살펴보세요.</p></div></div><div class="work-status">과제 제출은 준비 중입니다. 준비되는 대로 이곳에서 안내합니다.</div></section>`;
}

function renderConnect() {
  document.title = 'CONNECT · 1–15강 | AI BOOTCAMP';
  app.innerHTML = `${ccStyle}${professorIntro()}${connectContents()}${connectQr()}<div class="breadcrumb"><a href="./">강의 소개</a><span>/</span>CHAPTER 02 · CONNECT</div><section class="course-hero"><div class="eyebrow">CHAPTER 02 · CONNECT</div><h1>도구와 아이디어 연결하기</h1><p class="intro">AI·데이터·도구를 연결해 나의 업무 앱으로.<br>1강부터 15강까지, MAKE에서 익힌 감각을 실제 업무로 이어 가세요.</p><div class="course-meta"><span>전체 15강</span><span>강당 3시간 · 총 45시간</span><span>실습 중심 학습</span></div><div class="big-word" aria-hidden="true">CONNECT</div></section>${connectSubmission()}<section aria-labelledby="lessons-title"><details class="lessons-disclosure"><summary><h2 id="lessons-title">강의 목록 <span>전체 15강</span></h2><span class="lessons-toggle"><span class="when-closed">펼치기 ＋</span><span class="when-open">접기 −</span></span></summary><div class="lessons-content"><div class="toolbar"><span id="lesson-count">15 LESSONS</span><input class="search" type="search" placeholder="강의 검색 · 예: 1강" aria-label="CONNECT 강의 검색"></div><div class="lesson-list" id="lesson-list"></div></div></details></section>${connectQrMaker()}`;
  bindClassroomQr();
  renderConnectLessons('');
  app.querySelector('.search').addEventListener('input', event => renderConnectLessons(event.target.value));
}

function renderConnectLessons(query) {
  const filtered = connectLessons.filter(lesson => `${lesson.title} ${lesson.topic} ${lesson.practice} ${lesson.part}`.toLowerCase().includes(query.trim().toLowerCase()));
  document.querySelector('#lesson-count').textContent = `${filtered.length} LESSONS`;
  document.querySelector('#lesson-list').innerHTML = filtered.length ? filtered.map(lesson => `<a class="lesson" href="connect/${lesson.code}/"><img class="thumbnail lesson-thumbnail" src="connect/thumbnails/${lesson.code}.svg" width="960" height="540" alt="CONNECT ${lesson.number}강 썸네일" loading="lazy"><div class="lesson-copy"><small>LESSON ${lesson.code}</small><h3>${lesson.title}</h3><p>${lesson.practice}</p><p class="lesson-topic">제${lesson.number}강 - ${lesson.topic}</p></div><span class="lesson-status">강의실 입장 ↗</span></a>`).join('') : '<p class="empty">검색한 강의가 없습니다. 다른 검색어를 입력해 주세요.</p>';
}

function renderConnectLesson(lesson) {
  const neighbor = (value, label) => `<a class="lesson-nav-link" href="connect/${String(value).padStart(2, '0')}/">${label} · ${value}강</a>`;
  const tool = connectLessonTools[lesson.number];
  const toolCard = tool ? `<div class="cc-tools-grid" style="grid-template-columns:1fr"><a class="cc-toolcard" href="${tool[0]}"><h4>${tool[1]} ↗</h4><p>${tool[2]}</p></a></div>` : '';
  app.innerHTML = `${ccStyle}<div class="breadcrumb"><a href="./">강의 소개</a><span>/</span><a href="connect/index.html">CONNECT</a><span>/</span>${lesson.number}강</div><section class="course-hero"><div class="eyebrow">CHAPTER 02 · LESSON ${lesson.code}</div><h1>${lesson.title}</h1><p class="intro">${lesson.topic}</p></section><section class="lesson-room" aria-label="${lesson.title} 강의실"><div><img class="lesson-cover" src="connect/thumbnails/${lesson.code}.svg" alt="CONNECT ${lesson.number}강 썸네일" width="960" height="540">${toolCard}</div><aside class="lesson-info"><span class="pill">CONNECT · ${lesson.code} / 15</span><h2>이번 강의 안내</h2><p>${lesson.part}</p><p class="lesson-info-topic">${lesson.topic}</p><p>${lesson.practice}</p><p>강의 영상은 준비되는 대로 이 페이지에 공개됩니다.</p><hr><h2>과제 안내</h2><p>과제 내용과 제출 방법은 추후 안내합니다.</p><a class="back-to-lessons" href="connect/index.html">전체 15강 목록 보기 ↗</a></aside></section><nav class="lesson-navigation" aria-label="강의 이동">${lesson.number > 1 ? neighbor(lesson.number - 1, '← 이전 강의') : '<span></span>'}<a href="connect/index.html">강의 목록</a>${lesson.number < 15 ? neighbor(lesson.number + 1, '다음 강의 →') : '<span></span>'}</nav>`;
}

function renderBuild() {
  document.title = 'BUILD · 사업 아이템 15 | AI BOOTCAMP';
  const parts = buildParts.map(([name, items]) => `<div class="cc-part"><h3>${name}</h3>${ccList(items)}</div>`).join('');
  app.innerHTML = `${ccStyle}<div class="breadcrumb"><a href="./">강의 소개</a><span>/</span>CHAPTER 03 · BUILD</div><section class="course-hero"><div class="eyebrow">CHAPTER 03 · BUILD</div><h1>배운 것을 사업으로<br>직접 만들어 시연하기</h1><p class="intro">AI로 만든 결과물을 실제 사업으로.<br>직접 제작해 시연하는 15개 사업 아이템을 준비합니다.</p><div class="course-meta"><span>사업 아이템 15</span><span>직접 제작·시연</span><span>상용화 중심</span></div><div class="big-word" aria-hidden="true">BUILD</div></section><section class="cc-section" aria-labelledby="cc-bld-title"><div class="cc-heading"><div><div class="eyebrow">BUILD · 15 BUSINESS ITEMS</div><h2 id="cc-bld-title">사업 아이템 <span>전체 15</span></h2></div><p>직접 만들어 시연하는 15개 사업 아이템입니다.</p></div>${parts}<p class="cc-note">각 아이템은 직접 제작해 시연 가능한 형태로 준비됩니다. 세부 내용은 준비되는 대로 공개됩니다.</p></section>`;
}

function makeBookVideo() {
  return `<section class="make-survey" aria-labelledby="make-book-video-title"><div class="section-heading"><h2 id="make-book-video-title">MAKE 책 소개</h2></div><p>저자 이현구가 『AI 부트캠프 MAKE』를 1분 영상으로 소개합니다.</p><div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/_kQvu42k3dw" title="AI 부트캠프 MAKE 책 소개 영상" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="video-external"><a href="https://youtu.be/_kQvu42k3dw" target="_blank" rel="noopener noreferrer">YouTube에서 영상 보기 ↗</a></p></section>`;
}

function renderMake() {
  app.innerHTML = `${professorIntro()}${makeBookVideo()}${makeContents()}<section class="make-survey" aria-labelledby="make-survey-title"><div class="section-heading"><h2 id="make-survey-title">MAKE 기초설문</h2></div><ul class="make-survey-list"><li><a href="https://www.neopixkorea.com/AI/check/list/" target="_blank" rel="noopener noreferrer"><span>MAKE 기초설문</span><span class="make-survey-action">설문 바로가기 ↗</span></a></li></ul></section>${classroomQr()}<div class="breadcrumb"><a href="./">강의 소개</a><span>/</span>CHAPTER 01 · MAKE</div><section class="course-hero"><div class="eyebrow">CHAPTER 01 · MAKE</div><h1>AI로 직접 만들기</h1><p class="intro">작은 아이디어를 나만의 결과물로.<br>1강부터 15강까지, AI와 함께 만드는 과정을 차근차근 시작하세요.</p><div class="course-meta"><span>전체 15강</span><span>실습 중심 학습</span><span>강의 영상 15개</span></div><div class="big-word" aria-hidden="true">MAKE</div></section><section id="classroom-root" aria-label="실습 과제 제출"></section><section aria-labelledby="lessons-title"><details class="lessons-disclosure"><summary><h2 id="lessons-title">강의 목록 <span>전체 15강</span></h2><span class="lessons-toggle"><span class="when-closed">펼치기 ＋</span><span class="when-open">접기 −</span></span></summary><div class="lessons-content"><div class="toolbar"><span id="lesson-count">15 LESSONS</span><input class="search" type="search" placeholder="강의 검색 · 예: 1강" aria-label="MAKE 강의 검색"></div><div class="lesson-list" id="lesson-list"></div></div></details></section>${studentGallery()}`;
  bindClassroomQr();
  renderLessons('');
  app.querySelector('.search').addEventListener('input', event => renderLessons(event.target.value));
}

function renderLessons(query) {
  const filtered = lessons.filter(lesson => `${lesson.title} ${lesson.topic} ${lesson.number}강`.toLowerCase().includes(query.trim().toLowerCase()));
  document.querySelector('#lesson-count').textContent = `${filtered.length} LESSONS`;
  document.querySelector('#lesson-list').innerHTML = filtered.length ? filtered.map(lesson => `<a class="lesson" href="make/${String(lesson.number).padStart(2,'0')}/"><img class="thumbnail lesson-thumbnail" src="make/thumbnails/${String(lesson.number).padStart(2,'0')}.svg" width="960" height="540" alt="MAKE ${lesson.number}강 썸네일" loading="lazy"><div class="lesson-copy"><small>LESSON ${String(lesson.number).padStart(2,'0')}</small><h3>${lesson.title}</h3><p>${lesson.description}</p><p class="lesson-topic">${lesson.topic}</p></div><span class="lesson-status">강의실 입장 ↗</span></a>`).join('') : '<p class="empty">검색한 강의가 없습니다. 다른 검색어를 입력해 주세요.</p>';
}

function route() {
  const chapterMatch = location.pathname.match(/\/(connect|build)\/(?:index\.html)?$/);
  if (chapterMatch) {
    const key = chapterMatch[1];
    const name = key.toUpperCase();
    const title = key === 'connect' ? '도구와 아이디어 연결하기' : '나만의 프로젝트 완성하기';
    document.title = `${name} 강의실 | AI BOOTCAMP`;
    for (const id of ['home-link', 'make-link', 'connect-link', 'build-link']) {
      const link = document.getElementById(id);
      if (id === `${key}-link`) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    if (key === 'connect') { renderConnect(); window.scrollTo(0, 0); return; }
    if (key === 'build') { renderBuild(); window.scrollTo(0, 0); return; }
    app.innerHTML = `<div class="breadcrumb"><a href="./">강의 소개</a><span>/</span>${name}</div><section class="course-hero"><div class="eyebrow">CHAPTER ${key === 'connect' ? '02' : '03'} · ${name}</div><h1>${title}</h1><p class="intro">${name} 강의실입니다. 강의는 준비가 완료되는 대로 공개됩니다.</p></section><div class="empty"><h2>강의 공개 준비 중</h2><p>강의 목록과 학습 자료를 준비하고 있습니다.</p><a class="back-to-lessons" href="./">강의 소개로 돌아가기 ↗</a></div>`;
    window.scrollTo(0, 0);
    return;
  }
  const connectMatch = location.pathname.match(/\/connect\/(\d{2})\/(?:index\.html)?$/);
  const connectLesson = connectMatch && connectLessons[Number(connectMatch[1]) - 1];
  if (connectLesson) {
    document.title = `${connectLesson.title} | AI BOOTCAMP`;
    document.getElementById('home-link').removeAttribute('aria-current');
    document.getElementById('connect-link').setAttribute('aria-current', 'page');
    renderConnectLesson(connectLesson);
    window.scrollTo(0, 0);
    return;
  }
  if (location.hash === '#/' || location.hash === '#') {
    location.replace(new URL('./', document.baseURI).href);
    return;
  }
  if (location.hash === '#/make') {
    location.replace(new URL('make/index.html', document.baseURI).href);
    return;
  }
  const lessonMatch = !location.hash && location.pathname.match(/\/make\/(\d{2})\/(?:index\.html)?$/);
  if (lessonMatch) {
    const lesson = lessons.find(item => item.number === Number(lessonMatch[1]));
    if (lesson) {
      document.title = `${lesson.title} | AI BOOTCAMP`;
      document.getElementById('make-link').setAttribute('aria-current', 'page');
      document.getElementById('home-link').removeAttribute('aria-current');
      renderLesson(lesson);
      window.scrollTo(0, 0);
      return;
    }
  }
  const isMake = /\/make\/(?:index\.html)?$/.test(location.pathname);
  document.title = isMake ? 'MAKE · 1–15강 | AI BOOTCAMP' : '인공지능 부트캠프 | 이현구 · 네오픽스코리아';
  for (const [id, active] of [['home-link', !isMake], ['make-link', isMake]]) {
    const link = document.getElementById(id);
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  }
  isMake ? renderMake() : renderHome();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();

function renderLesson(lesson) {
  const number = String(lesson.number).padStart(2, '0');
  const neighbor = (value, label) => `<a class="lesson-nav-link" href="make/${String(value).padStart(2, '0')}/">${label} · ${value}강</a>`;
  const timebolt = lesson.number === 1 ? `<a class="lesson-experience" href="https://www.neopixkorea.com/3D/timebolt/" target="_blank" rel="noopener noreferrer"><img src="make/thumbnails/timebolt.svg?v=20261108-hub" width="960" height="540" alt="3D 인터랙티브 허브, 직접 체험하기" loading="lazy"><div class="lesson-experience-copy"><div><small>MAKE 01 · 직접 체험하기</small><h2>3D 인터랙티브 허브</h2><p>브라우저에서 3D 공간을 둘러보세요.</p></div><span aria-hidden="true">↗</span></div></a>` : '';
  const supplement = lesson.number === 4 ? `<div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/Yri9F1Puqbs" title="MAKE 4강 영상 2" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="video-external"><a href="https://youtu.be/Yri9F1Puqbs" target="_blank" rel="noopener noreferrer">YouTube에서 영상 보기 ↗</a></p>` : lesson.number === 3 ? `<div class="lesson-additional-videos"><div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/7YmhQVVvdAE" title="MAKE 3강 추가 영상 1" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="video-external"><a href="https://youtu.be/7YmhQVVvdAE" target="_blank" rel="noopener noreferrer">YouTube에서 영상 보기 ↗</a></p>
    <div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/J-VljW1CE7g" title="MAKE 3강 영상 2" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
    <p class="video-external"><a href="https://youtu.be/J-VljW1CE7g" target="_blank" rel="noopener noreferrer">YouTube에서 영상 보기 ↗</a></p>
    <div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/-u0VZ6CRLo4" title="MAKE 3강 영상 3" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
    <p class="video-external"><a href="https://youtu.be/-u0VZ6CRLo4" target="_blank" rel="noopener noreferrer">YouTube에서 영상 보기 ↗</a></p>
  </div>` : lesson.number === 10 ? `<section class="supplemental-video" aria-labelledby="cnn-video-title"><h2 id="cnn-video-title" style="font-size:18px;margin:32px 0 0">보충 영상 · CNN과 알렉스넷</h2><div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/58Hnb_e9gcU" title="CNN과 알렉스넷 | 컴퓨터는 어떻게 사진을 알아볼까?" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="video-external"><a href="https://www.youtube.com/watch?v=58Hnb_e9gcU" target="_blank" rel="noopener noreferrer">보충 영상 YouTube에서 보기 ↗</a></p></section><section class="supplemental-video" aria-labelledby="cnn2-video-title"><h2 id="cnn2-video-title" style="font-size:18px;margin:32px 0 0">보충 영상 · CNN 필터의 학습 원리</h2><div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/BjqDKCUauYc" title="CNN 필터의 숫자는 어떻게 결정될까? | 이미지 인식의 학습 원리" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="video-external"><a href="https://www.youtube.com/watch?v=BjqDKCUauYc" target="_blank" rel="noopener noreferrer">보충 영상 YouTube에서 보기 ↗</a></p></section>` : lesson.number === 8 ? `<section class="supplemental-video" aria-labelledby="search-console-video-title"><h2 id="search-console-video-title" style="font-size:18px;margin:32px 0 0">보충 영상 · 구글에 검색 등록하는 법</h2><div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/5ldx9aHkncE" title="깃허브에 만든 홈페이지를 구글에 검색 등록 하는 법" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="video-external"><a href="https://www.youtube.com/watch?v=5ldx9aHkncE" target="_blank" rel="noopener noreferrer">보충 영상 YouTube에서 보기 ↗</a></p></section><section class="supplemental-video" aria-labelledby="site-performance-video-title"><h2 id="site-performance-video-title" style="font-size:18px;margin:32px 0 0">보충 영상 · 구글 등록과 성능 개선</h2><div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/c-n90N-2JCw" title="006 - 홈페이지 구글 등록 및 성능 개선" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="video-external"><a href="https://www.youtube.com/watch?v=c-n90N-2JCw" target="_blank" rel="noopener noreferrer">보충 영상 YouTube에서 보기 ↗</a></p></section>` : lesson.number === 12 ? `<section class="supplemental-video" aria-labelledby="rnn-video-title"><h2 id="rnn-video-title" style="font-size:18px;margin:32px 0 0">보충 영상 · RNN·LSTM에서 Transformer와 ChatGPT까지</h2><div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/z13rV5_3Axs" title="RNN·LSTM에서 Transformer와 ChatGPT까지 | 인공지능은 언어를 어떻게 처리할까?" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="video-external"><a href="https://www.youtube.com/watch?v=z13rV5_3Axs" target="_blank" rel="noopener noreferrer">보충 영상 YouTube에서 보기 ↗</a></p></section>` : '';
  app.innerHTML = `<div class="breadcrumb"><a href="./">강의 소개</a><span>/</span><a href="make/index.html">MAKE</a><span>/</span>${lesson.number}강</div><section class="course-hero"><div class="eyebrow">CHAPTER 01 · LESSON ${number}</div><h1>${lesson.title}</h1><p class="intro">${lesson.description}</p></section><section class="lesson-room" aria-label="${lesson.title} 강의실"><div><img class="lesson-cover" src="make/thumbnails/${number}.svg" alt="MAKE ${lesson.number}강 썸네일" width="960" height="540"><div class="video-player"><iframe src="https://www.youtube-nocookie.com/embed/${lesson.videoId}" title="${lesson.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="video-external"><a href="${lesson.videoUrl}" target="_blank" rel="noopener noreferrer">YouTube에서 영상 보기 ↗</a></p>${timebolt}${supplement}</div><aside class="lesson-info"><span class="pill">MAKE · ${number} / 15</span><h2>이번 강의 안내</h2><p>${lesson.title}</p><p class="lesson-info-topic">${lesson.topic}</p><p>강의 영상은 이 페이지에서 시청하거나 YouTube에서 열 수 있습니다.</p><hr><h2>과제 안내</h2><p>과제 내용과 제출 방법은 추후 안내합니다.</p><a class="back-to-lessons" href="make/index.html">전체 15강 목록 보기 ↗</a></aside></section><nav class="lesson-navigation" aria-label="강의 이동">${lesson.number > 1 ? neighbor(lesson.number - 1, '← 이전 강의') : '<span></span>'}<a href="make/index.html">강의 목록</a>${lesson.number < 15 ? neighbor(lesson.number + 1, '다음 강의 →') : '<span></span>'}</nav>`;
}

