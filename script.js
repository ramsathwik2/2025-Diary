const PAGES = Array.from({ length: 15 }, (_, i) => `images/${i + 1}.png`);
let pageFlip;

function syncCoverOnlyMode() {
  const el = document.getElementById("flipbook");
  if (!el || !pageFlip) return;

  const isCover = pageFlip.getCurrentPageIndex() === 0;
  const isLandscape = pageFlip.getOrientation() === "landscape";

  el.classList.toggle("cover-only", isCover && isLandscape);
}

function initFlipbook() {
  const root = document.getElementById("flipbook");
  if (!root || !window.St?.PageFlip) return;

  pageFlip = new window.St.PageFlip(root, {
    width: 480,
    height: 640,
    size: "stretch",
    showCover: true,
    startPage: 0,
    flippingTime: 1000,
    minWidth: 320,
    maxWidth: 980,
    minHeight: 440,
    maxHeight: 680,
    mobileScrollSupport: false
  });

  function syncCoverOnly() {
  const el = document.getElementById("flipbook");
  if (!el || !pageFlip) return;

  const isCover = pageFlip.getCurrentPageIndex() === 0;
  const isLandscape = pageFlip.getOrientation() === "landscape";

  el.classList.toggle("cover-only", isCover && isLandscape);
}

pageFlip.on("init", syncCoverOnly);              // listen before loadFromImages [page:0]
pageFlip.on("flip", syncCoverOnly);              // page turned [page:0]
pageFlip.on("changeOrientation", syncCoverOnly); // portrait/landscape switch [page:0]


  // Bind only known events
  pageFlip.on("flip", syncCoverOnlyMode);              // documented event [web:190]
  pageFlip.on("changeOrientation", syncCoverOnlyMode); // documented event [web:190]


  const flipAudio = document.getElementById("flipSfx");
const sfxToggle = document.getElementById("sfxToggle");

let sfxEnabled = true;

function playFlip() {
  if (!sfxEnabled || !flipAudio) return;
  flipAudio.currentTime = 0;
  flipAudio.play().catch(() => {});
}

sfxToggle?.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  sfxToggle.textContent = sfxEnabled ? "Sound: ON" : "Sound: OFF";
});

/* Only plays when a page actually turns */
pageFlip.on("flip", playFlip);   // flip event fires on page turn [web:203]


  pageFlip.loadFromImages(PAGES);

  // Force cover and apply cover-only styling after render
  setTimeout(() => {
    try { pageFlip.turnToPage(0); } catch(e) {}
    syncCoverOnlyMode();
  }, 50);
}

document.addEventListener("DOMContentLoaded", () => {
  // Open prompt should work no matter what
  const intro = document.getElementById("intro");
  const openBtn = document.getElementById("openBtn");

  openBtn?.addEventListener("click", () => {
    intro?.classList.add("hidden");
    setTimeout(() => {
      try { pageFlip?.turnToPage(0); } catch(e) {}
      syncCoverOnlyMode();
    }, 50);
  });

  initFlipbook();
});

const bgm = document.getElementById("bgm");
const bgmToggle = document.getElementById("bgmToggle");
let bgmOn = true;

function startBgm() {
  if (!bgm || !bgmOn) return;
  bgm.volume = 0.25;
  bgm.play().catch(() => {});
}

bgmToggle?.addEventListener("click", () => {
  bgmOn = !bgmOn;
  bgmToggle.textContent = bgmOn ? "Music: ON" : "Music: OFF";
  if (!bgm) return;
  if (bgmOn) startBgm();
  else bgm.pause();
});

/* Call this inside your existing Open button click handler */
startBgm();

/* Optional: stop when tab is hidden */
document.addEventListener("visibilitychange", () => {
  if (!bgm) return;
  if (document.hidden) bgm.pause();
  else startBgm();
});

