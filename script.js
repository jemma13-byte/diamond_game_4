const TOTAL_TIME_SECONDS = 300; // 5분 제한
const PHOTO_STORAGE_PREFIX = "missing_diamond_photo_";

// 용의자 데이터 (첨부된 영어 문장 그대로 사용)
const SUSPECTS = [
  {
    id: "jason",
    name: "Jason",
    role: "the photographer",
    defaultImage: "images/jason.png",
    description:
      "The last photo of the diamond was taken by Jason. He left the diamond room just after taking the photo. From 7:52 to 8:00, he was filmed in the museum cafe."
  },
  {
    id: "michael",
    name: "Michael",
    role: "the security guard",
    defaultImage: "images/michael.png",
    description:
      "The broken window was reported by Michael at 6:05 p.m. From 7:45 to 8:00, he was seen at the front desk."
  },
  {
    id: "brian",
    name: "Brian",
    role: "museum volunteer",
    defaultImage: "images/brian.png",
    description:
      "The model moon was made by Brian for a school event. At 7:54, he was seen near the diamond room with the model moon in his hands."
  }
];

// 사용자가 직접 업로드한 사진 저장소 (메모리 + localStorage)
const customImages = {};
SUSPECTS.forEach((s) => {
  try {
    const saved = localStorage.getItem(PHOTO_STORAGE_PREFIX + s.id);
    if (saved) customImages[s.id] = saved;
  } catch (e) {
    // localStorage 접근 제한 시 무시
  }
});

function getSuspectImageSrc(suspect) {
  return customImages[suspect.id] || suspect.defaultImage;
}

function getFallbackAvatar(name) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#18222d"/>
      <circle cx="100" cy="76" r="36" fill="#495057"/>
      <path d="M40 190 Q100 120 160 190" fill="#495057"/>
      <text x="100" y="185" text-anchor="middle" fill="#ffd43b" font-family="sans-serif" font-size="14">${name}</text>
    </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// png 실패 시 jpg 한 번 더 시도 후 기본 실루엣으로 대체
window.handleSuspectImgError = function (imgEl, suspectId, suspectName) {
  if (!imgEl.dataset.triedJpg && !imgEl.src.startsWith("data:")) {
    imgEl.dataset.triedJpg = "1";
    imgEl.src = `images/${suspectId}.jpg`;
    return;
  }
  imgEl.onerror = null;
  imgEl.src = getFallbackAvatar(suspectName);
};

