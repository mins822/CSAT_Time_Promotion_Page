/* ==========================================================================
   CSAT Time (수능타임) Interactive Web Engine
   - ClothLift Analog Clock Renderer (Hero, Lift Demo, and 11 Dex Dials)
   - Pointer-drag Clock Hand Scrubbing + Web Audio Exam Bell Synthesizer
   - Official 37 CSAT Bell Catalog & Tag Cloud
   - 28-Seat Stochastic Exam Hall Simulation (4x7 Classroom)
   - Bilingual Switcher (ko / en) & Scroll-driven Navbar
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------------
  // Authentic Data from Android Release (app/src/main/assets/csat_bells)
  // ------------------------------------------------------------------------
  const OFFICIAL_BELLS_37 = [
    { code: "001", time: "08:05", ko: "1교시 입실준비", en: "P1 Entry Prep", periodKo: "1교시", periodEn: "Period 1", featured: false },
    { code: "002", time: "08:10", ko: "1교시 입실완료", en: "P1 Entry Closed", periodKo: "1교시", periodEn: "Period 1", featured: false },
    { code: "003", time: "08:25", ko: "1교시 예비령", en: "P1 Preliminary Bell", periodKo: "1교시", periodEn: "Period 1", featured: false },
    { code: "004", time: "08:35", ko: "1교시 준비령", en: "P1 Preparation Bell", periodKo: "1교시", periodEn: "Period 1", featured: false },
    { code: "005", time: "08:40", ko: "1교시 국어 본령", en: "P1 Korean Start", periodKo: "1교시 · 국어", periodEn: "P1 · Korean", featured: true },
    { code: "006", time: "09:50", ko: "1교시 종료 10분전", en: "P1 10m Remaining", periodKo: "1교시", periodEn: "Period 1", featured: false },
    { code: "007", time: "10:00", ko: "1교시 종료령", en: "P1 End Bell", periodKo: "1교시", periodEn: "Period 1", featured: false },
    { code: "008", time: "10:15", ko: "2교시 입실", en: "P2 Entry", periodKo: "2교시", periodEn: "Period 2", featured: false },
    { code: "009", time: "10:20", ko: "2교시 예비령", en: "P2 Preliminary Bell", periodKo: "2교시", periodEn: "Period 2", featured: false },
    { code: "010", time: "10:25", ko: "2교시 준비령", en: "P2 Preparation Bell", periodKo: "2교시", periodEn: "Period 2", featured: false },
    { code: "011", time: "10:30", ko: "2교시 수학 본령", en: "P2 Math Start", periodKo: "2교시 · 수학", periodEn: "P2 · Math", featured: true },
    { code: "012", time: "12:00", ko: "2교시 종료 10분전", en: "P2 10m Remaining", periodKo: "2교시", periodEn: "Period 2", featured: false },
    { code: "013", time: "12:10", ko: "2교시 종료령", en: "P2 End Bell", periodKo: "2교시", periodEn: "Period 2", featured: false },
    { code: "014", time: "12:55", ko: "3교시 입실", en: "P3 Entry", periodKo: "3교시", periodEn: "Period 3", featured: false },
    { code: "015", time: "13:00", ko: "3교시 예비령", en: "P3 Preliminary Bell", periodKo: "3교시", periodEn: "Period 3", featured: false },
    { code: "016", time: "13:05", ko: "3교시 준비령", en: "P3 Preparation Bell", periodKo: "3교시", periodEn: "Period 3", featured: false },
    { code: "ENG", time: "13:10", ko: "3교시 영어 본령·듣기", en: "P3 English Listening", periodKo: "3교시 · 영어", periodEn: "P3 · English", featured: true },
    { code: "017", time: "14:10", ko: "3교시 종료 10분전", en: "P3 10m Remaining", periodKo: "3교시", periodEn: "Period 3", featured: false },
    { code: "018", time: "14:20", ko: "3교시 종료령", en: "P3 End Bell", periodKo: "3교시", periodEn: "Period 3", featured: false },
    { code: "019", time: "14:35", ko: "4교시 입실", en: "P4 Entry", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "020", time: "14:40", ko: "한국사 예비령", en: "History Preliminary", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "021", time: "14:45", ko: "한국사 준비령", en: "History Preparation", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "022", time: "14:50", ko: "4교시 한국사 본령", en: "P4 History Start", periodKo: "4교시 · 한국사", periodEn: "P4 · History", featured: true },
    { code: "023", time: "15:15", ko: "한국사 종료 5분전", en: "History 5m Left", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "024", time: "15:20", ko: "한국사 종료령", en: "History End Bell", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "025", time: "15:30", ko: "탐구 준비령", en: "Inquiry Prep Bell", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "026", time: "15:35", ko: "탐구 첫째 본령", en: "Inquiry 1 Start", periodKo: "4교시 · 탐구1", periodEn: "P4 · Inquiry 1", featured: true },
    { code: "027", time: "16:00", ko: "탐구1 종료 5분전", en: "Inquiry 1 5m Left", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "028", time: "16:05", ko: "탐구 첫째 종료령", en: "Inquiry 1 End", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "029", time: "16:07", ko: "탐구 둘째 본령", en: "Inquiry 2 Start", periodKo: "4교시 · 탐구2", periodEn: "P4 · Inquiry 2", featured: true },
    { code: "030", time: "16:32", ko: "탐구2 종료 5분전", en: "Inquiry 2 5m Left", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "031", time: "16:37", ko: "탐구 둘째 종료령", en: "Inquiry 2 End", periodKo: "4교시", periodEn: "Period 4", featured: false },
    { code: "032", time: "16:50", ko: "5교시 입실", en: "P5 Entry", periodKo: "5교시", periodEn: "Period 5", featured: false },
    { code: "033", time: "16:55", ko: "5교시 예비령", en: "P5 Preliminary Bell", periodKo: "5교시", periodEn: "Period 5", featured: false },
    { code: "034", time: "17:00", ko: "5교시 준비령", en: "P5 Preparation Bell", periodKo: "5교시", periodEn: "Period 5", featured: false },
    { code: "035", time: "17:05", ko: "5교시 제2외국어 본령", en: "P5 2nd Lang Start", periodKo: "5교시 · 외국어", periodEn: "P5 · 2nd Lang", featured: true },
    { code: "036", time: "17:35", ko: "5교시 종료 10분전", en: "P5 10m Remaining", periodKo: "5교시", periodEn: "Period 5", featured: false },
    { code: "037", time: "17:45", ko: "5교시 시험장종료", en: "Final Exam End", periodKo: "5교시 · 종료", periodEn: "P5 · Finish", featured: true }
  ];

  const DEX_CARD_CODES = ["001", "005", "007", "011", "013", "ENG", "022", "026", "029", "035", "037"];

  const CLOCK_PALETTES = {
    light: {
      face: "#EAE9E7",
      tickMajor: "#5A5A5A",
      tickMinor: "#A9A9A9",
      minuteHand: "#171717",
      secondHand: "#616161",
      hourStops: ["#B3308F", "#D9568A", "#F6AC5E"],
      glow: "rgba(255, 185, 164, 0.34)",
      shadow: "rgba(43, 29, 22, 0.24)"
    },
    dark: {
      face: "#1E1E21",
      tickMajor: "#D6D6D6",
      tickMinor: "#636363",
      minuteHand: "#F1F1F1",
      secondHand: "#8A8A8A",
      hourStops: ["#3A4BA8", "#583D96", "#1F856B"],
      glow: "rgba(88, 61, 150, 0.36)",
      shadow: "rgba(0, 0, 0, 0.45)"
    },
    sepia: {
      face: "#EFE6D4",
      tickMajor: "#5C4938",
      tickMinor: "#9C8873",
      minuteHand: "#2B1F16",
      secondHand: "#615447",
      hourStops: ["#B3308F", "#D9568A", "#F6AC5E"],
      glow: "rgba(244, 158, 74, 0.28)",
      shadow: "rgba(54, 41, 30, 0.24)"
    },
    lavender: {
      face: "#EDEAF8",
      tickMajor: "#4A3F73",
      tickMinor: "#9F96C5",
      minuteHand: "#1E1B4B",
      secondHand: "#6D28D9",
      hourStops: ["#8B5CF6", "#38BDF8", "#A78BFA"],
      glow: "rgba(139, 92, 246, 0.32)",
      shadow: "rgba(49, 46, 129, 0.24)"
    },
    mint: {
      face: "#E6F4F0",
      tickMajor: "#115E59",
      tickMinor: "#6BA89B",
      minuteHand: "#064E3B",
      secondHand: "#0D9488",
      hourStops: ["#10B981", "#06B6D4", "#34D399"],
      glow: "rgba(16, 185, 129, 0.28)",
      shadow: "rgba(6, 78, 59, 0.22)"
    },
    aurora: {
      face: "#1A1B2E",
      tickMajor: "#E0E7FF",
      tickMinor: "#6366F1",
      minuteHand: "#F8FAFC",
      secondHand: "#2DD4BF",
      hourStops: ["#818CF8", "#C084FC", "#2DD4BF"],
      glow: "rgba(45, 212, 191, 0.28)",
      shadow: "rgba(15, 23, 42, 0.5)"
    }
  };

  // ------------------------------------------------------------------------
  // State
  // ------------------------------------------------------------------------
  let currentLang = localStorage.getItem("csat_web_lang") || "ko";
  if (!window.CSAT_I18N[currentLang]) currentLang = "ko";

  let activeThemeKey = "light";
  let heroClockSec = 8 * 3600 + 35 * 60; // Original csat_announcement Start preset: 08:35 Korean preparation bell
  let isHeroDragging = false;
  let lastDragAngle = null;
  let liftPhase = "RISE";
  let liftAmount = 0.85;
  let audioCtx = null;

  // ------------------------------------------------------------------------
  // Helpers
  // ------------------------------------------------------------------------
  function parseTimeToSec(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return (h * 3600 + m * 60) % 86400;
  }

  function formatTime24(totalSec) {
    const wrapped = ((Math.floor(totalSec) % 86400) + 86400) % 86400;
    const h = Math.floor(wrapped / 3600);
    const m = Math.floor((wrapped % 3600) / 60);
    const s = wrapped % 60;
    return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
  }

  function getPeriodLabelForSec(sec, lang) {
    const m = Math.floor((((sec % 86400) + 86400) % 86400) / 60);
    if (m < 8 * 60 + 40) return lang === "en" ? "P1 Entry & Prep" : "1교시 입실 · 준비";
    if (m < 10 * 60) return lang === "en" ? "Period 1 · Korean (80m)" : "1교시 · 국어 영역";
    if (m < 10 * 60 + 30) return lang === "en" ? "Break · P2 Prep" : "쉬는 시간 · 2교시 준비";
    if (m < 12 * 60 + 10) return lang === "en" ? "Period 2 · Math (100m)" : "2교시 · 수학 영역";
    if (m < 13 * 60 + 10) return lang === "en" ? "Lunch · P3 Prep" : "점심시간 · 3교시 준비";
    if (m < 14 * 60 + 20) return lang === "en" ? "Period 3 · English (70m)" : "3교시 · 영어 영역";
    if (m < 14 * 60 + 50) return lang === "en" ? "Break · P4 Prep" : "쉬는 시간 · 4교시 준비";
    if (m < 15 * 60 + 20) return lang === "en" ? "Period 4 · History (30m)" : "4교시 · 한국사 영역";
    if (m < 16 * 60 + 37) return lang === "en" ? "Period 4 · Inquiry (60m)" : "4교시 · 탐구 영역";
    if (m < 17 * 60 + 5) return lang === "en" ? "Break · P5 Prep" : "쉬는 시간 · 5교시 준비";
    if (m <= 17 * 60 + 45) return lang === "en" ? "Period 5 · 2nd Lang (40m)" : "5교시 · 제2외국어";
    return lang === "en" ? "After Exam · Free Timer" : "시험 종료 · 자율 타종";
  }

  // Synthesize gentle multi-harmonic CSAT chime using Web Audio API
  function playBellChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6 gentle school chime
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.22);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.22 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.22 + 0.95);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.22);
        osc.stop(now + idx * 0.22 + 1.0);
      });
    } catch (_) {
      // Ignore audio errors if blocked by autoplay policy
    }
  }

  // ------------------------------------------------------------------------
  // ClothLift Analog Clock Canvas Renderer (1:1 geometry from CsatClockStage.kt)
  // ------------------------------------------------------------------------
  function drawClothLiftClock(ctx, cx, cy, R, timeSec, paletteKey, lift = 1.0, showDialFace = true) {
    const pal = CLOCK_PALETTES[paletteKey] || CLOCK_PALETTES.light;
    const u = R / 109;

    ctx.save();
    ctx.translate(cx, cy);

    // 1. Concentric ClothLift soft elevation shadows
    if (lift > 0.02) {
      const off = 14 * u * lift;
      const g1 = ctx.createRadialGradient(off, off, R * 0.3, off, off, R * 1.25);
      g1.addColorStop(0, pal.shadow);
      g1.addColorStop(0.65, pal.shadow);
      g1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(off, off, R * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Top-left cloth highlight
      const hlOff = -10 * u * lift;
      const g2 = ctx.createRadialGradient(hlOff, hlOff, R * 0.2, hlOff, hlOff, R * 1.15);
      g2.addColorStop(0, "rgba(255, 255, 255, 0.38)");
      g2.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(hlOff, hlOff, R * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Dial disc
    if (showDialFace) {
      ctx.fillStyle = pal.face;
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fill();

      // Diagonal surface sheen
      const sheen = ctx.createLinearGradient(-R * 0.85, -R * 0.85, R * 0.85, R * 0.85);
      sheen.addColorStop(0, "rgba(255,255,255,0.22)");
      sheen.addColorStop(0.5, "rgba(255,255,255,0)");
      sheen.addColorStop(1, "rgba(0,0,0,0.06)");
      ctx.fillStyle = sheen;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.96, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Inner warm radial glow
    const glowR = 70 * u * (0.85 + 0.2 * lift);
    const glowGrad = ctx.createRadialGradient(-4 * u, -22 * u, 0, -4 * u, -22 * u, glowR);
    glowGrad.addColorStop(0, pal.glow);
    glowGrad.addColorStop(1, "rgba(255, 185, 164, 0)");
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(-4 * u, -22 * u, glowR, 0, Math.PI * 2);
    ctx.fill();

    // 4. 12 Dial Ticks (4 cardinal major, 8 minor)
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI) / 6 - Math.PI / 2;
      const isMajor = i % 3 === 0;
      const rIn = (isMajor ? 85 : 90) * u;
      const rOut = 97 * u;
      ctx.strokeStyle = isMajor ? pal.tickMajor : pal.tickMinor;
      ctx.lineWidth = Math.max(1, (isMajor ? 1.8 : 1.0) * u);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * rIn, Math.sin(ang) * rIn);
      ctx.lineTo(Math.cos(ang) * rOut, Math.sin(ang) * rOut);
      ctx.stroke();
    }

    // Calculate hand angles
    const wrapped = ((timeSec % 43200) + 43200) % 43200;
    const hourDeg = (wrapped / 43200) * 360 - 90 + 7.5;
    const minDeg = ((wrapped % 3600) / 3600) * 360 - 90;
    const secDeg = ((wrapped % 60) / 60) * 360 - 90;

    // 5. Iconic Offset Capsule Hour Hand (x = 13..77, height = 25 -> r = 12.5)
    ctx.save();
    ctx.rotate((hourDeg * Math.PI) / 180);
    const hx = 13 * u;
    const hw = 64 * u;
    const hh = 25 * u;
    const hr = 12.5 * u;
    const hGrad = ctx.createLinearGradient(hx, -hr, hx + hw * 0.45, hr * 1.6);
    hGrad.addColorStop(0, pal.hourStops[0]);
    hGrad.addColorStop(0.55, pal.hourStops[1]);
    hGrad.addColorStop(1, pal.hourStops[2]);
    ctx.fillStyle = hGrad;
    ctx.beginPath();
    ctx.roundRect(hx, -hh / 2, hw, hh, hr);
    ctx.fill();
    ctx.restore();

    // 6. Minute Hand (len = 88)
    ctx.save();
    ctx.rotate((minDeg * Math.PI) / 180);
    ctx.strokeStyle = "rgba(0,0,0,0.16)";
    ctx.lineWidth = Math.max(1.5, 3.2 * u);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 1.8 * u);
    ctx.lineTo(88 * u, 1.8 * u);
    ctx.stroke();

    ctx.strokeStyle = pal.minuteHand;
    ctx.lineWidth = Math.max(1.4, 2.3 * u);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(88 * u, 0);
    ctx.stroke();
    ctx.restore();

    // 7. Second Hand (-18..92 + center cap)
    ctx.save();
    ctx.rotate((secDeg * Math.PI) / 180);
    ctx.strokeStyle = pal.secondHand;
    ctx.lineWidth = Math.max(1, 1.5 * u);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-18 * u, 0);
    ctx.lineTo(92 * u, 0);
    ctx.stroke();

    ctx.fillStyle = pal.secondHand;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(2, 3 * u), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  // ------------------------------------------------------------------------
  // 1. Scroll-driven Navbar
  // ------------------------------------------------------------------------
  const mainNav = document.getElementById("mainNav");
  function updateNavbarScroll() {
    if (!mainNav) return;
    const scrolled = window.scrollY > 80;
    mainNav.classList.toggle("nav--scrolled", scrolled);
  }
  window.addEventListener("scroll", updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  // ------------------------------------------------------------------------
  // 2. Hero clock: reproduce csat_announcement Start state
  const heroSection = document.querySelector(".hero");
  const heroStage = document.querySelector(".hero__stage");
  const heroClockComposition = document.getElementById("heroClockComposition");
  const heroClothCanvas = document.getElementById("heroClothCanvas");
  const heroClockTitle = document.getElementById("heroClockTitle");
  const heroClockTitleTrack = document.getElementById("heroClockTitleTrack");
  const heroClockTitleMain = document.getElementById("heroClockTitleMain");
  const heroClockTitleSuffix = document.getElementById("heroClockTitleSuffix");
  const heroClockTicks = document.getElementById("heroClockTicks");
  const heroClockHands = document.getElementById("heroClockHands");
  const heroClockFace = document.getElementById("heroClockFace");
  const heroHourHand = document.getElementById("heroHourHand");
  const heroMinuteHand = document.getElementById("heroMinuteHand");
  const heroSecondHand = document.getElementById("heroSecondHand");
  const START_CLOCK_SEC = 8 * 3600 + 35 * 60;
  const HERO_SUBJECT_LABELS = {
    ko: ["국어 영역", "수학 영역", "영어 영역", "한국사 영역", "탐구 제1선택", "탐구 제2선택", "제2외국어 / 한문"],
    en: ["Korean", "Mathematics", "English", "Korean History", "Inquiry (1st)", "Inquiry (2nd)", "2nd Foreign Lang."]
  };
  let heroSubjectIndex = 0;
  let heroSubjectTitleAnimation = null;
  let heroSubjectSuffixAnimation = null;
  let heroSubjectRotationStarted = false;
  let heroSubjectRotationTimer = null;
  const heroStartPerf = performance.now();
  let heroElapsedSec = 0;
  let heroClockOffsetSec = 0;
  let heroGeometry = { cx: 0, cy: 0, r: 160 };
  let heroClothLift = null;
  let heroCopyRevealStarted = false;
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion && heroSection) {
    heroSection.classList.add("is-copy-revealed");
    heroCopyRevealStarted = true;
  }

  function getHeroGeometry() {
    if (!heroSection || !heroStage || !heroClockComposition || !heroClockFace) return heroGeometry;

    const heroRect = heroSection.getBoundingClientRect();
    const stageRect = heroStage.getBoundingClientRect();
    const compositionStyle = getComputedStyle(heroClockComposition);
    const stageWidth = stageRect.width;
    const stageHeight = stageRect.height;

    const titleHeight = heroClockTitle
      ? heroClockTitle.getBoundingClientRect().height
      : 0;
    const compositionPadding =
      (parseFloat(compositionStyle.paddingTop) || 0) +
      (parseFloat(compositionStyle.paddingBottom) || 0);
    const compositionGap = parseFloat(compositionStyle.rowGap) ||
      parseFloat(compositionStyle.gap) || 24;
    const availableRadius = Math.max(
      56,
      (stageHeight - titleHeight - compositionPadding - compositionGap) * 0.5
    );
    const r = Math.min(stageWidth * 0.38, stageHeight * 0.32, availableRadius, 330);

    heroClockFace.style.width = (2 * r) + "px";
    heroClockFace.style.height = (2 * r) + "px";

    const faceRect = heroClockFace.getBoundingClientRect();
    const localCx = faceRect.left - stageRect.left + faceRect.width * 0.5;
    const localCy = faceRect.top - stageRect.top + faceRect.height * 0.5;

    return {
      cx: stageRect.left - heroRect.left + localCx,
      cy: stageRect.top - heroRect.top + localCy,
      r,
      R: r,
      localCx,
      localCy,
      stageWidth,
      stageHeight,
      compositionWidth: heroClockComposition.getBoundingClientRect().width,
      compositionHeight: heroClockComposition.getBoundingClientRect().height
    };
  }

  if (heroSection && heroStage && heroClothCanvas && window.ClothLift) {
    try {
      heroClothLift = new ClothLift(heroClothCanvas, { layout: () => getHeroGeometry() });
      if (!heroClothLift.isSupported) {
        heroSection.dataset.clothliftFallback = "true";
      } else {
        delete heroSection.dataset.clothliftFallback;
        heroClothLift.setLift(0, 1);
      }
    } catch (error) {
      console.error("ClothLift initialization failed:", error);
      heroSection.dataset.clothliftFallback = "true";
    }
  }

  function resizeHeroCanvas() {
    if (!heroSection || !heroStage || !heroClockComposition || !heroClockFace) return;
    heroGeometry = getHeroGeometry();
    if (heroClothLift) heroClothLift.resize();
    updateHeroClock();
  }

  function updateHeroClock() {
    const mins = ((heroClockSec / 60) % 720 + 720) % 720;
    const minInHour = mins % 60;
    const mAngleRad = minInHour * 6 * Math.PI / 180;
    const hx = 88 * Math.sin(mAngleRad);
    const hy = -88 * Math.cos(mAngleRad);
    if (heroMinuteHand) {
      heroMinuteHand.setAttribute("x2", hx.toFixed(2));
      heroMinuteHand.setAttribute("y2", hy.toFixed(2));
    }
    if (heroHourHand) {
      const hourDeg = (mins / 60) * 30 - 90 + 7.5;
      heroHourHand.setAttribute("transform", "rotate(" + hourDeg.toFixed(2) + ")");
    }
    if (heroSecondHand) {
      const sec = ((heroClockSec % 60) + 60) % 60;
      heroSecondHand.setAttribute("transform", "rotate(" + (sec * 6).toFixed(3) + ")");
    }
  }

  function getHeroSubjectTitleParts(index = heroSubjectIndex) {
    const isKorean = currentLang !== "en";
    if (isKorean && index >= 0 && index < 4) {
      const fullTitle = HERO_SUBJECT_LABELS.ko[index] || HERO_SUBJECT_LABELS.ko[0];
      return {
        main: fullTitle.replace(/ 영역$/, ""),
        suffix: "영역",
        fixedAreaSuffix: true
      };
    }
    const labels = currentLang === "en" ? HERO_SUBJECT_LABELS.en : HERO_SUBJECT_LABELS.ko;
    return {
      main: labels[index] || labels[0],
      suffix: "",
      fixedAreaSuffix: false
    };
  }

  function setHeroSubjectTitleParts(parts) {
    if (!heroClockTitleTrack || !heroClockTitleMain || !heroClockTitleSuffix) return;
    heroClockTitleMain.textContent = parts.main;
    heroClockTitleSuffix.textContent = parts.suffix;
    heroClockTitleTrack.classList.toggle("is-area-title", parts.fixedAreaSuffix);
  }

  function updateHeroSubjectTitle(animate = false) {
    if (!heroClockTitle || !heroClockTitleTrack || !heroClockTitleMain || !heroClockTitleSuffix) return;
    const nextParts = getHeroSubjectTitleParts();

    if (!animate || prefersReducedMotion || typeof Element.prototype.animate !== "function") {
      if (heroSubjectTitleAnimation) {
        heroSubjectTitleAnimation.cancel();
        heroSubjectTitleAnimation = null;
      }
      if (heroSubjectSuffixAnimation) {
        heroSubjectSuffixAnimation.cancel();
        heroSubjectSuffixAnimation = null;
      }
      setHeroSubjectTitleParts(nextParts);
      return;
    }

    const currentHasFixedSuffix = heroClockTitleSuffix.textContent === "영역";
    const animateMainOnly = currentLang !== "en" && currentHasFixedSuffix && nextParts.fixedAreaSuffix;
    const target = animateMainOnly ? heroClockTitleMain : heroClockTitleTrack;

    if (heroSubjectTitleAnimation) {
      heroSubjectTitleAnimation.cancel();
      heroSubjectTitleAnimation = null;
    }
    if (heroSubjectSuffixAnimation) {
      heroSubjectSuffixAnimation.cancel();
      heroSubjectSuffixAnimation = null;
    }

    const suffixStartX = animateMainOnly
      ? heroClockTitleSuffix.getBoundingClientRect().left
      : null;

    const exitAnimation = target.animate(
      [
        { transform: "translateY(0%)", opacity: 1 },
        { transform: "translateY(-115%)", opacity: 0 }
      ],
      { duration: 260, easing: "cubic-bezier(.55,0,1,.45)" }
    );
    heroSubjectTitleAnimation = exitAnimation;

    exitAnimation.onfinish = () => {
      if (heroSubjectTitleAnimation !== exitAnimation) return;
      setHeroSubjectTitleParts(nextParts);

      if (animateMainOnly && Number.isFinite(suffixStartX)) {
        const nextSuffixX = heroClockTitleSuffix.getBoundingClientRect().left;
        const horizontalDelta = suffixStartX - nextSuffixX;

        if (Math.abs(horizontalDelta) > 0.5) {
          const isMovingRight = horizontalDelta < 0;
          const overshoot = isMovingRight ? 2.5 : -2.5;
          const suffixShiftAnimation = heroClockTitleSuffix.animate(
            [
              { transform: `translate3d(${horizontalDelta.toFixed(2)}px, 0, 0)`, offset: 0 },
              { transform: `translate3d(${overshoot}px, 0, 0)`, offset: 0.86 },
              { transform: "translate3d(0, 0, 0)", offset: 1 }
            ],
            {
              duration: 760,
              easing: "cubic-bezier(.2,.78,.2,1)",
              fill: "both",
              composite: "replace"
            }
          );
          heroSubjectSuffixAnimation = suffixShiftAnimation;
          suffixShiftAnimation.onfinish = () => {
            if (heroSubjectSuffixAnimation === suffixShiftAnimation) {
              suffixShiftAnimation.cancel();
              heroSubjectSuffixAnimation = null;
            }
          };
        }
      }

      const enterAnimation = target.animate(
        [
          { transform: "translateY(115%)", opacity: 0 },
          { transform: "translateY(0%)", opacity: 1 }
        ],
        { duration: 340, easing: "cubic-bezier(0, .55, .45, 1)" }
      );
      heroSubjectTitleAnimation = enterAnimation;
      enterAnimation.onfinish = () => {
        if (heroSubjectTitleAnimation === enterAnimation) heroSubjectTitleAnimation = null;
      };
    };
  }

  setHeroSubjectTitleParts(getHeroSubjectTitleParts());

  function startHeroSubjectRotation() {
    if (heroSubjectRotationStarted || !heroClockTitle) return;
    heroSubjectRotationStarted = true;
    heroSubjectRotationTimer = window.setInterval(() => {
      heroSubjectIndex = (heroSubjectIndex + 1) % HERO_SUBJECT_LABELS.ko.length;
      updateHeroSubjectTitle(true);
    }, 3000);
  }

  function updateHeroStartAnimation(nowMs) {
    const t = Math.max(0, nowMs - heroStartPerf);
    const smooth = (v, duration) => {
      const x = Math.max(0, Math.min(1, v / duration));
      return x * x * (3 - 2 * x);
    };
    if (heroClockTicks) heroClockTicks.style.opacity = smooth(t - 1250, 400).toFixed(3);
    if (heroClockHands) heroClockHands.style.opacity = smooth(t - 1650, 400).toFixed(3);
    if (heroClockTitle) heroClockTitle.style.opacity = smooth(t - 2050, 400).toFixed(3);
    if (t >= 2500) startHeroSubjectRotation();
    if (heroSection && !heroCopyRevealStarted && t >= 2500) {
      heroCopyRevealStarted = true;
      heroSection.classList.add("is-copy-revealed");
    }
  }

  let heroLastPointerAngle = null;
  if (heroStage) {
    heroStage.addEventListener("pointerdown", (e) => {
      const g = heroGeometry;
      const rect = heroStage.getBoundingClientRect();
      const dx = e.clientX - rect.left - g.localCx;
      const dy = e.clientY - rect.top - g.localCy;
      if (Math.hypot(dx, dy) <= g.r * 1.18) {
        isHeroDragging = true;
        heroLastPointerAngle = Math.atan2(dy, dx);
        try { heroStage.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });
    heroStage.addEventListener("pointermove", (e) => {
      if (!isHeroDragging) return;
      const rect = heroStage.getBoundingClientRect();
      const next = Math.atan2(e.clientY - rect.top - heroGeometry.localCy,
        e.clientX - rect.left - heroGeometry.localCx);
      let delta = next - heroLastPointerAngle;
      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;
      heroLastPointerAngle = next;
      heroClockOffsetSec += delta / (Math.PI * 2) * 3600;
      heroClockSec = ((heroClockSec + delta / (Math.PI * 2) * 3600) % 86400 + 86400) % 86400;
      updateHeroClock();
    });
    const endHeroDrag = () => { isHeroDragging = false; heroLastPointerAngle = null; };
    heroStage.addEventListener("pointerup", endHeroDrag);
    heroStage.addEventListener("pointercancel", endHeroDrag);
  }

  // 3. How It Works: Lift Demo Canvas & Cue Sheet
  // ------------------------------------------------------------------------
  const liftCanvas = document.getElementById("liftDemoCanvas");
  const labStart = document.getElementById("labStart");
  const labRemain = document.getElementById("labRemain");
  const labEnd = document.getElementById("labEnd");
  const labStageLabel = document.getElementById("labStageLabel");
  const cueItems = document.querySelectorAll("#cueSheetList li");
  const phaseBtns = document.querySelectorAll(".phase-btn");
  const heroBellBtn = document.getElementById("heroBellBtn");

  const CUE_SAMPLES = {
    "001": { start: "08:05", end: "08:10", remain: "05:00", ko: "1교시 입실준비", en: "P1 Entry Prep" },
    "005": { start: "08:40", end: "10:00", remain: "80:00", ko: "1교시 국어", en: "P1 Korean" },
    "011": { start: "10:30", end: "12:10", remain: "100:00", ko: "2교시 수학", en: "P2 Math" },
    "ENG": { start: "13:10", end: "14:20", remain: "70:00", ko: "3교시 영어", en: "P3 English" },
    "022": { start: "14:50", end: "15:20", remain: "30:00", ko: "4교시 한국사", en: "P4 History" },
    "026": { start: "15:35", end: "16:05", remain: "30:00", ko: "탐구 1선택", en: "Inquiry 1" },
    "037": { start: "17:45", end: "17:45", remain: "00:00", ko: "시험장 종료", en: "Exam End" }
  };

  let activeCueCode = "005";

  function updateLabReadout() {
    const info = CUE_SAMPLES[activeCueCode] || CUE_SAMPLES["005"];
    if (labStart) labStart.textContent = info.start;
    if (labEnd) labEnd.textContent = info.end;
    if (labRemain) labRemain.textContent = info.remain;
    if (labStageLabel) labStageLabel.textContent = currentLang === "en" ? info.en : info.ko;
  }

  cueItems.forEach((li) => {
    li.addEventListener("click", () => {
      cueItems.forEach((n) => n.classList.remove("is-active"));
      li.classList.add("is-active");
      activeCueCode = li.getAttribute("data-code") || "005";
      const t = li.getAttribute("data-time");
      if (t) {
        heroClockSec = parseTimeToSec(t);
        heroClockOffsetSec = heroClockSec - ((START_CLOCK_SEC + heroElapsedSec) % 86400);
        updateHeroClock();
      }
      updateLabReadout();
      playBellChime();
    });
  });

  phaseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      phaseBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      liftPhase = btn.getAttribute("data-phase") || "RISE";
    });
  });

  if (heroBellBtn) {
    heroBellBtn.addEventListener("click", () => {
      liftPhase = "HOLD";
      phaseBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-phase") === "HOLD"));
      playBellChime();
    });
  }

  // ------------------------------------------------------------------------
  // 4. Bell Catalog (Dex Cards & 37 Bell Pill Cloud)
  // ------------------------------------------------------------------------
  const dexCardsGrid = document.getElementById("dexCardsGrid");
  const bellPillsCloud = document.getElementById("bellPillsCloud");
  const togglePillsBtn = document.getElementById("togglePillsBtn");
  const dexCanvases = [];

  function buildDexCards() {
    if (!dexCardsGrid) return;
    dexCardsGrid.innerHTML = "";
    dexCanvases.length = 0;

    DEX_CARD_CODES.forEach((code, index) => {
      const bell = OFFICIAL_BELLS_37.find((b) => b.code === code);
      if (!bell) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "snap dex-card";
      btn.setAttribute("data-bell-code", bell.code);

      const tape = document.createElement("span");
      tape.className = "tape";
      tape.setAttribute("aria-hidden", "true");

      const wrap = document.createElement("div");
      wrap.className = "dex-card__canvas-wrap";

      const cvs = document.createElement("canvas");
      cvs.className = "dex-card__canvas";
      cvs.width = 240;
      cvs.height = 240;
      wrap.appendChild(cvs);

      const meta = document.createElement("div");
      meta.className = "dex-card__meta";
      const noSpan = document.createElement("span");
      noSpan.textContent = `No.${String(index + 1).padStart(3, "0")} · ${bell.time}`;
      const periodSpan = document.createElement("span");
      periodSpan.textContent = currentLang === "en" ? bell.periodEn : bell.periodKo;
      meta.append(noSpan, periodSpan);

      const name = document.createElement("p");
      name.className = "dex-card__name";
      name.textContent = currentLang === "en" ? bell.en : bell.ko;

      btn.append(tape, wrap, meta, name);
      btn.addEventListener("click", () => {
        document.querySelectorAll(".dex-card.is-playing").forEach((c) => c.classList.remove("is-playing"));
        btn.classList.add("is-playing");
        heroClockSec = parseTimeToSec(bell.time);
        heroClockOffsetSec = heroClockSec - ((START_CLOCK_SEC + heroElapsedSec) % 86400);
        updateHeroClock();
        playBellChime();
      });

      dexCardsGrid.appendChild(btn);
      dexCanvases.push({ canvas: cvs, sec: parseTimeToSec(bell.time) });
    });

    // 12th empty custom bell card (matching cubu.page No.012 ?)
    const emptyCard = document.createElement("div");
    emptyCard.className = "snap dex-card dex-card--empty";
    emptyCard.innerHTML = `
      <div class="dex-card__q">?</div>
      <div>
        <div class="dex-card__meta"><span>No.038</span><span>Custom</span></div>
        <p class="dex-card__name">${window.CSAT_I18N[currentLang].empty_card_name}</p>
      </div>
    `;
    dexCardsGrid.appendChild(emptyCard);

    renderDexCanvases();
  }

  function renderDexCanvases() {
    dexCanvases.forEach(({ canvas, sec }) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawClothLiftClock(ctx, canvas.width / 2, canvas.height / 2, canvas.width * 0.39, sec, activeThemeKey, 0.85, true);
    });
  }

  function buildBellPills() {
    if (!bellPillsCloud) return;
    bellPillsCloud.innerHTML = "";
    OFFICIAL_BELLS_37.forEach((bell) => {
      const pill = document.createElement("span");
      pill.className = "type-pill" + (bell.featured ? " types__found" : "");
      const label = currentLang === "en" ? bell.en : bell.ko;
      pill.textContent = `${bell.time} ${label}`;
      bellPillsCloud.appendChild(pill);
    });
  }

  if (togglePillsBtn && bellPillsCloud) {
    togglePillsBtn.addEventListener("click", () => {
      const expanded = bellPillsCloud.classList.toggle("is-expanded");
      togglePillsBtn.setAttribute("aria-expanded", String(expanded));
      const dict = window.CSAT_I18N[currentLang];
      togglePillsBtn.textContent = expanded ? dict.pills_collapse : dict.pills_expand;
    });
  }

  // ------------------------------------------------------------------------
  // 5. 28-Seat Stochastic Exam Hall Simulation (4 cols x 7 rows)
  // ------------------------------------------------------------------------
  const examHallGrid = document.getElementById("examHallGrid");
  const simSeatReadout = document.getElementById("simSeatReadout");
  const simEventFeed = document.getElementById("simEventFeed");
  const simToggleBtn = document.getElementById("simToggleBtn");
  const simSubjectBtns = document.querySelectorAll(".sim-pill");

  let mySeatIndex = 1 * 7 + 3; // Default 2열 4행 (index 10 -> "2-4")
  let simRunning = true;
  let simSubject = "kor";

  function seatLabel(idx) {
    const col = Math.floor(idx / 7) + 1;
    const row = (idx % 7) + 1;
    return `${col}-${row}`;
  }

  function updateSeatReadout() {
    if (!simSeatReadout) return;
    simSeatReadout.textContent =
      currentLang === "en"
        ? `Seat ${seatLabel(mySeatIndex)} · 28 Students`
        : `내 자리 ${seatLabel(mySeatIndex)} · 28명`;
  }

  function buildExamHallGrid() {
    if (!examHallGrid) return;
    examHallGrid.innerHTML = "";
    // Visual grid is 4 columns across, 7 rows down -> render row-major (r=0..6, c=0..3)
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 4; c++) {
        const idx = c * 7 + r;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "desk-btn" + (idx === mySeatIndex ? " is-me" : "");
        btn.setAttribute("data-seat-idx", String(idx));
        btn.setAttribute("aria-label", `${c + 1}-${r + 1}`);
        btn.innerHTML = `<strong>${c + 1}-${r + 1}</strong><span class="desk-btn__tag">${idx === mySeatIndex ? "ME" : ""}</span>`;
        btn.addEventListener("click", () => {
          mySeatIndex = idx;
          document.querySelectorAll(".desk-btn").forEach((d) => {
            const dIdx = Number(d.getAttribute("data-seat-idx"));
            const isMe = dIdx === mySeatIndex;
            d.classList.toggle("is-me", isMe);
            const tag = d.querySelector(".desk-btn__tag");
            if (tag) tag.textContent = isMe ? "ME" : "";
          });
          updateSeatReadout();
        });
        examHallGrid.appendChild(btn);
      }
    }
    updateSeatReadout();
  }

  simSubjectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      simSubjectBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      simSubject = btn.getAttribute("data-subj") || "kor";
      if (simEventFeed) {
        simEventFeed.textContent =
          currentLang === "en"
            ? `Simulating ${simSubject.toUpperCase()} log-normal solve distribution across 28 seats`
            : `${btn.textContent} 로그정규 풀이 분포 기반 28석 시뮬레이션 전환`;
      }
    });
  });

  if (simToggleBtn) {
    simToggleBtn.addEventListener("click", () => {
      simRunning = !simRunning;
      const dict = window.CSAT_I18N[currentLang];
      simToggleBtn.textContent = simRunning ? dict.sim_pause : dict.sim_resume;
    });
  }

  setInterval(() => {
    if (!simRunning || !examHallGrid) return;
    const desks = examHallGrid.querySelectorAll(".desk-btn");
    if (!desks.length) return;

    // Trigger 1 or 2 stochastic seat events
    const count = Math.random() < 0.35 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * 28);
      if (idx === mySeatIndex) continue;
      const desk = Array.from(desks).find((d) => Number(d.getAttribute("data-seat-idx")) === idx);
      if (!desk) continue;

      const isTurn = Math.random() < (simSubject === "kor" ? 0.52 : 0.34);
      const cls = isTurn ? "pulse-turn" : "pulse-write";
      desk.classList.remove("pulse-turn", "pulse-write");
      desk.classList.add(cls);
      const tag = desk.querySelector(".desk-btn__tag");
      if (tag) {
        tag.textContent = isTurn
          ? (currentLang === "en" ? "Turn" : "넘김")
          : (currentLang === "en" ? "Write" : "필기");
      }

      if (simEventFeed && i === 0) {
        simEventFeed.textContent =
          currentLang === "en"
            ? `Seat ${seatLabel(idx)} · ${isTurn ? "Page turn" : "Pencil / OMR marking"}`
            : `${seatLabel(idx)} 좌석 · ${isTurn ? "시험지 넘김" : "연필 필기 · 마킹"}`;
      }

      setTimeout(() => {
        desk.classList.remove(cls);
        if (Number(desk.getAttribute("data-seat-idx")) !== mySeatIndex && tag) {
          tag.textContent = "";
        }
      }, 650);
    }
  }, 850);

  // ------------------------------------------------------------------------
  // 6. Theme & Ambient Preset Switching (.decor)
  // ------------------------------------------------------------------------
  const presetBtns = document.querySelectorAll(".decor__preset");
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      activeThemeKey = btn.getAttribute("data-theme-preset") || "light";
      renderDexCanvases();
    });
  });

  // ------------------------------------------------------------------------
  // 7. Bilingual Translation Engine
  // ------------------------------------------------------------------------
  const langSelect = document.getElementById("langSelect");
  const langPicker = document.getElementById("langPicker");
  const langTrigger = document.getElementById("langTrigger");
  const langCurrent = document.getElementById("langCurrent");
  const langMenu = document.getElementById("langMenu");
  const langOptions = langMenu ? Array.from(langMenu.querySelectorAll("[data-lang]")) : [];

  function closeLanguageMenu(restoreFocus = false) {
    if (!langPicker || !langTrigger || !langMenu) return;
    langPicker.classList.remove("is-open");
    langTrigger.setAttribute("aria-expanded", "false");
    langMenu.hidden = true;
    if (restoreFocus) langTrigger.focus();
  }

  function openLanguageMenu(focusLast = false) {
    if (!langPicker || !langTrigger || !langMenu) return;
    langPicker.classList.add("is-open");
    langTrigger.setAttribute("aria-expanded", "true");
    langMenu.hidden = false;
    const target = focusLast ? langOptions[langOptions.length - 1] : langOptions[0];
    target?.focus();
  }

  function syncLanguagePicker(lang) {
    if (!langCurrent || !langSelect) return;
    const selected = langOptions.find(option => option.dataset.lang === lang) ||
      langOptions.find(option => option.dataset.lang === langSelect.value);
    if (selected) langCurrent.textContent = selected.querySelector("span")?.textContent.trim() || selected.textContent.trim();
    langOptions.forEach(option => {
      const isSelected = option.dataset.lang === lang;
      option.classList.toggle("is-selected", isSelected);
      option.setAttribute("aria-selected", String(isSelected));
    });
  }

  if (langTrigger && langMenu && langPicker) {
    langTrigger.addEventListener("click", () => {
      if (langMenu.hidden) openLanguageMenu();
      else closeLanguageMenu();
    });

    langOptions.forEach(option => {
      option.addEventListener("click", () => {
        const nextLanguage = option.dataset.lang;
        if (langSelect && nextLanguage && langSelect.value !== nextLanguage) {
          langSelect.value = nextLanguage;
          langSelect.dispatchEvent(new Event("change", { bubbles: true }));
        }
        syncLanguagePicker(nextLanguage);
        closeLanguageMenu(true);
      });
    });

    document.addEventListener("pointerdown", event => {
      if (!langPicker.contains(event.target)) closeLanguageMenu();
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !langMenu.hidden) {
        event.preventDefault();
        closeLanguageMenu(true);
        return;
      }

      if ((event.key === "ArrowDown" || event.key === "ArrowUp") && document.activeElement === langTrigger) {
        event.preventDefault();
        openLanguageMenu(event.key === "ArrowUp");
        return;
      }

      if (!langMenu.hidden && langOptions.includes(document.activeElement)) {
        const currentIndex = langOptions.indexOf(document.activeElement);
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const direction = event.key === "ArrowDown" ? 1 : -1;
          langOptions[(currentIndex + direction + langOptions.length) % langOptions.length]?.focus();
        } else if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          langOptions[event.key === "Home" ? 0 : langOptions.length - 1]?.focus();
        }
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = window.CSAT_I18N[lang] ? lang : "ko";
    localStorage.setItem("csat_web_lang", currentLang);
    document.documentElement.lang = currentLang;

    const dict = window.CSAT_I18N[currentLang];
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    if (togglePillsBtn && bellPillsCloud) {
      const expanded = bellPillsCloud.classList.contains("is-expanded");
      togglePillsBtn.textContent = expanded ? dict.pills_collapse : dict.pills_expand;
    }
    if (simToggleBtn) {
      simToggleBtn.textContent = simRunning ? dict.sim_pause : dict.sim_resume;
    }

    // Re-localize cue sheet & catalog
    cueItems.forEach((li) => {
      const code = li.getAttribute("data-code");
      const bell = OFFICIAL_BELLS_37.find((b) => b.code === code);
      const strong = li.querySelector("strong");
      if (bell && strong) {
        strong.textContent = currentLang === "en" ? bell.en : bell.ko;
      }
    });

    buildDexCards();
    buildBellPills();
    syncLanguagePicker(currentLang);
    updateHeroSubjectTitle(false);
    updateHeroClock();
    updateLabReadout();
    updateSeatReadout();
  }

  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.addEventListener("change", (e) => {
      applyLanguage(e.target.value);
    });
    syncLanguagePicker(currentLang);
  }

  // ------------------------------------------------------------------------
  // 8. Main Animation Loop (Hero Clock + Lift Demo Canvas)
  // ------------------------------------------------------------------------
  let lastFrameMs = performance.now();

  function tick(nowMs) {
    const dt = Math.min(0.1, (nowMs - lastFrameMs) / 1000);
    lastFrameMs = nowMs;

    if (!isHeroDragging) {
      heroElapsedSec += dt;
      heroClockSec = (START_CLOCK_SEC + heroElapsedSec + heroClockOffsetSec) % 86400;
    }
    updateHeroClock();
    updateHeroStartAnimation(nowMs);

    // The hero ClothLift transitions independently; this loop only updates
    // the clock hands and the separate interactive demo below.
    const targetLift = liftPhase === "RISE" ? 0.65 + 0.3 * Math.sin(nowMs * 0.0025) : liftPhase === "HOLD" ? 1.0 : 0.12;
    liftAmount += (targetLift - liftAmount) * 0.1;

    // Render How-It-Works Lift Demo Canvas
    if (liftCanvas) {
      const ctx = liftCanvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, liftCanvas.width, liftCanvas.height);
        const selSec = parseTimeToSec((CUE_SAMPLES[activeCueCode] || CUE_SAMPLES["005"]).start) + (nowMs / 1000) % 60;
        drawClothLiftClock(ctx, liftCanvas.width / 2, liftCanvas.height / 2, 134, selSec, activeThemeKey, liftAmount, true);
      }
    }

    requestAnimationFrame(tick);
  }

  // Initialize
  window.addEventListener("resize", resizeHeroCanvas);
  if (heroStage && "ResizeObserver" in window) {
    const heroStageObserver = new ResizeObserver(resizeHeroCanvas);
    heroStageObserver.observe(heroStage);
  }
  resizeHeroCanvas();
  buildExamHallGrid();
  applyLanguage(currentLang);
  requestAnimationFrame(tick);
})();
