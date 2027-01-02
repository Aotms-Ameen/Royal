import { createShop, closeIntent, greeting, shortSpeech } from "./naari-shop.js";
import { getVerifiedFactoryPaints, LEGACY_MODEL_ID_MAP } from "../data/factory-colours/index.js";
import { createJarvisOrb } from "./orb.js";
import {
  createRecognizer,
  describeRecognitionError,
  getMicrophonePermission,
  isRecognitionSupported,
} from "./voice.js";

/**
 * Naari — floating voice assistant widget for the Royal Accessories storefront.
 *
 * - Launcher sits bottom-right above the existing WhatsApp / back-to-top controls.
 * - Voice: browser SpeechRecognition (en-IN / te-IN) + server-side Naari with text fallback.
 * - Brain: POST /api/v1/assistant/chat (server-side live product tools + optional Ollama).
 * - The DOM is created at runtime so the existing landing shell stays untouched.
 */

const SESSION_KEY = "royal_jarvis_session";
const LANG_KEY = "royal_jarvis_lang";
const CAR_SELECTION_KEY = "racex_selected_car_v1";
const CAR_COLORS_STORAGE_KEY = "racex_selected_car_colors_v1";
const ERROR_RESET_MS = 9000;
const AUTO_LISTEN_DELAY_MS = 420;

const JARVIS_CAR_MODELS = [
  { id: "baleno", brand: "Maruti Suzuki", name: "Baleno", defaultColorId: "nexa-blue" },
  { id: "swift", brand: "Maruti Suzuki", name: "Swift", defaultColorId: "sizzling-red-bluish-black-roof" },
  { id: "brezza", brand: "Maruti Suzuki", name: "Brezza", defaultColorId: "sizzling-red-bluish-black-roof" },
  { id: "dzire", brand: "Maruti Suzuki", name: "Dzire", defaultColorId: "alluring-blue" },
  { id: "grand-vitara", brand: "Maruti Suzuki", name: "Grand Vitara", defaultColorId: "nexa-blue" },
  { id: "ertiga", brand: "Maruti Suzuki", name: "Ertiga", defaultColorId: "prime-oxford-blue" },
  { id: "creta", brand: "Hyundai", name: "Creta", defaultColorId: "abyss-black" },
  { id: "venue", brand: "Hyundai", name: "Venue", defaultColorId: "mystic-sapphire" },
  { id: "innova-hycross", brand: "Toyota", name: "Innova HyCross", defaultColorId: "attitude-black-mica" },
  { id: "innova-crysta", brand: "Toyota", name: "Innova Crysta", defaultColorId: "attitude-black-mica" },
  { id: "xuv-7xo", brand: "Mahindra", name: "XUV 7XO", defaultColorId: "nebula-blue" },
  { id: "xuv-3xo", brand: "Mahindra", name: "XUV 3XO", defaultColorId: "galaxy-grey" },
  { id: "scorpio-n", brand: "Mahindra", name: "Scorpio N", defaultColorId: "stealth-black" },
  { id: "punch", brand: "Tata Motors", name: "Punch", defaultColorId: "cyantafic-blue" },
  { id: "nexon", brand: "Tata Motors", name: "Nexon", defaultColorId: "royal-blue" },
  { id: "sierra", brand: "Tata Motors", name: "Sierra", defaultColorId: "andaman-adventure-black-roof" },
].map((c) => {
  const colors = getVerifiedFactoryPaints(c.id);
  const def = colors.find((co) => co.id === c.defaultColorId) || colors[0];
  return {
    ...c,
    fullName: `${c.brand} ${c.name}`,
    colors,
    defaultColorId: def ? def.id : "",
  };
});

const WELCOME_CHIPS = {
  en: ["Car models", "Seat covers", "Headlights"],
  te: ["కార్ మోడల్స్", "సీట్ కవర్లు", "హెడ్ లైట్లు"],
};

const STATUS_LABELS = {
  idle: "Standby",
  listening: "Listening…",
  processing: "Thinking…",
  speaking: "Speaking…",
  error: "Needs attention",
};

const DEFAULT_CAPTIONS = {
  idle: "Tap the mic and ask about products, prices or stock — English or Telugu.",
  listening: "Listening… speak naturally.",
  processing: "Checking the live catalogue…",
  speaking: "Speaking… tap the orb or mic to interrupt.",
  error: "Something went wrong. Tap the mic to try again, or type below.",
};

const PANEL_HTML = /* html */ `
  <button type="button" id="jarvis-launcher" class="jarvis-launcher" aria-label="Open Naari AI assistant"
    aria-expanded="false" aria-controls="jarvis-panel" aria-pressed="false">
    <span class="jarvis-launcher-ring" aria-hidden="true"></span>
    <span class="jarvis-launcher-ring jarvis-launcher-ring--2" aria-hidden="true"></span>
    <span class="jarvis-launcher-core" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="4.2" fill="currentColor" />
        <circle cx="16" cy="16" r="9.2" stroke="currentColor" stroke-width="1.4" stroke-dasharray="10 5.6" opacity="0.9" />
        <circle cx="16" cy="16" r="13.2" stroke="currentColor" stroke-width="1" stroke-dasharray="3 6.2" opacity="0.55" />
        <path d="M16 1.8v3.4M16 26.8v3.4M1.8 16h3.4M26.8 16h3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      </svg>
    </span>
    <span class="jarvis-launcher-badge" aria-hidden="true"></span>
  </button>

  <section id="jarvis-panel" class="jarvis-panel" role="dialog" aria-modal="false" aria-label="Naari AI voice assistant" tabindex="-1" hidden>
    <header class="jarvis-head">
      <div class="jarvis-head-id">
        <span class="jarvis-status-dot" aria-hidden="true"></span>
        <div>
          <p class="jarvis-title">Naari <span class="jarvis-title-sub">AI VOICE ASSISTANT</span></p>
          <p class="jarvis-status-text" id="jarvis-status-text" role="status" aria-live="polite">Standby</p>
        </div>
      </div>
      <div class="jarvis-head-actions">
        <button type="button" id="jarvis-fullscreen" class="jarvis-icon-btn jarvis-fullscreen-btn" aria-label="Expand Naari to full screen" aria-pressed="false" title="Full screen">
          <svg class="jarvis-icon-expand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
          <svg class="jarvis-icon-compress" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" />
          </svg>
        </button>
        <button type="button" id="jarvis-minimize" class="jarvis-icon-btn" aria-label="Minimize Naari" title="Minimize">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <path d="M5 12h14" />
          </svg>
        </button>
        <button type="button" id="jarvis-close" class="jarvis-icon-btn" aria-label="Close Naari and end conversation" title="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </header>

    <div class="jarvis-carbar" id="jarvis-carbar">
      <button type="button" id="jarvis-car-toggle" class="jarvis-car-toggle" aria-expanded="false" aria-controls="jarvis-car-drawer">
        <span class="jarvis-car-dot" id="jarvis-car-dot" aria-hidden="true"></span>
        <span class="jarvis-car-summary">
          <span class="jarvis-car-summary-label">My Car</span>
          <span class="jarvis-car-summary-val" id="jarvis-car-summary-val">Select car & color</span>
        </span>
        <span class="jarvis-car-toggle-cta">Change <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></span>
      </button>
      <div class="jarvis-car-drawer" id="jarvis-car-drawer" hidden>
        <div class="jarvis-car-field">
          <label class="jarvis-car-label" for="jarvis-car-select">Select Car</label>
          <select id="jarvis-car-select" class="jarvis-car-select" aria-label="Select your car model"></select>
        </div>
        <div class="jarvis-car-field">
          <div class="jarvis-car-label-row">
            <span class="jarvis-car-label">Choose Car Color</span>
            <span class="jarvis-car-color-name" id="jarvis-car-color-name"></span>
          </div>
          <div class="jarvis-car-swatches" id="jarvis-car-swatches" role="radiogroup" aria-label="Choose car color"></div>
        </div>
        <div class="jarvis-car-drawer-foot">
          <span class="jarvis-car-sync-note">Synced live with 3D Showroom</span>
          <button type="button" id="jarvis-car-view" class="jarvis-car-view-btn">View car <svg class="ico" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg></button>
        </div>
      </div>
    </div>

    <div class="jarvis-stage">
      <button type="button" id="jarvis-orb-btn" class="jarvis-orb-btn" aria-label="Talk to Naari or interrupt speech">
        <canvas id="jarvis-orb-canvas" class="jarvis-orb-canvas" aria-hidden="true"></canvas>
      </button>
      <div class="jarvis-wave" id="jarvis-wave" aria-hidden="true"></div>
      <p class="jarvis-caption" id="jarvis-caption">Tap the mic and ask about products, prices or stock — English or Telugu.</p>
    </div>

    <div class="jarvis-toolbar">
      <div class="jarvis-toolbar-main">
        <button type="button" id="jarvis-mic-btn" class="jarvis-mic-btn" aria-label="Start listening" aria-pressed="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
          <span id="jarvis-mic-label">Tap to speak</span>
        </button>
      </div>
      <div class="jarvis-toolbar-sub">
        <button type="button" id="jarvis-mute-btn" class="jarvis-chip-btn" aria-label="Mute microphone" aria-pressed="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 3l18 18M9 9v3a3 3 0 0 0 4.5 2.6M15 10V6a3 3 0 0 0-5.7-1.3M5 11a7 7 0 0 0 11.5 5.4M12 18v3" />
          </svg>
          <span id="jarvis-mute-label">Mic</span>
        </button>
        <button type="button" id="jarvis-stop-btn" class="jarvis-chip-btn" aria-label="Stop listening and speaking">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
            <rect x="7" y="7" width="10" height="10" rx="1.5" />
          </svg>
          <span>Stop</span>
        </button>
        <div class="jarvis-lang" role="group" aria-label="Assistant language">
          <button type="button" class="jarvis-lang-btn" data-lang="auto" aria-pressed="true">Auto</button>
          <button type="button" class="jarvis-lang-btn" data-lang="en" aria-pressed="false">EN</button>
          <button type="button" class="jarvis-lang-btn" data-lang="te" aria-pressed="false">తెలుగు</button>
        </div>
      </div>
    </div>

    <div class="jarvis-transcript" id="jarvis-transcript" role="log" aria-live="polite" aria-relevant="additions text" aria-label="Conversation transcript"></div>

    <div class="jarvis-suggestions" id="jarvis-suggestions" aria-label="Suggested questions"></div>

    <form class="jarvis-input-row" id="jarvis-form" autocomplete="off">
      <input id="jarvis-input" class="jarvis-input" type="text" maxlength="500" placeholder="Type a question…"
        aria-label="Type a question for Naari" />
      <button type="submit" class="jarvis-send-btn" aria-label="Send question">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 12l16-8-6 16-2.6-6.4L4 12Z" />
        </svg>
      </button>
    </form>
  </section>
`;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored === "auto" || stored === "en" || stored === "te") return stored;
  } catch (error) {
    /* storage unavailable */
  }
  return "auto";
}