// 장면별 어둡고 긴장감 있는 SVG 일러스트 생성
function getSceneIllustration(type) {
  const illustrations = {
    headline: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="spot1" cx="50%" cy="20%" r="70%">
            <stop offset="0%" stop-color="#e63946" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#05070a" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="800" height="240" fill="url(#spot1)"/>
        <polygon points="340,0 460,0 540,240 260,240" fill="rgba(255,212,59,0.06)"/>
        <rect x="330" y="130" width="140" height="90" fill="#141923" stroke="#495057" stroke-width="2"/>
        <rect x="345" y="65" width="110" height="65" fill="rgba(116,192,252,0.07)" stroke="#74c0fc" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="400" y="102" text-anchor="middle" fill="#ff6b6b" font-family="Bebas Neue" font-size="22" letter-spacing="3">MISSING</text>
        <path d="M0 195 L800 175" stroke="#ffd43b" stroke-width="14"/>
        <text x="150" y="195" fill="#111" font-family="Bebas Neue" font-size="13" letter-spacing="2">CRIME SCENE // DO NOT CROSS // CRIME SCENE // DO NOT CROSS</text>
      </svg>`,
    stolenCase: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" fill="#070a0f"/>
        <polygon points="400,10 250,240 550,240" fill="rgba(116,192,252,0.08)"/>
        <rect x="320" y="145" width="160" height="80" fill="#12161f" stroke="#343a40" stroke-width="2"/>
        <rect x="335" y="65" width="130" height="80" fill="rgba(255,255,255,0.03)" stroke="#adb5bd" stroke-width="2"/>
        <polygon points="400,88 422,108 400,128 378,108" fill="none" stroke="#ffd43b" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="640" cy="55" r="18" fill="#e63946" opacity="0.75"/>
        <circle cx="640" cy="55" r="32" fill="none" stroke="#e63946" stroke-width="2" opacity="0.4"/>
      </svg>`,
    lastPhoto: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" fill="#090c12"/>
        <rect x="260" y="30" width="280" height="180" rx="8" fill="#141922" stroke="#495057" stroke-width="3"/>
        <rect x="285" y="50" width="230" height="125" fill="#0b1320" stroke="#339af0" stroke-width="1.5"/>
        <polygon points="400,78 430,108 400,140 370,108" fill="#339af0" opacity="0.85"/>
        <polygon points="400,78 415,108 400,140 385,108" fill="#a5d8ff" opacity="0.7"/>
        <text x="400" y="198" text-anchor="middle" fill="#ffd43b" font-family="Special Elite" font-size="14">PHOTO TIME: 7:50 P.M.</text>
      </svg>`,
    brokenWindow: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" fill="#06080d"/>
        <rect x="270" y="25" width="260" height="190" fill="#0c1524" stroke="#495057" stroke-width="6"/>
        <line x1="400" y1="25" x2="400" y2="215" stroke="#495057" stroke-width="4"/>
        <line x1="270" y1="120" x2="530" y2="120" stroke="#495057" stroke-width="4"/>
        <polygon points="340,85 375,70 410,95 390,130 350,120" fill="#030508" stroke="#a5d8ff" stroke-width="1.5"/>
        <path d="M295 140 L375 95 L430 60" stroke="#6c4f3d" stroke-width="7" stroke-linecap="round"/>
        <text x="640" y="195" fill="#adb5bd" font-family="Special Elite" font-size="15">6:00 P.M.</text>
      </svg>`,
    windowPhoto: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" fill="#080b10"/>
        <circle cx="400" cy="120" r="78" fill="#101520" stroke="#868e96" stroke-width="5"/>
        <circle cx="400" cy="120" r="54" fill="#070a10" stroke="#495057" stroke-width="2"/>
        <line x1="365" y1="95" x2="435" y2="145" stroke="#74c0fc" stroke-width="2"/>
        <line x1="430" y1="90" x2="380" y2="150" stroke="#74c0fc" stroke-width="2"/>
        <circle cx="455" cy="70" r="8" fill="#ffd43b"/>
        <text x="400" y="220" text-anchor="middle" fill="#ffd43b" font-family="Special Elite" font-size="14">EVIDENCE PHOTO // 6:05 P.M.</text>
      </svg>`,
    cctv: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" fill="#05080b"/>
        <rect x="190" y="20" width="420" height="200" fill="#0b1410" stroke="#2b8a3e" stroke-width="2"/>
        <circle cx="220" cy="45" r="7" fill="#e63946"/>
        <text x="235" y="50" fill="#e63946" font-family="Special Elite" font-size="14">REC 07:50 - 08:00</text>
        <rect x="350" y="55" width="100" height="145" fill="#111d17" stroke="#51cf66" stroke-width="1.5"/>
        <circle cx="400" cy="110" r="22" fill="#8ce99a" opacity="0.25"/>
        <path d="M372 195 Q400 135 428 195" fill="#8ce99a" opacity="0.25"/>
      </svg>`,
    moonCarried: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" fill="#06080d"/>
        <rect x="200" y="20" width="400" height="200" fill="#0c1118" stroke="#495057" stroke-width="2"/>
        <circle cx="400" cy="118" r="46" fill="#adb5bd" opacity="0.85"/>
        <circle cx="385" cy="105" r="8" fill="#868e96"/>
        <circle cx="418" cy="130" r="11" fill="#868e96"/>
        <text x="220" y="45" fill="#ffd43b" font-family="Special Elite" font-size="14">CAM 01 // 7:55 P.M.</text>
      </svg>`,
    grayPaper: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" fill="#080a0f"/>
        <rect x="250" y="45" width="300" height="150" fill="#111621" stroke="#74c0fc" stroke-width="2"/>
        <polygon points="370,115 412,102 428,132 388,144" fill="#868e96" stroke="#dee2e6" stroke-width="1.5"/>
        <circle cx="400" cy="122" r="52" fill="none" stroke="#ffd43b" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="400" y="218" text-anchor="middle" fill="#ced4da" font-family="Special Elite" font-size="13">GRAY PAPER FRAGMENT FOUND</text>
      </svg>`,
    moonCovered: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" fill="#080a10"/>
        <circle cx="400" cy="115" r="64" fill="#6c757d" stroke="#ced4da" stroke-width="2"/>
        <circle cx="378" cy="95" r="12" fill="#495057"/>
        <circle cx="425" cy="128" r="15" fill="#495057"/>
        <circle cx="395" cy="145" r="8" fill="#495057"/>
        <text x="400" y="212" text-anchor="middle" fill="#ffd43b" font-family="Special Elite" font-size="14">* CLICK * SOUND INSIDE THE MOON</text>
      </svg>`,
    moonOpened: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" fill="#07090e"/>
        <path d="M310 120 A70 70 0 0 1 450 120 Z" fill="#6c757d" transform="rotate(-22 310 120)"/>
        <path d="M330 125 A70 70 0 0 0 470 125 Z" fill="#495057"/>
        <circle cx="400" cy="115" r="45" fill="rgba(77,171,247,0.22)"/>
        <text x="400" y="212" text-anchor="middle" fill="#a5d8ff" font-family="Special Elite" font-size="14">DETECTIVE LEE OPENED THE MODEL</text>
      </svg>`,
    diamondFound: `
      <svg viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="gemGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#4dabf7" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#07090e" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="800" height="240" fill="url(#gemGlow)"/>
        <polygon points="400,55 452,108 400,175 348,108" fill="#339af0" stroke="#e7f5ff" stroke-width="2.5"/>
        <polygon points="400,55 426,108 400,175 374,108" fill="#74c0fc" opacity="0.7"/>
        <text x="400" y="212" text-anchor="middle" fill="#ffd43b" font-family="Bebas Neue" font-size="22" letter-spacing="3">THE BLUE STAR RECOVERED!</text>
      </svg>`
  };
  return illustrations[type] || illustrations.headline;
}

