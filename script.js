const TOTAL_PHOTOS = 50;
const PHOTO_EXT = "jpeg";

const messages = [
  { html: "งงล่ะสิ ว่าอันนี้มันคืออะไร....." },
  { html: "อยากรู้มั้ยว่ามันคืออะไร....." },
  { html: "บอกรักเค้าก่อน", type: "loveChoice" },
  { html: "ถ้าอยากรู้จะบอกให้ก็ได้" },
  { html: "เอ๊ะ!!! หรือไม่บอกดีนะ" },
  { html: "อยากรู้จริงอ่ะเปล่า" },
  { html: "ถ้าอยากรู้จริงๆ หอมแก้มเค้า 1 ที (ชีวิตจริงนะ)" },
  { html: "อ่าๆ ยอมๆ เพราะรักนะเนี่ย จะบอกให้" },
  { html: "เริ่มเลย 1...." },
  { html: "2......" },
  { html: "3......." },
  { html: "เค้ารักอ้วนนะ รักมาก รักถึงมากที่สุด ❤️❤️" },
  { html: "ปีนี้ อะไรที่ทำให้อ้วนเสียใจ เสียความรู้สึก" },
  { html: 'เค้า<span class="msg-big">ขอโทษ</span>' },
  { html: "อยู่กับเค้าไปตลอดๆยาวๆนะคนอ้วน" },
  { html: "เค้ารักเธอที่สุดนะ ❤️❤️❤️" },
  { html: "เอ๊ะๆ ยังไม่จบ เค้ามีอะไรให้ดูด้วย" }
];

let msgIndex = 0;
let notLoveCount = 0;
let currentPhotoIndex = 0;
let fireworksRunning = false;
let fireworksTimer = null;
let particles = [];

const bgMusic = document.getElementById("bgMusic");
const toggleMusicBtn = document.getElementById("toggleMusicBtn");

const steps = {
  envelope: document.getElementById("step-envelope"),
  messages: document.getElementById("step-messages"),
  gallery: document.getElementById("step-gallery"),
  fireworks: document.getElementById("step-fireworks"),
  finale: document.getElementById("step-finale")
};

const openBtn = document.getElementById("openBtn");
const paperPopup = document.getElementById("paperPopup");
const envelopeCard = document.getElementById("envelopeCard");
const waveRing = document.getElementById("waveRing");

const msgContent = document.getElementById("msgContent");
const msgActions = document.getElementById("msgActions");

const galleryGrid = document.getElementById("galleryGrid");
const toFireworksBtn = document.getElementById("toFireworksBtn");

const fireworksCanvas = document.getElementById("fireworksCanvas");
const fireworksOverlay = document.getElementById("fireworksOverlay");
const launchFireworksBtn = document.getElementById("launchFireworksBtn");
const toFinaleBtn = document.getElementById("toFinaleBtn");
const replayBtn = document.getElementById("replayBtn");

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCount = document.getElementById("lbCount");
const lbClose = document.getElementById("lbClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");

function getPhotoPath(index) {
  return `assets/photos/${index + 1}.${PHOTO_EXT}`;
}

function showStep(key) {
  Object.values(steps).forEach((el) => el.classList.remove("active"));
  steps[key].classList.add("active");
}

function updateMusicBtn() {
  toggleMusicBtn.textContent = bgMusic.paused ? "เล่นเพลง" : "ปิดเพลง";
}

function renderMessage(customText = null) {
  const item = messages[msgIndex];
  msgContent.innerHTML = customText || item.html;
  msgActions.innerHTML = "";

  if (item.type === "loveChoice") {
    const loveBtn = document.createElement("button");
    loveBtn.className = "btn-primary";
    loveBtn.type = "button";
    loveBtn.textContent = "รัก";
    loveBtn.addEventListener("click", () => {
      notLoveCount = 0;
      msgIndex = 3;
      renderMessage();
    });

    const notLoveBtn = document.createElement("button");
    notLoveBtn.className = "btn-secondary";
    notLoveBtn.type = "button";
    notLoveBtn.textContent = "ไม่รัก";
    notLoveBtn.addEventListener("click", () => {
      notLoveCount += 1;
      if (notLoveCount % 5 === 0) {
        renderMessage(`เฮ้ย! นี่มัน ${notLoveCount} ครั้งแล้วนะ`);
      } else {
        renderMessage(`เชอะ!! ให้โอกาสใหม่ ครั้งที่ ${notLoveCount}`);
      }
    });

    msgActions.append(loveBtn, notLoveBtn);
  } else {
    const nextBtn = document.createElement("button");
    nextBtn.className = "btn-primary";
    nextBtn.type = "button";
    nextBtn.textContent = msgIndex === messages.length - 1 ? "ไปดูรูปภาพกัน" : "Next";
    nextBtn.addEventListener("click", () => {
      if (msgIndex < messages.length - 1) {
        msgIndex += 1;
        renderMessage();
      } else {
        showStep("gallery");
        bgMusic.volume = 0.45;
        bgMusic.play().then(updateMusicBtn).catch(updateMusicBtn);
      }
    });
    msgActions.append(nextBtn);
  }
}

