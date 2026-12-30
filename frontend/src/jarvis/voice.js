/**
 * Local-first voice I/O for JARVIS.
 *
 * STT uses the browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`)
 * and TTS uses `window.speechSynthesis` — both are built into modern browsers, so
 * no paid API keys or extra dependencies are required. The backend never sees raw
 * audio; only the final recognised text is sent to `/api/v1/assistant/chat`.
 */

export function getSpeechRecognitionCtor() {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export function isRecognitionSupported() {
  return Boolean(getSpeechRecognitionCtor());
}

export function isSynthesisSupported() {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function"
  );
}

/** Reads the current microphone permission without prompting the user. */
export async function getMicrophonePermission() {
  try {
    if (!navigator.permissions || typeof navigator.permissions.query !== "function") return "unknown";
    const status = await navigator.permissions.query({ name: "microphone" });
    return status.state || "unknown";
  } catch (error) {
    return "unknown";
  }
}

const RECOGNITION_ERRORS = {
  "not-allowed":
    "Microphone access is blocked for this site. Click the lock/settings icon in your browser's address bar, allow Microphone, then tap Mic again — or type your question below.",
  "service-not-allowed":
    "Microphone access is blocked by the browser. Allow mic access in site settings, or type your question below.",
  "audio-capture": "No microphone was found. Connect a microphone or type your question below.",
  network:
    "Speech recognition needs an internet connection in this browser. Check your connection or type your question below.",
  "no-speech": "I didn't hear anything. Tap the mic and try again.",
  "language-not-supported": "This browser can't recognise the selected language. Type your question below or try Auto / EN.",
  "start-failed": "Voice input couldn't start. Tap the mic to retry, or type your question below.",
};

export function describeRecognitionError(code) {
  return RECOGNITION_ERRORS[code] || "Voice input hit a snag. Tap the mic to try again, or type your question below.";
}

export function describeSpeechError(reason) {
  if (reason === "not-allowed") return "Voice playback is blocked by the browser. Tap anywhere and try again.";
  if (reason === "unavailable") return "Voice playback isn't available on this device — the reply is shown as text.";
  if (reason === "language-unavailable") return "No voice is installed for this language — the reply is shown as text.";
  return "Voice playback failed — the reply is shown as text.";
}

/* ────────────────────────────────────────────────────────────────────────────
 * Speech-to-text
 * ──────────────────────────────────────────────────────────────────────────── */

export function createRecognizer(handlers) {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) return null;

  let recognition = new Ctor();
  let active = false;
  let manualStop = false;
  let finalDelivered = false;
  let currentLang = "en-IN";

  const wire = () => {
    recognition.lang = currentLang;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      active = true;
      finalDelivered = false;
      handlers.onStart?.();
    };

    recognition.onresult = (event) => {
      let interim = "";
      let finalText = "";
      const results = event && event.results ? event.results : [];
      for (let i = event.resultIndex || 0; i < results.length; i += 1) {
        const result = results[i];
        const transcript = result && result[0] ? result[0].transcript : "";
        if (result && result.isFinal) finalText += transcript;
        else interim += transcript;
      }

      const trimmedInterim = interim.trim();
      if (trimmedInterim) handlers.onInterim?.(trimmedInterim);

      const trimmedFinal = finalText.trim();
      if (trimmedFinal && !finalDelivered) {
        finalDelivered = true;
        handlers.onFinal?.(trimmedFinal);
      }
    };

    recognition.onerror = (event) => {
      const code = event && event.error ? event.error : "unknown";
      active = false;
      if (code === "aborted" && manualStop) return;
      handlers.onError?.(code);
    };

    recognition.onend = () => {
      active = false;
      const wasManual = manualStop;
      manualStop = false;
      handlers.onEnd?.({ manual: wasManual, delivered: finalDelivered });
    };
  };

  wire();

  return {
    get language() {
      return currentLang;
    },
    isActive() {
      return active;
    },
    start(langBcp47) {
      if (langBcp47) currentLang = langBcp47;
      recognition.lang = currentLang;
      if (active) return true;
      manualStop = false;
      try {
        recognition.start();
        return true;
      } catch (error) {
        const message = String((error && error.message) || "");
        if (/already started/i.test(message)) return true;
        // Rebuild the recogniser once — some browsers throw after an aborted session.
        try {
          recognition.abort();
        } catch (abortError) {
          /* ignore */
        }
        try {
          recognition = new Ctor();
          wire();
          recognition.lang = currentLang;
          recognition.start();
          return true;
        } catch (retryError) {
          return false;
        }
      }
    },
    stop() {
      manualStop = true;
      try {
        recognition.stop();
      } catch (error) {
        /* ignore */
      }
    },
    abort() {
      manualStop = true;
      active = false;
      try {
        recognition.abort();
      } catch (error) {
        /* ignore */
      }
    },
  };
}

