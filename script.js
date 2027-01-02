// ================= الإعدادات =================
const UNLOCK_DATE = new Date("2027-06-15T00:00:00").getTime();
const TOGETHER_SINCE = new Date("2025-12-12T00:00:00").getTime();
const CORRECT_PASSWORD = "1111";

const ENVELOPE_MESSAGE = "كل سنة وانت طيب يا همودي.. كل سنة وانت أغلى وأحلى نعمة في حياتي يا أحمد. مش عارفة أبدأ كلامي منين بس بجد أنا فخورة بيك أوي وفخورة بكل خطوة بتعملها وكل تعب بتتعبه علشان مستقبلك. وجودك جنبي بيخلي أي يوم صعب يعدي بسهولة، وضحكتك وصوتك هما أكتر حاجة بتطمني وتنور أيامي. شكراً إنك دايماً سندي، شكراً إنك بتستحملني وبتفرح لفرحتي وبتكون معايا في كل لحظة. في عيد ميلادك بتمنالك من كل قلبي سنة جديدة مليانة صحة وراحة بال ونجاحات تفوق كل أحلامك، ويا رب كل اللي نفسك فيه يتحقق وأنا جنبك بنفرح سوا. بوعدك إني هفضل دايماً معاك نحتفل بأعياد ميلادك سنة ورا سنة وذكرياتنا تزيد وتكبر أكتر وأكتر. عيد ميلاد سعيد يا حبيبي، ربنا يخليك ليا وميحرمنيش منك أبداً.. بحبك أوي يا     همودي ❤️";
// =============================================

const countdownScreen = document.getElementById("countdown-screen");
const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const tapDots = document.querySelectorAll("#tap-dots .tap-dot");

let sparklesStarted = false;
let countdownUnlocked = false;
let secretTapCount = 0;

function openLockScreen() {
  if (countdownUnlocked) return;
  countdownUnlocked = true;
  countdownScreen.classList.add("unlocked");
  setTimeout(() => {
    countdownScreen.classList.add("hidden-screen");
    lockScreen.classList.remove("hidden-screen");
  }, 550);
}

// الفتح السري بالضغط 5 مرات في أي مكان على شاشة العد
countdownScreen.addEventListener("click", () => {
  if (countdownUnlocked) return;
  secretTapCount++;
  tapDots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx < secretTapCount);
  });
  if (secretTapCount >= 5) {
    openLockScreen();
  }
});