// สร้างแกลเลอรี 50 รูป (1.jpeg - 50.jpeg)
function buildGallery() {
  galleryGrid.innerHTML = "";
  for (let i = 0; i < TOTAL_PHOTOS; i++) {
    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");
    img.src = getPhotoPath(i);
    img.alt = `รูปที่ ${i + 1}`;
    img.loading = "lazy";

    item.appendChild(img);
    item.addEventListener("click", () => openLightbox(i));
    galleryGrid.appendChild(item);
  }
}

function openLightbox(index) {
  currentPhotoIndex = index;
  updateLightbox();
  lightbox.classList.remove("hidden");
}

function updateLightbox() {
  lbImg.src = getPhotoPath(currentPhotoIndex);
  lbCount.textContent = `${currentPhotoIndex + 1} / ${TOTAL_PHOTOS}`;
}

lbClose.addEventListener("click", () => lightbox.classList.add("hidden"));
lbPrev.addEventListener("click", () => {
  currentPhotoIndex = (currentPhotoIndex - 1 + TOTAL_PHOTOS) % TOTAL_PHOTOS;
  updateLightbox();
});
lbNext.addEventListener("click", () => {
  currentPhotoIndex = (currentPhotoIndex + 1) % TOTAL_PHOTOS;
  updateLightbox();
});

// เอฟเฟกต์พลุเฉลิมฉลองแบบเต็มหน้าจอ
const ctx = fireworksCanvas.getContext("2d");

function resizeCanvas() {
  fireworksCanvas.width = window.innerWidth;
  fireworksCanvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createBurst(x, y) {
  const colors = ["#ffdf7e", "#ff6b81", "#ffffff", "#f3a683", "#d4a5ff", "#70a1ff", "#7bed9f"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const count = 68;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 2.4 + Math.random() * 5.8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.01 + Math.random() * 0.014,
      size: 2 + Math.random() * 2,
      color
    });
  }
}

function launchVolley() {
  const bursts = 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < bursts; i++) {
    const x = fireworksCanvas.width * (0.1 + Math.random() * 0.8);
    const y = fireworksCanvas.height * (0.1 + Math.random() * 0.65);
    createBurst(x, y);
  }
}

function animateFireworks() {
  if (!fireworksRunning) return;
  ctx.fillStyle = "rgba(9, 6, 13, 0.2)";
  ctx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

  particles = particles.filter((p) => p.alpha > 0);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04;
    p.alpha -= p.decay;

    ctx.globalAlpha = Math.max(p.alpha, 0);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}

function startFireworks() {
  if (fireworksRunning) return;
  fireworksRunning = true;
  resizeCanvas();

  fireworksOverlay.classList.add("hidden");
  toFinaleBtn.classList.remove("hidden");

  launchVolley();
  fireworksTimer = setInterval(launchVolley, 380);
  animateFireworks();
}

function stopFireworks() {
  fireworksRunning = false;
  clearInterval(fireworksTimer);
  particles = [];
  ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
}

// การทำงานของปุ่มต่างๆ
openBtn.addEventListener("click", () => {
  openBtn.disabled = true;
  envelopeCard.classList.add("opening");
  paperPopup.classList.add("pop");
  waveRing.classList.remove("burst");
  void waveRing.offsetWidth;
  waveRing.classList.add("burst");

  setTimeout(() => {
    msgIndex = 0;
    notLoveCount = 0;
    renderMessage();
    showStep("messages");
  }, 1200);
});

toggleMusicBtn.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play().then(updateMusicBtn).catch(updateMusicBtn);
  } else {
    bgMusic.pause();
    updateMusicBtn();
  }
});

toFireworksBtn.addEventListener("click", () => {
  showStep("fireworks");
});

launchFireworksBtn.addEventListener("click", () => {
  startFireworks();
});

toFinaleBtn.addEventListener("click", () => {
  stopFireworks();
  showStep("finale");
});

replayBtn.addEventListener("click", () => {
  stopFireworks();
  bgMusic.pause();
  bgMusic.currentTime = 0;
  updateMusicBtn();
  fireworksOverlay.classList.remove("hidden");
  toFinaleBtn.classList.add("hidden");
  openBtn.disabled = false;
  envelopeCard.classList.remove("opening");
  paperPopup.classList.remove("pop");
  notLoveCount = 0;
  showStep("envelope");
});

buildGallery();