/* ────────────────────────────────────────────────────────────────────────────
 * Text-to-speech
 * ──────────────────────────────────────────────────────────────────────────── */

/** Makes prices and punctuation speak naturally (₹ → "rupees" / "రూపాయలు"). */
export function normalizeForSpeech(text, langCode) {
  const telugu = String(langCode || "").toLowerCase().startsWith("te");
  return String(text || "")
    .replace(/\bRaceX\b/gi, telugu ? "రేస్ ఎక్స్" : "Race X")
    .replace(/\b(LED|USB|GPS|HD|DSP|RMS|AC)\b/gi, word => word.toUpperCase().split("").join(" "))
    .replace(/₹\s*(\d+(?:,\d+)*(?:\.\d+)?)/g, (_, amount) =>
      " " + amount.replace(/,/g, "") + (telugu ? " రూపాయలు" : " rupees"))
    .replace(/₹\s*/g, telugu ? " రూపాయలు " : " rupees ")
    .replace(/[—–]/g, ", ")
    .replace(/[•·]/g, ", ")
    .replace(/["*_#`>]/g, " ")
    .replace(/\.\.\.|…/g, ". ")
    .replace(/\s+/g, " ")
    .trim();
}

/* Telugu Unicode → Latin transliteration for speech fallback when the device has
 * no Telugu TTS voice. An English voice can then read Telugu replies phonetically. */
const TELUGU_VOWELS = {
  "\u0C05": "a", "\u0C06": "aa", "\u0C07": "i", "\u0C08": "ee", "\u0C09": "u", "\u0C0A": "oo",
  "\u0C0B": "ru", "\u0C0C": "lu", "\u0C0E": "e", "\u0C0F": "e", "\u0C10": "ai",
  "\u0C12": "o", "\u0C13": "o", "\u0C14": "au", "\u0C60": "ru", "\u0C61": "lu",
};
const TELUGU_CONSONANTS = {
  "\u0C15": "k", "\u0C16": "kh", "\u0C17": "g", "\u0C18": "gh", "\u0C19": "ng",
  "\u0C1A": "ch", "\u0C1B": "chh", "\u0C1C": "j", "\u0C1D": "jh", "\u0C1E": "ny",
  "\u0C1F": "t", "\u0C20": "th", "\u0C21": "d", "\u0C22": "dh", "\u0C23": "n",
  "\u0C24": "t", "\u0C25": "th", "\u0C26": "d", "\u0C27": "dh", "\u0C28": "n",
  "\u0C2A": "p", "\u0C2B": "ph", "\u0C2C": "b", "\u0C2D": "bh", "\u0C2E": "m",
  "\u0C2F": "y", "\u0C30": "r", "\u0C31": "r", "\u0C32": "l", "\u0C33": "l",
  "\u0C35": "v", "\u0C36": "sh", "\u0C37": "sh", "\u0C38": "s", "\u0C39": "h",
};
const TELUGU_MATRAS = {
  "\u0C3E": "aa", "\u0C3F": "i", "\u0C40": "ee", "\u0C41": "u", "\u0C42": "oo",
  "\u0C43": "ru", "\u0C44": "ru", "\u0C46": "e", "\u0C47": "e", "\u0C48": "ai",
  "\u0C4A": "o", "\u0C4B": "o", "\u0C4C": "au",
};
const TELUGU_VIRAMA = "\u0C4D";
const TELUGU_ANUSVARA = "\u0C02";
const TELUGU_VISARGA = "\u0C03";
const TELUGU_DENTAL_NEXT = /[\u0C1A-\u0C23\u0C24-\u0C28\u0C30-\u0C33\u0C36-\u0C39]/;

export function transliterateTelugu(input) {
  const text = String(input || "");
  if (!/[\u0C00-\u0C7F]/.test(text)) return text;
  const chars = Array.from(text);
  let out = "";
  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    const code = ch.codePointAt(0);
    if (code < 0x0c00 || code > 0x0c7f) {
      out += ch;
      continue;
    }
    const consonant = TELUGU_CONSONANTS[ch];
    if (consonant) {
      out += consonant;
      const next = chars[i + 1];
      if (next === TELUGU_VIRAMA) {
        i += 1;
      } else if (TELUGU_MATRAS[next]) {
        out += TELUGU_MATRAS[next];
        i += 1;
      } else {
        out += "a";
      }
      continue;
    }
    if (TELUGU_VOWELS[ch]) {
      out += TELUGU_VOWELS[ch];
      continue;
    }
    if (TELUGU_MATRAS[ch]) {
      out += TELUGU_MATRAS[ch];
      continue;
    }
    if (ch === TELUGU_ANUSVARA) {
      out += TELUGU_DENTAL_NEXT.test(chars[i + 1] || "") ? "n" : "m";
      continue;
    }
    if (ch === TELUGU_VISARGA) {
      out += "h";
      continue;
    }
    // Virama, avagraha, length marks and other Telugu marks carry no sound.
  }
  return out.replace(/[\u200c\u200d]/g, "").replace(/\s+/g, " ").trim();
}

export function createSpeaker(handlers) {
  if (!isSynthesisSupported()) return null;

  const synth = window.speechSynthesis;
  let voices = [];

  const loadVoices = () => {
    try {
      voices = synth.getVoices() || [];
    } catch (error) {
      voices = [];
    }
  };
  loadVoices();

  const onVoicesChanged = () => loadVoices();
  if (typeof synth.addEventListener === "function") {
    synth.addEventListener("voiceschanged", onVoicesChanged);
  } else {
    synth.onvoiceschanged = onVoicesChanged;
  }

  const normLang = (value) => String(value || "").toLowerCase().replace(/_/g, "-");

  const pickVoice = (langCode) => {
    if (!voices.length) loadVoices();
    if (!voices.length) return null;

    const target = normLang(langCode || "en-IN");
    const familyPrefix = target.slice(0, 2);
    const exact = voices.filter((voice) => normLang(voice.lang) === target);
    const family = voices.filter((voice) => normLang(voice.lang).startsWith(familyPrefix));
    const pool = exact.length ? exact : family;
    if (!pool.length) return null;

    const preferred =
      pool.find((voice) => /natural|neural|premium|enhanced/i.test(voice.name || "")) ||
      pool.find((voice) => /google|online/i.test(voice.name || "")) ||
      pool.find((voice) => /microsoft/i.test(voice.name || "")) ||
      pool[0];
    return preferred || null;
  };

  /** Fallback when no voice exists for the reply language (e.g. Telugu on Windows/Chrome). */
  const pickFallbackVoice = () => {
    if (!voices.length) loadVoices();
    if (!voices.length) return null;
    const english = voices.filter((voice) => /^en(-|$)/i.test(normLang(voice.lang)));
    const pool = english.length ? english : voices;
    return (
      pool.find((voice) => normLang(voice.lang) === "en-in") ||
      pool.find((voice) => /google|natural|neural|online/i.test(voice.name || "")) ||
      pool.find((voice) => /microsoft/i.test(voice.name || "")) ||
      pool[0] ||
      null
    );
  };

  let currentUtterance = null;
  let cancelled = false;

  return {
    isSupported() {
      return true;
    },
    hasVoiceFor(langCode) {
      return Boolean(pickVoice(langCode));
    },
    canSpeakFallback(langCode = "te-IN") {
      return !pickVoice(langCode) && Boolean(pickFallbackVoice());
    },
    listVoices() {
      loadVoices();
      return voices.map((voice) => voice.lang);
    },
    /** Chrome loads voices asynchronously; give them a moment before giving up. */
    waitForVoices(timeoutMs = 800) {
      loadVoices();
      if (voices.length > 0) return Promise.resolve(voices);
      return new Promise((resolve) => {
        let settled = false;
        let timer = 0;
        let poll = 0;
        const cleanup = () => {
          clearTimeout(timer);
          clearInterval(poll);
          if (typeof synth.removeEventListener === "function") {
            synth.removeEventListener("voiceschanged", onChanged);
          }
        };
        const done = () => {
          if (settled) return;
          settled = true;
          cleanup();
          resolve(voices);
        };
        const onChanged = () => {
          loadVoices();
          if (voices.length > 0) done();
        };
        timer = setTimeout(done, timeoutMs);
        poll = setInterval(() => {
          loadVoices();
          if (voices.length > 0) done();
        }, 120);
        if (typeof synth.addEventListener === "function") {
          synth.addEventListener("voiceschanged", onChanged);
        }
      });
    },
    speak(text, langCode, options = {}) {
      const spoken = normalizeForSpeech(text, langCode);
      if (!spoken) {
        handlers.onEnd?.({ reason: "empty" });
        return false;
      }

      let voice = pickVoice(langCode);
      let speechText = spoken;
      if (!voice) {
        const fallback = pickFallbackVoice();
        if (fallback) {
          voice = fallback;
          // No voice for this language: romanise Telugu so an English voice can read it aloud.
          if (String(langCode || "").toLowerCase().startsWith("te")) {
            speechText = transliterateTelugu(spoken);
          }
        }
      }

      cancelled = false;
      try {
        synth.cancel();
      } catch (error) {
        /* ignore */
      }

      const utterance = new window.SpeechSynthesisUtterance(speechText);
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = langCode;
      }
      utterance.rate = options.rate ?? (utterance.lang?.toLowerCase().startsWith("te") ? 0.9 : 0.94);
      utterance.pitch = options.pitch ?? 1;
      utterance.volume = 1;

      currentUtterance = utterance;
      let started = false;
      let finished = false;
      let startWatchdog = 0;
      let hardWatchdog = 0;

      const finish = (reason) => {
        if (finished) return;
        finished = true;
        clearTimeout(startWatchdog);
        clearTimeout(hardWatchdog);
        if (currentUtterance === utterance) {
          currentUtterance = null;
        } else if (currentUtterance !== null) {
          // Stale event from an utterance that was already replaced.
          return;
        }
        handlers.onEnd?.({ reason });
      };

      utterance.onstart = () => {
        if (cancelled || currentUtterance !== utterance) return;
        started = true;
        clearTimeout(startWatchdog);
        handlers.onStart?.();
      };

      utterance.onend = () => finish(cancelled ? "cancelled" : "ended");

      utterance.onerror = (event) => {
        const reason = cancelled ? "cancelled" : (event && event.error) || "error";
        finish(reason);
        if (!cancelled && reason !== "interrupted" && reason !== "canceled") {
          handlers.onError?.(reason);
        }
      };

      // Some engines never fire `start` when there is no audio device or voice.
      startWatchdog = setTimeout(() => {
        if (!started && !finished && !cancelled) {
          finish("unavailable");
          if (!cancelled) handlers.onError?.("unavailable");
        }
      }, 1500);

      // Guard against engines that start but never fire `end`.
      hardWatchdog = setTimeout(() => {
        if (!finished) finish("timeout");
      }, Math.min(22000, 6000 + speechText.length * 110));

      try {
        synth.speak(utterance);
        return true;
      } catch (error) {
        finish("error");
        handlers.onError?.("error");
        return false;
      }
    },
    cancel() {
      cancelled = true;
      currentUtterance = null;
      try {
        synth.cancel();
      } catch (error) {
        /* ignore */
      }
    },
    isSpeaking() {
      try {
        return synth.speaking;
      } catch (error) {
        return false;
      }
    },
  };
}