function updateUnlockCountdown() {
  const diff = UNLOCK_DATE - Date.now();
  if (diff <= 0) {
    openLockScreen();
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
}

function updateTogetherCounter() {
  const now = new Date();
  const start = new Date(TOGETHER_SINCE);

  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  let anchor = new Date(start);
  anchor.setMonth(start.getMonth() + months);
  if (anchor > now) {
    months--;
    anchor = new Date(start);
    anchor.setMonth(start.getMonth() + months);
  }

  const diff = Math.max(0, now.getTime() - anchor.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("t-months").textContent = Math.max(0, months);
  document.getElementById("t-days").textContent = days;
  document.getElementById("t-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("t-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("t-secs").textContent = String(secs).padStart(2, "0");
}

updateUnlockCountdown();
updateTogetherCounter();
setInterval(updateUnlockCountdown, 1000);
setInterval(updateTogetherCounter, 1000);

// زرار إطفاء / إعادة إشعال شمع التورتة
const birthdayCake = document.getElementById("birthday-cake");
const blowBtn = document.getElementById("blow-btn");
let candlesOut = false;

blowBtn.addEventListener("click", () => {
  candlesOut = !candlesOut;
  birthdayCake.classList.toggle("extinguished", candlesOut);
  blowBtn.textContent = candlesOut ? "ولّع الشمع تاني ✨" : "اطفي الشمع 🕯️";
});

// الباسورد
const passwordInput = document.getElementById("password-input");
const pinWrap = document.getElementById("pin-wrap");
const pinBoxes = document.querySelectorAll(".pin-box");
const unlockBtn = document.getElementById("unlock-btn");
const errorMsg = document.getElementById("error-msg");

function syncPinBoxes() {
  const val = passwordInput.value.slice(0, 4);
  pinBoxes.forEach((box, idx) => {
    const ch = val[idx] || "";
    box.textContent = ch;
    box.classList.toggle("filled", Boolean(ch));
  });
}

pinWrap.addEventListener("click", () => passwordInput.focus());
passwordInput.addEventListener("input", () => {
  errorMsg.style.opacity = "0";
  syncPinBoxes();
});

function checkPassword() {
  if (passwordInput.value.trim() === CORRECT_PASSWORD) {
    lockScreen.classList.add("unlocked");
    setTimeout(() => {
      lockScreen.classList.add("hidden-screen");
      mainContent.classList.add("visible");
      if (!sparklesStarted) {
        startSparkles();
        sparklesStarted = true;
      }
    }, 600);
  } else {
    pinWrap.classList.add("shake");
    errorMsg.style.opacity = "1";
    setTimeout(() => pinWrap.classList.remove("shake"), 400);
  }
}

unlockBtn.addEventListener("click", checkPassword);
passwordInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") checkPassword();
});

// الظرف التفاعلي وظهور الكلام كلمة كلمة ثم إظهار باقي الموقع
const envelopeStage = document.getElementById("envelope-stage");
const parchmentLetter = document.getElementById("parchment-letter");
const typewriterText = document.getElementById("typewriter-text");
const envelopeHint = document.getElementById("envelope-hint");
const restOfSite = document.getElementById("rest-of-site");
const scrollHint = document.getElementById("scroll-hint");
let envelopeOpened = false;

function revealRestOfWebsite() {
  mainContent.classList.add("envelope-opened-mode");
  restOfSite.classList.add("revealed");
  scrollHint.classList.add("visible");
  requestAnimationFrame(() => {
    setTimeout(() => {
      restOfSite.classList.add("visible");
    }, 50);
  });
}

// الشاشة بتنزل مع الكلام، وبتقف لو المستخدم حرّك الصفحة بنفسه
let followTyping = true;
const stopFollowing = () => { followTyping = false; };
window.addEventListener("wheel", stopFollowing, { passive: true });
window.addEventListener("touchmove", stopFollowing, { passive: true });

// حركة انسيابية: كل فريم بننزل جزء صغير من المسافة المطلوبة
function glideWithTyping(totalWords) {
  let pos = window.scrollY;
  let last = performance.now();
  function step(now) {
    if (!followTyping) return;
    const dt = Math.min(now - last, 50);
    last = now;
    const word = typewriterText.lastElementChild;
    let diff = 0;
    if (word) {
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const target = Math.min(maxY, window.scrollY + word.getBoundingClientRect().bottom - window.innerHeight + 110);
      diff = target - pos;
      if (diff > 0) {
        pos += diff * (1 - Math.exp(-dt / 450));
        window.scrollTo(0, pos);
      }
    }
    if (typewriterText.childElementCount < totalWords || diff > 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function playWordByWord() {
  followTyping = true;
  const words = ENVELOPE_MESSAGE.split(" ");
  typewriterText.innerHTML = "";
  glideWithTyping(words.length);
  const delayPerWord = 155;
  words.forEach((word, index) => {
    setTimeout(() => {
      const span = document.createElement("span");
      span.className = "typewriter-word";
      span.textContent = word;
      typewriterText.appendChild(span);

      if (index === words.length - 1) {
        setTimeout(revealRestOfWebsite, 450);
      }
    }, index * delayPerWord);
  });
}

envelopeStage.addEventListener("click", () => {
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelopeStage.classList.add("opening");
  envelopeHint.textContent = "بتفتحلك الرسالة... ✨";

  setTimeout(() => {
    envelopeStage.classList.add("opened");
    parchmentLetter.classList.add("revealed");
    envelopeHint.textContent = "كل سنة وانت طيب يا أغلى همودي ❤️";
    playWordByWord();
  }, 550);
});

// مشغل الأغنية (n.mp3)
const vinylPlayer = document.getElementById("vinyl-player");
const vinylDisc = document.getElementById("vinyl-disc");
const playStatus = document.getElementById("play-status");
const musicHint = document.getElementById("music-hint");
const bgMusic = document.getElementById("bg-music");
let isPlaying = false;

vinylPlayer.addEventListener("click", () => {
  isPlaying = !isPlaying;
  if (isPlaying) {
    vinylDisc.classList.add("playing");
    playStatus.textContent = "❚❚";
    musicHint.textContent = "شغالة دلوقتي... 🎵";
    bgMusic.play().catch(() => {
      musicHint.textContent = "حط ملف n.mp3 جنب الصفحة لتشغيل الأغنية";
    });
  } else {
    vinylDisc.classList.remove("playing");
    playStatus.textContent = "▶";
    musicHint.textContent = "متوقفة مؤقتاً";
    bgMusic.pause();
  }
});

// صندوق الهدية
const giftBox = document.getElementById("gift-box");
const giftBoxArt = document.getElementById("gift-box-art");
const secretLetter = document.getElementById("secret-letter");
const tapHint = document.getElementById("tap-hint");

giftBox.addEventListener("click", () => {
  secretLetter.classList.add("revealed");
  giftBoxArt.classList.add("opened");
  tapHint.textContent = "اتفتحت ❤️";
  secretLetter.scrollIntoView({ behavior: "smooth", block: "center" });
});

// صفحة السؤال الأخير
const questionPage = document.getElementById("question-page");
document.getElementById("open-question-btn").addEventListener("click", () => {
  questionPage.classList.add("active");
});
document.getElementById("back-main-btn").addEventListener("click", () => {
  questionPage.classList.remove("active");
});

const noBtn = document.getElementById("no-btn");
const yesBtn = document.getElementById("yes-btn");
const choiceZone = document.getElementById("choice-zone");
const meterValue = document.getElementById("meter-value");
const meterFill = document.getElementById("meter-fill");
const questionLine = document.getElementById("question-line");
const finalPact = document.getElementById("final-pact");

let dodgeCount = 0;
const dodgeLines = [
  "محاولة حلوة يا همودي.. جرب الزرار الدهبي!",
  "الزرار ده مش مسموح بيه في عيد ميلادك!",
  "لسه مستنية إجابتك بـ أيوة يا أحمد!"
];

function dodgeNoButton(e) {
  if (e) e.preventDefault();
  dodgeCount++;

  questionLine.textContent = dodgeLines[Math.min(dodgeCount - 1, dodgeLines.length - 1)];

  const warmth = Math.min(25 + dodgeCount * 25, 100);
  meterValue.textContent = warmth + "%";
  meterFill.style.width = warmth + "%";

  yesBtn.style.transform = `scale(${1 + Math.min(dodgeCount * 0.05, 0.2)})`;

  noBtn.style.position = "fixed";
  const pad = 20;
  const maxX = Math.max(pad, window.innerWidth - noBtn.offsetWidth - pad);
  const maxY = Math.max(pad, window.innerHeight - noBtn.offsetHeight - pad);

  noBtn.style.left = Math.floor(Math.random() * (maxX - pad) + pad) + "px";
  noBtn.style.top = Math.floor(Math.random() * (maxY - pad) + pad) + "px";
}

noBtn.addEventListener("mouseenter", dodgeNoButton);
noBtn.addEventListener("click", dodgeNoButton);
noBtn.addEventListener("touchstart", dodgeNoButton, { passive: false });

yesBtn.addEventListener("click", () => {
  meterValue.textContent = "100%";
  meterFill.style.width = "100%";
  choiceZone.classList.add("hidden");
  noBtn.style.display = "none";
  finalPact.classList.remove("hidden");
  spawnHearts();
});

// مؤثرات الاحتفال
function startSparkles() {
  const icons = ["✦", "•", "✧", "♥"];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement("div");
    el.className = "sparkle";
    el.textContent = icons[i % icons.length];
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = (Math.random() * 5 + 6) + "s";
    el.style.animationDelay = (Math.random() * 5) + "s";
    el.style.fontSize = (Math.random() * 9 + 11) + "px";
    document.body.appendChild(el);
  }
}

function spawnHearts() {
  const icons = ["🤍", "✨", "💛", "❤️", "🎂"];
  for (let i = 0; i < 32; i++) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = icons[Math.floor(Math.random() * icons.length)];
    heart.style.left = Math.random() * 94 + "vw";
    heart.style.animationDuration = (2.4 + Math.random() * 2) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4800);
  }
}