// 총 16개 장면 정의
const SCENES = [
  // 장면 1: 헤드라인 & 도입 (문제 없음)
  {
    type: "headline",
    tag: "BREAKING NEWS // SCENE 1",
    illustration: "headline",
    caption: "JUNGANATAP MUSEUM // SATURDAY 8:00 P.M.",
    newsHtml: `
      <div class="newspaper-meta">
        <span>중앙탑 신문</span>
        <span>[발행일: 2026년 12월 30일 수요일] │ [제1호] │ [사회·사건]</span>
      </div>
      <h1 class="newspaper-title">중앙탑 박물관서 다이아몬드 '푸른 별' 도난</h1>
      <p class="newspaper-subtitle">오후 8시 관람객이 실종 확인… 보안 영상에 찍힌 달 모형에서 발견</p>
      <div class="news-box">
        <p class="news-text">
          중앙탑 박물관에서 토요일 저녁 다이아몬드 '푸른 별'이 사라졌다.
          오후 8시, 한 관람객이 "푸른 별이 사라졌어요!"라고 외치면서 도난 사실이 드러났다.
        </p>
      </div>
    `,
    buttonText: "사건 현장으로 들어가기 →"
  },

  // 장면 2: 문제 ①
  {
    type: "quiz",
    tag: "EVIDENCE #1 // SCENE 2",
    illustration: "stolenCase",
    caption: "CRIME SCENE // GLASS DISPLAY CASE",
    newsHtml: `
      <div class="news-box">
        <p class="news-text">
          <span class="highlight-target">① 다이아몬드는 유리 진열장에서 도난당했다.</span>
        </p>
      </div>
    `,
    questionNumber: "①",
    sentenceBefore: "The diamond",
    sentenceAfter: "from its glass case.",
    options: ["was stolen", "stole"],
    answer: "was stolen"
  },

  // 장면 3: 문제 ②
  {
    type: "quiz",
    tag: "EVIDENCE #2 // SCENE 3",
    illustration: "lastPhoto",
    caption: "LAST PHOTOGRAPH // 7:50 P.M.",
    newsHtml: `
      <div class="news-box">
        <p class="news-text">
          수사를 맡은 이 형사는 다이아몬드가 마지막으로 찍힌 사진을 확인했다.
          <span class="highlight-target">② 그 사진은 오후 7시 50분에 찍혔다.</span>
          사진 속 다이아몬드는 여전히 진열장 안에 있었다.
        </p>
      </div>
    `,
    questionNumber: "②",
    sentenceBefore: "The picture",
    sentenceAfter: "at 7:50 p.m.",
    options: ["took", "was taken"],
    answer: "was taken"
  },

  // 장면 4: 문제 ③
  {
    type: "quiz",
    tag: "EVIDENCE #3 // SCENE 4",
    illustration: "brokenWindow",
    caption: "BROKEN WINDOW // 6:00 P.M.",
    newsHtml: `
      <div class="news-box">
        <p class="news-text">
          전시실에는 깨진 창문이 하나 있었다. 범인이 그 창문으로 들어왔을 가능성도 제기됐지만,
          창문이 깨진 시각은 도난이 확인되기 두 시간 전이었다.
          <span class="highlight-target">③ 창문은 오후 6시에 떨어진 나뭇가지에 맞아 깨졌다.</span>
        </p>
      </div>
    `,
    questionNumber: "③",
    sentenceBefore: "The window was",
    sentenceAfter: "by a falling branch at 6:00 p.m.",
    options: ["broken", "broke"],
    answer: "broken"
  },

  // 장면 5: 문제 ④
  {
    type: "quiz",
    tag: "EVIDENCE #4 // SCENE 5",
    illustration: "windowPhoto",
    caption: "WINDOW REPORT // 6:05 P.M.",
    newsHtml: `
      <div class="news-box">
        <p class="news-text">
          <span class="highlight-target">④ 깨진 창문은 오후 6시 5분에 사진으로 찍혔다.</span>
        </p>
      </div>
    `,
    questionNumber: "④",
    sentenceBefore: "The broken window",
    sentenceAfter: "at 6:05 p.m.",
    options: ["was photographed", "photograph"],
    answer: "was photographed"
  },

  // 장면 6: 문제 ⑤
  {
    type: "quiz",
    tag: "EVIDENCE #5 // SCENE 6",
    illustration: "cctv",
    caption: "SECURITY CAMERA // 7:50 ~ 8:00 P.M.",
    newsHtml: `
      <div class="news-box">
        <p class="news-subhead">보안 영상 속 얼굴은 보이지 않아...</p>
        <p class="news-text">
          <span class="highlight-target">⑤ 전시실로 통하는 유일한 출입문은 보안 카메라로 감시되고 있었다.</span>
          영상에 따르면 오후 7시 50분부터 8시까지 전시실에 들어간 사람은 한 명뿐이었다.
          얼굴은 찍히지 않았지만, 손에 든 커다란 달 모형은 영상에 남았다.
        </p>
      </div>
    `,
    questionNumber: "⑤",
    sentenceBefore: "The only door to the room was",
    sentenceAfter: "by a security camera.",
    options: ["monitored", "monitor"],
    answer: "monitored"
  },

  // 장면 7: 문제 ⑥
  {
    type: "quiz",
    tag: "EVIDENCE #6 // SCENE 7",
    illustration: "moonCarried",
    caption: "MODEL MOON ON CCTV // 7:55 P.M.",
    newsHtml: `
      <div class="news-box">
        <p class="news-text">
          <span class="highlight-target">⑥ 달 모형은 오후 7시 55분에 전시실 안으로 옮겨졌다.</span>
          1분 뒤 같은 사람이 모형을 들고 전시실에서 나왔다.
        </p>
      </div>
    `,
    questionNumber: "⑥",
    sentenceBefore: "The model moon",
    sentenceAfter: "into the room at 7:55 p.m.",
    options: ["carried", "was carried"],
    answer: "was carried"
  },

  // 장면 8: 문제 ⑦
  {
    type: "quiz",
    tag: "EVIDENCE #7 // SCENE 8",
    illustration: "grayPaper",
    caption: "CLUE INSIDE THE GLASS CASE",
    newsHtml: `
      <div class="news-box">
        <p class="news-text">
          <span class="highlight-target">⑦ 유리 진열장 안에서는 작은 회색 종잇조각이 발견됐다.</span>
        </p>
      </div>
    `,
    questionNumber: "⑦",
    sentenceBefore: "A small piece of gray paper",
    sentenceAfter: "inside the glass case.",
    options: ["found", "was found"],
    answer: "was found"
  },

  // 장면 9: 문제 ⑧
  {
    type: "quiz",
    tag: "EVIDENCE #8 // SCENE 9",
    illustration: "moonCovered",
    caption: "CLOSE INSPECTION OF THE MOON",
    newsHtml: `
      <div class="news-box">
        <p class="news-text">
          이 형사가 달 모형을 자세히 살펴본 결과,
          <span class="highlight-target">⑧ 달 모형은 그 종잇조각과 같은 회색 종이로 덮여 있었다.</span>
          그때 모형 안에서 작은 '딸깍' 소리가 났다.
        </p>
      </div>
    `,
    questionNumber: "⑧",
    sentenceBefore: "The model moon was",
    sentenceAfter: "with the same gray paper.",
    options: ["cover", "covered"],
    answer: "covered"
  },

  // 장면 10: 문제 ⑨
  {
    type: "quiz",
    tag: "EVIDENCE #9 // SCENE 10",
    illustration: "moonOpened",
    caption: "OPENING THE SECRET COMPARTMENT",
    newsHtml: `
      <div class="news-box">
        <p class="news-text">
          <span class="highlight-target">⑨ 이 형사가 달 모형을 열었다.</span>
        </p>
      </div>
    `,
    questionNumber: "⑨",
    sentenceBefore: "The model moon",
    sentenceAfter: "by Detective Lee.",
    options: ["opened", "was opened"],
    answer: "was opened"
  },

  // 장면 11: 문제 ⑩ & 기사 마무리
  {
    type: "quiz",
    tag: "EVIDENCE #10 // SCENE 11",
    illustration: "diamondFound",
    caption: "WHO WAS CARRYING THE MOON?",
    newsHtml: `
      <div class="news-box">
        <p class="news-text">
          <span class="highlight-target">⑩ 사라졌던 다이아몬드가 그 안에서 발견됐다.</span>
          이 형사는 "그렇다면 달 모형을 들고 있던 사람은 누구였을까요?"라고 물었다.
        </p>
        <p class="news-byline">[중앙탑중 2학년부] | [○○○ 기자]</p>
      </div>
    `,
    questionNumber: "⑩",
    sentenceBefore: "The missing diamond was",
    sentenceAfter: "inside it.",
    options: ["found", "founded"],
    answer: "found"
  },

  // 장면 12: 용의자 1 - Jason
  {
    type: "suspect",
    tag: "SUSPECT DOSSIER 1 OF 3 // SCENE 12",
    suspectIndex: 0,
    nextText: "다음 용의자 보기 (Michael) →"
  },

  // 장면 13: 용의자 2 - Michael
  {
    type: "suspect",
    tag: "SUSPECT DOSSIER 2 OF 3 // SCENE 13",
    suspectIndex: 1,
    nextText: "다음 용의자 보기 (Brian) →"
  },

  // 장면 14: 용의자 3 - Brian
  {
    type: "suspect",
    tag: "SUSPECT DOSSIER 3 OF 3 // SCENE 14",
    suspectIndex: 2,
    nextText: "최종 범인 지목하러 가기 →"
  },

  // 장면 15: 최종 용의자 선택
  {
    type: "culpritChoice",
    tag: "FINAL DEDUCTION // SCENE 15",
    answerId: "brian"
  },

  // 장면 16: 축하 메시지
  {
    type: "victory",
    tag: "CASE CLOSED // SCENE 16"
  }
];