function storeLanguage(value) {
  try {
    window.localStorage.setItem(LANG_KEY, value);
  } catch (error) {
    /* storage unavailable */
  }
}

let memorySessionId = "";

function createSessionId() {
  try {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return `jarvis-${window.crypto.randomUUID().replace(/-/g, "")}`;
    }
  } catch (error) {
    /* fall through */
  }
  return `jarvis-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

function getSessionId() {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing && /^[A-Za-z0-9_-]{6,80}$/.test(existing)) return existing;
    const fresh = createSessionId();
    window.sessionStorage.setItem(SESSION_KEY, fresh);
    return fresh;
  } catch (error) {
    if (!memorySessionId) memorySessionId = createSessionId();
    return memorySessionId;
  }
}

function resetSessionId() {
  memorySessionId = "";
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch (error) {
    /* ignore */
  }
}

function friendlyRequestError(error) {
  const status = error && typeof error.status === "number" ? error.status : 0;
  const code = error && error.code ? error.code : "";
  const message = String((error && error.message) || "");
  if (status === 429) return "I'm getting a lot of questions right now — please try again in a moment.";
  if (status === 400) return message || "That question was a bit too long — keep it under 500 characters.";
  if (status === 408 || code === "REQUEST_TIMEOUT" || /timed out/i.test(message)) {
    return "That took too long. Please try again.";
  }
  if (!status || code === "NETWORK_ERROR" || /failed to fetch|network/i.test(message)) {
    return "I couldn't reach the assistant service. Check your connection and try again.";
  }
  return message || "I couldn't complete that request. Please try again.";
}

export function initJarvis() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__ROYAL_JARVIS__) return;
  if (!document.body || document.getElementById("jarvis-root")) return;
  window.__ROYAL_JARVIS__ = true;

  const root = document.createElement("div");
  root.id = "jarvis-root";
  root.className = "jarvis-root";
  root.dataset.state = "idle";
  root.dataset.open = "false";
  root.dataset.muted = "false";
  root.dataset.fullscreen = "false";
  root.innerHTML = PANEL_HTML;
  document.body.appendChild(root);

  const launcher = root.querySelector("#jarvis-launcher");
  const panelEl = root.querySelector("#jarvis-panel");
  const statusTextEl = root.querySelector("#jarvis-status-text");
  const captionEl = root.querySelector("#jarvis-caption");
  const orbBtn = root.querySelector("#jarvis-orb-btn");
  const orbCanvas = root.querySelector("#jarvis-orb-canvas");
  const waveEl = root.querySelector("#jarvis-wave");
  const micBtn = root.querySelector("#jarvis-mic-btn");
  const micLabelEl = root.querySelector("#jarvis-mic-label");
  const muteBtn = root.querySelector("#jarvis-mute-btn");
  const muteLabelEl = root.querySelector("#jarvis-mute-label");
  const stopBtn = root.querySelector("#jarvis-stop-btn");
  const fullscreenBtn = root.querySelector("#jarvis-fullscreen");
  const minimizeBtn = root.querySelector("#jarvis-minimize");
  const closeBtn = root.querySelector("#jarvis-close");
  const carToggleBtn = root.querySelector("#jarvis-car-toggle");
  const carDrawerEl = root.querySelector("#jarvis-car-drawer");
  const carDotEl = root.querySelector("#jarvis-car-dot");
  const carSummaryValEl = root.querySelector("#jarvis-car-summary-val");
  const carSelectEl = root.querySelector("#jarvis-car-select");
  const carColorNameEl = root.querySelector("#jarvis-car-color-name");
  const carSwatchesEl = root.querySelector("#jarvis-car-swatches");
  const carViewBtn = root.querySelector("#jarvis-car-view");
  const transcriptEl = root.querySelector("#jarvis-transcript");
  const suggestionsEl = root.querySelector("#jarvis-suggestions");
  const formEl = root.querySelector("#jarvis-form");
  const inputEl = root.querySelector("#jarvis-input");
  const langBtns = Array.from(root.querySelectorAll(".jarvis-lang-btn"));

  for (let i = 0; i < 24; i += 1) {
    const bar = document.createElement("i");
    const distance = Math.abs(i - 11.5) / 11.5;
    bar.style.setProperty("--w", (1 - distance * 0.72).toFixed(2));
    bar.style.setProperty("--i", String(i));
    waveEl.appendChild(bar);
  }

  const orb = createJarvisOrb(orbCanvas);

  let panelOpen = false;
  let fullscreen = false;
  let state = "idle";
  let muted = false;
  let voiceMode = false;
  let languageSetting = readStoredLanguage();
  let lastReplyLanguage = "en";
  let sessionId = getSessionId();
  let pendingVoiceNote = "";
  let errorTimer = 0;
  let autoListenTimer = 0;
  let levelRaf = 0;
  let syntheticStart = performance.now();
  let interimBoostUntil = 0;
  let interimEl = null;
  let welcomeEl = null;
  let hasConversation = false;

  let recognizer = null;
  let activeRecognitionLang = "en-IN";
  let teRecognitionFallback = false;
  let recognitionFallbackPending = false;

  /* ── car & color picker (synced live with 3D showroom) ───────────────── */

  let selectedCarId = JARVIS_CAR_MODELS[0].id;
  let savedCarColors = {};

  function getCarById(id) {
    const canonical = LEGACY_MODEL_ID_MAP[id] || id;
    return JARVIS_CAR_MODELS.find((c) => c.id === canonical) || JARVIS_CAR_MODELS[0];
  }

  function getSelectedPaintForCar(car) {
    if (!car || !car.colors.length) return null;
    const savedId = savedCarColors[car.id];
    return (
      car.colors.find((co) => co.id === savedId) ||
      car.colors.find((co) => co.id === car.defaultColorId) ||
      car.colors[0]
    );
  }

  function loadCarStateFromStorage() {
    try {
      const rawCar = window.localStorage.getItem(CAR_SELECTION_KEY);
      if (rawCar) {
        const canonical = LEGACY_MODEL_ID_MAP[rawCar] || rawCar;
        if (JARVIS_CAR_MODELS.some((c) => c.id === canonical)) selectedCarId = canonical;
      }
      const rawColors = window.localStorage.getItem(CAR_COLORS_STORAGE_KEY);
      if (rawColors) {
        const parsed = JSON.parse(rawColors);
        if (parsed && typeof parsed === "object") savedCarColors = parsed;
      }
    } catch (_) { /* ignore storage errors */ }
  }

  function paintSwatchBackground(paint) {
    if (!paint) return "#444";
    if (paint.paintType === "dual-tone" && paint.roofColour) {
      return `linear-gradient(135deg, ${paint.roofColour} 0 46%, ${paint.bodyColour} 46% 100%)`;
    }
    return paint.bodyColour || "#888";
  }

  function populateCarSelect() {
    if (!carSelectEl) return;
    carSelectEl.textContent = "";
    const byBrand = new Map();
    JARVIS_CAR_MODELS.forEach((car) => {
      if (!byBrand.has(car.brand)) byBrand.set(car.brand, []);
      byBrand.get(car.brand).push(car);
    });
    byBrand.forEach((cars, brand) => {
      const group = document.createElement("optgroup");
      group.label = brand;
      cars.forEach((car) => {
        const opt = document.createElement("option");
        opt.value = car.id;
        opt.textContent = `${car.brand} ${car.name}`;
        group.appendChild(opt);
      });
      carSelectEl.appendChild(group);
    });
  }

  function renderCarBar() {
    const car = getCarById(selectedCarId);
    const paint = getSelectedPaintForCar(car);
    if (carDotEl) carDotEl.style.background = paintSwatchBackground(paint);
    if (carSummaryValEl) {
      carSummaryValEl.textContent = paint ? `${car.name} · ${paint.officialName}` : car.fullName;
    }
    if (carSelectEl && carSelectEl.value !== car.id) carSelectEl.value = car.id;
    if (carColorNameEl) carColorNameEl.textContent = paint ? paint.officialName : "";
    if (!carSwatchesEl) return;

    carSwatchesEl.textContent = "";
    car.colors.forEach((co) => {
      const isSelected = Boolean(paint && co.id === paint.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `jarvis-car-swatch${isSelected ? " is-active" : ""}`;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isSelected));
      btn.setAttribute("aria-label", `${co.officialName}${co.paintType === "dual-tone" ? " (dual tone)" : ""}`);
      btn.title = co.officialName;
      btn.style.background = paintSwatchBackground(co);
      btn.addEventListener("click", () => {
        selectCarAndColor(car.id, co.id, { emit: true });
      });
      carSwatchesEl.appendChild(btn);
    });
  }

  function selectCarAndColor(carId, colorId, { emit = true } = {}) {
    const car = getCarById(carId);
    selectedCarId = car.id;
    let paint = null;
    if (colorId) {
      paint = car.colors.find((co) => co.id === colorId) || null;
    }
    if (!paint) paint = getSelectedPaintForCar(car);
    if (paint) savedCarColors[car.id] = paint.id;

    try {
      window.localStorage.setItem(CAR_SELECTION_KEY, car.id);
      window.localStorage.setItem(CAR_COLORS_STORAGE_KEY, JSON.stringify(savedCarColors));
    } catch (_) { /* ignore */ }

    renderCarBar();

    if (emit) {
      window.dispatchEvent(new CustomEvent("racex:car-config-changed", {
        detail: { carId: car.id, colorId: paint ? paint.id : "", source: "jarvis" },
      }));
    }
    return { car, paint };
  }

  function setCarDrawerOpen(open) {
    if (!carDrawerEl || !carToggleBtn) return;
    carDrawerEl.hidden = !open;
    carToggleBtn.setAttribute("aria-expanded", String(open));
  }

  function findCarInText(normText) {
    const aliases = [
      { id: "innova-hycross", terms: ["innova hycross", "innova high cross", "hycross", "high cross"] },
      { id: "innova-crysta", terms: ["innova crysta", "innova crystal", "crysta", "crystal"] },
      { id: "grand-vitara", terms: ["grand vitara", "vitara"] },
      { id: "xuv-7xo", terms: ["xuv 7xo", "xuv7xo", "xuv 700", "xuv700", "7xo", "700"] },
      { id: "xuv-3xo", terms: ["xuv 3xo", "xuv3xo", "xuv 300", "xuv300", "3xo", "300"] },
      { id: "scorpio-n", terms: ["scorpio n", "scorpion", "scorpio"] },
      { id: "baleno", terms: ["baleno", "boleno"] },
      { id: "swift", terms: ["swift"] },
      { id: "brezza", terms: ["brezza", "breeza", "breza"] },
      { id: "dzire", terms: ["dzire", "desire", "d zire"] },
      { id: "ertiga", terms: ["ertiga", "artiga"] },
      { id: "creta", terms: ["creta", "kreta"] },
      { id: "venue", terms: ["venue"] },
      { id: "punch", terms: ["punch"] },
      { id: "nexon", terms: ["nexon"] },
      { id: "sierra", terms: ["sierra"] },
    ];
    for (let i = 0; i < aliases.length; i += 1) {
      const entry = aliases[i];
      if (entry.terms.some((t) => new RegExp(`\\b${t.replace(/\s+/g, "\\s+")}\\b`, "i").test(normText))) {
        return getCarById(entry.id);
      }
    }
    // Generic "innova" — pick Crysta for bronze, otherwise HyCross
    if (/\binnova\b/i.test(normText)) {
      return /\b(bronze|avant|garde)\b/i.test(normText)
        ? getCarById("innova-crysta")
        : getCarById("innova-hycross");
    }
    return null;
  }

  function findPaintInText(car, normText) {
    if (!car || !car.colors.length) return null;
    // 1. Exact official name match (longest first so dual-tone beats single-tone)
    const sorted = [...car.colors].sort((a, b) => b.officialName.length - a.officialName.length);
    for (let i = 0; i < sorted.length; i += 1) {
      const co = sorted[i];
      const nameNorm = co.officialName.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      if (nameNorm && normText.includes(nameNorm)) return co;
    }

    const wantsDual = /\b(dual|two tone|2 tone|black roof|white roof|grey roof|gray roof|galvano roof)\b/i.test(normText);
    const wantsMatte = /\bmatte\b/i.test(normText);

    const pickByPreference = (matches) => {
      if (!matches.length) return null;
      if (wantsMatte) {
        const m = matches.find((co) => co.finish === "matte" || co.officialName.toLowerCase().includes("matte"));
        if (m) return m;
      }
      if (wantsDual) {
        const d = matches.find((co) => {
          if (co.paintType !== "dual-tone") return false;
          if (/\bwhite roof\b/i.test(normText)) return co.officialName.toLowerCase().includes("white roof");
          if (/\bgrey roof\b|\bgray roof\b|\bgalvano roof\b/i.test(normText)) return co.officialName.toLowerCase().includes("grey roof");
          if (/\bblack roof\b/i.test(normText)) return co.officialName.toLowerCase().includes("black roof");
          return true;
        });
        if (d) return d;
      }
      return matches.find((co) => co.paintType === "single-tone" && co.finish !== "matte")
        || matches.find((co) => co.paintType === "single-tone")
        || matches[0];
    };

    // 2. Distinctive official paint word match (e.g. "daytona", "ruby", "bengal", "andaman", "citrine", "caramel", "emerald", "munnar", "nexa", "abyss", "stealth", "mystic", "sapphire", "coorg")
    const stopWords = new Set(["with", "roof", "metallic", "pearl", "mica", "glass", "flake", "black", "white", "grey", "gray", "blue", "red", "silver", "brown", "beige", "yellow", "green", "orange", "prime", "dual", "tone", "single"]);
    const tokenMatches = [];
    sorted.forEach((co) => {
      const tokens = co.officialName.toLowerCase().replace(/[^a-z0-9]+/g, " ").split(" ").filter((t) => t.length >= 4 && !stopWords.has(t));
      const hitCount = tokens.filter((t) => new RegExp(`\\b${t}\\b`, "i").test(normText)).length;
      if (hitCount > 0) tokenMatches.push({ co, hitCount });
    });
    if (tokenMatches.length) {
      tokenMatches.sort((a, b) => b.hitCount - a.hitCount);
      const topScore = tokenMatches[0].hitCount;
      const top = tokenMatches.filter((x) => x.hitCount === topScore).map((x) => x.co);
      return pickByPreference(top);
    }

    // 3. Spoken color family + Indian-market synonyms across all 16 models
    const familyRules = [
      { words: ["red", "maroon", "crimson", "rouge", "ruby", "auburn"], keys: ["red", "rouge", "ruby", "auburn"] },
      { words: ["grey", "gray", "ash", "graphite", "matte grey", "matte gray"], keys: ["grey", "coorg"] },
      { words: ["silver", "chrome"], keys: ["silver", "coorg"] },
      { words: ["white", "ivory"], keys: ["white"] },
      { words: ["black", "dark"], keys: ["black", "ageha"] },
      { words: ["blue", "navy", "cyan", "sapphire", "azure"], keys: ["blue", "sapphire", "starry night", "oceanic", "cyantafic"] },
      { words: ["green", "emerald", "teal", "forest", "olive", "khaki", "mist"], keys: ["green", "emerald", "teal", "forest", "khaki", "munnar mist"] },
      { words: ["yellow", "mustard", "gold", "golden"], keys: ["yellow", "andaman", "citrine"] },
      { words: ["orange"], keys: ["orange"] },
      { words: ["brown", "bronze", "chocolate", "copper"], keys: ["brown", "bronze", "caramel", "nutmeg", "chestnut", "dignity"] },
      { words: ["beige", "sand", "desert", "cream", "champagne"], keys: ["beige", "desert", "caramel", "lustrous"] },
      { words: ["caramel", "tan"], keys: ["caramel", "beige", "brown"] },
      { words: ["matte"], keys: ["matte"] },
    ];
    for (let i = 0; i < familyRules.length; i += 1) {
      const rule = familyRules[i];
      if (!rule.words.some((w) => new RegExp(`\\b${w.replace(/\s+/g, "\\s+")}\\b`, "i").test(normText))) continue;
      const matches = car.colors.filter((co) => {
        const lower = co.officialName.toLowerCase();
        return rule.keys.some((k) => lower.includes(k));
      });
      if (matches.length) return pickByPreference(matches);
    }

    // 4. Dual-tone only request when no body color named
    if (wantsDual) {
      const duals = car.colors.filter((co) => co.paintType === "dual-tone");
      if (duals.length) return duals[0];
    }
    return null;
  }

  function redirectToShowroomCar(carId, colorId) {
    const { car, paint } = selectCarAndColor(carId, colorId, { emit: true });
    const emitSync = () => {
      window.dispatchEvent(new CustomEvent("racex:car-config-changed", {
        detail: { carId: car.id, colorId: paint ? paint.id : "", source: "jarvis" },
      }));
    };
    const scrollAndSync = () => {
      const el = document.getElementById("section-dismantle");
      if (!el) return false;
      emitSync();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    };

    if (scrollAndSync()) {
      // Re-emit once after layout settles in case the showroom was mounting.
      window.setTimeout(emitSync, 250);
    } else {
      window.location.hash = "#/";
      let attempts = 0;
      const poll = () => {
        attempts += 1;
        if (scrollAndSync()) {
          window.setTimeout(emitSync, 250);
          return;
        }
        if (attempts < 24) window.setTimeout(poll, 150);
      };
      window.setTimeout(poll, 120);
    }

    // Minimize the Naari panel so the user sees the car unobstructed while audio finishes.
    minimizePanel({ keepAudio: true });
  }

  function tryHandleCarVoiceCommand(rawText) {
    const text = String(rawText || "").trim();
    if (!text) return null;
    const norm = text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (!norm) return null;

    // Never hijack product, price, stock, store, or shopping queries.
    if (/\b(price|cost|stock|available|how much|under|cheapest|expensive|seat cover|mat|mats|horn|light|bulb|headlight|projector|film|speaker|woofer|tweeter|crossover|dash cam|android|frame|steering|buy|cart|order|product|accessory|accessories|warranty|store|address|time|timing|open|close|contact|phone|whatsapp|booking|appointment)\b/.test(norm)) {
      return null;
    }

    const wordsCount = norm.split(" ").filter(Boolean).length;
    const hasActionVerb = /\b(select|choose|pick|switch|change|set|make|update|show|open|view|apply|go to|take me to|redirect|display)\b/.test(norm);
    const mentionsColorWord = /\b(color|colour|paint|shade)\b/.test(norm);

    const matchedCar = findCarInText(norm);
    const targetCar = matchedCar || getCarById(selectedCarId);
    const matchedPaint = findPaintInText(targetCar, norm);

    // Direct natural phrase support: e.g. "grey punch", "punch grey", "red brezza", "black creta", "nexon royal blue", "yellow sierra"
    const directCarAndColor = Boolean(matchedCar && matchedPaint && (hasActionVerb || wordsCount <= 8));
    const directCarOnly = Boolean(matchedCar && !matchedPaint && (hasActionVerb || /^my car is\b/.test(norm) || wordsCount <= 4));
    const explicitColorOnly = Boolean(!matchedCar && matchedPaint && (hasActionVerb || mentionsColorWord));
    const emptyColorPicker = Boolean(!matchedCar && !matchedPaint && mentionsColorWord && hasActionVerb);

    if (!directCarAndColor && !directCarOnly && !explicitColorOnly && !emptyColorPicker) return null;

    if (matchedCar && matchedPaint) {
      const { car, paint } = selectCarAndColor(matchedCar.id, matchedPaint.id, { emit: true });
      return {
        car,
        paint,
        redirect: true,
        reply: `Showing ${car.fullName} in ${paint.officialName}!`,
        language: "en",
        suggestions: ["Change car color", "What products are available?"],
      };
    }
    if (matchedCar && !mentionsColorWord) {
      const { car, paint } = selectCarAndColor(matchedCar.id, null, { emit: true });
      return {
        car,
        paint,
        redirect: true,
        reply: `Showing ${car.fullName}${paint ? ` in ${paint.officialName}` : ""}!`,
        language: "en",
        suggestions: ["Change color to white", "Change color to black", "Change color to red"],
      };
    }
    if (matchedPaint) {
      const { car, paint } = selectCarAndColor(targetCar.id, matchedPaint.id, { emit: true });
      return {
        car,
        paint,
        redirect: true,
        reply: `Showing your ${car.fullName} in ${paint.officialName}!`,
        language: "en",
        suggestions: ["Change car color", "What products are available?"],
      };
    }
    if (emptyColorPicker) {
      setCarDrawerOpen(true);
      const list = targetCar.colors.map((c) => c.officialName).slice(0, 6).join(", ");
      return {
        car: targetCar,
        paint: null,
        redirect: false,
        reply: `I opened the color picker for your ${targetCar.fullName}. Available factory colors include ${list}. Tap any swatch above to apply it.`,
        language: "en",
        suggestions: [],
      };
    }
    return null;
  }

  /* ── voice state helpers ─────────────────────────────────────────────── */

  function pickLocal(en, te) {
    return languageSetting === "te" ? te : en;
  }

  function defaultCaption(next, caption) {
    if (caption) return caption;
    if (next === "idle" && languageSetting === "te") {
      return "మాట్లాడటానికి మైక్ నొక్కండి — ప్రొడక్ట్స్, ధరలు, స్టాక్ అడగవచ్చు.";
    }
    return DEFAULT_CAPTIONS[next] || DEFAULT_CAPTIONS.idle;
  }

  function setState(next, caption) {
    window.clearTimeout(errorTimer);
    state = next;
    root.dataset.state = next;
    syntheticStart = performance.now();
    if (statusTextEl) statusTextEl.textContent = STATUS_LABELS[next] || "Standby";
    if (captionEl) captionEl.textContent = defaultCaption(next, caption);
    orb.setState(next);

    const listening = next === "listening";
    micBtn.classList.toggle("is-active", listening);
    micBtn.setAttribute("aria-pressed", String(listening));
    micBtn.setAttribute("aria-label", listening ? "Stop listening" : next === "speaking" ? "Interrupt and speak" : "Start listening");
    micLabelEl.textContent = listening ? "Stop listening" : next === "speaking" ? "Interrupt & speak" : "Tap to speak";

    launcher.setAttribute("aria-pressed", String(panelOpen && (listening || next === "speaking")));
    launcher.setAttribute("aria-label", panelOpen
      ? listening
        ? "Stop Naari listening"
        : next === "speaking"
          ? "Interrupt Naari and speak"
          : "Talk to Naari"
      : "Open Naari AI assistant");

    if (next === "error") {
      errorTimer = window.setTimeout(() => {
        if (state === "error") setState("idle");
      }, ERROR_RESET_MS);
    }
  }

  let realMicLevel = 0;
  let mediaStream = null;
  let mediaRecorder = null;
  let audioChunks = [];
  let audioCtx = null;
  let vadRaf = 0;
  let recordingActive = false;
  let recordingCancelFlag = false;
  let recordingMaxTimer = 0;
  let speechDetected = false;
  let lastVoiceAt = 0;

  function canUseMediaRecorder() {
    return Boolean(
      typeof navigator !== "undefined" &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === "function" &&
      typeof window.MediaRecorder === "function"
    );
  }

  function pickRecorderMimeType() {
    const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];
    if (typeof window.MediaRecorder !== "function" || typeof window.MediaRecorder.isTypeSupported !== "function") {
      return "";
    }
    return candidates.find((type) => window.MediaRecorder.isTypeSupported(type)) || "";
  }

  function cleanupAudioCapture() {
    window.clearTimeout(recordingMaxTimer);
    recordingMaxTimer = 0;
    if (vadRaf) cancelAnimationFrame(vadRaf);
    vadRaf = 0;
    recordingActive = false;
    realMicLevel = 0;
    if (audioCtx) {
      try { audioCtx.close(); } catch (_) { /* ignore */ }
      audioCtx = null;
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => {
        try { t.stop(); } catch (_) { /* ignore */ }
      });
      mediaStream = null;
    }
    mediaRecorder = null;
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = String(reader.result || "");
        const idx = result.indexOf(",");
        resolve(idx >= 0 ? result.slice(idx + 1) : result);
      };
      reader.onerror = () => reject(new Error("Failed to read recorded audio."));
      reader.readAsDataURL(blob);
    });
  }

  async function callAssistantVoice(audioBase64, mimeType) {
    const payload = { audioBase64, mimeType, sessionId, language: languageSetting };
    const env = window.__ROYAL_ENV__ || {};
    const bases = Array.from(new Set([env.apiBaseUrl || "/api/v1", ...(/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname) ? [env.apiFallbackBaseUrl || "http://localhost:4000/api/v1"] : [])]));
    let lastError = null;
    for (let i = 0; i < bases.length; i += 1) {
      const base = bases[i];
      try {
        const res = await fetch(`${base}/assistant/voice`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          credentials: "include",
        });
        const data = await res.json().catch(() => null);
        if (!res.ok) {
          const apiError = data && data.error ? data.error : {};
          const err = new Error(apiError.message || `Voice request failed (${res.status}).`);
          err.status = res.status;
          throw err;
        }
        return data;
      } catch (error) {
        lastError = error;
        const retryable = error && (error.name === "TypeError" || error.status === 404 || error.status >= 500);
        if (i < bases.length - 1 && retryable) continue;
        throw error;
      }
    }
    throw lastError || new Error("Voice service is unreachable.");
  }

  async function handleRecordedBlob(blob, mimeType) {
    if (!panelOpen || !blob || blob.size < 300) {
      setState("idle", "I didn't hear anything. Tap the mic and try again.");
      return;
    }
    hideWelcome();
    hasConversation = true;
    suggestionsEl.textContent = "";
    setState("processing", "Listening & thinking…");
    const typing = appendTyping();
    const version = ++requestVersion;
    try {
      const audioBase64 = await blobToBase64(blob);
      const data = await callAssistantVoice(audioBase64, mimeType || "audio/webm");
      typing.remove();
      if (version !== requestVersion || !panelOpen) return;
      if (!data) throw new Error("Empty voice response.");
      let carCmd = null;
      if (data.transcript) {
        appendUserMessage(data.transcript);
        if (localReply(data.transcript, data.language)) return;
        carCmd = tryHandleCarVoiceCommand(data.transcript);
        if (carCmd) {
          data.reply = carCmd.reply;
          data.language = "en";
          data.products = [];
          data.suggestions = carCmd.suggestions;
        }
      }
      appendAssistantMessage(data);
      renderSuggestions(data.suggestions);
      if (data.language === "en" || data.language === "te") lastReplyLanguage = data.language;
      if (carCmd && carCmd.redirect) {
        if (panelOpen) {
          allowBackgroundAudio = true;
          void speakReply(data);
        }
        redirectToShowroomCar(carCmd.car.id, carCmd.paint ? carCmd.paint.id : "");
      } else if (panelOpen) {
        void speakReply(data);
      } else {
        setState("idle");
      }
    } catch (error) {
      typing.remove();
      if (version !== requestVersion || !panelOpen) return;
      const note = friendlyRequestError(error);
      appendSystemNotice(note);
      setState("error", note);
    }
  }

  async function startMediaRecorderListening() {
    recordingCancelFlag = false;
    speechDetected = false;
    audioChunks = [];
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      const name = (err && err.name) || "";
      if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        handleRecognitionError("not-allowed");
      } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
        handleRecognitionError("audio-capture");
      } else {
        handleRecognitionError("start-failed");
      }
      return;
    }
    if (!panelOpen || muted || recordingCancelFlag) {
      cleanupAudioCapture();
      return;
    }

    const mimeType = pickRecorderMimeType();
    try {
      mediaRecorder = mimeType
        ? new window.MediaRecorder(mediaStream, { mimeType })
        : new window.MediaRecorder(mediaStream);
    } catch (_) {
      mediaRecorder = new window.MediaRecorder(mediaStream);
    }

    const actualMime = mediaRecorder.mimeType || mimeType || "audio/webm";
    mediaRecorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) audioChunks.push(ev.data);
    };
    mediaRecorder.onstop = () => {
      const wasCanceled = recordingCancelFlag;
      const heardSpeech = speechDetected;
      const chunks = audioChunks.slice();
      audioChunks = [];
      cleanupAudioCapture();
      if (wasCanceled) return;
      if (!heardSpeech && chunks.length < 4) {
        setState("idle", "I didn't hear anything. Tap the mic and speak clearly.");
        return;
      }
      if (!heardSpeech) {
        setState("idle", "I didn't hear any voice. Check your microphone input and try again.");
        return;
      }
      const blob = new Blob(chunks, { type: actualMime });
      void handleRecordedBlob(blob, actualMime);
    };

    // Real-time microphone level meter + automatic silence detection (VAD)
    const AudioCtxCtor = window.AudioContext || window.webkitAudioContext;
    if (AudioCtxCtor) {
      try {
        audioCtx = new AudioCtxCtor();
        const src = audioCtx.createMediaStreamSource(mediaStream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 512;
        src.connect(analyser);
        const samples = new Uint8Array(analyser.fftSize);
        const startedAt = performance.now();
        lastVoiceAt = startedAt;
        const vadTick = (now) => {
          if (!recordingActive || !audioCtx) return;
          analyser.getByteTimeDomainData(samples);
          let sum = 0;
          for (let i = 0; i < samples.length; i += 1) {
            const v = (samples[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / samples.length);
          realMicLevel = Math.min(1, rms * 6.5);
          if (rms > 0.025) {
            speechDetected = true;
            lastVoiceAt = now;
          }
          // Auto-stop ~1.4s after user finishes speaking, or after 6s of total silence
          if ((speechDetected && now - lastVoiceAt > 1400) || (!speechDetected && now - startedAt > 6500)) {
            if (mediaRecorder && mediaRecorder.state === "recording") {
              mediaRecorder.stop();
              return;
            }
          }
          vadRaf = requestAnimationFrame(vadTick);
        };
        recordingActive = true;
        vadRaf = requestAnimationFrame(vadTick);
      } catch (_) {
        recordingActive = true;
      }
    } else {
      recordingActive = true;
    }

    recordingMaxTimer = window.setTimeout(() => {
      if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
    }, 12000);

    mediaRecorder.start(150);
    voiceMode = true;
    clearInterim();
    inputEl.placeholder = "Type a question…";
    setState("listening", languageSetting === "te" ? "వినిపిస్తోంది… మాట్లాడండి. (పూర్తయ్యాక మళ్ళీ ట్యాప్ చేయండి)" : "Listening… speak now. Tap mic again to send.");
  }

  function startLevelLoop() {
    if (levelRaf) return;
    const tick = (now) => {
      if (!panelOpen) {
        levelRaf = 0;
        return;
      }
      levelRaf = requestAnimationFrame(tick);

      let level = 0.12;
      if (state === "listening") {
        if (recordingActive && realMicLevel > 0.01) {
          level = Math.max(0.18, Math.min(1, realMicLevel * 1.15));
        } else {
          const t = (now - syntheticStart) / 1000;
          level = 0.22 + 0.12 * Math.sin(t * 2.4) + 0.05 * Math.sin(t * 5.9 + 1.1);
          if (now < interimBoostUntil) level += 0.22;
        }
      } else if (state === "speaking") {
        const t = (now - syntheticStart) / 1000;
        level = 0.34 + 0.24 * Math.abs(Math.sin(t * 6.8)) + 0.08 * Math.sin(t * 13.7 + 0.4);
      } else if (state === "processing") {
        level = 0.42;
      } else if (state === "error") {
        level = 0.14;
      }
      level = Math.max(0.04, Math.min(1, level));
      root.style.setProperty("--jarvis-level", level.toFixed(3));
      orb.setLevel(state === "listening" ? level : 0);
    };
    levelRaf = requestAnimationFrame(tick);
  }

  function stopLevelLoop() {
    if (levelRaf) cancelAnimationFrame(levelRaf);
    levelRaf = 0;
  }

  /* ── transcript helpers ──────────────────────────────────────────────── */

  function scrollTranscript() {
    transcriptEl.scrollTop = transcriptEl.scrollHeight;
  }

  function hideWelcome() {
    if (welcomeEl) {
      welcomeEl.remove();
      welcomeEl = null;
    }
  }

  function renderWelcome() {
    hideWelcome();
    const lang = languageSetting === "en" ? "en" : "te";
    welcomeEl = el("div", "jarvis-welcome");
    welcomeEl.appendChild(el("p", "jarvis-welcome-title", "Naari"));
    welcomeEl.appendChild(
      el(
        "p",
        "jarvis-welcome-text",
        lang === "te" ? greeting : "I’m Naari. How can I help?",
      ),
    );
    const chips = el("div", "jarvis-welcome-chips");
    WELCOME_CHIPS[lang].forEach((text) => {
      const chip = el("button", "jarvis-chip", text);
      chip.type = "button";
      chip.addEventListener("click", () => {
        handleUserMessage(text, "chip");
      });
      chips.appendChild(chip);
    });
    welcomeEl.appendChild(chips);
    transcriptEl.prepend(welcomeEl);
  }

  function appendUserMessage(text, options = {}) {
    const bubble = el("div", `jarvis-msg jarvis-msg--user${options.interim ? " jarvis-msg--interim" : ""}`);
    bubble.appendChild(el("span", "jarvis-msg-label", options.label || "You"));
    bubble.appendChild(el("p", "jarvis-msg-text", text));
    transcriptEl.appendChild(bubble);
    scrollTranscript();
    return bubble;
  }

  function appendAssistantMessage(data) {
    const bubble = el("div", "jarvis-msg jarvis-msg--assistant");
    bubble.appendChild(el("span", "jarvis-msg-label", "Naari"));
    bubble.appendChild(el("p", "jarvis-msg-text", data.reply || ""));

    const products = Array.isArray(data.products) ? data.products : [];
    if (products.length > 0) {
      const list = el("div", "jarvis-products");
      products.forEach((product) => list.appendChild(buildProductCard(product)));
      bubble.appendChild(list);
    }

    transcriptEl.appendChild(bubble);
    scrollTranscript();
    return bubble;
  }

  function buildProductCard(product) {
    const href = typeof product.url === "string" && product.url.startsWith("#/")
      ? product.url
      : `#/product/${encodeURIComponent(product.slug || "")}`;
    const link = el("a", "jarvis-product");
    link.href = href;
    link.dataset.jarvisProduct = "true";

    const thumb = el("span", "jarvis-product-thumb");
    if (product.image) {
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        img.remove();
        thumb.textContent = initialsOf(product.name);
      });
      thumb.appendChild(img);
    } else {
      thumb.textContent = initialsOf(product.name);
    }

    const info = el("span", "jarvis-product-info");
    info.appendChild(el("span", "jarvis-product-name", product.name || "Product"));
    const meta = el("span", "jarvis-product-meta");
    meta.appendChild(el("span", "", product.priceLabel || ""));
    if (product.availabilityLabel) {
      const stateClass = {
        in_stock: "in",
        low_stock: "low",
        out_of_stock: "out",
        made_to_order: "order",
      }[product.availabilityState] || "order";
      meta.appendChild(el("em", `jarvis-avail jarvis-avail--${stateClass}`, product.availabilityLabel));
    }
    info.appendChild(meta);

    link.appendChild(thumb);
    link.appendChild(info);
    const arrow = el("span", "jarvis-product-arrow");
    arrow.innerHTML = '<svg class="ico" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" /></svg>';
    link.appendChild(arrow);
    return link;
  }

  function initialsOf(name) {
    const words = String(name || "RX").trim().split(/\s+/).slice(0, 2);
    return words.map((word) => word[0] || "").join("").toUpperCase() || "RX";
  }

  function appendTyping() {
    const bubble = el("div", "jarvis-msg jarvis-msg--assistant jarvis-msg--typing");
    bubble.appendChild(el("span", "jarvis-msg-label", "Naari"));
    const dots = el("span", "jarvis-typing");
    dots.appendChild(el("i"));
    dots.appendChild(el("i"));
    dots.appendChild(el("i"));
    bubble.appendChild(dots);
    transcriptEl.appendChild(bubble);
    scrollTranscript();
    return bubble;
  }

  function appendSystemNotice(text) {
    const bubble = el("div", "jarvis-msg jarvis-msg--system");
    bubble.appendChild(el("span", "jarvis-msg-label", "Notice"));
    bubble.appendChild(el("p", "jarvis-msg-text", text));
    transcriptEl.appendChild(bubble);
    scrollTranscript();
    return bubble;
  }

  function showInterim(text) {
    if (!interimEl) {
      interimEl = appendUserMessage(text, { interim: true, label: "Listening…" });
    } else {
      const p = interimEl.querySelector(".jarvis-msg-text");
      if (p) p.textContent = text;
      scrollTranscript();
    }
  }

  function clearInterim() {
    if (interimEl) {
      interimEl.remove();
      interimEl = null;
    }
  }

  function renderSuggestions(list) {
    suggestionsEl.textContent = "";
    const items = Array.isArray(list) ? list.filter((item) => typeof item === "string" && item.trim() !== "").slice(0, 4) : [];
    items.forEach((text) => {
      const chip = el("button", "jarvis-chip", text);
      chip.type = "button";
      chip.addEventListener("click", () => handleUserMessage(text, "chip"));
      suggestionsEl.appendChild(chip);
    });
  }

  /* ── assistant request ───────────────────────────────────────────────── */

  async function callAssistant(message) {
    const payload = { message, sessionId, language: languageSetting };
    const api = window.RACEX_API || window.ROYAL_API;
    if (api && api.assistant && typeof api.assistant.chat === "function") {
      return api.assistant.chat(payload);
    }

    const env = window.__ROYAL_ENV__ || {};
    const bases = Array.from(new Set([env.apiBaseUrl || "/api/v1", ...(/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname) ? [env.apiFallbackBaseUrl || "http://localhost:4000/api/v1"] : [])]));
    let lastError = null;
    for (let i = 0; i < bases.length; i += 1) {
      const base = bases[i];
      try {
        const res = await fetch(`${base}/assistant/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          credentials: "include",
        });
        const data = await res.json().catch(() => null);
        if (!res.ok) {
          const apiError = data && data.error ? data.error : {};
          const err = new Error(apiError.message || `Request failed (${res.status}).`);
          err.status = res.status;
          err.code = apiError.code || "";
          throw err;
        }
        return data;
      } catch (error) {
        lastError = error;
        const retryable = error && (error.name === "TypeError" || error.status === 404 || error.status >= 500);
        if (i < bases.length - 1 && retryable) continue;
        throw error;
      }
    }
    throw lastError || new Error("Assistant service is unreachable.");
  }

  let requestVersion = 0;
  const shop = createShop({
    store: () => window.RACEX_STORE,
    model: text => findCarInText(text
      .replace(/స్విఫ్ట్/g,"swift").replace(/క్రెటా|క్రేటా/g,"creta")
      .replace(/బ్రెజా|బ్రెజ్జా/g,"brezza").replace(/బలెనో/g,"baleno")
      .replace(/ఇన్నోవా/g,"innova").replace(/నెక్సాన్/g,"nexon")
      .replace(/విటారా/g,"vitara").replace(/పంచ్/g,"punch")),
    select: id => selectCarAndColor(id,null,{emit:true}),
    selected: () => selectedCarId,
    refresh: () => window.dispatchEvent(new Event("royal:cart-added")),
  });

  function localReply(message, language) {
    const closing = closeIntent(message);
    if (closing) {
      closePanel();
      if (closing === "tab") {
        try { window.close(); } catch (_) { /* normal browser tabs can refuse */ }
        window.setTimeout(() => {
          if (document.hidden || panelOpen) return;
          const shortcut = /Mac/.test(navigator.platform) ? "⌘W" : "Ctrl+W";
          const note = el("div","naari-note", /Android|iPhone|iPad/.test(navigator.userAgent)
            ? "Close this tab from your browser’s tabs menu."
            : "Close this tab with " + shortcut);
          note.setAttribute("role","status");
          root.appendChild(note);
          setTimeout(()=>note.remove(),6500);
        },300);
      }
      return true;
    }
    const data = shop.answer(message, language);
    if (!data) return false;
    lastReplyLanguage = data.language;
    appendAssistantMessage(data);
    renderSuggestions(data.suggestions);
    void speakReply(data);
    return true;
  }

  // One shared recording. Never request the microphone on page load.
  const intro = el("div", "naari-note");
  const hello = el("button", "naari-hello", greeting);
  hello.type = "button";
  hello.lang = "te";
  const dismiss = el("button", "naari-dismiss", "×");
  dismiss.type = "button";
  dismiss.setAttribute("aria-label","Dismiss greeting");
  intro.append(hello,dismiss);
  const welcomeAudio = new Audio();
  let retired = false;
  // Forms and admin pages: the greeting would sit on top of their buttons.
  function onQuietPage() {
    return /^\/(admin|checkout|login|register|cart|account|order|booking)\b/.test(location.pathname + "/")
      || /^#\/(admin|checkout|login|register|cart|account|order|booking)\b/.test(location.hash);
  }
  function retireIntro() {
    retired = true;
    try { sessionStorage.setItem("naari-greeted", "1"); } catch { /* storage blocked */ }
    welcomeAudio.pause();
    intro.remove();
    window.removeEventListener("click", tryWelcome);
  }
  function tryWelcome() {
    if (retired || panelOpen || document.hidden || !intro.isConnected) return;
    welcomeAudio.play().then(()=>{
      window.removeEventListener("click",tryWelcome);
    }).catch(()=>{
      if (!retired) window.addEventListener("click",tryWelcome,{once:true});
    });
  }
  try { retired = sessionStorage.getItem("naari-greeted") === "1"; } catch { /* storage blocked */ }
  function showIntro() {
    if (retired || panelOpen || onQuietPage()) return;
    const loader = document.getElementById("preloader");
    if (document.hidden || (loader && !loader.classList.contains("is-hidden"))) {
      setTimeout(showIntro,500);
      return;
    }
    root.appendChild(intro);
    welcomeAudio.src = (window.__ROYAL_ENV__?.apiBaseUrl || "/api/v1") + "/assistant/welcome.wav?v=naari";
    tryWelcome();
    window.addEventListener("click", () => setTimeout(() => { if (!retired && onQuietPage()) retireIntro(); }, 300));
    setTimeout(()=>{ if (!retired) retireIntro(); },10000);
  }
  welcomeAudio.onended = () => setTimeout(retireIntro,4000);
  hello.addEventListener("click",()=>{
    const replay = welcomeAudio.paused;
    openPanel(false);
    inputEl.focus({preventScroll:true});
    if (replay && welcomeAudio.src) {
      welcomeAudio.currentTime = 0;
      welcomeAudio.play().catch(()=>{});
    }
  });
  dismiss.addEventListener("click",retireIntro);
  window.addEventListener("pagehide", retireIntro, {once:true});
  setTimeout(showIntro,1000);

  async function handleUserMessage(text, source = "text") {
    const message = String(text || "").trim();
    if (!message || state === "processing") return;

    window.clearTimeout(errorTimer);
    window.clearTimeout(autoListenTimer);
    stopSpeaking();
    if (source !== "voice") {
      if (state === "listening" || recordingActive) stopListening(true);
      voiceMode = false;
    }
    const version = ++requestVersion;
    recordingCancelFlag = true;

    hideWelcome();
    hasConversation = true;
    suggestionsEl.textContent = "";
    appendUserMessage(message);

    if (localReply(message, languageSetting === "auto" ? (/[ఀ-౿]/.test(message) ? "te" : "en") : languageSetting)) return;
    const carCmd = tryHandleCarVoiceCommand(message);
    if (carCmd) {
      appendAssistantMessage(carCmd);
      renderSuggestions(carCmd.suggestions);
      lastReplyLanguage = "en";
      if (carCmd.redirect) {
        if (panelOpen) {
          allowBackgroundAudio = true;
          void speakReply(carCmd);
        }
        redirectToShowroomCar(carCmd.car.id, carCmd.paint ? carCmd.paint.id : "");
      } else if (panelOpen) {
        void speakReply(carCmd);
      } else {
        setState("idle");
      }
      return;
    }

    setState("processing", DEFAULT_CAPTIONS.processing);
    const typing = appendTyping();

    try {
      const data = await callAssistant(message);
      typing.remove();
      if (version !== requestVersion || !panelOpen) return;
      if (!data || typeof data.reply !== "string") throw new Error("The assistant returned an empty response.");
      appendAssistantMessage(data);
      renderSuggestions(data.suggestions);
      if (data.language === "en" || data.language === "te") lastReplyLanguage = data.language;
      if (panelOpen) void speakReply(data);
      else setState("idle");
    } catch (error) {
      typing.remove();
      if (version !== requestVersion || !panelOpen) return;
      const note = friendlyRequestError(error);
      appendSystemNotice(note);
      setState("error", note);
      inputEl.focus();
    }
  }

  /* ── text-to-speech ──────────────────────────────────────────────────── */

  let ttsAudio = null;
  let ttsObjectUrl = "";
  let ttsAbort = null;
  let ttsToken = 0;
  let allowBackgroundAudio = false;

  function cancelCartesiaTts() {
    welcomeAudio.pause();
    ttsToken += 1;
    allowBackgroundAudio = false;
    if (ttsAbort) {
      try { ttsAbort.abort(); } catch (_) { /* ignore */ }
      ttsAbort = null;
    }
    if (ttsAudio) {
      try {
        ttsAudio.onplaying = null;
        ttsAudio.onended = null;
        ttsAudio.onerror = null;
        ttsAudio.pause();
        ttsAudio.removeAttribute("src");
        ttsAudio.load();
      } catch (_) { /* ignore */ }
      ttsAudio = null;
    }
    if (ttsObjectUrl) {
      try { URL.revokeObjectURL(ttsObjectUrl); } catch (_) { /* ignore */ }
      ttsObjectUrl = "";
    }
  }

  async function fetchCartesiaSpeechBlob(text, language, signal) {
    const base = window.__ROYAL_ENV__?.apiBaseUrl || "/api/v1";
    const res = await fetch(base + "/assistant/speak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ text: text.trim().slice(0, 600), language }),
      signal,
    });
    if (!res.ok || !res.headers.get("content-type")?.startsWith("audio/wav")) return null;
    const blob = await res.blob();
    return blob.size ? blob : null;
  }

  function scheduleAutoListen() {
    window.clearTimeout(autoListenTimer);
    autoListenTimer = window.setTimeout(() => {
      if (panelOpen && voiceMode && !muted && state === "idle") startListening();
    }, AUTO_LISTEN_DELAY_MS);
  }

  async function speakReply(data) {
    const replyText = shortSpeech(data);
    const replyLang = (data && data.language === "te") || /[\u0C00-\u0C7F]/.test(replyText) ? "te" : "en";
    if (!replyText) {
      setState("idle");
      if (voiceMode && !muted) scheduleAutoListen();
      return;
    }

    cancelCartesiaTts();
    const activeToken = ttsToken;
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    ttsAbort = controller;
    pendingVoiceNote = "";

    setState(
      "speaking",
      replyLang === "te"
        ? "సమాధానం చెప్తోంది… మాట్లాడితే ఆపగలరు."
        : "Speaking… tap the orb or mic to interrupt.",
    );

    try {
      const blob = await fetchCartesiaSpeechBlob(replyText, replyLang, controller ? controller.signal : undefined);
      if (activeToken !== ttsToken || (!panelOpen && !allowBackgroundAudio)) return;
      ttsAbort = null;
      if (!blob) throw new Error("Empty Cartesia audio.");

      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.preload = "auto";
      ttsObjectUrl = url;
      ttsAudio = audio;

      await new Promise((resolve, reject) => {
        audio.onplaying = () => {
          if (activeToken !== ttsToken) return;
          syntheticStart = performance.now();
          setState("speaking", replyLang === "te" ? "Naari · తెలుగు" : "Naari · English");
        };
        audio.onended = () => {
          if (activeToken !== ttsToken) return;
          cancelCartesiaTts();
          finishSpeaking("ended");
          resolve();
        };
        audio.onerror = () => {
          if (activeToken !== ttsToken) return;
          reject(new Error("Audio playback failed."));
        };
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.catch(reject);
        }
      });
      return;
    } catch (error) {
      if (activeToken !== ttsToken || (!panelOpen && !allowBackgroundAudio)) return;
      if (error && error.name === "AbortError") return;
      cancelCartesiaTts();
    }

    if (panelOpen) {
      setState("idle", replyLang === "te"
        ? "వాయిస్ అందుబాటులో లేదు. సమాధానం స్క్రీన్‌పై చూడండి."
        : "Voice unavailable. Your reply is shown above.");
      if (voiceMode && !muted) scheduleAutoListen();
    }
  }

  function finishSpeaking(reason) {
    if (state !== "speaking") return;
    if (reason === "timeout") {
      cancelCartesiaTts();
    }
    const failed = reason === "unavailable" || reason === "error" || reason === "language-unavailable";
    const note = failed
      ? "Voice playback isn't available right now — replies are shown as text."
      : pendingVoiceNote || "";
    pendingVoiceNote = "";
    setState("idle", note || DEFAULT_CAPTIONS.idle);
    if (voiceMode && panelOpen && !muted && (reason === "ended" || reason === "timeout")) {
      scheduleAutoListen();
    }
  }

  function stopSpeaking() {
    window.clearTimeout(autoListenTimer);
    cancelCartesiaTts();
    if (state === "speaking") setState("idle");
  }

  /* ── speech-to-text ──────────────────────────────────────────────────── */

  function ensureVoice() {
    if (!recognizer && isRecognitionSupported()) {
      recognizer = createRecognizer({
        onStart: () => {
          if (!panelOpen) {
            recognizer.abort();
            return;
          }
          setState("listening");
        },
        onInterim: (text) => {
          interimBoostUntil = performance.now() + 700;
          if (captionEl) captionEl.textContent = `“${text}”`;
          showInterim(text);
        },
        onFinal: (text) => {
          clearInterim();
          if (!panelOpen) return;
          voiceMode = true;
          handleUserMessage(text, "voice");
        },
        onError: (code) => handleRecognitionError(code),
        onEnd: ({ manual, delivered }) => {
          clearInterim();
          if (recognitionFallbackPending) {
            recognitionFallbackPending = false;
            if (panelOpen && !muted && !manual && voiceMode) {
              window.setTimeout(() => {
                if (panelOpen && !muted && voiceMode && state === "error") startListening();
              }, 80);
            }
            return;
          }
          if (delivered) return;
          if (state === "listening") {
            setState(
              "idle",
              manual
                ? pickLocal("Stopped listening.", "వినడం ఆపేశాను.")
                : pickLocal("I didn't catch that — tap the mic and try again.", "వినిపించలేదు — మైక్ నొక్కి మళ్లీ ప్రయత్నించండి.")
            );
          }
        },
      });
    }


  }

  function isEmbeddedPreview() {
    try {
      return window.self !== window.top;
    } catch (error) {
      return true;
    }
  }

  function handleRecognitionError(code) {
    if (code === "aborted") return;
    if (code === "language-not-supported" && activeRecognitionLang === "te-IN") {
      // Some browsers/OS builds have no Telugu recogniser; keep voice working in
      // English while typed Telugu still reaches the Telugu reply engine.
      teRecognitionFallback = true;
      recognitionFallbackPending = true;
      setState(
        "error",
        pickLocal(
          "Telugu voice input isn't available in this browser — retrying in English. You can also type Telugu below.",
          "ఈ బ్రౌజర్‌లో తెలుగు వాయిస్ ఇన్‌పుట్ లేదు — ఇంగ్లీష్‌లో వినడానికి ప్రయత్నిస్తున్నాను. కింద తెలుగులో టైప్ చేయవచ్చు."
        )
      );
      return;
    }
    if ((code === "not-allowed" || code === "service-not-allowed") && window.isSecureContext === false) {
      setState(
        "error",
        pickLocal(
          "Voice input needs a secure address (HTTPS or localhost). Open the site there, or type your question below.",
          "వాయిస్ ఇన్‌పుట్‌కు HTTPS లేదా localhost అవసరం. సురక్షిత చిరునామాలో సైట్ తెరవండి, లేదా కింద టైప్ చేయండి."
        )
      );
      inputEl.focus({ preventScroll: true });
      return;
    }
    if ((code === "not-allowed" || code === "service-not-allowed") && isEmbeddedPreview()) {
      setState(
        "error",
        pickLocal(
          "This embedded preview can't use the microphone. Open the site in Chrome or Edge, allow Microphone, then tap Mic — or type your question below.",
          "ఈ ఎంబెడెడ్ ప్రివ్యూలో మైక్రోఫోన్ పని చేయదు. సైట్‌ను Chrome లేదా Edgeలో తెరిచి, మైక్రోఫోన్ అనుమతించి, మళ్లీ Mic నొక్కండి — లేదా కింద టైప్ చేయండి."
        )
      );
      inputEl.focus({ preventScroll: true });
      return;
    }
    const message = describeRecognitionError(code);
    if (code === "no-speech") {
      setState("idle", message);
      return;
    }
    setState("error", message);
    if (code === "not-allowed" || code === "service-not-allowed") {
      inputEl.placeholder = "Mic blocked — type your question here…";
    }
    inputEl.focus({ preventScroll: true });
  }

  function resolveRecognitionLanguage() {
    if (teRecognitionFallback) return "en-IN";
    if (languageSetting === "te") return "te-IN";
    if (languageSetting === "en") return "en-IN";
    if (lastReplyLanguage === "te") return "te-IN";
    try {
      if (String(navigator.language || "").toLowerCase().startsWith("te")) return "te-IN";
    } catch (error) {
      /* ignore */
    }
    return "en-IN";
  }

  function startListening() {
    welcomeAudio.pause();
    if (!panelOpen || state === "processing") return;
    ensureVoice();

    if (muted) {
      setState("idle", "Microphone is muted. Tap Mic to unmute, or type your question below.");
      return;
    }

    window.clearTimeout(errorTimer);
    window.clearTimeout(autoListenTimer);
    cancelCartesiaTts();

    // Prefer native Gemini voice recording (works reliably across all browsers & Telugu/English)
    if (canUseMediaRecorder()) {
      void startMediaRecorderListening();
      return;
    }

    if (!recognizer) {
      setState("idle", "Voice input isn't supported in this browser — type your question below.");
      inputEl.focus({ preventScroll: true });
      return;
    }

    voiceMode = true;
    clearInterim();
    const lang = resolveRecognitionLanguage();
    activeRecognitionLang = lang;
    const started = recognizer.start(lang);
    if (!started) {
      handleRecognitionError("start-failed");
      return;
    }
    inputEl.placeholder = "Type a question…";
    setState("listening", lang === "te-IN" ? "వినిపిస్తోంది… మాట్లాడండి." : DEFAULT_CAPTIONS.listening);
  }

  function stopListening(silent = false) {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      // Stop and send the captured audio immediately when tapped during listening!
      recordingCancelFlag = silent;
      try { mediaRecorder.stop(); } catch (_) { cleanupAudioCapture(); }
      clearInterim();
      if (silent && state === "listening") setState("idle");
      return;
    }
    voiceMode = false;
    if (recognizer) recognizer.abort();
    clearInterim();
    if (state === "listening") setState("idle", silent ? undefined : pickLocal("Stopped listening.", "వినడం ఆపేశాను."));
  }

  function toggleListening() {
    if (state === "listening") {
      stopListening();
      return;
    }
    if (state === "speaking") stopSpeaking();
    if (state === "processing") return;
    startListening();
  }

  function stopEverything() {
    recordingCancelFlag = true;
    requestVersion++;
    shop.clear();
    suggestionsEl.textContent = "";
    if (recordingActive || state === "listening") stopListening(true);
    voiceMode = false;
    window.clearTimeout(autoListenTimer);
    window.clearTimeout(errorTimer);
    if (recognizer) recognizer.abort();
    cancelCartesiaTts();
    clearInterim();
    setState("idle", "Stopped. Tap the mic when you want to talk again.");
  }

  function toggleMute() {
    muted = !muted;
    root.dataset.muted = String(muted);
    muteBtn.classList.toggle("is-active", muted);
    muteBtn.setAttribute("aria-pressed", String(muted));
    muteBtn.setAttribute("aria-label", muted ? "Unmute microphone" : "Mute microphone");
    muteLabelEl.textContent = muted ? "Mic muted" : "Mic";

    if (muted) {
      recordingCancelFlag = true;
      voiceMode = false;
      if (recordingActive || state === "listening") stopListening(true);
      window.clearTimeout(autoListenTimer);
      if (recognizer) recognizer.abort();
      clearInterim();
      if (state === "listening") setState("idle", "Microphone muted. Tap Mic to unmute, or type below.");
    } else if (panelOpen && state === "idle") {
      startListening();
    }
  }

  /* ── panel lifecycle ─────────────────────────────────────────────────── */

  function setFullscreen(next) {
    fullscreen = Boolean(next);
    root.dataset.fullscreen = String(fullscreen);
    document.body.classList.toggle("jarvis-fullscreen-open", fullscreen && panelOpen);
    if (fullscreenBtn) {
      fullscreenBtn.setAttribute("aria-pressed", String(fullscreen));
      fullscreenBtn.setAttribute("aria-label", fullscreen ? "Exit full screen" : "Expand Naari to full screen");
      fullscreenBtn.title = fullscreen ? "Exit full screen" : "Full screen";
    }
    requestAnimationFrame(() => {
      if (panelOpen) orb.resize();
    });
  }

  function openPanel(autoListen) {
    retireIntro();
    if (!panelOpen) {
      panelOpen = true;
      root.dataset.open = "true";
      panelEl.hidden = false;
      launcher.setAttribute("aria-expanded", "true");
      ensureVoice();
      loadCarStateFromStorage();
      renderCarBar();
      if (!hasConversation) renderWelcome();
      orb.start();
      startLevelLoop();
      setState(state === "error" ? "idle" : state);
      try {
        panelEl.focus({ preventScroll: true });
      } catch (error) {
        /* ignore */
      }
    }
    if (autoListen) startListening();
  }

  function teardown(clearConversation, { keepAudio = false } = {}) {
    requestVersion++;
    shop.clear();
    suggestionsEl.textContent = "";
    voiceMode = false;
    window.clearTimeout(autoListenTimer);
    window.clearTimeout(errorTimer);
    recordingCancelFlag = true;
    if (mediaRecorder && mediaRecorder.state === "recording") {
      try { mediaRecorder.stop(); } catch (_) { /* ignore */ }
    }
    cleanupAudioCapture();
    if (recognizer) recognizer.abort();
    if (!keepAudio) {
      cancelCartesiaTts();
    }
    clearInterim();
    stopLevelLoop();
    orb.stop();

    panelEl.hidden = true;
    panelOpen = false;
    setFullscreen(false);
    root.dataset.open = "false";
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-pressed", "false");
    launcher.setAttribute("aria-label", "Open Naari AI assistant");
    state = "idle";
    root.dataset.state = "idle";
    if (statusTextEl) statusTextEl.textContent = STATUS_LABELS.idle;

    if (clearConversation) {
      hasConversation = false;
      hideWelcome();
      transcriptEl.textContent = "";
      suggestionsEl.textContent = "";
      resetSessionId();
      sessionId = getSessionId();
      inputEl.value = "";
    }
  }

  function minimizePanel(options) {
    if (!panelOpen) return;
    teardown(false, options);
  }

  function closePanel() {
    if (!panelOpen) return;
    teardown(true);
  }

  /* ── events ──────────────────────────────────────────────────────────── */

  launcher.addEventListener("click", () => {
    if (!panelOpen) {
      openPanel(true);
      return;
    }
    if (state === "listening") {
      stopListening();
      return;
    }
    if (state === "speaking") {
      stopSpeaking();
      if (!muted) startListening();
      return;
    }
    if (state === "processing") return;
    startListening();
  });

  micBtn.addEventListener("click", toggleListening);
  muteBtn.addEventListener("click", toggleMute);
  stopBtn.addEventListener("click", stopEverything);
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", () => setFullscreen(!fullscreen));
  }
  minimizeBtn.addEventListener("click", minimizePanel);
  closeBtn.addEventListener("click", closePanel);

  if (carToggleBtn && carDrawerEl) {
    carToggleBtn.addEventListener("click", () => {
      setCarDrawerOpen(carDrawerEl.hidden);
    });
  }
  if (carSelectEl) {
    carSelectEl.addEventListener("change", () => {
      selectCarAndColor(carSelectEl.value, null, { emit: true });
    });
  }
  if (carViewBtn) {
    carViewBtn.addEventListener("click", () => {
      const car = getCarById(selectedCarId);
      const paint = getSelectedPaintForCar(car);
      redirectToShowroomCar(car.id, paint ? paint.id : "");
    });
  }
  window.addEventListener("racex:car-config-changed", (ev) => {
    const detail = ev && ev.detail ? ev.detail : null;
    if (!detail || detail.source === "jarvis") return;
    loadCarStateFromStorage();
    renderCarBar();
  });

  orbBtn.addEventListener("click", () => {
    if (state === "speaking") {
      const shouldListen = !muted && isRecognitionSupported();
      stopSpeaking();
      if (shouldListen) startListening();
      else setState("idle", "Speech stopped.");
      return;
    }
    if (state === "listening") {
      stopListening();
      return;
    }
    if (state === "processing") return;
    startListening();
  });

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang !== "auto" && lang !== "en" && lang !== "te") return;
      if (lang === languageSetting) return;
      languageSetting = lang;
      teRecognitionFallback = false;
      recognitionFallbackPending = false;
      storeLanguage(lang);
      langBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
      if (!hasConversation) renderWelcome();
      if (state === "listening" && recognizer) {
        recognizer.abort();
        window.setTimeout(() => {
          if (panelOpen && !muted && state !== "processing") startListening();
        }, 180);
      } else if (state === "idle") {
        setState("idle");
      }
    });
  });

  transcriptEl.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest("[data-jarvis-product]") : null;
    if (!target) return;
    // Let the hash router navigate, then tuck the assistant away so the product page is visible.
    minimizePanel();
  });

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = inputEl.value.trim();
    if (!text) {
      inputEl.focus();
      return;
    }
    inputEl.value = "";
    handleUserMessage(text, "text");
  });

  panelEl.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      if (fullscreen) setFullscreen(false);
      else minimizePanel();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panelOpen && state !== "processing") {
      if (fullscreen) setFullscreen(false);
      else minimizePanel();
    }
  });

  // The storefront hides floating controls when the cart drawer or mobile menu opens.
  if (typeof MutationObserver === "function") {
    const observer = new MutationObserver(() => {
      if (panelOpen && (document.body.classList.contains("drawer-open") || document.body.classList.contains("menu-open"))) {
        minimizePanel();
      }
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }

  window.addEventListener("pagehide", () => {
    document.body.classList.remove("jarvis-fullscreen-open");
    cancelCartesiaTts();
    if (recognizer) recognizer.abort();
  });

  // Populate car & color picker from the live showroom storage.
  populateCarSelect();
  loadCarStateFromStorage();
  renderCarBar();

  // Apply stored language preference to the segmented control.
  langBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === languageSetting)));
  root.style.setProperty("--jarvis-level", "0.12");
  setState("idle");
}
