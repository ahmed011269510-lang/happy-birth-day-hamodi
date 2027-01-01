// ===== 1. عداد تنازلي لموعد الخطوبة =====
const EVENT_DATE = new Date("2027-02-30T19:30:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function pad(n) {
  return String(n).padStart(2, "0");
}

function updateCountdown() {
  const diff = EVENT_DATE - Date.now();
  if (diff <= 0) {
    daysEl.textContent = hoursEl.textContent = minutesEl.textContent = secondsEl.textContent = "00";
    return;
  }
  daysEl.textContent = pad(Math.floor(diff / (1000 * 60 * 60 * 24)));
  hoursEl.textContent = pad(Math.floor((diff / (1000 * 60 * 60)) % 24));
  minutesEl.textContent = pad(Math.floor((diff / (1000 * 60)) % 60));
  secondsEl.textContent = pad(Math.floor((diff / 1000) % 60));
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===== 2. التحكم في الأغنية (y.mp3) =====
const audio = document.getElementById("bg-audio");
const audioToggle = document.getElementById("audio-toggle");
const audioLabel = document.getElementById("audio-label");

function syncAudioUI(isPlaying) {
  audioToggle.classList.toggle("is-playing", isPlaying);
  audioToggle.setAttribute("aria-pressed", String(isPlaying));
  audioLabel.textContent = isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى";
}

async function tryPlayAudio() {
  try {
    await audio.play();
    syncAudioUI(true);
    return true;
  } catch {
    syncAudioUI(false);
    return false;
  }
}

audioToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  if (audio.paused) {
    tryPlayAudio();
  } else {
    audio.pause();
    syncAudioUI(false);
  }
});

// ===== 3. حركة ظهور متناسقة مع السكرول =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
);

function observeReveals(container = document) {
  container.querySelectorAll(".reveal:not(.visible)").forEach((el) => observer.observe(el));
}

// ===== 4. شاشة «افتح الدعوة» =====
const envelopeGate = document.getElementById("envelope-gate");
const openInviteBtn = document.getElementById("open-invite-btn");

document.body.classList.add("gate-locked");

openInviteBtn.addEventListener("click", async () => {
  envelopeGate.classList.add("is-opened");
  document.body.classList.remove("gate-locked");
  await tryPlayAudio();

  document.querySelectorAll(".hero .reveal").forEach((el) => {
    requestAnimationFrame(() => el.classList.add("visible"));
  });
});

// ===== 5. فتح الجزء الثاني + التعامل مع صورة y.jpg =====
const openPartTwoBtn = document.getElementById("open-part-two");
const partTwo = document.getElementById("part-two");
const couplePhoto = document.getElementById("couple-photo");
const photoFrame = document.getElementById("photo-frame");

couplePhoto.addEventListener("error", () => {
  photoFrame.hidden = true;
});

openPartTwoBtn.addEventListener("click", () => {
  const isAlreadyOpen = !partTwo.hidden;
  if (isAlreadyOpen) {
    partTwo.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  partTwo.hidden = false;
  openPartTwoBtn.setAttribute("aria-expanded", "true");
  observeReveals(partTwo);

  requestAnimationFrame(() => {
    partTwo.scrollIntoView({ behavior: "smooth", block: "start" });
    partTwo.querySelectorAll(".details.reveal").forEach((el) => {
      el.classList.add("visible");
    });
  });
});

// ===== 6. نموذج تأكيد الحضور RSVP + رسالة التهنئة =====
const form = document.getElementById("rsvp-form");
const guestNameInput = document.getElementById("guest-name");
const guestWishInput = document.getElementById("guest-wish");
const nameError = document.getElementById("name-error");
const guestsCountField = document.getElementById("guests-count-field");
const guestsCountInput = document.getElementById("guests-count");
const decreaseBtn = document.getElementById("decrease-btn");
const increaseBtn = document.getElementById("increase-btn");
const attendanceRadios = document.querySelectorAll('input[name="attendance"]');

const confirmationBox = document.getElementById("confirmation");
const confirmTitle = document.getElementById("confirm-title");
const confirmMessage = document.getElementById("confirm-message");
const confirmWish = document.getElementById("confirm-wish");
const editBtn = document.getElementById("edit-btn");

function toggleGuestsField() {
  const selected = document.querySelector('input[name="attendance"]:checked').value;
  guestsCountField.style.display = selected === "نعم، سأحضر" ? "block" : "none";
}

attendanceRadios.forEach((radio) => radio.addEventListener("change", toggleGuestsField));

decreaseBtn.addEventListener("click", () => {
  const current = parseInt(guestsCountInput.value, 10) || 1;
  if (current > 1) guestsCountInput.value = current - 1;
});

increaseBtn.addEventListener("click", () => {
  const current = parseInt(guestsCountInput.value, 10) || 1;
  if (current < 10) guestsCountInput.value = current + 1;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = guestNameInput.value.trim();
  const wish = guestWishInput.value.trim();
  const attendance = document.querySelector('input[name="attendance"]:checked').value;
  const isAttending = attendance === "نعم، سأحضر";
  const count = isAttending ? parseInt(guestsCountInput.value, 10) : 0;

  if (name.length < 2) {
    nameError.textContent = "يرجى كتابة الاسم الكامل.";
    guestNameInput.focus();
    return;
  }
  nameError.textContent = "";

  const rsvpData = {
    name,
    attendance,
    guestsCount: count,
    wish,
    submittedAt: new Date().toISOString(),
  };

  localStorage.setItem("yazan_layan_rsvp", JSON.stringify(rsvpData));
  console.log("RSVP Data (ready for Google Sheets):", rsvpData);

  confirmTitle.textContent = `شكراً لك يا ${name}`;
  if (isAttending) {
    const peopleText = count === 1 ? "شخص واحد" : `${count} أفراد`;
    confirmMessage.textContent = `تم تسجيل حضورك (${peopleText}) بكل سرور. ننتظرك لمشاركتنا فرحتنا!`;
  } else {
    confirmMessage.textContent = "تم تسجيل اعتذارك، وسعداء بدعواتك الطيبة ليزن وليان.";
  }

  if (wish) {
    confirmWish.textContent = `«${wish}»`;
    confirmWish.hidden = false;
  } else {
    confirmWish.hidden = true;
  }

  form.hidden = true;
  confirmationBox.hidden = false;
});

editBtn.addEventListener("click", () => {
  confirmationBox.hidden = true;
  form.hidden = false;
});