let currentSceneIndex = 0;
let timeLeft = TOTAL_TIME_SECONDS;
let timerInterval = null;
let isLocked = false;
let isPausedForModal = false;

const stageEl = document.getElementById("stage");
const sceneIndicatorEl = document.getElementById("scene-indicator");
const progressFillEl = document.getElementById("progress-fill");
const timerBoxEl = document.getElementById("timer-box");
const timerDisplayEl = document.getElementById("timer-display");
const restartTopBtn = document.getElementById("restart-top-btn");
const openPhotoModalBtn = document.getElementById("open-photo-modal-btn");

const alertModalEl = document.getElementById("alert-modal");
const modalTitleEl = document.getElementById("modal-title");
const modalMessageEl = document.getElementById("modal-message");
const modalConfirmBtn = document.getElementById("modal-confirm-btn");

const photoModalEl = document.getElementById("photo-modal");
const photoUploadGridEl = document.getElementById("photo-upload-grid");
const resetPhotosBtn = document.getElementById("reset-photos-btn");
const closePhotoModalBtn = document.getElementById("close-photo-modal-btn");

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function startTimer() {
  stopTimer();
  updateTimerUI();
  timerInterval = setInterval(() => {
    if (isPausedForModal) return;
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 0) {
      stopTimer();
      triggerFailModal(
        "제한 시간(5분)이 종료되었습니다!",
        "시간 안에 범인을 찾지 못했습니다. 사건의 처음부터 다시 수사를 시작합니다."
      );
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateTimerUI() {
  timerDisplayEl.textContent = formatTime(Math.max(0, timeLeft));
  if (timeLeft <= 60) {
    timerBoxEl.classList.add("urgent");
  } else {
    timerBoxEl.classList.remove("urgent");
  }
}

function triggerFailModal(title, message) {
  isLocked = true;
  stopTimer();
  modalTitleEl.textContent = title;
  modalMessageEl.textContent = message;
  alertModalEl.classList.remove("hidden");
}

function resetGame() {
  alertModalEl.classList.add("hidden");
  currentSceneIndex = 0;
  timeLeft = TOTAL_TIME_SECONDS;
  isLocked = false;
  isPausedForModal = false;
  renderScene();
  startTimer();
}

function goToNextScene() {
  if (currentSceneIndex < SCENES.length - 1) {
    currentSceneIndex++;
    renderScene();
  }
}

// 용의자 사진 등록 모달 렌더링
function renderPhotoUploadGrid() {
  photoUploadGridEl.innerHTML = SUSPECTS.map((s) => {
    const src = getSuspectImageSrc(s);
    const hasCustom = Boolean(customImages[s.id]);
    return `
      <label class="upload-slot" data-suspect-id="${s.id}">
        <img
          src="${src}"
          alt="${s.name}"
          onerror="handleSuspectImgError(this, '${s.id}', '${s.name}')"
        />
        <h4>${s.name}</h4>
        <span>${hasCustom ? "✔ 사진 등록 완료 (변경 클릭)" : "클릭 또는 드래그로 사진 선택"}</span>
        <input type="file" accept="image/*" data-suspect-id="${s.id}" />
      </label>
    `;
  }).join("");

  photoUploadGridEl.querySelectorAll(".upload-slot").forEach((slot) => {
    const suspectId = slot.dataset.suspectId;
    const input = slot.querySelector('input[type="file"]');

    const processFile = (file) => {
      if (!file || !file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        customImages[suspectId] = dataUrl;
        try {
          localStorage.setItem(PHOTO_STORAGE_PREFIX + suspectId, dataUrl);
        } catch (err) {
          // 용량 초과 시 세션 메모리에만 유지
        }
        renderPhotoUploadGrid();
      };
      reader.readAsDataURL(file);
    };

    input.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        processFile(e.target.files[0]);
      }
    });

    slot.addEventListener("dragover", (e) => {
      e.preventDefault();
      slot.classList.add("dragover");
    });

    slot.addEventListener("dragleave", () => {
      slot.classList.remove("dragover");
    });

    slot.addEventListener("drop", (e) => {
      e.preventDefault();
      slot.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        processFile(e.dataTransfer.files[0]);
      }
    });
  });
}

function openPhotoModal() {
  isPausedForModal = true;
  renderPhotoUploadGrid();
  photoModalEl.classList.remove("hidden");
}

function closePhotoModal() {
  photoModalEl.classList.add("hidden");
  isPausedForModal = false;
  renderScene();
}

function resetUploadedPhotos() {
  SUSPECTS.forEach((s) => {
    delete customImages[s.id];
    try {
      localStorage.removeItem(PHOTO_STORAGE_PREFIX + s.id);
    } catch (e) {}
  });
  renderPhotoUploadGrid();
}

function renderScene() {
  const scene = SCENES[currentSceneIndex];
  const sceneNumber = currentSceneIndex + 1;
  sceneIndicatorEl.textContent = `SCENE ${sceneNumber} / ${SCENES.length}`;
  progressFillEl.style.width = `${(sceneNumber / SCENES.length) * 100}%`;

  if (scene.type === "headline") {
    stageEl.innerHTML = `
      <span class="scene-tag">${scene.tag}</span>
      ${scene.newsHtml}
      <div class="visual-frame">
        ${getSceneIllustration(scene.illustration)}
        <span class="visual-caption">${scene.caption}</span>
      </div>

      <div class="photo-status-strip">
        <div class="mini-suspect-row">
          ${SUSPECTS.map(
            (s) => `
            <img
              class="mini-thumb"
              src="${getSuspectImageSrc(s)}"
              alt="${s.name}"
              title="${s.name}"
              onerror="handleSuspectImgError(this, '${s.id}', '${s.name}')"
            />
          `
          ).join("")}
          <span class="photo-status-text">용의자 3명(Jason · Michael · Brian) 사진이 실루엣으로 보이면 직접 등록해 주세요.</span>
        </div>
        <button id="scene1-photo-btn" class="btn btn-secondary">📷 용의자 사진 등록하기</button>
      </div>

      <div class="action-row">
        <button id="next-btn" class="btn btn-primary">${scene.buttonText}</button>
      </div>
    `;
    document.getElementById("scene1-photo-btn").addEventListener("click", openPhotoModal);
    document.getElementById("next-btn").addEventListener("click", goToNextScene);
    return;
  }

  if (scene.type === "quiz") {
    stageEl.innerHTML = `
      <span class="scene-tag">${scene.tag}</span>
      <div class="visual-frame">
        ${getSceneIllustration(scene.illustration)}
        <span class="visual-caption">${scene.caption}</span>
      </div>
      ${scene.newsHtml}
      <section class="quiz-panel">
        <div class="quiz-header">
          <span class="quiz-label">문제 ${scene.questionNumber} 노란색 한글 문장에 맞게 빈칸을 완성하세요</span>
          <span class="quiz-warning">⚠ 오답 선택 시 1장면부터 다시 시작</span>
        </div>
        <div class="english-sentence">
          ${scene.questionNumber} ${scene.sentenceBefore}
          <span id="blank-slot" class="blank-slot">( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          ${scene.sentenceAfter}
        </div>
        <div class="options-grid">
          ${scene.options
            .map(
              (opt) =>
                `<button class="option-btn" data-option="${opt}">${opt}</button>`
            )
            .join("")}
        </div>
      </section>
    `;

    const optionButtons = stageEl.querySelectorAll(".option-btn");
    const blankSlot = document.getElementById("blank-slot");

    optionButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isLocked) return;
        const chosen = btn.dataset.option;
        if (chosen === scene.answer) {
          isLocked = true;
          btn.classList.add("correct");
          blankSlot.textContent = chosen;
          setTimeout(() => {
            isLocked = false;
            goToNextScene();
          }, 550);
        } else {
          triggerFailModal(
            "오답입니다! 수사가 원점으로 돌아갑니다.",
            `"${chosen}"(은)는 문맥에 맞지 않는 표현입니다. 수동태 형태를 다시 확인하고 처음부터 도전해 보세요.`
          );
        }
      });
    });
    return;
  }

  if (scene.type === "suspect") {
    const suspect = SUSPECTS[scene.suspectIndex];
    stageEl.innerHTML = `
      <span class="scene-tag">${scene.tag}</span>
      <div class="news-box">
        <p class="news-subhead">중앙탑 신문 사건 요약 — 달 모형을 들고 있던 용의자를 찾아라!</p>
        <p class="news-text">
          보안 카메라에는 오후 7시 55분 커다란 달 모형을 들고 전시실에 들어갔다가 1분 뒤 나온 인물이 찍혔다.
          사라진 다이아몬드 '푸른 별'은 회색 종이로 덮인 그 달 모형 안에서 발견됐다.
          아래 용의자의 영어 진술을 읽고 단서를 확인하자.
        </p>
      </div>

      <div class="suspect-card">
        <div class="suspect-photo-wrap">
          <img
            src="${getSuspectImageSrc(suspect)}"
            alt="${suspect.name}"
            class="suspect-photo"
            onerror="handleSuspectImgError(this, '${suspect.id}', '${suspect.name}')"
          />
          <span class="suspect-stamp">SUSPECT #${scene.suspectIndex + 1}</span>
        </div>
        <div>
          <h2 class="suspect-name">${suspect.name}</h2>
          <p class="suspect-role">${suspect.role}</p>
          <p class="suspect-desc-en">${suspect.description}</p>
        </div>
      </div>

      <div class="action-row">
        <button id="next-suspect-btn" class="btn btn-primary">${scene.nextText}</button>
      </div>
    `;
    document.getElementById("next-suspect-btn").addEventListener("click", goToNextScene);
    return;
  }

  if (scene.type === "culpritChoice") {
    stageEl.innerHTML = `
      <span class="scene-tag">${scene.tag}</span>
      <div class="news-box">
        <p class="news-subhead">최종 추리: "달 모형을 들고 있던 사람은 누구였을까요?"</p>
        <p class="news-text">
          오후 7시 50분부터 8시 사이에 전시실에 들어간 사람은 단 한 명뿐이며, 손에 큰 달 모형을 들고 있었다.
          세 명의 용의자 중 다이아몬드 '푸른 별'을 훔친 진범을 지목하세요! (오답 선택 시 1장면부터 다시 시작)
        </p>
      </div>

      <div class="culprit-grid">
        ${SUSPECTS.map(
          (s) => `
          <button class="culprit-card" data-id="${s.id}">
            <img
              src="${getSuspectImageSrc(s)}"
              alt="${s.name}"
              onerror="handleSuspectImgError(this, '${s.id}', '${s.name}')"
            />
            <h3>${s.name}</h3>
            <p>${s.role}</p>
            <p class="culprit-mini-desc">${s.description}</p>
          </button>
        `
        ).join("")}
      </div>
    `;

    stageEl.querySelectorAll(".culprit-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (isLocked) return;
        const picked = card.dataset.id;
        if (picked === scene.answerId) {
          stopTimer();
          goToNextScene();
        } else {
          triggerFailModal(
            "잘못된 용의자를 지목했습니다!",
            "그 용의자는 사건 시각에 다른 곳에 있었거나 달 모형을 가지고 있지 않았습니다. 처음부터 다시 수사하세요."
          );
        }
      });
    });
    return;
  }

  if (scene.type === "victory") {
    const elapsedSeconds = TOTAL_TIME_SECONDS - timeLeft;
    const culprit = SUSPECTS.find((s) => s.id === "brian");
    stageEl.innerHTML = `
      <span class="scene-tag">${scene.tag}</span>
      <div class="victory-banner">
        <h1 class="victory-title">축하합니다! 진범을 검거했습니다!</h1>
        <p style="color:#d3f9d8; font-size:1.05rem;">
          뛰어난 추리력과 정확한 수동태 문장 완성으로 박물관 다이아몬드 '푸른 별'을 되찾았습니다!
        </p>
        <div class="victory-stats">
          <span>소요 시간: ${formatTime(elapsedSeconds)}</span>
          <span>남은 시간: ${formatTime(timeLeft)}</span>
          <span>진범: BRIAN</span>
        </div>
      </div>

      <div class="suspect-card" style="border-color: rgba(64, 192, 87, 0.5);">
        <div class="suspect-photo-wrap" style="border-color: rgba(64, 192, 87, 0.6);">
          <img
            src="${getSuspectImageSrc(culprit)}"
            alt="${culprit.name}"
            class="suspect-photo"
            onerror="handleSuspectImgError(this, '${culprit.id}', '${culprit.name}')"
          />
          <span class="suspect-stamp" style="color:#8ce99a; border-color:#40c057;">ARRESTED</span>
        </div>
        <div>
          <h2 class="suspect-name">${culprit.name}</h2>
          <p class="suspect-role">${culprit.role}</p>
          <p class="suspect-desc-en">${culprit.description}</p>
        </div>
      </div>

      <div class="news-box">
        <p class="news-subhead">[속보] 중앙탑 박물관 도난범 'Brian' 검거… '푸른 별' 무사히 회수</p>
        <p class="news-text">
          이 형사의 끈질긴 수사 끝에 학교 행사로 달 모형을 만든 박물관 자원봉사자 Brian이
          오후 7시 54분 전시실 근처에서 달 모형을 들고 있던 사실이 확인되며 범행 일체가 드러났다.
          사라졌던 다이아몬드 '푸른 별'은 무사히 유리 진열장으로 돌아갔다.
        </p>
      </div>

      <div class="action-row">
        <button id="replay-btn" class="btn btn-primary">처음부터 다시 플레이하기 ↺</button>
      </div>
    `;
    document.getElementById("replay-btn").addEventListener("click", resetGame);
  }
}

modalConfirmBtn.addEventListener("click", resetGame);
restartTopBtn.addEventListener("click", resetGame);
openPhotoModalBtn.addEventListener("click", openPhotoModal);
closePhotoModalBtn.addEventListener("click", closePhotoModal);
resetPhotosBtn.addEventListener("click", resetUploadedPhotos);

// 초기 실행
renderScene();
startTimer();