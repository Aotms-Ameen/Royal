/**
 * ROYAL ACCESSORIES — Main Application
 * Handles hash routing, preloader, canvas scrollytelling, statement reveal,
 * wheel dismantle callouts, 13 services, enquiry form, cart drawer, and
 * all online store pages (#/shop, #/product, #/cart, #/login, #/register,
 * #/checkout, #/order, #/account).
 */

(function () {
  "use strict";

  const CFG = window.RACEX_CONFIG;
  const API = window.ROYAL_API;
  const STORE = window.RACEX_STORE;

  const appEl = document.getElementById("app");
  const navEl = document.getElementById("site-nav");
  const navAuthLink = document.getElementById("nav-auth-link");
  const navCartBtn = document.getElementById("nav-cart-btn");
  const navCartCount = document.getElementById("nav-cart-count");
  const navMenuBtn = document.getElementById("nav-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileMenuCartCount = document.getElementById("mobile-menu-cart-count");
  const mobileMenuAuthLink = document.getElementById("mobile-menu-auth-link");
  const megaProductsItem = document.querySelector('.nav-mega-item[data-mega="products"]');
  const megaSeatsItem = document.querySelector('.nav-mega-item[data-mega="seats"]');
  const megaProductsList = document.getElementById("mega-products-list");
  const megaMakesList = document.getElementById("mega-makes-list");
  const megaModelsHead = document.getElementById("mega-models-head");
  const megaModelsList = document.getElementById("mega-models-list");
  const megaCollectionEl = document.getElementById("mega-collection");
  const mobileProductsList = document.getElementById("m-products-list");
  const mobileSeatsDrill = document.getElementById("m-seats-drill");
  const footerAuthLink = document.getElementById("footer-auth-link");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartDrawerBody = document.getElementById("cart-drawer-body");
  const cartDrawerClose = document.getElementById("cart-drawer-close");
  const backToTopBtn = document.getElementById("back-to-top");
  const preloaderEl = document.getElementById("preloader");
  const preloaderBar = document.getElementById("preloader-bar");
  const preloaderPct = document.getElementById("preloader-pct");
  const grainCanvas = document.getElementById("grain-canvas");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

  function canUseCustomCursor() {
    return (
      finePointerQuery.matches &&
      !coarsePointerQuery.matches &&
      !reducedMotionQuery.matches &&
      window.innerWidth >= 768 &&
      !(navigator.maxTouchPoints > 0 && !finePointerQuery.matches)
    );
  }

  // Resolve the active route from either a legacy hash (#/shop) or a clean path
  // (/shop). Clean paths are canonical for SEO; hash routes still work.
  function readRouteFromLocation() {
    const hash = window.location.hash || "";
    if (/^#\//.test(hash)) return hash.slice(1) || "/";
    const pathname = window.location.pathname || "/";
    const search = window.location.search || "";
    return (pathname || "/") + search;
  }

  function routeUrlForPath(routePath) {
    const p = String(routePath || "/");
    return p.startsWith("/") ? p : "/" + p;
  }

  function normalizeLocationToPath(routePath) {
    if (!/^#\//.test(window.location.hash || "")) return;
    try {
      window.history.replaceState(window.history.state, "", routeUrlForPath(routePath));
    } catch { }
  }

  function navigateToPath(routePath) {
    const target = routeUrlForPath(routePath);
    const current = (window.location.pathname || "/") + (window.location.search || "");
    if (target === current) {
      resolveRoute();
      return;
    }
    try {
      window.history.pushState({ hc: activeHistoryIdx + 1 }, "", target);
      resolveRoute();
    } catch {
      window.location.hash = "#" + target;
    }
  }

  function emitRouteRendered(detail) {
    try {
      window.dispatchEvent(new CustomEvent("racex:route-rendered", { detail: Object.assign({ path: readRouteFromLocation() }, detail || {}) }));
    } catch { }
  }

  const landedOnHome = (() => {
    const p = (readRouteFromLocation() || "/").split("?")[0] || "/";
    return (
      p === "/" ||
      p === "/services" ||
      p === "/interior-seat-covers" ||
      p === "/about" ||
      p === "/visit"
    );
  })();

  let currentRoute = "";
  let postLoginRedirect = "#/account";
  let lastScrollY = window.scrollY;
  let homeEffectsActive = false;
  let rafId = null;
  let flameRafId = null;
  let grainTimer = null;
  let preloaderStarted = false;
  let preloaderFinished = false;
  let lastFocusBeforeDrawer = null;
  let pendingHeroFinalJump = false;
  let pendingShowroomHotspot = null;

  function openShowroomHotspot(hotspotId) {
    const section = document.getElementById("section-dismantle");
    if (section) scrollToWithNavOffset(section);
    if (showroom3dInstance && typeof showroom3dInstance.selectHotspot === "function") {
      pendingShowroomHotspot = null;
      showroom3dInstance.selectHotspot(hotspotId);
    } else {
      pendingShowroomHotspot = hotspotId;
    }
  }

  // Navigation history stack with per-entry scroll position snapshot
  const navHistoryStack = [];
  let activeHistoryIdx = 0;
  let activeHash = window.location.hash || "#/";
  let initialRouteResolved = false;

  try {
    if (!window.history.state || typeof window.history.state.hc !== "number") {
      window.history.replaceState({ hc: 0 }, "", window.location.href);
    } else {
      activeHistoryIdx = window.history.state.hc;
    }
  } catch { }

  // Frame caches
  let frameLoadedTick = 0;
  const framePool = {
    isMobile: window.innerWidth < CFG.frames.mobileBreakpoint,
    hero: new Array(CFG.frames.hero.count),
    dismantle: new Array(CFG.frames.dismantle.count),
    heroLoaded: new Array(CFG.frames.hero.count).fill(false),
    dismantleLoaded: new Array(CFG.frames.dismantle.count).fill(false),
    streamingStarted: false
  };

  // Persistent service image cache & state (prevents reload/reset on scroll or hash navigation)
  const serviceImageCache = new Map();
  const serviceSectionState = { entered: false, activeIndex: 0 };
  let serviceCleanupFn = null;
  let showroom3dInstance = null;

  const SHOWCASE_ACCESSORY_MEDIA = {
    "Android Systems": {
      image: "assets/images/showcase-acc/android-systems.jpg",
      kicker: "INFOTAINMENT",
      categoryType: "INFOTAINMENT",
      collection: "X1 4+64 · 2+32 · CarPlay",
      fitment: "UNIVERSAL DASH FIT",
      desc: "Flush-mounted automotive touchscreen infotainment systems engineered for sleek dashboard integration and seamless smartphone connectivity."
    },
    "LED Headlight Bulbs": {
      image: "assets/images/showcase-acc/led-headlight-bulbs.jpg",
      kicker: "LIGHTING",
      categoryType: "AUTOMOTIVE LIGHTING",
      collection: "6000K White · 4500K Warm",
      fitment: "MULTI-SOCKET CARS",
      desc: "High-output precision LED headlight bulb kits engineered for sharp beam focus, thermal stability and confident night visibility."
    },
    "LED Projectors": {
      image: "assets/images/showcase-acc/led-projectors.jpg",
      kicker: "OPTICS",
      categoryType: "PROJECTOR OPTICS",
      collection: "Bi-LED Tri · Double Laser",
      fitment: "CUSTOM HEADLIGHT FIT",
      desc: "3-inch Bi-LED automotive projector units delivering sharp optical cutoff lines and weather-sealed nighttime clarity."
    },
    "Glass Films": {
      image: "assets/images/showcase-acc/glass-films.jpg",
      kicker: "PROTECTION",
      categoryType: "GLASS PROTECTION",
      collection: "RXC 5-Yr · RXG 3-Yr Film",
      fitment: "FULL CABIN GLAZING",
      desc: "Optical-grade automotive window tint and solar-control films crafted to reduce cabin heat and glare while preserving clarity."
    },
    "Car Speakers": {
      image: "assets/images/showcase-acc/car-speakers.jpg",
      kicker: "AUDIO",
      categoryType: "CAR AUDIO",
      collection: "3-Way · Model 62C · 60C",
      fitment: "ALL DOOR & CABIN BAYS",
      desc: "Coaxial speakers, multi-way component drivers and subwoofers tuned for crisp acoustic detail and punchy cabin bass."
    },
    "Car Mats": {
      image: "assets/images/showcase-acc/car-mats.jpg",
      kicker: "INTERIOR",
      categoryType: "FLOOR PROTECTION",
      collection: "7D · 5D · 3D Floor Liners",
      fitment: "CUSTOM CABIN FIT",
      desc: "Tailored 3D and 7D quilted automotive floor mats contoured for edge-to-edge interior cleanliness and durable elegance."
    },
    "Steering Accessories": {
      image: "assets/images/showcase-acc/steering-accessories.jpg",
      kicker: "COCKPIT",
      categoryType: "STEERING TRIM",
      collection: "Leather Wraps · Carbon",
      fitment: "CUSTOM STEERING WHEELS",
      desc: "Hand-stitched leather steering wraps, forged carbon accents and sport grip covers crafted for tactile driving precision."
    },
    "Pillows & Headrests": {
      image: "assets/images/showcase-acc/pillows-headrests.jpg",
      kicker: "COMFORT",
      categoryType: "CABIN COMFORT",
      collection: "Neck Pillows · Cushions",
      fitment: "UNIVERSAL SEAT FIT",
      desc: "Ergonomic suede neck pillows and contoured seat cushions tailored for supportive posture on every journey."
    }
  };

  // Visible FAQ content — mirrors the FAQPage structured data in /seo/shared.mjs
  // so the on-page Q&A and the JSON-LD stay in sync (AEO).
  const HOME_FAQS = [
    {
      q: "What are automotive window films?",
      a: "Automotive window films are thin, optical-grade laminates applied to a car's glass to manage solar heat, ultraviolet radiation and glare while keeping the view clear. RaceX window films from Royal Car Accessories are installed on side and rear glass, with fitment confirmed for your specific vehicle at the Vijayawada studio."
    },
    {
      q: "What are the benefits of automotive window films?",
      a: "Quality films reduce cabin heat load, block a high share of ultraviolet radiation, cut glare, help protect interior trims and upholstery from fading, and add daytime privacy. RaceX films are built for solar heat control with optical clarity so night driving stays comfortable."
    },
    {
      q: "What is the difference between carbon-infused and nano-ceramic films?",
      a: "RaceX RXG is a carbon-infused film with a 3-year stated warranty, while RXC is a nano-ceramic film with a 5-year stated warranty. Carbon-infused films use carbon particles for heat and glare control at an accessible price point; nano-ceramic films use ceramic nano-particles for strong infrared rejection and clarity. Both RaceX films are non-metallic, are stated to block up to 99% of UV rays and reject up to 89% of infrared rays."
    },
    {
      q: "How do automotive films help reduce solar heat?",
      a: "The sun's heat reaches the cabin mainly as visible light and infrared radiation. Solar-control films reject a portion of infrared energy and absorb or reflect part of the visible spectrum, so less heat enters through the glass and the air-conditioning system has less work to do."
    },
    {
      q: "How does UV protection work?",
      a: "Ultraviolet radiation carries little heat but causes interior fading and skin exposure. UV-blocking window films capture UV rays before they pass through the glass, helping protect dashboards, seats and occupants. RaceX films are stated to block up to 99% of UV rays."
    },
    {
      q: "What is infrared rejection?",
      a: "Infrared (IR) radiation is the invisible part of sunlight that carries most of the heat. Infrared rejection describes how much of that IR energy a film prevents from passing through glass. Higher IR rejection generally means less radiant heat inside the car, although total heat control also depends on visible light transmission and film construction."
    },
    {
      q: "Do non-metallic films affect GPS connectivity?",
      a: "No. RaceX carbon-infused (RXG) and nano-ceramic (RXC) films are non-metallic, so they do not use the metal layers that can weaken GPS, mobile signal, Wi-Fi or keyless-entry reception. That makes them a practical choice for modern connected cars."
    },
    {
      q: "How should automotive window films be maintained?",
      a: "Follow the fitter's curing advice, which usually means keeping windows rolled up and avoiding cleaning for the first few days after installation. After that, clean with a soft microfibre cloth and a mild soap-and-water solution. Avoid ammonia-based glass cleaners, abrasive pads and sharp scrapers, which can scratch the film surface."
    },
    {
      q: "How do I select the appropriate RaceX film?",
      a: "Compare RXG and RXC by warranty period, heat-rejection expectations, visibility at night and budget. RXC nano-ceramic is the premium pick for stronger infrared rejection and clarity with a 5-year stated warranty; RXG carbon-infused is the value-focused 3-year option. Share your car model and usage with the studio so fitment and permitted visible-light transmission can be confirmed."
    },
    {
      q: "Where is Royal Car Accessories located in Vijayawada?",
      a: "Royal Car Accessories is at #2B, Beside New Andhra Hospital, Beside 5th Number Bus Stop, Governorpet, Vijayawada – 520002, Andhra Pradesh. Call 63099 41111 or email royalaccessories7712racex@gmail.com to confirm availability and book a fitting slot."
    },
    {
      q: "Are automotive window films legal in India?",
      a: "Indian vehicle glazing is regulated under the Central Motor Vehicles Rules and applicable standards, which specify permitted visible light transmission and other conditions. UV rejection or infrared rejection on its own does not make an installation road-legal. Royal Car Accessories confirms permitted film options for your vehicle and explains compliance before fitting; this information is technical and not legal advice."
    }
  ];

  function isGlassFilmProduct(product) {
    return /glass\s*film|window\s*film|sun\s*film|tint/i.test(
      [product && product.category, product && product.name, product && product.slug].filter(Boolean).join(" ")
    );
  }

  function preloadServiceImages() {
    Object.values(SHOWCASE_ACCESSORY_MEDIA).forEach((entry) => {
      if (!entry || !entry.image || serviceImageCache.has(entry.image)) return;
      const img = new Image();
      img.decoding = "async";
      img.src = entry.image;
      const warm = () => {
        if (typeof img.decode === "function") {
          img.decode().catch(() => { });
        }
      };
      if (img.complete) warm();
      else img.addEventListener("load", warm, { once: true });
      serviceImageCache.set(entry.image, img);
    });
  }

  // One arrow style for the whole site. Text arrows (→ ‹ ▾) come from whatever
  // font the device has, so they changed shape and height from page to page.
  const icoSvg = (name, d) =>
    `<svg class="ico ico-${name}" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d}" /></svg>`;
  const ICO = {
    right: icoSvg("right", "M3 8h10M9 4l4 4-4 4"),
    left: icoSvg("left", "M13 8H3M7 4 3 8l4 4"),
    chevron: icoSvg("chevron", "M6 3.5 10.5 8 6 12.5")
  };

  // ---- Utilities ----
  // Broken-image fallbacks live here, not in onerror="", so the site's security
  // policy can refuse every inline script.
  document.addEventListener("error", (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement)) return;
    if (img.hasAttribute("data-img-missing")) {
      img.parentElement?.classList.add("is-missing");
    } else if (img.dataset.imgFallback) {
      const span = document.createElement("span");
      span.className = img.dataset.imgFallback;
      span.textContent = img.dataset.imgText || "";
      img.replaceWith(span);
    }
  }, true);

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /** Price rendered as a glossy chip; enquiry / not-applicable values get their own state. */
  function priceChipHtml(value) {
    const text = String(value == null ? "" : value);
    let cls = "price-chip";
    if (/not applicable/i.test(text)) cls += " is-dash";
    else if (/enquiry/i.test(text)) cls += " is-muted";
    return `<span class="${cls}">${escapeHtml(text)}</span>`;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function whatsappUrl(message) {
    const num = CFG.contact.whatsappNumber;
    const text = message ? "?text=" + encodeURIComponent(message) : "";
    return "https://wa.me/" + num + text;
  }

  function frameFileName(prefix, indexOneBased, pad, ext) {
    return prefix + String(indexOneBased).padStart(pad, "0") + "." + ext;
  }

  function getFrameUrl(kind, zeroIndex) {
    const spec = CFG.frames[kind];
    if (Array.isArray(spec.clips) && spec.clips.length) {
      const versionSuffix = kind === "hero" ? "?v=20261217red" : "";
      let remaining = zeroIndex;
      for (let i = 0; i < spec.clips.length; i++) {
        const clip = spec.clips[i];
        if (remaining < clip.count) {
          return clip.dir + "/" + frameFileName(clip.prefix, remaining + 1, clip.pad, clip.ext) + versionSuffix;
        }
        remaining -= clip.count;
      }
      const lastClip = spec.clips[spec.clips.length - 1];
      return lastClip.dir + "/" + frameFileName(lastClip.prefix, lastClip.count, lastClip.pad, lastClip.ext) + versionSuffix;
    }
    const dir = framePool.isMobile ? spec.mobileDir : spec.desktopDir;
    return dir + "/" + frameFileName(spec.prefix, zeroIndex + 1, spec.pad, spec.ext);
  }

  function renderBackBarHtml(fallbackHash, rightHtml = "") {
    return `
      <div class="page-top-bar">
        <button type="button" class="page-back-btn" data-back-btn data-back-fallback="${escapeHtml(fallbackHash)}" aria-label="Go back">
          ${ICO.left}
          <span>BACK</span>
        </button>
        ${rightHtml}
      </div>
    `;
  }

  function goBackInRouter(fallbackHash) {
    if (navHistoryStack.length > 0 && activeHistoryIdx > 0) {
      window.history.back();
      return;
    }
    window.location.hash = fallbackHash || "#/shop";
  }

  function mediaSlotHtml({ src, alt, fallbackName, cls = "", lazy = true }) {
    const fileLabel = fallbackName || (src ? src.split("/").pop() : "IMAGE");
    return `
      <div class="media-slot ${cls}">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" decoding="async" ${lazy ? 'loading="lazy"' : ""}
             data-img-missing />
        <div class="media-fallback">
          <span class="media-fallback-tag">IMAGE PENDING</span>
          <span class="media-fallback-name">${escapeHtml(fileLabel)}</span>
        </div>
      </div>
    `;
  }

  function syncFrameResolutionForViewport() {
    const mobileNow = window.innerWidth < CFG.frames.mobileBreakpoint;
    if (framePool.isMobile === mobileNow) return;
    framePool.isMobile = mobileNow;
    const heroUsesClips = Array.isArray(CFG.frames.hero.clips) && CFG.frames.hero.clips.length > 0;
    if (!heroUsesClips) {
      framePool.hero = new Array(CFG.frames.hero.count);
      framePool.heroLoaded = new Array(CFG.frames.hero.count).fill(false);
    }
    framePool.dismantle = new Array(CFG.frames.dismantle.count);
    framePool.dismantleLoaded = new Array(CFG.frames.dismantle.count).fill(false);
    framePool.streamingStarted = false;
    if (currentRoute === "home") {
      startFramePreloading(false);
    }
  }

  function updateMotionClasses() {
    document.body.classList.toggle("reduced-motion", reducedMotionQuery.matches);
    document.body.classList.toggle("has-fine-cursor", canUseCustomCursor());
  }

  // ---- Minimal Circular Custom Cursor (desktop fine-pointer only) ----
  function initCustomCursor() {
    const cursorEl = document.getElementById("hz-cursor");
    if (!cursorEl) return;
    const ringEl = cursorEl.querySelector(".hz-cursor-ring");
    const dotEl = cursorEl.querySelector(".hz-cursor-dot");
    if (!ringEl || !dotEl) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let hasMoved = false;
    let insideWin = true;
    let overNativeOnly = false;
    let isHoveringInteractive = false;
    let cursorRaf = null;
    let clickPulseTimer = null;
    let lastTs = performance.now();

    const INTERACTIVE_SEL =
      'a, button:not(:disabled), [role="button"]:not([aria-disabled="true"]), summary, .service-slide, .hero-marquee-item, .marquee-cat-btn, .product-card-link, .hairline-row, .page-back-btn, .floating-home, .callout-card-btn, .callout-dot-btn, label[for], input[type="submit"]:not(:disabled), input[type="button"]:not(:disabled), input[type="checkbox"]:not(:disabled), input[type="radio"]:not(:disabled), [data-cursor]';

    function isNativeCursorControl(el) {
      if (!el || el.nodeType !== 1) return false;
      if (el.closest('button:disabled, input:disabled, [aria-disabled="true"]')) return true;
      const tag = el.tagName;
      if (tag === "TEXTAREA" || tag === "SELECT") return true;
      if (tag === "INPUT") {
        const t = (el.getAttribute("type") || "text").toLowerCase();
        return ["text", "email", "tel", "password", "number", "search", "url"].includes(t);
      }
      return Boolean(el.closest('[contenteditable="true"]'));
    }

    function applyDotPosition() {
      dotEl.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    }

    function applyRingPosition() {
      ringEl.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;
    }

    function syncVisibility() {
      const enabled = canUseCustomCursor();
      cursorEl.classList.toggle("is-visible", enabled && hasMoved && insideWin);
      cursorEl.classList.toggle("is-native-hidden", enabled && overNativeOnly);
      cursorEl.classList.toggle("is-hover", enabled && isHoveringInteractive && !overNativeOnly);
    }

    function tickCursor(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      if (!canUseCustomCursor() || !hasMoved || !insideWin) {
        cursorRaf = null;
        return;
      }

      const ease = 1 - Math.exp(-16 * dt);
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;

      const settled = Math.abs(mouseX - ringX) < 0.15 && Math.abs(mouseY - ringY) < 0.15;
      if (settled) {
        ringX = mouseX;
        ringY = mouseY;
      }
      applyRingPosition();

      if (!settled) {
        cursorRaf = requestAnimationFrame(tickCursor);
      } else {
        cursorRaf = null;
      }
    }

    function ensureCursorLoop() {
      if (cursorRaf === null && canUseCustomCursor() && hasMoved && insideWin) {
        lastTs = performance.now();
        cursorRaf = requestAnimationFrame(tickCursor);
      }
    }

    window.addEventListener(
      "pointermove",
      (ev) => {
        if (!canUseCustomCursor()) return;
        if (ev.pointerType && ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;

        mouseX = ev.clientX;
        mouseY = ev.clientY;
        insideWin = true;
        if (!hasMoved) {
          hasMoved = true;
          ringX = mouseX;
          ringY = mouseY;
          applyRingPosition();
        }
        applyDotPosition();

        const targetEl = ev.target && ev.target.nodeType === 1 ? ev.target : null;
        overNativeOnly = isNativeCursorControl(targetEl);
        isHoveringInteractive = Boolean(targetEl && !overNativeOnly && targetEl.closest(INTERACTIVE_SEL));
        syncVisibility();
        ensureCursorLoop();
      },
      { passive: true }
    );

    window.addEventListener(
      "pointerdown",
      (ev) => {
        if (!canUseCustomCursor()) return;
        if (ev.pointerType && ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
        cursorEl.classList.add("is-clicking");
        clearTimeout(clickPulseTimer);
        clickPulseTimer = window.setTimeout(() => {
          cursorEl.classList.remove("is-clicking");
        }, 180);
      },
      { passive: true }
    );

    window.addEventListener(
      "pointerup",
      () => {
        if (!cursorEl.classList.contains("is-clicking")) return;
        clearTimeout(clickPulseTimer);
        clickPulseTimer = window.setTimeout(() => {
          cursorEl.classList.remove("is-clicking");
        }, 90);
      },
      { passive: true }
    );

    document.addEventListener(
      "mouseleave",
      () => {
        insideWin = false;
        syncVisibility();
      },
      { passive: true }
    );

    window.addEventListener(
      "blur",
      () => {
        insideWin = false;
        cursorEl.classList.remove("is-clicking");
        syncVisibility();
      },
      { passive: true }
    );

    const onCapChange = () => {
      updateMotionClasses();
      if (!canUseCustomCursor() && cursorRaf !== null) {
        cancelAnimationFrame(cursorRaf);
        cursorRaf = null;
      }
      syncVisibility();
    };
    finePointerQuery.addEventListener("change", onCapChange);
    coarsePointerQuery.addEventListener("change", onCapChange);
    reducedMotionQuery.addEventListener("change", onCapChange);
    window.addEventListener("resize", onCapChange, { passive: true });
  }

  // ---- Chrome Initialization (Footer, Contact, Badges) ----
  function syncGlobalChrome() {
    const addr = CFG.contact.address;
    const footerAddr = document.getElementById("footer-address");
    const mobileAddr = document.getElementById("mobile-menu-addr");
    const footerPhone = document.getElementById("footer-phone");
    const footerEmail = document.getElementById("footer-email");
    const footerHours = document.getElementById("footer-hours");
    const footerCopy = document.getElementById("footer-copyright");
    const floatingWa = document.getElementById("floating-wa");

    if (footerAddr) footerAddr.textContent = addr;
    if (mobileAddr) mobileAddr.textContent = addr;
    if (footerPhone) {
      footerPhone.textContent = CFG.contact.phoneDisplay;
      footerPhone.href = "tel:" + CFG.contact.phoneTel;
    }
    if (footerEmail) {
      if (CFG.contact.email) {
        footerEmail.textContent = CFG.contact.email;
        footerEmail.href = "mailto:" + CFG.contact.email;
        footerEmail.hidden = false;
      } else {
        footerEmail.remove();
      }
    }
    if (footerHours) footerHours.textContent = CFG.contact.hours;
    if (footerCopy) footerCopy.textContent = CFG.brand.copyright;
    if (floatingWa) {
      floatingWa.href = whatsappUrl("Hi ROYAL ACCESSORIES, I have a question about upgrades/accessories.");
    }

    updateAuthLinks();
    updateCartBadges();
  }

  function updateAuthLinks() {
    const user = STORE.auth.getUser();
    const avatarSvg = navAuthLink ? navAuthLink.querySelector(".nav-avatar-svg") : null;
    const avatarInitial = navAuthLink ? navAuthLink.querySelector(".nav-avatar-initial") : null;

    if (user) {
      const firstName = user.name.split(/\s+/)[0] || "Account";
      const initial = firstName.charAt(0).toUpperCase() || "A";
      if (navAuthLink) {
        navAuthLink.classList.add("is-authenticated");
        navAuthLink.href = "#/account";
        navAuthLink.setAttribute("aria-label", firstName + " Account");
        navAuthLink.setAttribute("title", firstName + " · Account");
        if (avatarSvg) avatarSvg.hidden = true;
        if (avatarInitial) {
          avatarInitial.textContent = initial;
          avatarInitial.hidden = false;
        }
      }
      if (mobileMenuAuthLink) {
        mobileMenuAuthLink.textContent = firstName.toUpperCase() + " · ACCOUNT";
        mobileMenuAuthLink.href = "#/account";
      }
      if (footerAuthLink) {
        footerAuthLink.textContent = "Account (" + firstName + ")";
        footerAuthLink.href = "#/account";
      }
    } else {
      if (navAuthLink) {
        navAuthLink.classList.remove("is-authenticated");
        navAuthLink.href = "#/login";
        navAuthLink.setAttribute("aria-label", "Login or register");
        navAuthLink.setAttribute("title", "Login");
        if (avatarSvg) avatarSvg.hidden = false;
        if (avatarInitial) {
          avatarInitial.textContent = "";
          avatarInitial.hidden = true;
        }
      }
      if (mobileMenuAuthLink) {
        mobileMenuAuthLink.textContent = "LOGIN";
        mobileMenuAuthLink.href = "#/login";
      }
      if (footerAuthLink) {
        footerAuthLink.textContent = "Login";
        footerAuthLink.href = "#/login";
      }
    }
  }

  window.addEventListener("royal:cart-added", () => {
    updateCartBadges();
    syncQuickAddControls(document);
    triggerCartTruckAnimation();
  });

  function updateCartBadges() {
    const count = STORE.getCartCount();
    if (navCartCount) navCartCount.textContent = String(count);
    if (mobileMenuCartCount) mobileMenuCartCount.textContent = String(count);
  }

  let cartAnimTimer = null;
  function triggerCartTruckAnimation() {
    if (!navCartBtn || reducedMotionQuery.matches) return;
    navCartBtn.classList.remove("is-truck-animating");
    void navCartBtn.offsetWidth;
    navCartBtn.classList.add("is-truck-animating");
    clearTimeout(cartAnimTimer);
    cartAnimTimer = window.setTimeout(() => {
      navCartBtn.classList.remove("is-truck-animating");
    }, 820);
  }

  function getNavFlushTop(el) {
    if (!el) return 0;
    const navBottom = navEl ? navEl.getBoundingClientRect().bottom : 82;
    return Math.max(0, Math.ceil(el.getBoundingClientRect().top + window.scrollY - navBottom));
  }

  let pendingSectionAlignCancel = null;
  function cancelPendingSectionAlign() {
    if (typeof pendingSectionAlignCancel === "function") {
      pendingSectionAlignCancel();
      pendingSectionAlignCancel = null;
    }
  }

  function scrollToWithNavOffset(el, { instant = false, settle = false } = {}) {
    if (!el) return;
    cancelPendingSectionAlign();
    const top = getNavFlushTop(el);
    window.scrollTo({
      top,
      behavior: instant || reducedMotionQuery.matches ? "auto" : "smooth"
    });
    if (settle) {
      let stopped = false;
      const onUserScroll = () => stop();
      const align = () => {
        if (stopped || !el.isConnected) return;
        const freshTop = getNavFlushTop(el);
        if (Math.abs(window.scrollY - freshTop) > 1) {
          window.scrollTo({ top: freshTop, behavior: "auto" });
        }
      };
      const t1 = window.setTimeout(align, 120);
      const t2 = window.setTimeout(align, 380);
      const t3 = window.setTimeout(() => stop(), 1400);
      const onProducts = () => align();
      const stop = () => {
        if (stopped) return;
        stopped = true;
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        window.removeEventListener("wheel", onUserScroll);
        window.removeEventListener("touchstart", onUserScroll);
        window.removeEventListener("keydown", onUserScroll);
        window.removeEventListener("racex:products-ready", onProducts);
        if (pendingSectionAlignCancel === stop) pendingSectionAlignCancel = null;
      };
      window.addEventListener("wheel", onUserScroll, { passive: true });
      window.addEventListener("touchstart", onUserScroll, { passive: true });
      window.addEventListener("keydown", onUserScroll, { passive: true });
      window.addEventListener("racex:products-ready", onProducts);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => align()).catch(() => {});
      }
      pendingSectionAlignCancel = stop;
    }
  }

  // ---- Preloader & Frame Streaming ----
  async function loadSingleFrame(kind, index, shouldDecode = true) {
    return new Promise((resolve) => {
      if (kind === "hero" && framePool.heroLoaded[index]) return resolve();
      if (kind === "dismantle" && framePool.dismantleLoaded[index]) return resolve();

      const img = new Image();
      img.decoding = "async";
      img.src = getFrameUrl(kind, index);

      const finish = () => {
        const markReady = () => {
          if (kind === "hero") {
            framePool.hero[index] = img;
            framePool.heroLoaded[index] = true;
          } else {
            framePool.dismantle[index] = img;
            framePool.dismantleLoaded[index] = true;
          }
          frameLoadedTick++;
          resolve();
        };

        if (shouldDecode && typeof img.decode === "function") {
          img.decode().then(markReady).catch(markReady);
        } else {
          markReady();
        }
      };

      img.onload = finish;
      img.onerror = () => resolve();
    });
  }

  async function runQueuedLoads(tasks, concurrency = 4, shouldContinue = null) {
    let cursor = 0;
    async function worker() {
      while (cursor < tasks.length) {
        if (shouldContinue && !shouldContinue()) return;
        const current = cursor++;
        await tasks[current]();
      }
    }
    const workers = [];
    for (let i = 0; i < Math.min(concurrency, tasks.length); i++) {
      workers.push(worker());
    }
    await Promise.all(workers);
  }

  async function startFramePreloading(withOverlay) {
    if (framePool.streamingStarted) return;
    framePool.streamingStarted = true;

    const batchCount = Math.min(CFG.frames.preloadBatchHero, CFG.frames.hero.count);

    if (withOverlay && !preloaderStarted && !reducedMotionQuery.matches) {
      preloaderStarted = true;
      preloaderEl.classList.remove("is-hidden");
      let done = 0;
      const tasks = [];
      for (let i = 0; i < batchCount; i++) {
        tasks.push(async () => {
          await loadSingleFrame("hero", i, true);
          done++;
          const pct = Math.round((done / batchCount) * 100);
          if (preloaderBar) preloaderBar.style.transform = `scaleX(${pct / 100})`;
          if (preloaderPct) preloaderPct.textContent = String(pct).padStart(3, "0");
        });
      }
      await runQueuedLoads(tasks, 6);
      preloaderFinished = true;
      preloaderEl.classList.add("is-hidden");
    } else {
      preloaderFinished = true;
      preloaderEl.classList.add("is-hidden");
      const firstBatch = [];
      for (let i = 0; i < batchCount; i++) {
        firstBatch.push(() => loadSingleFrame("hero", i, true));
      }
      await runQueuedLoads(firstBatch, 4, () => currentRoute === "home");
    }

    // Stream remaining hero frames gently ONLY while on Home
    // (skip unused legacy dismantle frames — #section-dismantle now uses the 3D Showroom).
    const totalHero = CFG.frames.hero.count;
    const seenHero = new Set();
    for (let i = 0; i < batchCount; i++) seenHero.add(i);
    const restHero = [];
    const queueHero = (idx) => {
      if (idx >= 0 && idx < totalHero && !seenHero.has(idx)) {
        seenHero.add(idx);
        restHero.push(() => loadSingleFrame("hero", idx, false));
      }
    };
    if (Array.isArray(CFG.frames.hero.clips)) {
      let boundary = 0;
      CFG.frames.hero.clips.forEach((clip) => {
        if (boundary > 0) {
          queueHero(boundary - 1);
          queueHero(boundary);
        }
        boundary += clip.count;
      });
    }
    queueHero(totalHero - 1);
    [16, 8, 4, 2, 1].forEach((stride) => {
      for (let i = batchCount; i < totalHero; i += stride) queueHero(i);
    });

    await runQueuedLoads(restHero, 2, () => currentRoute === "home");
    if (currentRoute !== "home") {
      // Allow resuming gracefully if the user returns to Home later
      framePool.streamingStarted = false;
    }
  }

  function findNearestLoadedImage(kind, targetIndex) {
    const arr = kind === "hero" ? framePool.hero : framePool.dismantle;
    const loaded = kind === "hero" ? framePool.heroLoaded : framePool.dismantleLoaded;
    if (loaded[targetIndex] && arr[targetIndex]) return arr[targetIndex];
    for (let offset = 1; offset < arr.length; offset++) {
      const prev = targetIndex - offset;
      if (prev >= 0 && loaded[prev] && arr[prev]) return arr[prev];
      const next = targetIndex + offset;
      if (next < arr.length && loaded[next] && arr[next]) return arr[next];
    }
    return null;
  }

  function smoothstep01(t) {
    const c = clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  }

  // Localized bottom-right Gemini sparkle removal on rendered video frames
  function removeCornerSparkle(ctx, drawX, drawY, drawW, drawH, canvasW, canvasH) {
    if (drawW < 40 || drawH < 40) return;

    const px0 = Math.floor(drawX + drawW * 0.880);
    const py0 = Math.floor(drawY + drawH * 0.790);
    const px1 = Math.ceil(drawX + drawW * 0.931);
    const py1 = Math.ceil(drawY + drawH * 0.874);

    const x0 = Math.max(0, px0);
    const y0 = Math.max(0, py0);
    const x1 = Math.min(canvasW, px1);
    const y1 = Math.min(canvasH, py1);
    const pw = x1 - x0;
    const ph = y1 - y0;
    if (pw < 2 || ph < 2) return;

    const padX = Math.max(8, Math.round(pw * 0.4));
    const padY = Math.max(6, Math.round(ph * 0.3));
    const rx = Math.max(0, x0 - padX);
    const rxEnd = Math.min(canvasW, x1 + padX);
    const ry = Math.max(0, y0 - padY);
    const ryEnd = Math.min(canvasH, y1 + padY);
    const rw = rxEnd - rx;
    const rh = ryEnd - ry;

    const leftSpan = x0 - rx;
    const rightSpan = rxEnd - x1;
    const topSpan = y0 - ry;
    const bottomSpan = ryEnd - y1;
    if ((leftSpan < 2 && rightSpan < 2) || (topSpan < 2 && bottomSpan < 2)) return;

    const imgData = ctx.getImageData(rx, ry, rw, rh);
    const d = imgData.data;
    const localStartX = x0 - rx;
    const localEndX = x1 - rx;
    const localStartY = y0 - ry;
    const localEndY = y1 - ry;
    const cx = localStartX + pw * 0.5;
    const cy = localStartY + ph * 0.5;
    const halfW = Math.max(1, pw * 0.5);
    const halfH = Math.max(1, ph * 0.5);

    for (let ly = localStartY; ly < localEndY; ly++) {
      const rowOff = ly * rw * 4;
      const ny = Math.abs((ly + 0.5 - cy) / halfH);
      const envHalfX = Math.max(0, Math.floor(halfW * Math.pow(Math.max(0, 1.25 - Math.pow(ny, 0.82)), 1 / 0.82)));
      const cleanLeft = Math.max(0, Math.round(cx - envHalfX) - 1);
      const cleanRight = Math.min(rw - 1, Math.round(cx + envHalfX) + 1);

      for (let lx = localStartX; lx < localEndX; lx++) {
        const nx = Math.abs((lx + 0.5 - cx) / halfW);
        const starDist = Math.pow(nx, 0.82) + Math.pow(ny, 0.82);
        if (starDist >= 1.25) continue;

        const alpha = smoothstep01((1.25 - starDist) / 0.22);
        const envHalfY = Math.max(0, Math.floor(halfH * Math.pow(Math.max(0, 1.25 - Math.pow(nx, 0.82)), 1 / 0.82)));
        const cleanTop = Math.max(0, Math.round(cy - envHalfY) - 1);
        const cleanBottom = Math.min(rh - 1, Math.round(cy + envHalfY) + 1);

        const spanU = cleanRight > cleanLeft ? (lx - cleanLeft) / (cleanRight - cleanLeft) : 0.5;
        const spanV = cleanBottom > cleanTop ? (ly - cleanTop) / (cleanBottom - cleanTop) : 0.5;
        const outIdx = rowOff + lx * 4;

        const sampL = leftSpan >= 2 ? Math.max(0, cleanLeft - Math.min(leftSpan - 1, Math.max(0, lx - cleanLeft))) : cleanRight;
        const sampR = rightSpan >= 2 ? Math.min(rw - 1, cleanRight + Math.min(rightSpan - 1, Math.max(0, cleanRight - lx))) : cleanLeft;
        const sampT = topSpan >= 2 ? Math.max(0, cleanTop - Math.min(topSpan - 1, Math.max(0, ly - cleanTop))) : cleanBottom;
        const sampB = bottomSpan >= 2 ? Math.min(rh - 1, cleanBottom + Math.min(bottomSpan - 1, Math.max(0, cleanBottom - ly))) : cleanTop;

        const sLIdx = rowOff + sampL * 4;
        const sRIdx = rowOff + sampR * 4;
        const eLIdx = rowOff + cleanLeft * 4;
        const eRIdx = rowOff + cleanRight * 4;

        const sTIdx = (sampT * rw + lx) * 4;
        const sBIdx = (sampB * rw + lx) * 4;
        const eTIdx = (cleanTop * rw + lx) * 4;
        const eBIdx = (cleanBottom * rw + lx) * 4;

        for (let c = 0; c < 3; c++) {
          const hRecon = (d[sLIdx + c] * (1 - spanU) + d[sRIdx + c] * spanU) * 0.6 +
            (d[eLIdx + c] * (1 - spanU) + d[eRIdx + c] * spanU) * 0.4;
          const vRecon = (d[sTIdx + c] * (1 - spanV) + d[sBIdx + c] * spanV) * 0.6 +
            (d[eTIdx + c] * (1 - spanV) + d[eBIdx + c] * spanV) * 0.4;
          const recon = hRecon * 0.5 + vRecon * 0.5;
          d[outIdx + c] = Math.round(d[outIdx + c] * (1 - alpha) + recon * alpha);
        }
      }
    }

    ctx.putImageData(imgData, rx, ry);
  }

  function createHeroGoldRenderer(canvas) {
    if (!canvas) return null;
    const gl =
      canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: false }) ||
      canvas.getContext("experimental-webgl", { alpha: false, antialias: false });
    if (!gl) return null;

    const vertSrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const fragSrc = `
      precision mediump float;
      varying vec2 vUv;
      uniform sampler2D uTex;
      uniform vec2 uCanvasSize;
      uniform vec2 uImgSize;
      uniform float uTime;
      uniform float uFrameIdx;
      uniform float uIsPortrait;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.04 + vec2(11.3, 7.1);
          a *= 0.5;
        }
        return v;
      }

      // Rich burnished Metallic Gold palette (deep bronze -> antique gold -> royal gold -> warm champagne peak)
      // Carefully balanced so highlights gleam like real molten gold and never clip into lemon yellow.
      vec3 goldRamp(float e) {
        // Exact sampled RaceX logo gold ramp on pure neutral black (#000000)
        vec3 cVoid   = vec3(0.000, 0.000, 0.000); // #000000 (racex-logo-og.jpg background)
        vec3 cDeep   = vec3(0.424, 0.282, 0.035); // #6C4809 (deep bevel bronze)
        vec3 cGold   = vec3(0.800, 0.612, 0.176); // #CC9C2D (primary RaceX gold body)
        vec3 cPeak   = vec3(0.984, 0.757, 0.192); // #FBC131 (exact peak gold pixel in RACE)

        vec3 col = mix(cVoid, cDeep, smoothstep(0.05, 0.34, e));
        col = mix(col, cGold, smoothstep(0.32, 0.68, e));
        col = mix(col, cPeak, smoothstep(0.66, 1.00, e));
        return col;
      }

      float inBox(vec2 uv, vec4 b, float feather) {
        float x = smoothstep(b.x - feather, b.x, uv.x) * (1.0 - smoothstep(b.z, b.z + feather, uv.x));
        float y = smoothstep(b.y - feather, b.y, uv.y) * (1.0 - smoothstep(b.w, b.w + feather, uv.y));
        return x * y;
      }

      float ellipseMask(vec2 uv, vec2 c, vec2 r, float feather) {
        vec2 d = (uv - c) / max(r, vec2(0.001));
        return 1.0 - smoothstep(1.0 - feather, 1.0 + feather, length(d));
      }

      void main() {
        vec2 uv = vUv;
        float cAspect = uCanvasSize.x / max(uCanvasSize.y, 1.0);
        float iAspect = uImgSize.x / max(uImgSize.y, 1.0);

        vec2 imgUv = uv;
        float edgeAlpha = 1.0;

        if (uIsPortrait < 0.5) {
          // Desktop landscape: exact full-bleed cover fit
          if (cAspect > iAspect) {
            float sy = iAspect / cAspect;
            imgUv.y = 0.5 + (uv.y - 0.5) * sy;
          } else {
            float sx = cAspect / iAspect;
            imgUv.x = 0.5 + (uv.x - 0.5) * sx;
          }
        } else {
          // Mobile portrait: uncropped car cleanly scaled + feathered into obsidian gold studio
          float drawW = 1.22;
          float drawH = (drawW * cAspect) / iAspect;
          float topY = max(0.16, 0.265);
          imgUv.x = 0.5 + (uv.x - 0.5) / drawW;
          imgUv.y = (uv.y - topY) / drawH;
          float inside = step(0.0, imgUv.y) * step(imgUv.y, 1.0);
          float topFade = smoothstep(0.0, 0.20, imgUv.y);
          float botFade = 1.0 - smoothstep(0.80, 1.0, imgUv.y);
          edgeAlpha = inside * topFade * botFade;
        }

        // Remove faint grey corner sparkle watermark in bottom-right corner
        vec2 sampleUv = clamp(imgUv, 0.0, 1.0);
        float wmMask = inBox(sampleUv, vec4(0.876, 0.785, 0.934, 0.906), 0.014);
        vec3 rawCol = texture2D(uTex, sampleUv).rgb;
        if (wmMask > 0.01) {
          vec3 cleanFloor = texture2D(uTex, clamp(sampleUv - vec2(0.075, 0.0), 0.0, 1.0)).rgb;
          rawCol = mix(rawCol, cleanFloor, wmMask);
        }

        // Clip-aware car silhouette & red tail-light protection masks (verified across f2..f5)
        float f = uFrameIdx;
        float t2 = clamp(f / 95.0, 0.0, 1.0);
        float t3 = clamp((f - 96.0) / 95.0, 0.0, 1.0);
        float w2 = 1.0 - smoothstep(78.0, 96.0, f);
        float w3 = smoothstep(78.0, 96.0, f) * (1.0 - smoothstep(174.0, 192.0, f));
        float w4 = smoothstep(174.0, 192.0, f) * (1.0 - smoothstep(270.0, 288.0, f));
        float w5 = smoothstep(270.0, 288.0, f);

        // Car body silhouette mask (blocks live smoke overlay from washing over the glossy jet-black paint)
        vec2 c2 = vec2(0.50, 0.58); vec2 r2 = mix(vec2(0.215, 0.245), vec2(0.088, 0.115), t2);
        vec2 c3 = vec2(0.49, 0.57); vec2 r3 = mix(vec2(0.088, 0.115), vec2(0.335, 0.185), t3);
        vec2 c4 = vec2(0.49, 0.56); vec2 r4 = vec2(0.335, 0.205);
        vec2 c5 = vec2(0.50, 0.57); vec2 r5 = vec2(0.305, 0.235);

        float carMask = clamp(
          ellipseMask(sampleUv, c2, r2, 0.22) * w2 +
          ellipseMask(sampleUv, c3, r3, 0.22) * w3 +
          ellipseMask(sampleUv, c4, r4, 0.22) * w4 +
          ellipseMask(sampleUv, c5, r5, 0.22) * w5,
          0.0, 1.0
        );

        // Exact pixel separation: keep pure jet-black paint, cool-white headlights & badges neutral;
        // convert ALL red/pink flames, smoke, road speckles & body reflections into metallic gold,
        // preserving ONLY the actual rear LED tail lights scaled cleanly with the vehicle.
        float luma = dot(rawCol, vec3(0.2126, 0.7152, 0.0722));
        float maxC = max(rawCol.r, max(rawCol.g, rawCol.b));
        float minC = min(rawCol.r, min(rawCol.g, rawCol.b));
        float sat = (maxC - minC) / max(maxC, 0.0001);
        float rExcess = max(0.0, rawCol.r - max(rawCol.g, rawCol.b));
        // Protect ONLY true cool/neutral whites & blues (headlights, BMW roundel, chrome) — NEVER pink/red glow!
        float isCoolWhite = smoothstep(0.74, 0.92, rawCol.b / max(rawCol.r, 0.001)) * smoothstep(0.72, 0.90, rawCol.g / max(rawCol.r, 0.001));

        // Local darkness check (4 samples): actual LED tail lights sit embedded in dark trunk paint
        float lUp    = dot(texture2D(uTex, clamp(sampleUv + vec2(0.0, -0.022), 0.0, 1.0)).rgb, vec3(0.2126, 0.7152, 0.0722));
        float lDown  = dot(texture2D(uTex, clamp(sampleUv + vec2(0.0,  0.022), 0.0, 1.0)).rgb, vec3(0.2126, 0.7152, 0.0722));
        float lLeft  = dot(texture2D(uTex, clamp(sampleUv + vec2(-0.022, 0.0), 0.0, 1.0)).rgb, vec3(0.2126, 0.7152, 0.0722));
        float lRight = dot(texture2D(uTex, clamp(sampleUv + vec2( 0.022, 0.0), 0.0, 1.0)).rgb, vec3(0.2126, 0.7152, 0.0722));
        float minNeigh = min(min(lUp, lDown), min(lLeft, lRight));
        float onDarkCarBody = 1.0 - smoothstep(0.04, 0.11, minNeigh);

        // Scale-tracked rear LED tail-light ellipses (zero overlap with roof, bonnet, side doors, or smoke!)
        float zoom2 = mix(1.0, 0.36, t2);
        vec2 tailC2 = vec2(0.50, 0.548);
        vec2 tailR2 = vec2(0.185, 0.036) * zoom2;
        float tailZone2 = ellipseMask(sampleUv, tailC2, tailR2, 0.25) * (1.0 - ellipseMask(sampleUv, tailC2, vec2(0.036 * zoom2, 0.05), 0.2));

        vec2 tailC3 = mix(vec2(0.50, 0.558), vec2(0.185, 0.535), t3);
        vec2 tailR3 = mix(vec2(0.068, 0.022), vec2(0.055, 0.024), t3);
        float tailZone3 = ellipseMask(sampleUv, tailC3, tailR3, 0.25);

        float tailZone4 = ellipseMask(sampleUv, vec2(0.175, 0.535), vec2(0.048, 0.024), 0.25);
        float tailZone = clamp(tailZone2 * w2 + tailZone3 * w3 + tailZone4 * w4, 0.0, 1.0);

        float isTailLed = tailZone * onDarkCarBody * smoothstep(0.46, 0.68, rawCol.r) * smoothstep(0.62, 0.86, sat) * (1.0 - smoothstep(0.16, 0.34, rawCol.g));

        // Convert ALL red/crimson/pink environmental flames, smoke, road speckles & body reflections to metallic gold
        float isFlameRed = smoothstep(0.020, 0.11, rExcess) * smoothstep(0.14, 0.42, sat) * (1.0 - isCoolWhite);
        float goldSelect = isFlameRed * (1.0 - isTailLed);

        // Real continuous domain-warped fBM fire & volumetric smoke field (runs independently of scroll!)
        vec2 fireP = vec2((uv.x - 0.5) * 3.1 * (uIsPortrait > 0.5 ? 0.72 : 1.0), (1.0 - uv.y) * 2.5);
        vec2 q = vec2(
          fbm(fireP + vec2(0.0, -uTime * 0.26)),
          fbm(fireP + vec2(5.2, -uTime * 0.34 + 1.3))
        );
        vec2 r = vec2(
          fbm(fireP + 2.3 * q + vec2(1.7, -uTime * 0.48)),
          fbm(fireP + 2.3 * q + vec2(8.3, -uTime * 0.62))
        );
        float smokeField = fbm(fireP * 1.2 + 1.8 * r + vec2(0.0, -uTime * 0.24));
        float rawFlame = fbm(fireP * 1.75 + 2.2 * r + vec2(0.0, -uTime * 0.60));
        float flameRidge = pow(clamp(1.0 - abs(rawFlame * 2.0 - 1.0), 0.0, 1.0), 2.35);
        float liveEnergy = clamp(smokeField * 0.48 + flameRidge * 0.68, 0.0, 1.0);

        // Transform existing flame/smoke/reflection pixels into high-contrast burnished metallic gold
        float rawE = clamp(max(luma * 1.04, rawCol.r * 0.86 - 0.08), 0.0, 1.0);
        float flameE = pow(smoothstep(0.11, 0.96, rawE), 1.32);
        float surge = mix(0.86, 0.70 + 0.36 * liveEnergy, 1.0 - carMask * 0.90);
        vec3 bakedGold = goldRamp(clamp(flameE * surge, 0.0, 0.98));

        // Preserve glossy neutral jet black & white badges/headlights/red LEDs intact
        vec3 baseCol = mix(rawCol, bakedGold, goldSelect);

        // Keep car body black deep & neutral (zero yellow haze on paint, windows, or diffuser)
        float pureBlackKeep = carMask * (1.0 - smoothstep(0.04, 0.16, maxC));
        baseCol = mix(baseCol, rawCol * 0.90, pureBlackKeep);

        // Independent volumetric metallic-gold fire & bronze smoke billowing behind flanks & floor
        float bgMask = 1.0 - carMask;
        float flankShape = smoothstep(0.08, 0.32, abs(uv.x - 0.5)) * 0.78 + 0.24;
        float vertShape = smoothstep(0.05, 0.55, uv.y) * (1.0 - smoothstep(0.75, 0.98, uv.y) * 0.48);
        float floorZone = smoothstep(0.74, 0.88, uv.y);

        float volDensity = smoothstep(0.36, 0.90, liveEnergy) * vertShape * flankShape;
        float shapedVol = pow(volDensity, 1.65) * (0.34 + 0.36 * smoothstep(0.12, 0.65, rawE + 0.14));
        vec3 liveGold = goldRamp(clamp(shapedVol * 0.95, 0.0, 0.96)) * bgMask;

        // Soft screen composite (never blows out into neon/lemon yellow!)
        vec3 finalCol = mix(vec3(0.014, 0.010, 0.006), baseCol, edgeAlpha);
        vec3 liveLayer = liveGold * 0.42;
        finalCol = 1.0 - (1.0 - finalCol) * (1.0 - liveLayer);

        // Subtle shimmering burnished gold reflection across wet floor
        float floorShimmer = floorZone * bgMask * smoothstep(0.38, 0.86, fbm(vec2(uv.x * 9.0, uv.y * 4.5 - uTime * 0.42))) * 0.16;
        finalCol = 1.0 - (1.0 - finalCol) * (1.0 - goldRamp(0.74) * floorShimmer);

        // Crisp floating champagne-gold sparks / embers (subtle, never noisy)
        vec2 sparkGrid = vec2(uv.x * 18.0, uv.y * 11.0 + uTime * 1.25);
        vec2 sCell = floor(sparkGrid);
        vec2 sF = fract(sparkGrid) - 0.5;
        float sSeed = hash21(sCell);
        vec2 sOff = vec2(sin(uTime * 1.7 + sSeed * 19.0) * 0.24, (hash21(sCell + 3.7) - 0.5) * 0.34);
        float sDist = length(sF - sOff);
        float sBright = step(0.86, sSeed) * smoothstep(0.085, 0.0, sDist) * (0.45 + 0.55 * sin(uTime * 4.0 + sSeed * 25.0));
        float sparkMask = bgMask * smoothstep(0.94, 0.10, uv.y);
        finalCol = finalCol + vec3(0.92, 0.74, 0.28) * sBright * sparkMask * 0.78;

        gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uTex = gl.getUniformLocation(prog, "uTex");
    const uCanvasSize = gl.getUniformLocation(prog, "uCanvasSize");
    const uImgSize = gl.getUniformLocation(prog, "uImgSize");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uFrameIdx = gl.getUniformLocation(prog, "uFrameIdx");
    const uIsPortrait = gl.getUniformLocation(prog, "uIsPortrait");

    gl.uniform1i(uTex, 0);

    let hasFrame = false;
    let imgW = 1920;
    let imgH = 1080;
    let lastW = 0;
    let lastH = 0;

    return {
      setFrame(img) {
        if (!img || !img.naturalWidth) return;
        imgW = img.naturalWidth;
        imgH = img.naturalHeight;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        hasFrame = true;
      },
      render(timeSec, frameIdx) {
        if (!hasFrame) return;
        const rect = canvas.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        const targetW = Math.max(1, Math.round(rect.width * dpr));
        const targetH = Math.max(1, Math.round(rect.height * dpr));
        if (targetW !== lastW || targetH !== lastH) {
          canvas.width = targetW;
          canvas.height = targetH;
          gl.viewport(0, 0, targetW, targetH);
          lastW = targetW;
          lastH = targetH;
        }
        gl.uniform2f(uCanvasSize, targetW, targetH);
        gl.uniform2f(uImgSize, imgW, imgH);
        gl.uniform1f(uTime, timeSec);
        gl.uniform1f(uFrameIdx, frameIdx);
        gl.uniform1f(uIsPortrait, rect.height > rect.width ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      },
      dispose() {
        gl.deleteTexture(tex);
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    };
  }

  function drawFrameToCanvas(canvas, img) {
    if (!canvas || !img || !img.naturalWidth) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDismantle = canvas.id === "dismantle-canvas";
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, targetW, targetH);

    const isPortrait = rect.height > rect.width;
    const isMobileCanvas = window.innerWidth < CFG.frames.mobileBreakpoint || isPortrait;
    const imgRatio = img.naturalWidth / img.naturalHeight;

    let drawW, drawH, drawX, drawY;
    if (isDismantle) {
      // Wheel dismantle: fit 100% uncropped wheel & exploded components inside safe callout stage
      const safeTop = !isMobileCanvas
        ? Math.round((rect.width < 1180 ? 156 : 168) * dpr)
        : Math.round(4 * dpr);
      const safeBottom = Math.round((isMobileCanvas ? 4 : 104) * dpr);
      const safeSide = Math.round((isMobileCanvas ? 4 : 24) * dpr);
      const availW = Math.max(40, targetW - safeSide * 2);
      const availH = Math.max(40, targetH - safeTop - safeBottom);
      const availRatio = availW / availH;

      if (availRatio > imgRatio) {
        drawH = availH;
        drawW = availH * imgRatio;
      } else {
        drawW = availW;
        drawH = availW / imgRatio;
      }
      drawX = (targetW - drawW) / 2;
      drawY = safeTop + (availH - drawH) / 2;

      const calloutsLayer = document.getElementById("dismantle-callouts");
      if (calloutsLayer) {
        calloutsLayer.style.setProperty("--w-x", (drawX / dpr).toFixed(2) + "px");
        calloutsLayer.style.setProperty("--w-y", (drawY / dpr).toFixed(2) + "px");
        calloutsLayer.style.setProperty("--w-w", (drawW / dpr).toFixed(2) + "px");
        calloutsLayer.style.setProperty("--w-h", (drawH / dpr).toFixed(2) + "px");
        syncDismantleConnectors();
      }
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      removeCornerSparkle(ctx, drawX, drawY, drawW, drawH, targetW, targetH);
    } else if (!isPortrait) {
      // Hero landscape (desktop): full-bleed cover-fit edge-to-edge
      const boxRatio = targetW / targetH;
      if (boxRatio > imgRatio) {
        drawW = targetW;
        drawH = targetW / imgRatio;
      } else {
        drawH = targetH;
        drawW = targetH * imgRatio;
      }
      drawX = (targetW - drawW) / 2;
      drawY = (targetH - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      removeCornerSparkle(ctx, drawX, drawY, drawW, drawH, targetW, targetH);
    } else {
      // Hero portrait (mobile fallback): original sharp car cleanly scaled + feathered
      ctx.clearRect(0, 0, targetW, targetH);

      drawW = Math.round(targetW * 1.22);
      drawH = Math.round(drawW / imgRatio);
      drawX = Math.round((targetW - drawW) / 2);
      drawY = Math.round(Math.max(138, targetH * 0.265));

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      removeCornerSparkle(ctx, drawX, drawY, drawW, drawH, targetW, targetH);

      // Softly dissolve top and bottom edges of the 16:9 frame into transparency (zero box seams)
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";

      const topMaskH = Math.round(drawH * 0.22);
      const topMask = ctx.createLinearGradient(0, drawY - 1, 0, drawY + topMaskH);
      topMask.addColorStop(0, "rgba(0, 0, 0, 1)");
      topMask.addColorStop(0.35, "rgba(0, 0, 0, 0.72)");
      topMask.addColorStop(0.7, "rgba(0, 0, 0, 0.25)");
      topMask.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = topMask;
      ctx.fillRect(0, drawY - 1, targetW, topMaskH + 2);

      const botMaskH = Math.round(drawH * 0.20);
      const botMaskStart = drawY + drawH - botMaskH;
      const botMask = ctx.createLinearGradient(0, botMaskStart, 0, drawY + drawH + 1);
      botMask.addColorStop(0, "rgba(0, 0, 0, 0)");
      botMask.addColorStop(0.35, "rgba(0, 0, 0, 0.22)");
      botMask.addColorStop(0.7, "rgba(0, 0, 0, 0.70)");
      botMask.addColorStop(1, "rgba(0, 0, 0, 1)");
      ctx.fillStyle = botMask;
      ctx.fillRect(0, botMaskStart, targetW, botMaskH + 2);

      // Paint continuous studio atmosphere & wet floor ember glow behind the feathered car
      ctx.globalCompositeOperation = "destination-over";

      const floorGlowY = drawY + Math.round(drawH * 0.88);
      const floorSheen = ctx.createRadialGradient(
        targetW * 0.5,
        floorGlowY,
        targetW * 0.04,
        targetW * 0.5,
        floorGlowY + targetH * 0.08,
        targetW * 0.85
      );
      floorSheen.addColorStop(0, "rgba(201, 152, 46, 0.24)");
      floorSheen.addColorStop(0.45, "rgba(130, 88, 16, 0.14)");
      floorSheen.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = floorSheen;
      ctx.fillRect(0, Math.max(0, floorGlowY - 60), targetW, targetH - Math.max(0, floorGlowY - 60));

      const haloY = drawY + Math.round(drawH * 0.52);
      const skyHalo = ctx.createRadialGradient(
        targetW * 0.5,
        haloY,
        targetW * 0.06,
        targetW * 0.5,
        haloY,
        targetW * 0.96
      );
      skyHalo.addColorStop(0, "rgba(201, 152, 46, 0.22)");
      skyHalo.addColorStop(0.5, "rgba(138, 94, 18, 0.12)");
      skyHalo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = skyHalo;
      ctx.fillRect(0, 0, targetW, targetH);

      const topSpot = ctx.createRadialGradient(
        targetW * 0.5,
        targetH * 0.14,
        targetW * 0.05,
        targetW * 0.5,
        targetH * 0.18,
        targetW * 0.92
      );
      topSpot.addColorStop(0, "rgba(191, 196, 201, 0.14)");
      topSpot.addColorStop(0.5, "rgba(52, 58, 64, 0.18)");
      topSpot.addColorStop(1, "rgba(23, 26, 30, 0)");
      ctx.fillStyle = topSpot;
      ctx.fillRect(0, 0, targetW, targetH);

      const showroomBg = ctx.createLinearGradient(0, 0, 0, targetH);
      showroomBg.addColorStop(0, "#000000");
      showroomBg.addColorStop(0.55, "#141414");
      showroomBg.addColorStop(0.82, "#222222");
      showroomBg.addColorStop(1, "#000000");
      ctx.fillStyle = showroomBg;
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.restore();
    }
  }

  function syncDismantleConnectors() {
    const layer = document.getElementById("dismantle-callouts");
    const svg = document.getElementById("dismantle-svg");
    if (!layer || !svg) return;
    const W = layer.clientWidth;
    const H = layer.clientHeight;
    if (W < 10 || H < 10) return;

    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const wx = parseFloat(layer.style.getPropertyValue("--w-x")) || 0;
    const wy = parseFloat(layer.style.getPropertyValue("--w-y")) || 0;
    const ww = parseFloat(layer.style.getPropertyValue("--w-w")) || W;
    const wh = parseFloat(layer.style.getPropertyValue("--w-h")) || H;

    const lines = Array.from(svg.querySelectorAll(".callout-line"));
    const cards = Array.from(layer.querySelectorAll(".callout-card-btn"));

    lines.forEach((line, i) => {
      const dotX = parseFloat(line.getAttribute("data-dot-x") || "50");
      const dotY = parseFloat(line.getAttribute("data-dot-y") || "50");
      const edge = line.getAttribute("data-edge") || "top";
      const sx = wx + (dotX / 100) * ww;
      const sy = wy + (dotY / 100) * wh;

      const cardBtn = cards[i];
      if (!cardBtn) return;
      const cardInner = cardBtn.querySelector(".callout-card") || cardBtn;
      const cLeft = cardBtn.offsetLeft;
      const cTop = cardBtn.offsetTop;
      const cW = cardInner.offsetWidth || cardBtn.offsetWidth;
      const cH = cardInner.offsetHeight || cardBtn.offsetHeight;
      if (cW < 2 || cH < 2) return;

      const pad = Math.min(18, cW * 0.2);
      const ex = clamp(sx, cLeft + pad, cLeft + cW - pad);
      const ey = edge === "bottom" ? cTop : cTop + cH;

      if (Math.abs(ex - sx) > 6) {
        const elbowY = edge === "bottom" ? Math.max(sy + 14, ey - 22) : Math.min(sy - 14, ey + 22);
        line.setAttribute(
          "points",
          `${sx.toFixed(1)},${sy.toFixed(1)} ${sx.toFixed(1)},${elbowY.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`
        );
      } else {
        line.setAttribute("points", `${sx.toFixed(1)},${sy.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`);
      }
    });
  }

  // ---- Home Effects (Scrollytelling RAF) ----
  function startGrain() {
    if (grainCanvas) {
      grainCanvas.style.display = "none";
    }
  }

  function stopHomeEffects() {
    homeEffectsActive = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (flameRafId !== null) {
      cancelAnimationFrame(flameRafId);
      flameRafId = null;
    }
    if (grainTimer !== null) {
      clearInterval(grainTimer);
      grainTimer = null;
    }
    if (typeof serviceCleanupFn === "function") {
      serviceCleanupFn();
      serviceCleanupFn = null;
    }
    if (showroom3dInstance && typeof showroom3dInstance.dispose === "function") {
      showroom3dInstance.dispose();
      showroom3dInstance = null;
    }
  }

  function isGeneralProduct(p) {
    return String((p && p.category) || "").trim().toLowerCase() === "general products";
  }

  const HIDDEN_SHOP_CATEGORIES = new Set([
    "general products",
    "detailing",
    "lighting",
    "protection",
    "safety",
    "interior"
  ]);

  function isHiddenFromShop(p) {
    const cat = String((p && p.category) || "").trim().toLowerCase();
    return HIDDEN_SHOP_CATEGORIES.has(cat);
  }

  // ---- Home Page Render ----
  function getFeaturedProductsList() {
    const all = STORE.getProducts().filter((p) => !isGeneralProduct(p));
    const featured = all.filter((p) => p.featured);
    return (featured.length > 0 ? featured : all).slice(0, 4);
  }

  const RECOMMENDED_ALLOWED_CATEGORIES = new Set([
    "led headlight bulbs",
    "led projectors",
    "car speakers"
  ]);

  function getRecommendedProductsList() {
    const featuredIds = new Set(getFeaturedProductsList().map((p) => p.id));
    const eligible = STORE.getProducts().filter((p) => {
      if (!p || !p.id || featuredIds.has(p.id)) return false;
      const cat = String(p.category || "").trim().toLowerCase();
      if (!RECOMMENDED_ALLOWED_CATEGORIES.has(cat)) return false;
      const isRaceX = /racex/i.test(String(p.brand || "")) || /^racex\b/i.test(String(p.name || ""));
      return isRaceX;
    });
    const buckets = [
      eligible.filter((p) => String(p.category || "").trim().toLowerCase() === "led headlight bulbs"),
      eligible.filter((p) => String(p.category || "").trim().toLowerCase() === "led projectors"),
      eligible.filter((p) => String(p.category || "").trim().toLowerCase() === "car speakers")
    ].map((list) => [...list].sort((a, b) => Number(b.recommended) - Number(a.recommended)));
    const picked = [];
    const seen = new Set();
    let round = 0;
    while (picked.length < 4) {
      let added = false;
      for (const bucket of buckets) {
        if (round < bucket.length && picked.length < 4) {
          const item = bucket[round];
          if (!seen.has(item.id)) {
            seen.add(item.id);
            picked.push(item);
            added = true;
          }
        }
      }
      if (!added) break;
      round++;
    }
    return picked;
  }

  function resolveCategoryMeta(catKey) {
    const raw = String(catKey || "").trim();
    if (!raw || raw.toLowerCase() === "all") return null;
    const lower = raw.toLowerCase();
    const list = (CFG.navigation && CFG.navigation.productCategories) || [];
    return (
      list.find(
        (c) =>
          (c.label && c.label.toLowerCase() === lower) ||
          (c.category && c.category.toLowerCase() === lower) ||
          (c.query && c.query.toLowerCase() === lower)
      ) || { label: raw, category: raw, query: raw, aliases: [lower] }
    );
  }

  function productMatchesCategory(prod, catOrMeta) {
    if (!prod || !catOrMeta) return false;
    const meta = typeof catOrMeta === "string" ? resolveCategoryMeta(catOrMeta) : catOrMeta;
    if (!meta) return false;
    const prodCat = String(prod.category || "").trim().toLowerCase();
    const targetCats = [meta.category, meta.label].filter(Boolean).map((s) => String(s).trim().toLowerCase());
    if (prodCat && targetCats.includes(prodCat)) return true;

    const hay = [prod.name, prod.category, prod.summary, prod.description].filter(Boolean).join(" ").toLowerCase();
    const terms = Array.isArray(meta.aliases) && meta.aliases.length > 0 ? meta.aliases : [meta.query, meta.label];
    return terms.some((term) => {
      const t = String(term || "").trim().toLowerCase();
      if (!t) return false;
      if (t.length <= 4 && !t.includes(" ")) {
        const escaped = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp("\\b" + escaped + "\\b", "i").test(hay);
      }
      return hay.includes(t);
    });
  }

  function getHomeCategoryList() {
    const all = STORE.getProducts().filter((p) => !isGeneralProduct(p));
    const seen = new Set();
    const cats = [];
    for (const p of all) {
      const c = String((p && p.category) || "").trim();
      if (c && !seen.has(c)) {
        seen.add(c);
        cats.push(c);
      }
    }
    return cats.sort((a, b) => a.localeCompare(b));
  }

  function renderHomeCategoryChipsHtml(activeCategory = "ALL") {
    const cats = getHomeCategoryList();
    if (!cats.length) return "";
    const chips = ["ALL", ...cats];
    return chips
      .map((cat) => {
        const isActive = cat === activeCategory;
        const label = cat === "ALL" ? "All Featured" : cat;
        return `<button type="button" class="racex-cat-chip ${isActive ? "is-active" : ""}" data-home-cat="${escapeHtml(cat)}">${escapeHtml(label)}</button>`;
      })
      .join("");
  }

  function getHomeCategoryProducts(activeCategory = "ALL") {
    if (!activeCategory || activeCategory === "ALL") {
      return getFeaturedProductsList();
    }
    return STORE.getProducts()
      .filter((p) => !isGeneralProduct(p) && productMatchesCategory(p, activeCategory))
      .slice(0, 8);
  }

  function getAdditionalCatalogueEntries() {
    const all = STORE.getProducts();
    const featuredIds = new Set(getFeaturedProductsList().map((p) => p.id));
    const recommendedIds = new Set(getRecommendedProductsList().map((p) => p.id));
    const dropdownCats = (CFG.navigation && CFG.navigation.productCategories) || [];
    const remaining = all.filter((p) => p && p.id && !featuredIds.has(p.id) && !recommendedIds.has(p.id));

    // Prioritize remaining products matching the 8 store categories, then all other remaining SKUs without duplicating
    const ordered = [];
    const usedIds = new Set();

    dropdownCats.forEach((cat) => {
      remaining.forEach((p) => {
        if (!usedIds.has(p.id) && productMatchesCategory(p, cat)) {
          ordered.push({ type: "product", product: p, catMeta: cat });
          usedIds.add(p.id);
        }
      });
    });

    remaining.forEach((p) => {
      if (!usedIds.has(p.id)) {
        ordered.push({ type: "product", product: p, catMeta: null });
        usedIds.add(p.id);
      }
    });

    // Include any core dropdown category that has zero SKUs published anywhere in STORE as clearly unavailable (no fake prices/IDs)
    dropdownCats.forEach((cat) => {
      const hasAnyInCatalogue = all.some((p) => productMatchesCategory(p, cat));
      if (!hasAnyInCatalogue) {
        ordered.push({ type: "unavailable", catMeta: cat });
      }
    });

    return ordered;
  }

  const CATEGORY_VIDEO_MAP = {
    "led headlight bulbs": "/assets/videos/led-headlight-bg.mp4",
    "car glass films": "/assets/videos/car-glass-films-bg.mp4",
    "glass films": "/assets/videos/car-glass-films-bg.mp4",
    "android systems": "/assets/videos/android-systems-bg.mp4",
    "car speakers": "/assets/videos/car-speakers-bg.mp4",
    "android frames": "/assets/videos/android-frames-bg.mp4",
    "seat covers": "/assets/videos/seat-covers-bg.mp4",
    "seat cover": "/assets/videos/seat-covers-bg.mp4",
    "steering accessories": "/assets/videos/steering-accessories-bg.mp4",
    "steering": "/assets/videos/steering-accessories-bg.mp4",
    "headrests & cushions": "/assets/videos/pillows-headrests-bg.mp4",
    "pillows & headrests": "/assets/videos/pillows-headrests-bg.mp4",
    "pillows and headrests": "/assets/videos/pillows-headrests-bg.mp4",
    "car mats": "/assets/videos/car-mats-bg.mp4",
    "car mat": "/assets/videos/car-mats-bg.mp4",
    "horns": "/assets/videos/horns-bg.mp4",
    "horn": "/assets/videos/horns-bg.mp4",
    "led projectors": "/assets/videos/led-projectors-bg.mp4",
    "led projector": "/assets/videos/led-projectors-bg.mp4",
    "led projects": "/assets/videos/led-projectors-bg.mp4"
  };

  function getCategoryVideoSrc(labelOrCategory) {
    const key = String(labelOrCategory || "").trim().toLowerCase();
    if (!key) return "";
    if (CATEGORY_VIDEO_MAP[key]) return CATEGORY_VIDEO_MAP[key];
    if (/headlight/.test(key)) return "/assets/videos/led-headlight-bg.mp4";
    if (/projector|bi-led|biled/.test(key)) return "/assets/videos/led-projectors-bg.mp4";
    if (/glass\s*film|sun\s*film|tint/.test(key)) return "/assets/videos/car-glass-films-bg.mp4";
    if (/android\s*frame/.test(key)) return "/assets/videos/android-frames-bg.mp4";
    if (/android\s*system|android\s*stereo/.test(key)) return "/assets/videos/android-systems-bg.mp4";
    if (/speaker/.test(key)) return "/assets/videos/car-speakers-bg.mp4";
    if (/seat\s*cover/.test(key)) return "/assets/videos/seat-covers-bg.mp4";
    if (/steering/.test(key)) return "/assets/videos/steering-accessories-bg.mp4";
    if (/headrest|pillow|cushion/.test(key)) return "/assets/videos/pillows-headrests-bg.mp4";
    if (/\bmat(s)?\b/.test(key)) return "/assets/videos/car-mats-bg.mp4";
    if (/\bhorn(s)?\b/.test(key)) return "/assets/videos/horns-bg.mp4";
    return "";
  }

  function renderAccessoryAccordionSlidesHtml() {
    const cats = (CFG.navigation && CFG.navigation.productCategories) || [];

    return cats
      .map((cat, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const isOpen = idx === serviceSectionState.activeIndex;
        const meta = SHOWCASE_ACCESSORY_MEDIA[cat.label] || {};
        const aiImage = meta.image || "";
        const kicker = meta.kicker || "ACCESSORIES";
        const desc = meta.desc || cat.collectionDesc || cat.tagline || "";
        const catUrl = `#/shop?cat=${encodeURIComponent(cat.label)}`;

        const accordionVideoSrc = getCategoryVideoSrc(cat.label) || getCategoryVideoSrc(cat.category);
        const mediaHtml =
          accordionVideoSrc && !reducedMotionQuery.matches
            ? `<video data-src="${escapeHtml(accordionVideoSrc)}"
                      poster="${escapeHtml(aiImage)}"
                      muted loop playsinline webkit-playsinline preload="none"
                      disablepictureinpicture disableremoteplayback
                      aria-label="${escapeHtml(cat.label)}"></video>`
            : `<img src="${escapeHtml(aiImage)}"
                     alt="${escapeHtml(cat.label)}"
                     loading="${idx === 0 ? "eager" : "lazy"}" />`;

        return `
          <div id="acc-cat-${escapeHtml(slugifyNav(cat.label))}"
               class="service-slide ${isOpen ? "is-open" : ""}"
               data-index="${idx}"
               data-service-name="${escapeHtml(cat.label)}"
               role="button"
               tabindex="0"
               aria-expanded="${isOpen ? "true" : "false"}"
               aria-label="${escapeHtml(num + " " + cat.label)}">

            <div class="service-slide-media">
              <div class="media-slot">
                ${mediaHtml}
              </div>
            </div>

            <div class="service-slide-closed-ui">
              <span class="num-badge">${escapeHtml(num)}</span>
              <span class="service-closed-title">${escapeHtml(cat.label)}</span>
            </div>

            <div class="service-slide-open-ui">
              <div class="service-open-top">
                <span class="mono-label gold" style="letter-spacing:0.16em;">${escapeHtml(num + " · " + kicker)}</span>
                <h3 class="service-open-title">${escapeHtml(cat.label)}</h3>
              </div>

              <div class="service-open-bottom">
                <p class="body-copy service-open-line" data-stagger="1" style="color: var(--white);">
                  ${escapeHtml(desc)}
                </p>

                <div class="service-meta-grid service-open-line" data-stagger="2">
                  <div class="service-meta-cell">
                    <span class="mono-label gold" style="font-size:10px;">CATEGORY</span>
                    <span class="service-meta-val">${escapeHtml(meta.categoryType || cat.label)}</span>
                  </div>
                  <div class="service-meta-cell">
                    <span class="mono-label gold" style="font-size:10px;">COLLECTION</span>
                    <span class="service-meta-val">${escapeHtml(meta.collection || cat.label)}</span>
                  </div>
                  <div class="service-meta-cell">
                    <span class="mono-label gold" style="font-size:10px;">FITMENT</span>
                    <span class="service-meta-val">${escapeHtml(meta.fitment || "STUDIO FITMENT")}</span>
                  </div>
                </div>

                <div class="service-open-actions service-open-line" data-stagger="3">
                  <a href="${catUrl}" class="btn btn-gold-primary" data-cursor="VIEW">EXPLORE PRODUCTS ${ICO.right}</a>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderExploreAccessoriesCardsHtml() {
    const cats = (CFG.navigation && CFG.navigation.productCategories) || [];
    const allProducts = STORE.getProducts();
    const usedImages = new Set();

    return cats
      .map((cat) => {
        const matches = allProducts.filter((p) => productMatchesCategory(p, cat));
        const leadProd = matches.find((p) => p.image && !usedImages.has(p.image)) || matches[0] || null;
        const imgSrc = leadProd && leadProd.image && !usedImages.has(leadProd.image) ? leadProd.image : "";
        if (imgSrc) usedImages.add(imgSrc);

        const prices = matches.map((p) => Number(p.pricePaise || 0)).filter((n) => n > 0);
        const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
        const catUrl = `#/shop?cat=${encodeURIComponent(cat.label)}`;
        const countLabel =
          matches.length > 0
            ? `${matches.length} ${matches.length === 1 ? "PRODUCT" : "PRODUCTS"}${minPrice > 0 ? " · FROM " + STORE.formatINR(minPrice) : ""}`
            : "STUDIO ENQUIRY";

        const mediaHtml = imgSrc
          ? `<div class="explore-card-media">
               <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(cat.label)}" loading="lazy" />
             </div>`
          : `<div class="explore-card-media is-icon-stage">
               <span class="explore-card-icon-badge" aria-hidden="true">${productCategoryIconSvg(cat.icon)}</span>
               <span class="mono-label explore-card-pending">CATALOGUE ITEMS PENDING</span>
             </div>`;

        const addOrEnquireBtn =
          leadProd && leadProd.id && leadProd.stock > 0
            ? `<button type="button"
                       class="btn btn-primary btn-quick-add explore-btn-cart"
                       data-product-id="${escapeHtml(leadProd.id)}"
                       data-cursor="BOOK">
                 <span>Add to Cart</span>
               </button>`
            : `<a href="${escapeHtml(whatsappUrl("Hi ROYAL ACCESSORIES, please share options and pricing for " + cat.label + "."))}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn explore-btn-enquire"
                  data-cursor="ENQUIRE">Enquire</a>`;

        return `
          <article class="explore-acc-card">
            <a href="${catUrl}" class="explore-card-media-link" data-cursor="VIEW" aria-label="View ${escapeHtml(cat.label)}">
              ${mediaHtml}
            </a>
            <div class="explore-card-body">
              <div class="explore-card-meta-row">
                <span class="mono-label explore-card-count">${escapeHtml(countLabel)}</span>
              </div>
              <h3 class="explore-card-title">${escapeHtml(cat.label)}</h3>
              <p class="explore-card-desc">${escapeHtml(cat.collectionDesc || cat.tagline || "")}</p>
            </div>
            <div class="explore-card-actions">
              <a href="${catUrl}" class="btn explore-btn-view" data-cursor="VIEW">View Products</a>
              ${addOrEnquireBtn}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAdditionalCatalogueRowsHtml(entries) {
    if (!STORE.isProductsLoaded() && STORE.getProducts().length === 0) {
      return `<div class="inline-banner">LOADING ADDITIONAL PRODUCTS FROM STUDIO CATALOGUE...</div>`;
    }
    if (!entries.length) {
      return `<div class="inline-banner">ALL PUBLISHED ACCESSORIES ARE FEATURED BELOW. VISIT THE <a href="#/shop" class="cat-inline-link">FULL SHOP</a>.</div>`;
    }
    return entries
      .map((entry, idx) => {
        const numStr = String(idx + 1).padStart(2, "0");
        if (entry.type === "unavailable") {
          const cat = entry.catMeta;
          return `
            <div class="cat-row is-unavailable">
              <span class="num-badge">${numStr}</span>
              <a href="#/shop?q=${encodeURIComponent(cat.query)}" class="cat-row-thumb cat-row-thumb-icon" aria-label="${escapeHtml(cat.label)}">
                ${productCategoryIconSvg(cat.icon)}
              </a>
              <div class="cat-row-head">
                <span class="cat-row-cat">${escapeHtml(cat.label.toUpperCase())}</span>
                <a href="#/shop?q=${encodeURIComponent(cat.query)}" class="cat-row-title">${escapeHtml(cat.label)}</a>
              </div>
              <p class="cat-row-desc">Part of the RACEX studio range. Live stock is currently unavailable online.</p>
              <div class="cat-row-price-col">
                <span class="cat-price-unavail">UNAVAILABLE ONLINE</span>
              </div>
              <div class="cat-row-cta-col">
                <button type="button" class="cat-add-btn is-unavailable" disabled aria-disabled="true">UNAVAILABLE</button>
              </div>
            </div>
          `;
        }

        const p = entry.product;
        const outOfStock = Number(p.stock) <= 0;
        const productKey = p.slug || p.id;
        const imgSrc = p.image || "";
        const fallbackFile = imgSrc ? imgSrc.split("/").pop() : p.slug;
        const desc = p.summary || p.description || "";
        const shortDesc = desc.length > 130 ? desc.slice(0, 127).trimEnd() + "..." : desc;

        return `
          <div id="catalogue-item-${escapeHtml(p.id)}" class="cat-row ${outOfStock ? "is-unavailable" : ""}">
            <span class="num-badge">${numStr}</span>
            <a href="#/product/${escapeHtml(productKey)}" class="cat-row-thumb" data-cursor="VIEW" aria-label="${escapeHtml(p.name)}">
              ${mediaSlotHtml({
          src: imgSrc,
          alt: p.name,
          fallbackName: fallbackFile,
          lazy: true
        })}
            </a>
            <div class="cat-row-head">
              <span class="cat-row-cat">${escapeHtml(p.category || p.brand || "ACCESSORY")}</span>
              <a href="#/product/${escapeHtml(productKey)}" class="cat-row-title" data-cursor="VIEW">${escapeHtml(p.name)}</a>
            </div>
            <p class="cat-row-desc">${escapeHtml(shortDesc || "Genuine RACEX automotive accessory from our Vijayawada studio catalogue.")}</p>
            <div class="cat-row-price-col">
              <span class="cat-price-val">${STORE.formatINR(p.pricePaise)}</span>
              ${p.mrpPaise > p.pricePaise ? `<span class="cat-price-mrp">${STORE.formatINR(p.mrpPaise)}</span>` : ""}
            </div>
            <div class="cat-row-cta-col">
              ${outOfStock
            ? `<button type="button" class="cat-add-btn is-unavailable" disabled aria-disabled="true">OUT OF STOCK</button>`
            : `<button type="button"
                             class="cat-add-btn btn-quick-add"
                             data-product-id="${escapeHtml(p.id)}"
                             data-no-drawer="true"
                             data-cursor="BOOK">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="9" cy="20" r="1.5" />
                        <circle cx="18" cy="20" r="1.5" />
                        <path d="M2.5 4h2.8l2.2 11h11.3l2.2-8H6.1" />
                      </svg>
                      <span>ADD TO CART</span>
                    </button>`
          }
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderHome() {
    const featuredServices = CFG.services.filter((s) => s.featured);
    const featuredProducts = getFeaturedProductsList();
    const recommendedProducts = getRecommendedProductsList();
    const dismantleParts = [
      {
        id: "tyre",
        category: "TYRE ASSEMBLY",
        name: "PREMIUM PERFORMANCE TYRE",
        desc: "High-performance rubber compound with precision-engineered tread patterns.",
        dotX: 12.2,
        dotY: 54.0,
        edge: "bottom",
        posClass: "pos-tyre",
        threshold: 0.56
      },
      {
        id: "barrel",
        category: "INNER BARREL",
        name: "ALLOY WHEEL BARREL",
        desc: "Deep-dish forged outer barrel structure.",
        dotX: 30.2,
        dotY: 31.5,
        edge: "top",
        posClass: "pos-barrel",
        threshold: 0.62
      },
      {
        id: "rim",
        category: "ALLOY WHEEL",
        name: "MULTI-SPOKE ALLOY RIM",
        desc: "Lightweight multi-spoke alloy construction with a precision-machined finish.",
        dotX: 55.2,
        dotY: 24.5,
        edge: "top",
        posClass: "pos-rim",
        threshold: 0.68
      },
      {
        id: "cap",
        category: "HUB COVER",
        name: "CENTRE CAP",
        desc: "Precision-fitted centre hub cover for a clean wheel finish.",
        dotX: 67.6,
        dotY: 49.0,
        edge: "top",
        posClass: "pos-cap",
        threshold: 0.74
      },
      {
        id: "bolts",
        category: "FASTENERS",
        name: "WHEEL BOLTS / LUG NUTS",
        desc: "High-strength precision fasteners securing the wheel assembly.",
        dotX: 74.6,
        dotY: 60.8,
        edge: "bottom",
        posClass: "pos-bolts",
        threshold: 0.79
      },
      {
        id: "disc",
        category: "BRAKE ROTOR",
        name: "VENTILATED BRAKE DISC",
        desc: "Cross-drilled ventilated rotor designed for effective heat dissipation.",
        dotX: 82.0,
        dotY: 63.5,
        edge: "bottom",
        posClass: "pos-disc",
        threshold: 0.84
      },
      {
        id: "caliper",
        category: "BRAKE SYSTEM",
        name: "BRAKE CALIPER",
        desc: "High-performance braking caliper providing controlled braking force.",
        dotX: 91.6,
        dotY: 46.5,
        edge: "top",
        posClass: "pos-caliper",
        threshold: 0.88
      }
    ];

    const isReduced = reducedMotionQuery.matches;

    appEl.innerHTML = `
      <!-- SECTION 1 — HERO (Pinned 600vh) -->
      <section id="section-hero" class="pinned-wrapper" style="height: ${CFG.sections.heroHeightVh}vh;" aria-label="ROYAL ACCESSORIES Hero Showcase">
        <div class="sticky-stage">
          ${isReduced
        ? `<div class="rm-gallery" id="rm-hero-gallery"></div>`
        : `<canvas id="hero-canvas" class="scrub-canvas"></canvas>`
      }
          <div id="hero-curtain" class="hero-fade-curtain" aria-hidden="true"></div>

          <div class="hero-chapters">
            <!-- Slide 01/04 — Main Brand Hero (0-12%) -->
            <div class="hero-chapter hero-ch-1 is-active" data-ch="0">
              <div class="hero-accent-block">
                <h1 class="display-home hero-slide-title" data-page-heading tabindex="-1">
                  <span class="hero-line">DRIVE BEYOND</span>
                  <span class="hero-line"><span class="accent-word">ORDINARY</span></span>
                </h1>
                <p class="hero-subtitle">Premium automotive upgrades. Precision detailing. Protection that makes every drive exceptional.</p>
                <h2 class="sr-only">RaceX automotive window films, Android infotainment, car audio and premium car accessories in Governorpet, Vijayawada</h2>
              </div>
            </div>

            <!-- Slide 02/04 — PPF / Protection (22-40%) -->
            <div class="hero-chapter hero-ch-2" data-ch="1">
              <div class="hero-editorial-grid">
                <div class="hero-accent-block">
                  <span class="mono-label orange hero-kicker">PAINT PROTECTION FILM</span>
                  <h2 class="display-home hero-slide-title">KEEP YOUR CAR LOOKING <span class="accent-word">NEW</span></h2>
                  <p class="hero-copy">Your car faces scratches, stone chips, road debris and everyday wear. Paint Protection Film adds an invisible protective layer that helps preserve your vehicle's original finish.</p>
                </div>
                <ul class="hero-highlights" aria-label="Paint Protection Film benefits">
                  <li><span class="hero-hl-dot" aria-hidden="true"></span><span>Helps protect against everyday scratches.</span></li>
                  <li><span class="hero-hl-dot" aria-hidden="true"></span><span>Preserves the original paint appearance.</span></li>
                  <li><span class="hero-hl-dot" aria-hidden="true"></span><span>Maintains a premium finish.</span></li>
                </ul>
              </div>
            </div>

            <!-- Slide 03/04 — Audio / Sound Experience (50-68%) -->
            <div class="hero-chapter hero-ch-3" data-ch="2">
              <div class="hero-editorial-grid hero-editorial-split">
                <div class="hero-accent-block">
                  <span class="mono-label orange hero-kicker">CAR AUDIO EXPERIENCE</span>
                  <h2 class="display-home hero-slide-title">FEEL EVERY <span class="accent-word">BEAT</span></h2>
                  <p class="hero-copy">Transform every journey into an immersive listening experience with premium automotive audio upgrades.</p>
                </div>
                <ul class="hero-highlights" aria-label="Car audio upgrade highlights">
                  <li><span class="hero-hl-dot" aria-hidden="true"></span><span>Rich and balanced sound.</span></li>
                  <li><span class="hero-hl-dot" aria-hidden="true"></span><span>Powerful bass experience.</span></li>
                  <li><span class="hero-hl-dot" aria-hidden="true"></span><span>Premium in-car audio upgrades.</span></li>
                </ul>
              </div>
            </div>

            <!-- Slide 04/04 — Services & Products CTA (80-100%) -->
            <div class="hero-chapter hero-ch-4" data-ch="3">
              <div class="hero-ch4-top">
                <div class="hero-accent-block">
                  <h2 class="display-home hero-slide-title">MORE THAN <span class="accent-word">ACCESSORIES</span></h2>
                </div>
              </div>

              <div class="hero-ch4-bottom">
                <div class="hero-ch4-actions">
                  <a href="#/services" class="btn btn-primary" data-scroll-target="services">EXPLORE OUR SERVICES</a>
                  <a href="#/shop" class="btn btn-outline-orange">VIEW PRODUCTS</a>
                </div>
              </div>
            </div>
          </div>

          <!-- Persistent continuous black/gold/red category bar visible from frame 1 through final frame -->
          <div class="hero-marquee hero-persistent-marquee" role="region" aria-label="Featured service categories">
            <svg width="0" height="0" style="position:absolute; pointer-events:none;" aria-hidden="true">
              <defs>
                <linearGradient id="marqueeGoldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#FFF0A8" />
                  <stop offset="55%" stop-color="#FFE066" />
                  <stop offset="100%" stop-color="#FBC131" />
                </linearGradient>
              </defs>
            </svg>
            <div class="hero-marquee-rail hero-marquee-rail-top" aria-hidden="true"></div>
            <div class="hero-marquee-rail hero-marquee-rail-bottom" aria-hidden="true"></div>
            <span class="hero-marquee-endcap hero-marquee-endcap-left" aria-hidden="true"></span>
            <span class="hero-marquee-endcap hero-marquee-endcap-right" aria-hidden="true"></span>
            <div class="hero-marquee-viewport">
              <div class="hero-marquee-track">
                ${[0, 1]
        .map((dupIdx) => {
          const cats = [
            {
              key: "android",
              label: "ANDROID SYSTEMS",
              icon: `<svg class="marquee-cat-icon" viewBox="0 0 24 24" fill="none" stroke="url(#marqueeGoldGrad)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="12.5" rx="2" /><path d="M6.5 20h11M9.5 17v3M14.5 17v3" /><circle cx="12" cy="10.7" r="2.2" /></svg>`
            },
            {
              key: "led-bulbs",
              label: "LED HEADLIGHT BULBS",
              icon: `<svg class="marquee-cat-icon" viewBox="0 0 24 24" fill="none" stroke="url(#marqueeGoldGrad)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14.5c-1.8-1.1-3-3-3-5.2a6 6 0 1 1 12 0c0 2.2-1.2 4.1-3 5.2V17H9v-2.5Z" /><path d="M9.5 20h5M10 17v3M14 17v3" /></svg>`
            },
            {
              key: "projectors",
              label: "LED PROJECTORS",
              icon: `<svg class="marquee-cat-icon" viewBox="0 0 24 24" fill="none" stroke="url(#marqueeGoldGrad)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="2" /><path d="M3 12h4M17 12h4M5.5 7l2 1.5M18.5 7l-2 1.5M5.5 17l2-1.5M18.5 17l-2-1.5" /></svg>`
            },
            {
              key: "glass-films",
              label: "GLASS FILMS",
              icon: `<svg class="marquee-cat-icon" viewBox="0 0 24 24" fill="none" stroke="url(#marqueeGoldGrad)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17 8.5 7H19a2 2 0 0 1 2 2v8H4Z" /><path d="M9 11l3-2M12 14l4-3" /></svg>`
            },
            {
              key: "speakers",
              label: "CAR SPEAKERS",
              icon: `<svg class="marquee-cat-icon" viewBox="0 0 24 24" fill="none" stroke="url(#marqueeGoldGrad)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 9.5v5h3.8l4.7 3.8V5.7L7.3 9.5H3.5Z" /><path d="M15.2 8.8a4.6 4.6 0 0 1 0 6.4M17.8 6.5a8 8 0 0 1 0 11M20.3 4.5a11 11 0 0 1 0 15" /></svg>`
            },
            {
              key: "mats",
              label: "CAR MATS",
              icon: `<svg class="marquee-cat-icon" viewBox="0 0 24 24" fill="none" stroke="url(#marqueeGoldGrad)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="16" rx="1.5" /><rect x="13" y="4" width="7" height="16" rx="1.5" /><path d="M6.5 8.5h2M6.5 12h2M6.5 15.5h2M15.5 8.5h2M15.5 12h2M15.5 15.5h2" /></svg>`
            }
          ];
          const cycleHtml = cats
            .map(
              (c) => `
                        <button type="button" class="marquee-cat-btn" data-marquee-cat="${c.key}" ${dupIdx === 1 ? 'tabindex="-1"' : ""}>
                          ${c.icon}
                          <span class="marquee-cat-label">${c.label}</span>
                        </button>
                        <span class="marquee-sep" aria-hidden="true"></span>`
            )
            .join("");
          return `<div class="hero-marquee-group" ${dupIdx === 1 ? 'aria-hidden="true"' : ""}>${cycleHtml}${cycleHtml}</div>`;
        })
        .join("")}
              </div>
            </div>
          </div>

          <div id="hero-scroll-hint" class="hero-scroll-hint">
            <span class="mono-label">SCROLL</span>
            <span class="hero-scroll-line"></span>
          </div>

          <div class="stage-progress-track" aria-hidden="true">
            <div id="hero-progress-fill" class="stage-progress-fill"></div>
          </div>
        </div>
      </section>

      <!-- SECTION 2 — COMPLETE AUTOMOTIVE ACCESSORIES (8 Expandable Category Panels) -->
      <section id="section-services" class="services-section acc-showcase-section" aria-label="Complete Automotive Accessories">
        <div class="container">
          <div class="section-header">
            <span class="mono-label gold">About Us</span>
            <h2 class="display-store reveal-headline">
              <span class="line-mask"><span class="line-inner">COMPLETE AUTOMOTIVE <span class="gold-word">ACCESSORIES</span></span></span>
              <span class="line-mask" data-stagger="1"><span class="line-inner">UPGRADE YOUR DRIVE</span></span>
            </h2>
            <p class="section-intro body-copy">
              From <a href="#/product/racex-rxc-performance-glass-film-5yr">RaceX automotive window films</a> and Android infotainment to LED lighting, car audio and custom interior upgrades, explore the car accessories we fit at our Governorpet, Vijayawada studio. <a href="#/shop">Browse the full accessories catalogue</a> or <a href="#/about">learn more about Royal Car Accessories</a>.
            </p>
          </div>
        </div>

        <!-- Part 1: 8 Expandable Product Category Panels -->
        <div id="services-accordion" class="services-accordion acc-accordion${serviceSectionState.entered ? " is-entered is-interactive" : ""}" role="region" aria-label="Automotive accessory collections">
          ${renderAccessoryAccordionSlidesHtml()}
        </div>
      </section>

      <!-- SECTION 4 — INTERACTIVE 3D CAR SHOWROOM & CONFIGURATOR -->
      <section id="section-dismantle" class="pinned-wrapper" style="height: ${CFG.sections.dismantleHeightVh}vh;" aria-label="Interactive 3D Car Showroom">
        <div class="sticky-stage">
          <h2 class="sr-only">Interactive 3D car showroom — explore Android systems, LED headlight bulbs, car glass films, speakers, seat covers and car mats</h2>
          <div id="showroom-3d-mount" class="showroom-3d-mount"></div>

          <div class="stage-progress-track" aria-hidden="true">
            <div id="dismantle-progress-fill" class="stage-progress-fill"></div>
          </div>
        </div>
      </section>

      

      <!-- SECTION 5 — CURATED ACCESSORIES SHOWCASE -->
      <section id="section-featured-shop" class="teaser-section racex-showcase section-pad" aria-label="Curated Car Accessories">
        <div class="container">
          <div class="racex-showcase-head">
            <div class="section-header" style="margin-bottom: 0;">
              <span class="mono-label racex-kicker-gold">RACEX CATALOGUE · CURATED ACCESSORIES</span>
              <h2 class="display-store reveal-headline">
                <span class="line-mask"><span class="line-inner"><span class="accent-word">Accessories</span>, delivered</span></span>
              </h2>
            </div>
          </div>

          <p class="section-intro body-copy">
            Shop RaceX glass films, LED headlight bulbs, projectors, Android frames, stereos, speakers and everyday car accessories in Vijayawada. Every price is listed in INR including 18% GST and fitted at our Governorpet studio. <a href="#/shop">Shop all products</a>.
          </p>

          <div class="racex-subhead-row">
            <span class="mono-label racex-subhead-kicker" id="home-featured-heading">FEATURED ACCESSORIES</span>
            <span class="mono-label racex-subhead-meta" id="home-featured-count">${featuredProducts.length > 0 ? featuredProducts.length + " CURATED PICKS" : ""}</span>
          </div>

          <div id="home-featured-grid" class="product-grid racex-product-grid">
            ${STORE.isProductsLoaded()
        ? featuredProducts.length > 0
          ? featuredProducts.map((p) => renderProductCardHtml(p)).join("")
          : `<div class="inline-banner">NO FEATURED ACCESSORIES PUBLISHED YET.</div>`
        : `<div class="inline-banner">LOADING ACCESSORIES FROM STUDIO CATALOGUE...</div>`
      }
          </div>

          <div id="home-recommended-wrap" class="racex-recommended-wrap">
            <div class="racex-subhead-row">
              <span class="mono-label racex-subhead-kicker">RECOMMENDED PRODUCTS</span>
              <span class="mono-label racex-subhead-meta">TOP STUDIO UPGRADES</span>
            </div>
            <div id="home-recommended-grid" class="product-grid racex-product-grid">
              ${STORE.isProductsLoaded()
        ? recommendedProducts.map((p) => renderProductCardHtml(p)).join("")
        : `<div class="inline-banner">LOADING RECOMMENDED PRODUCTS...</div>`
      }
            </div>
          </div>

          <div class="teaser-footer">
            <a href="#/shop" class="btn btn-primary" data-cursor="VIEW">View All Products</a>
          </div>
        </div>
      </section>

      <!-- SECTION 6 — GENERAL PRODUCTS (Pricing Theme) -->
      <section id="section-general-products" class="pricing-section general-products-section section-pad" aria-label="General Products">
        <div class="container">
          <div class="section-header">
            <span class="mono-label orange">GENERAL PRODUCTS</span>
            <h2 class="display-store reveal-headline">
              <span class="line-mask"><span class="line-inner">Everyday <span class="accent-word">essentials</span>, built to last</span></span>
            </h2>
            <p class="section-intro body-copy">
              Seat covers, neck pillows, floor mats, steering covers, sunshades, chrome kits and car care essentials for daily driving. <a href="#/general-products">View all general products</a> or <a href="#/seat-covers">explore model-specific seat covers</a>.
            </p>
          </div>

          <div class="pricing-table-wrap general-products-shell">
            <div id="general-products-chroma" class="chroma-grid general-products-chroma" data-reveal="card">
              <div class="chroma-grid-inner">
                ${(() => {
                  const HOME_GENERAL_IDS = [
                    "racex-general-seat-covers",
                    "racex-general-neck-pillows",
                    "racex-general-back-pillows",
                    "racex-general-floor-mats",
                    "racex-general-door-visors",
                    "racex-general-door-guards",
                    "racex-general-chrome-kit",
                    "racex-general-steering-cover",
                    "racex-general-steering-controls",
                    "racex-general-auto-mirror-folding",
                    "racex-general-damping",
                    "racex-general-wash-vacuum"
                  ];
                  const seed = window.RACEX_CATALOGUE_SEED || [];
                  return HOME_GENERAL_IDS.map((id) => seed.find((p) => p.id === id)).filter(Boolean);
                })()
                  .map((gp, idx) => {
                    const accents = ["#fbc131", "#ff8a4c", "#cc9c2d", "#ff5a36", "#7cc4ff", "#a98bff"];
                    const accent = accents[idx % accents.length];
                    const displayTitle = String(gp.name || "").replace(/^RACEX\s+/i, "");
                    const tagText = String(gp.summary || "").split("·")[0].trim() || "ROYAL ACCESSORIES";
                    const shortDesc = String(gp.description || gp.summary || "").trim();
                    const priceLabel = `from ${STORE.formatINR(gp.price)}`;
                    const imgSrc = (gp.images && gp.images[0]) || "";
                    return `
                  <article class="chroma-card general-product-card" data-chroma-area="" style="--chroma-accent: ${accent};">
                    <span class="chroma-wash" aria-hidden="true"></span>
                    <a href="#/product/${escapeHtml(gp.slug)}" class="chroma-media general-product-media" data-chroma-area="" data-cursor="VIEW">
                      <img class="chroma-mono" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(displayTitle)}" loading="lazy" decoding="async" />
                      <img class="chroma-color" src="${escapeHtml(imgSrc)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                      <span class="chroma-media-rim" aria-hidden="true"></span>
                    </a>
                    <div class="general-product-body">
                      <div class="general-product-meta">
                        <span class="general-product-num">${String(idx + 1).padStart(2, "0")}</span>
                        <span class="mono-label">${escapeHtml(tagText)}</span>
                      </div>
                      <h3 class="general-product-title">${escapeHtml(displayTitle)}</h3>
                      <p class="general-product-desc">${escapeHtml(shortDesc)}</p>
                      <div class="general-product-foot">
                        <span class="gloss-pill">${escapeHtml(priceLabel)}</span>
                        <button type="button" class="btn btn-primary btn-quick-add general-product-btn" data-product-id="${escapeHtml(gp.id)}" data-product-slug="${escapeHtml(gp.slug)}" data-cursor="BOOK">
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </div>
                    <span class="chroma-card-rim" aria-hidden="true"></span>
                    <span class="chroma-card-glow" aria-hidden="true"></span>
                  </article>
                `;
                  })
                  .join("")}
              </div>
            </div>
          </div>

          <div class="teaser-footer" style="margin-top: 28px;">
            <a href="#/general-products" class="btn btn-primary" data-cursor="VIEW">View All General Products ${ICO.right}</a>
          </div>
          <p class="mono-label pricing-footnote">STARTING PRICES · CUSTOM COLOUR &amp; VEHICLE FITMENT OPTIONS AVAILABLE</p>
        </div>
      </section>

      <!-- SECTION 7 — VISIT & BOOK (100vh) -->
      <section id="section-visit" class="visit-section section-pad" aria-label="Visit and Book">
        <div class="container">
          <div class="visit-grid">
            <div>
              <span class="mono-label orange">GET IN TOUCH</span>
              <h2 class="display-store reveal-headline" style="margin-top: 12px;">
                <span class="line-mask"><span class="line-inner">Let's talk about your <span class="accent-word">car</span></span></span>
              </h2>
              <p class="body-copy" style="margin-top: 18px;">
                Looking for the right upgrade, protection solution or customization for your vehicle? Talk to the ROYAL ACCESSORIES team and let us help you find the right solution.
              </p>
              <p class="section-intro body-copy">
                Planning a studio visit in Vijayawada? <a href="#/services">See all automotive services</a>, <a href="#/seat-covers">explore custom seat covers</a> or <a href="#/shop">browse the accessories catalogue</a> before you arrive.
              </p>

              <div class="visit-contact-list">
                <div class="visit-contact-row">
                  <span class="mono-label orange">CALL US</span>
                  <span class="visit-contact-val">
                    <a href="tel:${escapeHtml(CFG.contact.phoneTel)}" data-cursor="VIEW">${escapeHtml(CFG.contact.phoneDisplay)}</a>
                  </span>
                </div>
                <div class="visit-contact-row">
                  <span class="mono-label orange">WHATSAPP</span>
                  <span class="visit-contact-val">
                    <a href="${escapeHtml(whatsappUrl("Hi ROYAL ACCESSORIES, I'd like to discuss an upgrade."))}" target="_blank" rel="noopener noreferrer" data-cursor="BOOK">Chat With Us</a>
                  </span>
                </div>
                ${CFG.contact.email
        ? `<div class="visit-contact-row">
                  <span class="mono-label orange">EMAIL</span>
                  <span class="visit-contact-val">
                    <a href="mailto:${escapeHtml(CFG.contact.email)}" data-cursor="VIEW">${escapeHtml(CFG.contact.email)}</a>
                  </span>
                </div>`
        : ""
      }
                <div class="visit-contact-row">
                  <span class="mono-label orange">VISIT US</span>
                  <span class="visit-contact-val">${escapeHtml(CFG.contact.address)}</span>
                </div>
                <div class="visit-contact-row">
                  <span class="mono-label orange">HOURS</span>
                  <span class="visit-contact-val">${escapeHtml(CFG.contact.hours)}</span>
                </div>
              </div>

              <div class="visit-map-links">
                <a href="${escapeHtml(CFG.contact.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="text-link-orange" data-cursor="VIEW">View on Google Maps ${ICO.right}</a>
                <a href="${escapeHtml(CFG.contact.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="text-link-orange" data-cursor="VIEW">Get directions ${ICO.right}</a>
              </div>

              <div class="shopfront-wrap">
                <div class="bracket-frame">
                  <div class="bracket-inner shopfront-media">
                    ${CFG.images.shopfront
        ? mediaSlotHtml({
          src: CFG.images.shopfront,
          alt: "ROYAL ACCESSORIES shopfront — Governorpet, Vijayawada",
          fallbackName: "royal-shopfront.jpg",
          lazy: true
        })
        : `<div class="shopfront-placeholder" role="img" aria-label="ROYAL ACCESSORIES studio — Governorpet, Vijayawada">
                             <span class="mono-label orange">AUTOMOTIVE CUSTOMIZATION STUDIO</span>
                             <span class="shopfront-placeholder-title">ROYAL ACCESSORIES</span>
                             <span class="mono-label">GOVERNORPET · VIJAYAWADA</span>
                           </div>`
      }
                  </div>
                </div>
                <span class="mono-label shopfront-caption">VIJAYAWADA</span>
              </div>
            </div>

            <div id="enquiry-form" class="enquiry-panel">
              <h3 class="display-sub">Tell us what <span class="accent-word">your car needs</span></h3>
              <form id="home-enquiry-form" class="form-stack" novalidate>
                <div class="field">
                  <label for="enq-name" class="field-label">Your name</label>
                  <input id="enq-name" name="name" type="text" class="input" required autocomplete="name" />
                  <span class="field-error" id="err-enq-name" aria-live="polite"></span>
                </div>

                <div class="field">
                  <label for="enq-phone" class="field-label">Phone number</label>
                  <div class="input-group">
                    <span class="input-prefix">+91</span>
                    <input id="enq-phone" name="phone" type="tel" class="input" inputmode="numeric" maxlength="10" placeholder="9876543210" required autocomplete="tel-national" />
                  </div>
                  <span class="field-error" id="err-enq-phone" aria-live="polite"></span>
                </div>

                <div class="field">
                  <label for="enq-vehicle" class="field-label">Vehicle make and model</label>
                  <input id="enq-vehicle" name="vehicle" type="text" class="input" placeholder="e.g. Mahindra Thar ROXX / Hyundai Creta" required />
                  <span class="field-error" id="err-enq-vehicle" aria-live="polite"></span>
                </div>

                <div class="field">
                  <label for="enq-msg" class="field-label">Message</label>
                  <textarea id="enq-msg" name="message" class="textarea" placeholder="Tell us your goals, preferred timeline, or questions."></textarea>
                </div>

                <button type="submit" class="btn btn-primary btn-full" data-cursor="BOOK">Send Enquiry</button>
                <div id="enq-feedback" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 7 — FAQ (Answer Engine Optimisation) -->
      <section id="section-faq" class="faq-section section-pad" aria-label="Frequently asked questions about automotive window films">
        <div class="container">
          <div class="section-header">
            <span class="mono-label orange">FAQ · WINDOW FILMS &amp; GLAZING</span>
            <h2 class="display-store reveal-headline">
              <span class="line-mask"><span class="line-inner">Automotive film questions, <span class="accent-word">answered</span></span></span>
            </h2>
          </div>
          <div class="faq-list">
            ${HOME_FAQS.map(
              (item, idx) => `
              <article class="faq-item" id="faq-${idx + 1}">
                <h3 class="faq-q">${escapeHtml(item.q)}</h3>
                <p class="body-copy faq-a">${escapeHtml(item.a)}</p>
              </article>`
            ).join("")}
          </div>
        </div>
      </section>
    `;

    initHomeBehavior();
  }

  function initHomeBehavior() {
    homeEffectsActive = true;
    const isReduced = reducedMotionQuery.matches;

    // 1. Reduced-motion static frames (rendered on canvas so sparkle cleanup applies)
    if (isReduced) {
      const renderReducedCardCanvas = (canvas, kind, idx) => {
        if (!canvas) return;
        const img = new Image();
        img.decoding = "async";
        img.src = getFrameUrl(kind, idx);
        img.onload = () => drawFrameToCanvas(canvas, img);
      };

      const heroGal = document.getElementById("rm-hero-gallery");
      if (heroGal) {
        const chapterIndices = [
          0,
          Math.round((CFG.frames.hero.count - 1) * 0.35),
          Math.round((CFG.frames.hero.count - 1) * 0.65),
          CFG.frames.hero.count - 1
        ];
        const labels = ["ARRIVAL", "PROTECTION", "STYLE", "COMPLETE BUILD"];
        heroGal.innerHTML = chapterIndices
          .map(
            (idx, i) => `
          <div class="rm-frame-card">
            <canvas class="rm-frame-canvas" data-rm-kind="hero" data-rm-idx="${idx}" aria-label="ROYAL ACCESSORIES hero chapter ${i + 1}"></canvas>
            <span class="mono-label orange">${labels[i]}</span>
          </div>`
          )
          .join("");
        heroGal.querySelectorAll(".rm-frame-canvas").forEach((c) => {
          renderReducedCardCanvas(c, "hero", Number(c.getAttribute("data-rm-idx")));
        });
      }

      const disGal = document.getElementById("rm-dismantle-gallery");
      if (disGal) {
        const firstIdx = CFG.frames.dismantle.reverse ? CFG.frames.dismantle.count - 1 : 0;
        const lastIdx = CFG.frames.dismantle.reverse ? 0 : CFG.frames.dismantle.count - 1;
        disGal.innerHTML = `
          <div class="rm-frame-card">
            <canvas class="rm-frame-canvas" data-rm-kind="dismantle" data-rm-idx="${firstIdx}" aria-label="Assembled alloy wheel and brake assembly"></canvas>
            <span class="mono-label orange">ASSEMBLED</span>
          </div>
          <div class="rm-frame-card">
            <canvas class="rm-frame-canvas" data-rm-kind="dismantle" data-rm-idx="${lastIdx}" aria-label="Exploded alloy wheel, tyre, rim barrel, hub, disc and caliper"></canvas>
            <span class="mono-label orange">EXPLODED BREAKDOWN</span>
          </div>
        `;
        disGal.querySelectorAll(".rm-frame-canvas").forEach((c) => {
          renderReducedCardCanvas(c, "dismantle", Number(c.getAttribute("data-rm-idx")));
        });
      }
    }

    // 2. Headline & accordion entrance IntersectionObservers
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    document.querySelectorAll(".reveal-headline").forEach((el) => revealObs.observe(el));

    const accordionEl = document.getElementById("services-accordion");
    if (accordionEl) {
      if (!serviceSectionState.entered) {
        const accObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                serviceSectionState.entered = true;
                accordionEl.classList.add("is-entered");
                window.setTimeout(() => {
                  accordionEl.classList.add("is-interactive");
                }, 950);
                accObs.disconnect();
              }
            });
          },
          { threshold: 0.15 }
        );
        accObs.observe(accordionEl);
      } else {
        accordionEl.classList.add("is-entered", "is-interactive");
      }
      setupServicesAccordion(accordionEl);
    }

    // 2b. Marquee category clickable navigation -> accessory panels & store
    document.querySelectorAll("[data-marquee-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-marquee-cat");
        const panelMap = {
          android: 0,
          "led-bulbs": 1,
          projectors: 2,
          "glass-films": 3,
          speakers: 4,
          mats: 5
        };
        if (typeof panelMap[cat] === "number") {
          const acc = document.getElementById("services-accordion");
          if (acc) {
            acc.dataset.hoverLockUntil = String(Date.now() + 1300);
            if (typeof acc._openSlide === "function") acc._openSlide(panelMap[cat]);
            scrollToWithNavOffset(acc);
            return;
          }
        }
        window.location.hash = "#/shop";
      });
    });

    // 2c. Exploded wheel interactive component exploration + related alignment service link
    const dismantleLayer = document.getElementById("dismantle-callouts");
    if (dismantleLayer) {
      const partCards = Array.from(dismantleLayer.querySelectorAll(".callout-card-btn"));
      const partDots = Array.from(dismantleLayer.querySelectorAll(".callout-dot-btn"));
      const partLines = Array.from(dismantleLayer.querySelectorAll(".callout-line"));
      let selectedPartIdx = -1;

      const setSelectedPart = (idx) => {
        selectedPartIdx = idx;
        dismantleLayer.classList.toggle("has-selection", idx >= 0);
        partCards.forEach((c, i) => {
          const active = i === idx;
          c.classList.toggle("is-selected", active);
          c.setAttribute("aria-pressed", active ? "true" : "false");
        });
        partDots.forEach((d, i) => d.classList.toggle("is-selected", i === idx));
        partLines.forEach((l, i) => l.classList.toggle("is-selected", i === idx));
      };

      const bindPartEvents = (el, idx) => {
        el.addEventListener("mouseenter", () => {
          if (window.innerWidth >= 768) setSelectedPart(idx);
        });
        el.addEventListener("mouseleave", () => {
          if (window.innerWidth >= 768 && dismantleLayer.dataset.lockedIdx !== String(idx)) {
            setSelectedPart(dismantleLayer.dataset.lockedIdx ? Number(dismantleLayer.dataset.lockedIdx) : -1);
          }
        });
        el.addEventListener("click", () => {
          const alreadyLocked = dismantleLayer.dataset.lockedIdx === String(idx);
          if (alreadyLocked) {
            delete dismantleLayer.dataset.lockedIdx;
            setSelectedPart(-1);
          } else {
            dismantleLayer.dataset.lockedIdx = String(idx);
            setSelectedPart(idx);
          }
        });
      };

      partCards.forEach((c, i) => bindPartEvents(c, i));
      partDots.forEach((d, i) => bindPartEvents(d, i));
      window.requestAnimationFrame(syncDismantleConnectors);

      const alignLink = document.getElementById("alignment-service-link");
      if (alignLink) {
        alignLink.addEventListener("click", (e) => {
          e.preventDefault();
          const row = document.getElementById("service-alignment");
          scrollToWithNavOffset(row || document.getElementById("section-services"));
          if (row) {
            row.classList.add("is-target-highlight");
            window.setTimeout(() => row.classList.remove("is-target-highlight"), 1500);
          }
        });
      }
    }

    // 2d. Mount Interactive 3D Car Showroom inside #section-dismantle
    const showroomMount = document.getElementById("showroom-3d-mount");
    if (showroomMount) {
      const mount3D = () => {
        if (!homeEffectsActive || !document.getElementById("showroom-3d-mount")) return;
        if (window.RACEX_SHOWROOM_3D && !showroom3dInstance) {
          showroom3dInstance = window.RACEX_SHOWROOM_3D.mount(showroomMount);
          if (pendingShowroomHotspot && showroom3dInstance && typeof showroom3dInstance.selectHotspot === "function") {
            const targetHs = pendingShowroomHotspot;
            pendingShowroomHotspot = null;
            window.requestAnimationFrame(() => showroom3dInstance && showroom3dInstance.selectHotspot(targetHs));
          }
        }
      };
      if (window.RACEX_SHOWROOM_3D) {
        mount3D();
      } else {
        window.addEventListener("racex:showroom3d-ready", mount3D, { once: true });
      }
    }

    // 3. Enquiry buttons -> scroll to enquiry form
    document.querySelectorAll(".btn-enquire-service").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const target = document.getElementById("enquiry-form");
        if (target) {
          scrollToWithNavOffset(target);
          const nameInput = document.getElementById("enq-name");
          if (nameInput) window.setTimeout(() => nameInput.focus({ preventScroll: true }), 650);
        }
      });
    });

    // 4. Studio Enquiry Form (persisted via backend API + WhatsApp hand-off)
    const enqForm = document.getElementById("home-enquiry-form");
    if (enqForm) {
      enqForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const nameEl = document.getElementById("enq-name");
        const phoneEl = document.getElementById("enq-phone");
        const vehEl = document.getElementById("enq-vehicle");
        const msgEl = document.getElementById("enq-msg");
        const fbEl = document.getElementById("enq-feedback");
        const submitBtn = enqForm.querySelector('button[type="submit"]');

        const errName = document.getElementById("err-enq-name");
        const errPhone = document.getElementById("err-enq-phone");
        const errVeh = document.getElementById("err-enq-vehicle");

        errName.textContent = "";
        errPhone.textContent = "";
        errVeh.textContent = "";
        nameEl.classList.remove("is-invalid");
        phoneEl.classList.remove("is-invalid");
        vehEl.classList.remove("is-invalid");

        let firstInvalid = null;
        if (nameEl.value.trim().length < 2) {
          errName.textContent = "PLEASE ENTER YOUR NAME (MIN 2 CHARACTERS)";
          nameEl.classList.add("is-invalid");
          firstInvalid = firstInvalid || nameEl;
        }
        if (!STORE.validateMobile(phoneEl.value)) {
          errPhone.textContent = "ENTER A VALID 10-DIGIT INDIAN MOBILE NUMBER";
          phoneEl.classList.add("is-invalid");
          firstInvalid = firstInvalid || phoneEl;
        }
        if (!vehEl.value.trim()) {
          errVeh.textContent = "ENTER YOUR VEHICLE MAKE AND MODEL";
          vehEl.classList.add("is-invalid");
          firstInvalid = firstInvalid || vehEl;
        }

        if (firstInvalid) {
          firstInvalid.focus();
          return;
        }

        const cleanPhone = STORE.normalizeMobile(phoneEl.value);
        const origLabel = submitBtn ? submitBtn.textContent : "Send Enquiry";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending...";
        }
        fbEl.innerHTML = `<div class="inline-banner is-orange">SAVING ENQUIRY...</div>`;

        try {
          const saved = await STORE.submitEnquiry({
            name: nameEl.value.trim(),
            phone: "+91 " + cleanPhone,
            vehicle: vehEl.value.trim(),
            service: "General Enquiry",
            ...(msgEl.value.trim() ? { requirement: msgEl.value.trim() } : {}),
            source: window.location.hash || "#/"
          });

          const waText =
            "Hi ROYAL ACCESSORIES,\n" +
            "Name: " + nameEl.value.trim() + "\n" +
            "Phone: +91 " + cleanPhone + "\n" +
            "Vehicle: " + vehEl.value.trim() +
            (msgEl.value.trim() ? "\nNotes: " + msgEl.value.trim() : "");

          const url = whatsappUrl(waText);
          window.open(url, "_blank", "noopener,noreferrer");
          fbEl.innerHTML = `<div class="inline-banner is-ok">ENQUIRY SAVED (REF ${escapeHtml(saved && saved.id ? saved.id.slice(0, 8).toUpperCase() : "OK")}) — WHATSAPP OPENED.</div>`;
          enqForm.reset();
          try {
            window.dispatchEvent(new CustomEvent("racex:enquiry-submit", { detail: { source: "home-enquiry-form", ref: saved && saved.id ? saved.id : null } }));
          } catch { }
        } catch (err) {
          fbEl.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "COULD NOT SUBMIT ENQUIRY. PLEASE TRY AGAIN.")}</div>`;
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origLabel;
          }
        }
      });
    }

    // 5. Hydrate & bind landing page featured + recommended + category filter + additional products
    const renderHomeShowcaseContent = (activeCat = "ALL") => {
      const catChipsEl = document.getElementById("home-category-chips");
      if (catChipsEl) {
        catChipsEl.innerHTML = renderHomeCategoryChipsHtml(activeCat);
        catChipsEl.querySelectorAll("[data-home-cat]").forEach((chip) => {
          chip.addEventListener("click", () => {
            const selected = chip.getAttribute("data-home-cat") || "ALL";
            renderHomeShowcaseContent(selected);
          });
        });
      }

      const grid = document.getElementById("home-featured-grid");
      const headingEl = document.getElementById("home-featured-heading");
      const countEl = document.getElementById("home-featured-count");
      if (grid) {
        const list = getHomeCategoryProducts(activeCat);
        if (headingEl) {
          headingEl.textContent = activeCat === "ALL" ? "FEATURED ACCESSORIES" : activeCat.toUpperCase();
        }
        if (countEl) {
          countEl.textContent = `${list.length} ${list.length === 1 ? "ITEM" : "ITEMS"}`;
        }
        grid.innerHTML =
          list.length > 0
            ? list.map((p) => renderProductCardHtml(p)).join("")
            : `<div class="inline-banner">NO ACCESSORIES FOUND IN THIS CATEGORY.</div>`;
        bindQuickAddButtons(grid);
        attachPixelCards(grid);
      }

      const recGrid = document.getElementById("home-recommended-grid");
      if (recGrid) {
        const recList = getRecommendedProductsList();
        recGrid.innerHTML =
          recList.length > 0
            ? recList.map((p) => renderProductCardHtml(p)).join("")
            : `<div class="inline-banner">NO RECOMMENDED PRODUCTS YET.</div>`;
        bindQuickAddButtons(recGrid);
        attachPixelCards(recGrid);
      }

      const accEl = document.getElementById("services-accordion");
      if (accEl) {
        accEl.innerHTML = renderAccessoryAccordionSlidesHtml();
        if (typeof serviceCleanupFn === "function") {
          serviceCleanupFn();
          serviceCleanupFn = null;
        }
        setupServicesAccordion(accEl);
        bindQuickAddButtons(accEl);
      }

      const exploreEl = document.getElementById("explore-accessories-grid");
      if (exploreEl) {
        exploreEl.innerHTML = renderExploreAccessoriesCardsHtml();
        bindQuickAddButtons(exploreEl);
      }

      updateCartBadges();
    };

    const homeFeaturedGrid = document.getElementById("home-featured-grid");
    const homeRecGrid = document.getElementById("home-recommended-grid");
    const exploreAccGrid = document.getElementById("explore-accessories-grid");
    const homeGeneralSection = document.getElementById("section-general-products");
    if (STORE.isProductsLoaded()) {
      renderHomeShowcaseContent("ALL");
      bindQuickAddButtons(appEl);
    } else {
      // Bind immediately for seed-rendered sections (e.g. General Products) so clicks always work on first load
      if (homeGeneralSection) bindQuickAddButtons(homeGeneralSection);
      if (homeFeaturedGrid || homeRecGrid || exploreAccGrid || homeGeneralSection) {
        STORE.ensureProducts()
          .then(() => {
            if (currentRoute !== "home") return;
            renderHomeShowcaseContent("ALL");
            bindQuickAddButtons(appEl);
            syncQuickAddControls(appEl);
          })
          .catch((err) => {
            const grid = document.getElementById("home-featured-grid");
            if (grid) {
              grid.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "COULD NOT LOAD ACCESSORIES FROM BACKEND.")}</div>`;
            }
            const recGrid = document.getElementById("home-recommended-grid");
            if (recGrid) {
              recGrid.innerHTML = "";
            }
          });
      }
    }

    // 6. Initialize lightweight hover card reveal on General Products
    // (card mode uses GPU-composited opacity instead of 36 per-frame CSS mask-image repaints)
    const chromaEl = document.getElementById("general-products-chroma");
    if (chromaEl) {
      attachGeneralPixelCards(chromaEl);
    }

    // 6b. Initialize React Bits PixelCard effect on Curated Accessories Showcase
    const shopSection = document.getElementById("section-featured-shop");
    if (shopSection) attachPixelCards(shopSection);

    // 7. Start canvas loop (desktop & standard motion; grain disabled for pure #000000 black)
    if (!isReduced) {
      startHomeCanvasLoop();
    }
  }

  function setupChromaGrid(root, opts = {}) {
    if (!root) return;
    const radius = Math.max(20, opts.radius ?? 280);
    const softness = clamp(opts.softness ?? 0.6, 0, 1);
    const damping = opts.damping ?? 0.45;
    const fadeOut = opts.fadeOut ?? 0.6;
    const core = clamp(1 - softness, 0, 0.95);
    const stops = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const u = clamp((t - core) / Math.max(0.0001, 1 - core), 0, 1);
      const alpha = 1 - u * u * u * (u * (u * 6 - 15) + 10);
      stops.push(`rgba(0, 0, 0, ${alpha.toFixed(3)}) ${(t * 100).toFixed(1)}%`);
    }
    root.style.setProperty("--chroma-r", `${radius}px`);
    root.style.setProperty("--chroma-stops", stops.join(", "));
    root.style.setProperty("--chroma-fade", `${Math.max(0, fadeOut)}s`);

    const reduce = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const state = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0, primed: false };
    let raf = 0;
    let last = 0;

    const place = () => {
      const box = root.getBoundingClientRect();
      root.querySelectorAll("[data-chroma-area]").forEach((node) => {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--chroma-ox", `${rect.left - box.left}px`);
        node.style.setProperty("--chroma-oy", `${rect.top - box.top}px`);
      });
    };

    const tick = (now) => {
      raf = 0;
      if (!document.body.contains(root)) {
        if (ro) ro.disconnect();
        return;
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const follow = reduce ? 1 : 1 - Math.exp(-dt / Math.max(0.01, damping * 0.32));
      state.x += (state.tx - state.x) * follow;
      state.y += (state.ty - state.y) * follow;
      const span = state.target > state.power ? 0.1 : Math.max(0.02, fadeOut * 0.35);
      state.power += (state.target - state.power) * (reduce ? 1 : 1 - Math.exp(-dt / span));
      root.style.setProperty("--chroma-x", `${state.x.toFixed(2)}px`);
      root.style.setProperty("--chroma-y", `${state.y.toFixed(2)}px`);
      root.style.setProperty("--chroma-power", state.power.toFixed(4));
      const settled =
        Math.abs(state.tx - state.x) < 0.1 &&
        Math.abs(state.ty - state.y) < 0.1 &&
        Math.abs(state.target - state.power) < 0.002;
      if (settled) {
        state.power = state.target;
        root.style.setProperty("--chroma-power", state.power.toFixed(4));
        last = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      const box = root.getBoundingClientRect();
      state.tx = event.clientX - box.left;
      state.ty = event.clientY - box.top;
      if (!state.primed || state.power < 0.02) {
        state.x = state.tx;
        state.y = state.ty;
        state.primed = true;
      }
      state.target = 1;
      wake();
    };

    const onLeave = () => {
      state.target = 0;
      wake();
    };

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(place) : null;
    if (ro) ro.observe(root);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerdown", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointercancel", onLeave);
    place();
  }

  // Single-shared SwarmCursor engine mounted ONLY onto the currently hovered shop card
  let activeSwarmDestroy = null;
  function bindShopSwarmCursor(gridMount) {
    if (!gridMount) return;
    const reduce = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (reduce) return;

    const cards = gridMount.querySelectorAll(".product-card.racex-card");
    cards.forEach((card) => {
      if (card.dataset.swarmBound === "1") return;
      card.dataset.swarmBound = "1";

      card.addEventListener("pointerenter", (enterEvt) => {
        if (enterEvt.pointerType === "touch") return;
        if (activeSwarmDestroy) {
          activeSwarmDestroy();
          activeSwarmDestroy = null;
        }
        activeSwarmDestroy = startCardSwarm(card, enterEvt);
      });

      card.addEventListener("pointerleave", () => {
        if (activeSwarmDestroy && activeSwarmDestroy.card === card) {
          activeSwarmDestroy();
          activeSwarmDestroy = null;
        }
      });
    });
  }

  function startCardSwarm(card, enterEvt) {
    const canvas = document.createElement("canvas");
    canvas.className = "swarm-cursor-canvas";
    canvas.setAttribute("aria-hidden", "true");
    card.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return Object.assign(() => {}, { card });
    }

    const COUNT = 95;
    const SPREAD = 68;
    const SWIRL = 0.65;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = Math.max(1, card.clientWidth);
    let height = Math.max(1, card.clientHeight);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const initRect = card.getBoundingClientRect();
    let targetX = enterEvt.clientX - initRect.left;
    let targetY = enterEvt.clientY - initRect.top;
    let burstAge = 10;
    let time = 0;
    let raf = 0;
    let alive = true;
    let last = 0;

    const px = new Float32Array(COUNT);
    const py = new Float32Array(COUNT);
    const vx = new Float32Array(COUNT);
    const vy = new Float32Array(COUNT);
    const sz = new Float32Array(COUNT);
    const phase = new Float32Array(COUNT);
    const spin = new Float32Array(COUNT);
    const tone = new Uint8Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 10 + Math.random() * SPREAD * 0.9;
      px[i] = targetX + Math.cos(a) * r;
      py[i] = targetY + Math.sin(a) * r;
      sz[i] = 1.4 + Math.random() * 2.2;
      phase[i] = Math.random() * Math.PI * 2;
      spin[i] = (i % 2 === 0 ? 1 : -1) * (0.7 + Math.random() * 0.6);
      tone[i] = i % 3;
    }

    const palette = ["#ffffff", "#fbc131", "#f97316"];

    const onMove = (e) => {
      const rect = card.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    };

    const onDown = (e) => {
      const rect = card.getBoundingClientRect();
      const bx = e.clientX - rect.left;
      const by = e.clientY - rect.top;
      burstAge = 0;
      for (let i = 0; i < COUNT; i++) {
        const dx = px[i] - bx;
        const dy = py[i] - by;
        const d = Math.hypot(dx, dy) || 1;
        const k = 280 + Math.random() * 240;
        vx[i] += (dx / d) * k + (-dy / d) * k * 0.45;
        vy[i] += (dy / d) * k + (dx / d) * k * 0.45;
      }
    };

    const onResize = () => {
      width = Math.max(1, card.clientWidth);
      height = Math.max(1, card.clientHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const tick = (now) => {
      raf = 0;
      if (!alive || !document.body.contains(card)) return;
      const dt = last ? Math.min(0.04, (now - last) / 1000) : 1 / 60;
      last = now;
      time += dt;
      burstAge += dt;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const flash = burstAge < 0.7 ? Math.exp(-burstAge / 0.22) : 0;

      for (let i = 0; i < COUNT; i++) {
        const dx = targetX - px[i];
        const dy = targetY - py[i];
        const d = Math.hypot(dx, dy) || 1;
        const over = Math.max(0, d - SPREAD * 0.65);
        // Gather + swirling eddy curl
        const pull = 3.6 + over * 0.14;
        const swirlForce = SWIRL * 190 * spin[i] * Math.exp(-d / (SPREAD * 1.4));
        const wanderX = Math.sin(time * 2.1 + phase[i]) * 26;
        const wanderY = Math.cos(time * 1.8 + phase[i] * 1.3) * 26;

        vx[i] += ((dx / d) * d * pull + (-dy / d) * swirlForce + wanderX) * dt;
        vy[i] += ((dy / d) * d * pull + (dx / d) * swirlForce + wanderY) * dt;

        const damp = Math.exp(-dt * 4.2);
        vx[i] *= damp;
        vy[i] *= damp;

        px[i] += vx[i] * dt;
        py[i] += vy[i] * dt;

        const spd = Math.hypot(vx[i], vy[i]);
        const alpha = clamp((0.36 + 0.52 * Math.min(1, spd / 220)) * (0.8 + 0.2 * Math.sin(time * 3.5 + phase[i])), 0.15, 0.95);
        const col = flash > 0.35 || spd > 220 ? "#fbc131" : palette[tone[i]];

        ctx.globalAlpha = alpha;
        ctx.fillStyle = col;
        if (spd > 95) {
          // Motion-streak tail on fast rushing particles
          const tx = (vx[i] / spd) * Math.min(14, spd * 0.045);
          const ty = (vy[i] / spd) * Math.min(14, spd * 0.045);
          ctx.strokeStyle = col;
          ctx.lineWidth = sz[i] * 0.85;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(px[i] - tx, py[i] - ty);
          ctx.lineTo(px[i], py[i]);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(px[i], py[i], sz[i] * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(card);
    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerdown", onDown, { passive: true });
    raf = requestAnimationFrame(tick);

    const destroy = () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerdown", onDown);
      canvas.remove();
    };
    destroy.card = card;
    return destroy;
  }

  function attachPixelCards(container) {
    if (!container) return;
    const cards = container.querySelectorAll(".product-card.racex-card");
    cards.forEach((card, idx) => {
      if (card.dataset.pixelInit === "1") return;
      card.dataset.pixelInit = "1";
      initPixelCard(card, {
        colors: ["#ffff79", "#eab308", "#ef4444"],
        glowColor: [203, 213, 225],
        shape: 0, // square
        origin: "pointer",
        gap: 9,
        pixelSize: 7,
        speed: 14,
        revealDuration: 600,
        spotlight: 0.8,
        glow: 0.85,
        opacity: 0.35,
        fade: 0.55,
        trigger: "hover",
        clickPulse: true,
        intro: true,
        introDelay: (idx % 4) * 90,
        radius: 15
      });
    });
  }

  function attachGeneralPixelCards(container) {
    if (!container) return;
    const isTouchOnly = Boolean(window.matchMedia && window.matchMedia("(hover: none), (pointer: coarse)").matches);
    if (isTouchOnly) return;
    const cards = container.querySelectorAll(".chroma-card.general-product-card");
    cards.forEach((card) => {
      if (card.dataset.pixelInit === "1") return;
      card.dataset.pixelInit = "1";
      initPixelCard(card, {
        colors: ["#ffd700", "#f97316", "#eab308"],
        glowColor: [20, 184, 166], // #14b8a6
        shape: 0, // fast rect instead of 1000+ ctx.arc() paths per frame
        origin: "center",
        gap: 16,
        pixelSize: 4,
        speed: 28,
        revealDuration: 420,
        spotlight: 0.7,
        glow: 0.55,
        opacity: 0.3,
        fade: 0.7,
        trigger: "hover",
        clickPulse: true,
        intro: false, // prevent 12 simultaneous rAF loops firing on scroll
        introDelay: 0,
        radius: 23,
        maxDpr: 1
      });
    });
  }

  function initPixelCard(container, s) {
    container.classList.add("pixel-card");
    container.setAttribute("data-theme", "dark");
    container.style.setProperty("--pixel-card-radius", `${s.radius}px`);

    const canvas = document.createElement("canvas");
    canvas.className = "pixel-card-canvas";
    canvas.setAttribute("aria-hidden", "true");
    container.insertBefore(canvas, container.firstChild);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const APPEAR = 0.26;
    const EXIT = 0.22;
    const reduce = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const smoothstep = (e0, e1, v) => {
      const t = clamp((v - e0) / (e1 - e0), 0, 1);
      return t * t * (3 - 2 * t);
    };
    const easeOutBack = (t) => {
      const c = 1.9;
      const u = t - 1;
      return 1 + (c + 1) * u * u * u + c * u * u;
    };

    const state = {
      alive: true,
      raf: 0,
      last: 0,
      time: 0,
      visible: true,
      width: 0,
      height: 0,
      ratio: 1,
      key: "",
      count: 0,
      x: new Float32Array(0),
      y: new Float32Array(0),
      tint: new Uint8Array(0),
      size: new Float32Array(0),
      phase: new Float32Array(0),
      rate: new Float32Array(0),
      jitter: new Float32Array(0),
      presence: new Float32Array(0),
      delay: new Float32Array(0),
      mask: new Float32Array(0),
      maskKey: "",
      active: false,
      changedAt: 0,
      originX: 0,
      originY: 0,
      maxDistance: 1,
      pointerX: 0,
      pointerY: 0,
      spotX: 0,
      spotY: 0,
      spotVX: 0,
      spotVY: 0,
      spotPower: 0,
      hovering: false,
      pulses: [],
      dt: 1 / 60,
      releaseAt: -1,
      introAt: -1
    };

    const schedule = () => {
      const span = s.revealDuration / 1000;
      let far = 1;
      for (let i = 0; i < state.count; i++) {
        far = Math.max(far, Math.hypot(state.x[i] - state.originX, state.y[i] - state.originY));
      }
      state.maxDistance = far;
      for (let i = 0; i < state.count; i++) {
        const dist = Math.hypot(state.x[i] - state.originX, state.y[i] - state.originY) / far;
        state.delay[i] = state.active
          ? dist * span * 0.82 + state.jitter[i] * span * 0.18
          : (1 - dist) * span * 0.45 + state.jitter[i] * span * 0.1;
      }
    };

    const build = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const ratio = Math.min(window.devicePixelRatio || 1, s.maxDpr || 2);
      const key = `${width}|${height}|${ratio}`;
      if (key === state.key) return;
      state.key = key;
      state.width = width;
      state.height = height;
      state.ratio = ratio;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);

      const cols = Math.floor((width - 1) / s.gap) + 1;
      const rows = Math.floor((height - 1) / s.gap) + 1;
      const offX = (width - (cols - 1) * s.gap) / 2;
      const offY = (height - (rows - 1) * s.gap) / 2;
      const count = cols * rows;
      state.count = count;
      state.x = new Float32Array(count);
      state.y = new Float32Array(count);
      state.tint = new Uint8Array(count);
      state.size = new Float32Array(count);
      state.phase = new Float32Array(count);
      state.rate = new Float32Array(count);
      state.jitter = new Float32Array(count);
      state.presence = new Float32Array(count);
      state.delay = new Float32Array(count);
      let i = 0;
      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          state.x[i] = offX + col * s.gap;
          state.y[i] = offY + row * s.gap;
          state.tint[i] = Math.floor(Math.random() * s.colors.length);
          state.size[i] = s.pixelSize * (0.25 + Math.random() * 0.75);
          state.phase[i] = Math.random() * Math.PI * 2;
          state.rate[i] = 0.55 + Math.random() * 0.9;
          state.jitter[i] = Math.random();
          i++;
        }
      }
      state.maxDistance = Math.hypot(width, height);
      schedule();
    };

    const setActiveState = (value, x, y) => {
      if (state.active === value) return;
      state.active = value;
      state.changedAt = state.time;
      if (value) {
        const usePtr = s.origin === "pointer" && x !== undefined && y !== undefined;
        state.originX = usePtr ? x : state.width / 2;
        state.originY = usePtr ? y : state.height / 2;
      }
      schedule();
      if (value) container.setAttribute("data-active", "");
      else container.removeAttribute("data-active");
      wake();
    };

    const draw = () => {
      const { width, height, ratio } = state;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const maskKey = `${state.count}|${width}|${height}`;
      if (state.maskKey !== maskKey) {
        state.maskKey = maskKey;
        state.mask = new Float32Array(state.count);
        const near = Math.min(width, height) * 0.05;
        const far = Math.min(width, height) * 0.42;
        for (let i = 0; i < state.count; i++) {
          const edge = Math.min(state.x[i], width - state.x[i], state.y[i], height - state.y[i]);
          const t = clamp((edge - near) / (far - near), 0, 1);
          state.mask[i] = 1 - s.fade * t * t * t * (t * (t * 6 - 15) + 10);
        }
      }

      let presenceSum = 0;
      const elapsed = state.time - state.changedAt;
      const appearStep = state.dt / APPEAR;
      const exitStep = state.dt / EXIT;
      for (let i = 0; i < state.count; i++) {
        const current = state.presence[i];
        const ready = elapsed >= state.delay[i] || reduce;
        const target = state.active ? (ready ? 1 : 0) : ready ? 0 : current;
        if (reduce) state.presence[i] = target;
        else if (target > current) state.presence[i] = Math.min(1, current + appearStep);
        else if (target < current) state.presence[i] = Math.max(0, current - exitStep);
        presenceSum += state.presence[i];
      }
      const presenceAvg = state.count ? presenceSum / state.count : 0;

      if (s.glow > 0 && presenceAvg > 0.001) {
        const [r, g, b] = s.glowColor;
        const cx = state.spotPower > 0.01 ? state.spotX : state.originX;
        const cy = state.spotPower > 0.01 ? state.spotY : state.originY;
        const reach = Math.max(width, height) * 0.85;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, reach);
        const strength = s.glow * s.opacity * 0.34 * Math.min(1, presenceAvg * 1.4);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${strength})`);
        grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${strength * 0.35})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const spotRadius = Math.min(width, height) * 0.38 + 30;
      const spotStrength = s.spotlight * state.spotPower;
      const twinkle = !reduce && s.speed > 0;
      const frequency = (s.speed / 35) * 1.35;

      for (let color = 0; color < s.colors.length; color++) {
        ctx.fillStyle = s.colors[color];
        for (let i = 0; i < state.count; i++) {
          if (state.tint[i] !== color) continue;
          const presence = state.presence[i];
          if (presence <= 0.002) continue;
          const x = state.x[i];
          const y = state.y[i];
          let size = state.size[i];
          let alpha = 0.5 + presence * 0.38;
          if (twinkle) {
            const wave = Math.sin(state.phase[i] + state.time * frequency * state.rate[i]);
            size *= 0.62 + 0.38 * wave;
            alpha += 0.12 * wave + (state.jitter[i] > 0.92 ? 0.35 * Math.max(0, wave) : 0);
          }
          size *= easeOutBack(presence);
          const flash = presence < 1 && state.active ? Math.sin(presence * Math.PI) : 0;
          size *= 1 + flash * 0.9;
          alpha += flash * 0.6;
          if (spotStrength > 0.001) {
            const near = smoothstep(spotRadius, 0, Math.hypot(x - state.spotX, y - state.spotY));
            size *= 1 + spotStrength * near * near * 2.4;
            alpha += spotStrength * near * 0.45;
          }
          alpha = Math.min(1, alpha) * state.mask[i] * s.opacity;
          if (alpha <= 0.004) continue;
          for (let p = 0; p < state.pulses.length; p++) {
            const pulse = state.pulses[p];
            const band = (Math.hypot(x - pulse.x, y - pulse.y) - pulse.radius) / 26;
            const wave = Math.exp(-band * band) * pulse.power;
            size *= 1 + wave * 1.4;
            alpha = Math.min(1, alpha + wave * 0.5);
          }
          if (size <= 0.05) continue;
          ctx.globalAlpha = alpha;
          if (s.shape === 1) {
            ctx.beginPath();
            ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
            ctx.fill();
          } else if (s.shape === 2) {
            const half = size * 0.62;
            ctx.beginPath();
            ctx.moveTo(x, y - half);
            ctx.lineTo(x + half, y);
            ctx.lineTo(x, y + half);
            ctx.lineTo(x - half, y);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
          }
        }
      }
      ctx.globalAlpha = 1;
      return presenceSum;
    };

    const frame = (now) => {
      state.raf = 0;
      if (!state.alive || !document.body.contains(container)) {
        ro.disconnect();
        io.disconnect();
        return;
      }
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 1 / 60;
      state.last = now;
      state.dt = dt;
      state.time += dt;
      build();

      if (state.introAt >= 0 && state.time >= state.introAt) {
        state.introAt = -1;
        if (!state.active) {
          setActiveState(true);
          state.releaseAt = state.time + s.revealDuration / 1000 + 0.7;
        }
      }
      if (state.releaseAt >= 0 && state.time >= state.releaseAt && !state.hovering) {
        state.releaseAt = -1;
        setActiveState(false);
      }

      const want = state.hovering && !reduce ? 1 : 0;
      state.spotPower += (want - state.spotPower) * (1 - Math.exp(-(want ? 6 : 3) * dt));
      const stiffness = 120;
      const damp = 2 * Math.sqrt(stiffness) * 0.9;
      state.spotVX += (stiffness * (state.pointerX - state.spotX) - damp * state.spotVX) * dt;
      state.spotVY += (stiffness * (state.pointerY - state.spotY) - damp * state.spotVY) * dt;
      state.spotX += state.spotVX * dt;
      state.spotY += state.spotVY * dt;

      const pulseSpeed = state.maxDistance / Math.max(0.35, (s.revealDuration / 1000) * 0.9);
      state.pulses = state.pulses.filter((pulse) => {
        pulse.radius += pulseSpeed * dt;
        pulse.power = Math.max(0, 1 - pulse.radius / (state.maxDistance + 40));
        return pulse.power > 0;
      });

      const presence = draw();
      const settling =
        state.active ||
        state.introAt >= 0 ||
        presence > 0 ||
        state.pulses.length > 0 ||
        state.spotPower > 0.002 ||
        Math.abs(state.spotVX) + Math.abs(state.spotVY) > 0.5;
      if (settling && state.visible) state.raf = requestAnimationFrame(frame);
      else state.last = 0;
    };

    const wake = () => {
      if (!state.raf && state.alive && state.visible) state.raf = requestAnimationFrame(frame);
    };

    const local = (e) => {
      const rect = container.getBoundingClientRect();
      return [e.clientX - rect.left, e.clientY - rect.top];
    };

    container.addEventListener("pointerenter", (e) => {
      const [x, y] = local(e);
      state.hovering = e.pointerType !== "touch";
      state.pointerX = x;
      state.pointerY = y;
      if (state.spotPower < 0.01) {
        state.spotX = x;
        state.spotY = y;
        state.spotVX = 0;
        state.spotVY = 0;
      }
      state.releaseAt = -1;
      state.introAt = -1;
      setActiveState(true, x, y);
      wake();
    });

    container.addEventListener("pointermove", (e) => {
      const [x, y] = local(e);
      state.pointerX = x;
      state.pointerY = y;
      wake();
    });

    container.addEventListener("pointerleave", (e) => {
      state.hovering = false;
      if (e.pointerType === "touch") state.releaseAt = state.time + 1.2;
      else setActiveState(false);
      wake();
    });

    container.addEventListener("pointerdown", (e) => {
      const [x, y] = local(e);
      if (!state.active) setActiveState(true, x, y);
      if (s.clickPulse && !reduce && state.active) {
        state.pulses.push({ x, y, radius: 0, power: 1 });
      }
      wake();
    });

    const ro = new ResizeObserver(() => {
      build();
      wake();
    });
    ro.observe(container);

    let introStarted = false;
    const io = new IntersectionObserver((entries) => {
      state.visible = entries.some((entry) => entry.isIntersecting);
      if (state.visible && !introStarted && s.intro && !reduce) {
        introStarted = true;
        build();
        state.introAt = state.time + (s.introDelay || 0) / 1000;
      }
      if (state.visible) wake();
    });
    io.observe(container);

    build();
    state.pointerX = state.width / 2;
    state.pointerY = state.height / 2;
    state.spotX = state.pointerX;
    state.spotY = state.pointerY;
    state.originX = state.width / 2;
    state.originY = state.height / 2;
  }

  function setupServicesAccordion(accordionEl) {
    const slides = Array.from(accordionEl.querySelectorAll(".service-slide"));
    let hoverTimer = null;
    let videoStartTimer = null;
    let widthRaf = null;
    let lastTotalW = 0;
    let lastInnerW = 0;
    let sectionVisible = false;
    let activeIndex = Math.max(0, slides.findIndex((s) => s.classList.contains("is-open")));

    function releaseVideo(video) {
      if (!video) return;
      if (!video.paused) video.pause();
      if (video.getAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
    }

    // Only play the SINGLE active open slide's video when #section-services is on screen.
    // Release inactive video decoders so at most 1 decoded HD video occupies GPU memory at a time.
    // Defer loading slightly so the CSS expand transition stays silky 60fps.
    function syncPanelVideos(immediate = false) {
      clearTimeout(videoStartTimer);
      slides.forEach((slide, i) => {
        if (!sectionVisible || i !== activeIndex || reducedMotionQuery.matches) {
          releaseVideo(slide.querySelector("video"));
        }
      });

      if (!sectionVisible || reducedMotionQuery.matches) return;
      const activeSlide = slides[activeIndex];
      const video = activeSlide ? activeSlide.querySelector("video") : null;
      if (!video) return;

      const startActiveVideo = () => {
        if (!sectionVisible || activeSlide !== slides[activeIndex] || reducedMotionQuery.matches) return;
        const dataSrc = video.getAttribute("data-src");
        if (dataSrc && video.getAttribute("src") !== dataSrc) {
          video.setAttribute("src", dataSrc);
          video.preload = "metadata";
          video.load();
        }
        video.muted = true;
        video.playsInline = true;
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(() => { });
      };

      if (immediate) startActiveVideo();
      else videoStartTimer = window.setTimeout(startActiveVideo, 200);
    }

    const visObs =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              const nowVisible = entries.some((entry) => entry.isIntersecting);
              if (nowVisible === sectionVisible) return;
              sectionVisible = nowVisible;
              syncPanelVideos(true);
            },
            { threshold: 0.05 }
          )
        : null;
    if (visObs) visObs.observe(accordionEl);
    else {
      sectionVisible = true;
      syncPanelVideos(true);
    }

    preloadServiceImages();

    // Decode all visible service images immediately so poster fallbacks stay GPU-ready
    slides.forEach((slide) => {
      const img = slide.querySelector(".service-slide-media img");
      if (!img) return;
      img.decoding = "async";
      const decodeLoaded = () => {
        if (typeof img.decode === "function") img.decode().catch(() => { });
      };
      if (img.complete) decodeLoaded();
      else img.addEventListener("load", decodeLoaded, { once: true });
    });

    // Lock expanded desktop image width only when container/viewport width actually changes
    function syncOpenPanelWidth() {
      widthRaf = null;
      const vw = window.innerWidth;
      if (vw < 768) {
        if (lastTotalW !== -1) {
          accordionEl.style.removeProperty("--service-open-w");
          lastTotalW = -1;
          lastInnerW = vw;
        }
        return;
      }
      const totalW = accordionEl.clientWidth || vw;
      if (totalW === lastTotalW && vw === lastInnerW) return;
      lastTotalW = totalW;
      lastInnerW = vw;
      const closedW = Math.max(68, vw * 0.07);
      const openW = Math.max(480, Math.round(totalW - (slides.length - 1) * closedW));
      accordionEl.style.setProperty("--service-open-w", openW + "px");
    }

    function scheduleWidthSync() {
      if (widthRaf === null) {
        widthRaf = requestAnimationFrame(syncOpenPanelWidth);
      }
    }

    syncOpenPanelWidth();

    let resizeObs = null;
    if ("ResizeObserver" in window) {
      resizeObs = new ResizeObserver(scheduleWidthSync);
      resizeObs.observe(accordionEl);
    } else {
      window.addEventListener("resize", scheduleWidthSync, { passive: true });
    }

    serviceCleanupFn = () => {
      clearTimeout(hoverTimer);
      clearTimeout(videoStartTimer);
      if (widthRaf !== null) {
        cancelAnimationFrame(widthRaf);
        widthRaf = null;
      }
      if (visObs) visObs.disconnect();
      slides.forEach((slide) => releaseVideo(slide.querySelector("video")));
      if (resizeObs) resizeObs.disconnect();
      else window.removeEventListener("resize", scheduleWidthSync);
    };

    function openSlide(index) {
      if (index === activeIndex || index < 0 || index >= slides.length) return;
      activeIndex = index;
      serviceSectionState.activeIndex = index;
      serviceSectionState.entered = true;
      accordionEl.classList.add("is-entered", "is-interactive");
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle("is-open", active);
        slide.setAttribute("aria-expanded", active ? "true" : "false");
      });
      syncPanelVideos(false);
    }

    accordionEl._openSlide = openSlide;

    slides.forEach((slide, idx) => {
      slide.addEventListener("mouseenter", () => {
        if (window.innerWidth < 768) return;
        if (Date.now() < Number(accordionEl.dataset.hoverLockUntil || 0)) return;
        clearTimeout(hoverTimer);
        hoverTimer = window.setTimeout(() => openSlide(idx), 110);
      });

      slide.addEventListener("mouseleave", () => {
        clearTimeout(hoverTimer);
      });

      slide.addEventListener("click", (e) => {
        if (e.target.closest("a, button")) return;
        clearTimeout(hoverTimer);
        openSlide(idx);
      });

      slide.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target === slide) {
            e.preventDefault();
            openSlide(idx);
          }
        } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          const next = (idx + 1) % slides.length;
          openSlide(next);
          slides[next].focus();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          const prev = (idx - 1 + slides.length) % slides.length;
          openSlide(prev);
          slides[prev].focus();
        }
      });
    });
  }

  function startHomeCanvasLoop() {
    const heroWrapper = document.getElementById("section-hero");
    const heroStage = heroWrapper ? heroWrapper.querySelector(".sticky-stage") : null;
    const heroCanvas = document.getElementById("hero-canvas");
    const heroGoldRenderer =
      window.ROYAL_THREE && typeof window.ROYAL_THREE.createHeroGoldRenderer === "function"
        ? window.ROYAL_THREE.createHeroGoldRenderer(heroCanvas)
        : createHeroGoldRenderer(heroCanvas);
    const heroProgressFill = document.getElementById("hero-progress-fill");
    const heroScrollHint = document.getElementById("hero-scroll-hint");
    const heroCurtain = document.getElementById("hero-curtain");
    const heroChapters = Array.from(document.querySelectorAll(".hero-chapter"));

    const dismantleWrapper = document.getElementById("section-dismantle");
    const dismantleStage = dismantleWrapper ? dismantleWrapper.querySelector(".sticky-stage") : null;
    const dismantleCanvas = document.getElementById("dismantle-canvas");
    const dismantleProgressFill = document.getElementById("dismantle-progress-fill");
    const calloutItems = Array.from(document.querySelectorAll(".callout-card-btn"));
    const calloutDots = Array.from(document.querySelectorAll(".callout-dot-btn"));
    const calloutLines = Array.from(document.querySelectorAll(".callout-line"));
    const alignmentPill = document.getElementById("dismantle-alignment-pill");

    let heroCurrent = 0;
    let heroLastDrawn = -1;
    let heroLastDrawnExact = false;
    let dismantleCurrent = CFG.frames.dismantle.reverse ? CFG.frames.dismantle.count - 1 : 0;
    let dismantleLastDrawn = -1;
    let dismantleLastDrawnExact = false;
    let forceRedraw = true;
    let lastSeenFrameTick = -1;
    let wasMobileView = window.innerWidth < CFG.frames.mobileBreakpoint;
    let lastHeroProgress = -1;
    let lastDisProgress = -1;
    let lastCalloutMask = -1;

    const onResize = () => {
      syncFrameResolutionForViewport();
      const isMobileNow = window.innerWidth < CFG.frames.mobileBreakpoint;
      if (isMobileNow !== wasMobileView) {
        wasMobileView = isMobileNow;
        if (heroCurtain) heroCurtain.style.opacity = "0";
      }
      forceRedraw = true;
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    function tick(ts) {
      if (!homeEffectsActive) {
        window.removeEventListener("resize", onResize);
        window.removeEventListener("orientationchange", onResize);
        if (heroGoldRenderer) heroGoldRenderer.dispose();
        return;
      }

      const vh = window.innerHeight;
      const isMobileView = window.innerWidth < CFG.frames.mobileBreakpoint;
      const framesUpdated = frameLoadedTick !== lastSeenFrameTick;
      lastSeenFrameTick = frameLoadedTick;

      // 1. Unified Hero Scroll-Scrubbed Canvas (live GPU metallic gold flames even when stationary!)
      if (heroWrapper && heroCanvas) {
        const heroRect = heroWrapper.getBoundingClientRect();
        const heroNear = forceRedraw || (heroRect.bottom > 0 && heroRect.top < vh);
        if (heroNear) {
          const heroStageH = heroStage ? heroStage.offsetHeight : vh;
          const denom = Math.max(1, heroWrapper.offsetHeight - heroStageH);
          const progress = clamp(-heroRect.top / denom, 0, 1);
          const targetFrame = progress * (CFG.frames.hero.count - 1);
          const lerp = isMobileView ? 0.22 : 0.15;
          heroCurrent =
            Math.abs(targetFrame - heroCurrent) < 0.05
              ? targetFrame
              : heroCurrent + (targetFrame - heroCurrent) * lerp;
          const roundedHero = Math.round(heroCurrent);

          const needHeroUpgrade = framesUpdated && !heroLastDrawnExact && framePool.heroLoaded[roundedHero];
          if (roundedHero !== heroLastDrawn || forceRedraw || needHeroUpgrade) {
            const img = findNearestLoadedImage("hero", roundedHero);
            if (img) {
              if (heroGoldRenderer) {
                heroGoldRenderer.setFrame(img);
              } else {
                drawFrameToCanvas(heroCanvas, img);
              }
              heroLastDrawn = roundedHero;
              heroLastDrawnExact = Boolean(framePool.heroLoaded[roundedHero]);
            }
          }
          if (heroGoldRenderer) {
            heroGoldRenderer.render((ts || performance.now()) * 0.001, heroCurrent);
          }

          if (Math.abs(progress - lastHeroProgress) > 0.0008 || forceRedraw) {
            lastHeroProgress = progress;
            if (heroProgressFill) heroProgressFill.style.transform = `scaleX(${progress})`;
            if (heroScrollHint) heroScrollHint.classList.toggle("is-hidden", progress > 0.04);

            // Fade cleanly to black over final transition into Accessories Catalogue
            if (heroCurtain) {
              const fadeStart = CFG.sections.heroFadeOutStart;
              const fadeAlpha = progress >= fadeStart ? clamp((progress - fadeStart) / (1 - fadeStart), 0, 1) : 0;
              heroCurtain.style.opacity = String(isMobileView ? fadeAlpha * 0.55 : fadeAlpha * 0.85);
            }

            // Chapters (desktop + mobile)
            CFG.sections.heroChapters.forEach((ch, idx) => {
              const visible = progress >= ch.start && progress <= ch.end;
              if (heroChapters[idx]) heroChapters[idx].classList.toggle("is-active", visible);
            });
          }
        }
      }

      // 2. Unified Wheel Dismantle Scroll-Scrubbed Canvas (progressive from first frame on entry)
      if (dismantleWrapper && dismantleCanvas) {
        const disRect = dismantleWrapper.getBoundingClientRect();
        const disNear = forceRedraw || (disRect.bottom > -120 && disRect.top < vh + 120);
        if (disNear) {
          let progress;
          if (isMobileView) {
            const canvasRect = dismantleCanvas.getBoundingClientRect();
            progress = clamp((vh * 0.92 - canvasRect.top) / Math.max(1, vh * 0.92 - 92), 0, 1);
          } else {
            const disStageH = dismantleStage ? dismantleStage.offsetHeight : vh;
            const denom = Math.max(1, dismantleWrapper.offsetHeight - Math.max(disStageH, vh));
            if (disRect.top > 0) {
              progress = clamp((vh * 0.88 - disRect.top) / Math.max(1, vh * 0.88), 0, 1) * 0.22;
            } else {
              progress = 0.22 + clamp(-disRect.top / denom, 0, 1) * 0.78;
            }
          }
          const maxIdx = CFG.frames.dismantle.count - 1;
          const targetFrame = CFG.frames.dismantle.reverse
            ? maxIdx - Math.round(progress * maxIdx)
            : Math.round(progress * maxIdx);

          const lerp = isMobileView ? 0.28 : 0.24;
          dismantleCurrent =
            Math.abs(targetFrame - dismantleCurrent) < 0.08
              ? targetFrame
              : dismantleCurrent + (targetFrame - dismantleCurrent) * lerp;
          const roundedDis = Math.round(dismantleCurrent);

          const needDisUpgrade = framesUpdated && !dismantleLastDrawnExact && framePool.dismantleLoaded[roundedDis];
          if (roundedDis !== dismantleLastDrawn || forceRedraw || needDisUpgrade) {
            const img = findNearestLoadedImage("dismantle", roundedDis);
            if (img) {
              drawFrameToCanvas(dismantleCanvas, img);
              dismantleLastDrawn = roundedDis;
              dismantleLastDrawnExact = Boolean(framePool.dismantleLoaded[roundedDis]);
            }
          }

          if (Math.abs(progress - lastDisProgress) > 0.001 || forceRedraw) {
            lastDisProgress = progress;
            if (dismantleProgressFill) dismantleProgressFill.style.transform = `scaleX(${progress})`;

            let mask = 0;
            calloutItems.forEach((item, idx) => {
              const threshold = Number(item.getAttribute("data-threshold") || (0.2 + idx * 0.1));
              if (progress >= threshold) mask |= (1 << idx);
            });
            const showAlign = progress >= 0.88;
            const combinedMask = mask | (showAlign ? (1 << 10) : 0);

            if (combinedMask !== lastCalloutMask || forceRedraw) {
              lastCalloutMask = combinedMask;
              calloutItems.forEach((item, idx) => {
                const show = Boolean(mask & (1 << idx));
                item.classList.toggle("is-visible", show);
                if (calloutDots[idx]) calloutDots[idx].classList.toggle("is-visible", show);
                if (calloutLines[idx]) {
                  calloutLines[idx].style.opacity = show ? "1" : "0";
                  calloutLines[idx].classList.toggle("is-drawn", show);
                }
              });
              if (alignmentPill) alignmentPill.classList.toggle("is-visible", showAlign);
            }
          }
        }
      }

      forceRedraw = false;
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
  }

  // ---- Shared Store UI Renderers ----
  function renderProductCardHtml(product) {
    const offPct = STORE.discountPercent(product.mrpPaise, product.pricePaise);
    const outOfStock = product.stock <= 0;
    const productKey = product.slug || product.id;
    const imgSrc = product.image || "";
    const fallbackFile = imgSrc ? imgSrc.split("/").pop() : product.slug;
    const detailsText = product.summary || product.description || "";
    return `
      <article class="product-card racex-card">
        <a href="#/product/${escapeHtml(productKey)}" class="product-card-link" data-cursor="VIEW">
          <div class="product-card-media">
            ${mediaSlotHtml({
      src: imgSrc,
      alt: product.name,
      fallbackName: fallbackFile,
      lazy: true
    })}
          </div>
          <div class="product-card-body">
            <span class="mono-label racex-card-cat">${escapeHtml(product.category || product.brand)}</span>
            <h3 class="product-card-title">${escapeHtml(product.name)}</h3>
            ${detailsText ? `<p class="product-card-details">${escapeHtml(detailsText)}</p>` : ""}
            <div class="price-row">
              <span class="price-selling">${STORE.formatINR(product.pricePaise)}</span>
              ${product.mrpPaise > product.pricePaise ? `<span class="price-mrp">${STORE.formatINR(product.mrpPaise)}</span>` : ""}
              ${offPct > 0 ? `<span class="price-off-tag">${offPct}% OFF</span>` : ""}
            </div>
          </div>
        </a>
        <div class="product-card-footer">
          <button type="button"
                  class="btn btn-primary btn-full btn-quick-add racex-add-btn"
                  data-product-id="${escapeHtml(product.id)}"
                  ${outOfStock ? "disabled" : ""}
                  data-cursor="BOOK">
            <span>${outOfStock ? "OUT OF STOCK" : "Add to Cart"}</span>
          </button>
        </div>
      </article>
    `;
  }

  let cartToastTimer = null;
  function showCartToast(message, isError = false) {
    let toast = document.getElementById("cart-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "cart-toast";
      toast.className = "cart-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.classList.toggle("is-error", Boolean(isError));
    toast.innerHTML = `<span class="cart-toast-badge">${isError ? "!" : "&#10003;"}</span><span class="cart-toast-text">${escapeHtml(message)}</span>`;
    void toast.offsetWidth;
    toast.classList.add("is-visible");
    window.clearTimeout(cartToastTimer);
    cartToastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function getCartItemQty(productId) {
    if (!productId) return 0;
    const found = STORE.getCart().find((it) => it && it.id === productId);
    return found ? Number(found.qty || 0) : 0;
  }

  function resolveQuickAddProduct(btn) {
    if (!btn) return null;
    const id = btn.getAttribute("data-product-id") || "";
    const slug = btn.getAttribute("data-product-slug") || "";
    return STORE.getProduct(id) || (slug ? STORE.getProduct(slug) : null);
  }

  function ensureInlineStepperForButton(btn) {
    let stepper = btn.nextElementSibling;
    const id = btn.getAttribute("data-product-id");
    const slug = btn.getAttribute("data-product-slug") || "";
    if (!stepper || !stepper.classList.contains("inline-qty-stepper") || stepper.getAttribute("data-product-id") !== id) {
      stepper = document.createElement("div");
      stepper.className = "inline-qty-stepper";
      stepper.setAttribute("data-product-id", id || "");
      stepper.hidden = true;
      if (btn.classList.contains("btn-full") || btn.classList.contains("racex-add-btn")) {
        stepper.classList.add("is-full");
      }
      if (btn.classList.contains("general-product-btn")) {
        stepper.classList.add("is-compact");
      }
      stepper.innerHTML = `
        <button type="button" class="iqs-btn iqs-dec" aria-label="Decrease quantity">&minus;</button>
        <span class="iqs-val" aria-live="polite">1</span>
        <button type="button" class="iqs-btn iqs-inc" aria-label="Increase quantity">+</button>
      `;
      btn.insertAdjacentElement("afterend", stepper);

      const decBtn = stepper.querySelector(".iqs-dec");
      const incBtn = stepper.querySelector(".iqs-inc");
      decBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const prod = resolveQuickAddProduct(btn);
        const targetId = prod ? prod.id : id;
        const cur = getCartItemQty(targetId);
        STORE.updateQty(targetId, cur - 1);
        updateCartBadges();
        syncQuickAddControls(document);
        if (cur <= 1) {
          showCartToast(`Removed from cart: ${prod ? prod.name : "Item"}`);
        }
      });
      incBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const prod = resolveQuickAddProduct(btn);
        const targetId = prod ? prod.id : (slug || id);
        const res = STORE.addToCart(targetId, 1);
        if (!res.ok) {
          showCartToast(res.reason || "Unable to add more", true);
          return;
        }
        updateCartBadges();
        triggerCartTruckAnimation();
        syncQuickAddControls(document);
        if (res.clamped) {
          showCartToast(`Max ${res.maxAllowed} per order: ${prod ? prod.name : "Item"}`);
        }
      });
    }
    return stepper;
  }

  function syncQuickAddControls(root = document) {
    if (!root) return;
    root.querySelectorAll(".btn-quick-add[data-product-id]").forEach((btn) => {
      const id = btn.getAttribute("data-product-id");
      if (!id) return;
      const prod = resolveQuickAddProduct(btn);
      const targetId = prod ? prod.id : id;
      const qty = getCartItemQty(targetId);
      const stepper = ensureInlineStepperForButton(btn);
      if (qty > 0) {
        const maxAllowed = prod
          ? Math.min(Number(prod.stock || 0), CFG.store.maxQtyPerLine)
          : CFG.store.maxQtyPerLine;
        const valEl = stepper.querySelector(".iqs-val");
        const incBtn = stepper.querySelector(".iqs-inc");
        if (valEl) valEl.textContent = String(qty);
        if (incBtn) incBtn.disabled = qty >= maxAllowed;
        btn.hidden = true;
        stepper.hidden = false;
      } else {
        btn.hidden = false;
        stepper.hidden = true;
      }
    });
  }

  function bindQuickAddButtons(root = document) {
    if (!root) return;
    root.querySelectorAll(".btn-quick-add").forEach((btn) => {
      if (btn.dataset.quickAddBound === "1") return;
      btn.dataset.quickAddBound = "1";
      ensureInlineStepperForButton(btn);
      btn.addEventListener("click", async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (btn.dataset.adding === "1" || btn.disabled) return;
        const id = btn.getAttribute("data-product-id");
        const slug = btn.getAttribute("data-product-slug") || "";
        if (!id && !slug) return;
        btn.dataset.adding = "1";
        try {
          if (!STORE.isProductsLoaded()) {
            await STORE.ensureProducts().catch(() => []);
          }
          const prod = resolveQuickAddProduct(btn);
          const targetId = prod ? prod.id : (id || slug);
          const res = STORE.addToCart(targetId, 1);
          if (!res.ok) {
            showCartToast(res.reason || "Unable to add item to cart", true);
            return;
          }
          updateCartBadges();
          triggerCartTruckAnimation();
          const itemLabel = prod ? prod.name : "Item";
          showCartToast(
            res.clamped
              ? `Added to cart (max ${res.maxAllowed} per order): ${itemLabel}`
              : `Added to cart: ${itemLabel}`
          );
          syncQuickAddControls(document);
        } finally {
          btn.dataset.adding = "";
        }
      });
    });
    syncQuickAddControls(root);
  }

  function renderSummaryBoxHtml(summary, { showCheckoutBtn = false } = {}) {
    const coupon = summary.coupon || null;
    const discountPaise = Number(summary.discountPaise || 0);
    return `
      <div class="summary-box">
        <div class="coupon-block">
          <span class="mono-label orange">HAVE A COUPON CODE?</span>
          ${coupon
            ? `<div class="coupon-chip" style="margin-top:8px;">
                 <span class="mono-label" style="color:var(--racex-gold-bright);">${escapeHtml(coupon.code)} &middot; &minus;${STORE.formatINR(discountPaise)}</span>
                 <button type="button" class="text-link-orange btn-remove-coupon" aria-label="Remove coupon" style="font-size:11px;">Remove</button>
               </div>
               ${coupon.description ? `<p class="body-copy" style="margin:4px 0 0; font-size:12px;">${escapeHtml(coupon.description)}</p>` : ""}`
            : `<form class="coupon-form" style="margin-top:8px;" novalidate>
                 <input type="text" class="input coupon-code-input" maxlength="24" placeholder="e.g. ROYAL10" aria-label="Coupon code" style="text-transform:uppercase; flex:1;" />
                 <button type="submit" class="btn btn-outline btn-sm coupon-apply-btn">Apply</button>
               </form>`}
          <div class="coupon-msg" aria-live="polite" style="margin-top:6px;"></div>
        </div>
        <div class="summary-lines">
          <div class="summary-line">
            <span>Subtotal</span>
            <span class="mono-label" style="color: var(--white);">${STORE.formatINR(summary.subtotalPaise)}</span>
          </div>
          <div class="summary-line">
            <span>Studio Fitting</span>
            <span class="mono-label" style="color: var(--white);">${summary.fittingPaise > 0 ? STORE.formatINR(summary.fittingPaise) : "INCLUDED"}</span>
          </div>
          ${discountPaise > 0 && coupon
            ? `<div class="summary-line" style="color: var(--racex-gold-bright);">
                 <span>Coupon (${escapeHtml(coupon.code)})</span>
                 <span class="mono-label" style="color: var(--racex-gold-bright);">&minus;${STORE.formatINR(discountPaise)}</span>
               </div>`
            : ""}
          <div class="summary-line">
            <span>GST (incl. 18% GST)</span>
            <span class="mono-label">${STORE.formatINR(summary.gstIncludedPaise)}</span>
          </div>
          <div class="summary-line total">
            <span>Total</span>
            <span>${STORE.formatINR(summary.totalPaise)}</span>
          </div>
        </div>
        ${showCheckoutBtn
        ? `<a href="#/checkout" class="btn btn-primary btn-full btn-go-checkout lux-checkout-btn" data-cursor="CHECKOUT">
             <span class="lux-btn-clip" aria-hidden="true">
               <span class="lux-btn-sweep"></span>
               <span class="lux-btn-beam lux-beam-top"></span>
               <span class="lux-btn-beam lux-beam-right"></span>
               <span class="lux-btn-beam lux-beam-bottom"></span>
               <span class="lux-btn-beam lux-beam-left"></span>
               <span class="lux-btn-glint"></span>
             </span>
             <svg class="lux-btn-svg" viewBox="0 0 320 56" preserveAspectRatio="none" aria-hidden="true">
               <rect x="1" y="1" width="318" height="54" rx="3" ry="3" pathLength="100" class="lux-svg-track"></rect>
               <rect x="1" y="1" width="318" height="54" rx="3" ry="3" pathLength="100" class="lux-svg-chase"></rect>
             </svg>
             <span class="lux-btn-sparks" aria-hidden="true">
               <i></i><i></i><i></i><i></i><i></i><i></i>
               <i></i><i></i><i></i><i></i><i></i><i></i>
             </span>
             <span class="lux-btn-content">
               <span class="lux-btn-label">Proceed to Checkout</span>
               <svg class="lux-btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                 <path d="M2.5 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
               </svg>
             </span>
           </a>`
        : ""
      }
      </div>
    `;
  }

  function bindCartItemAndCouponHandlers(container, onUpdate) {
    const syncAfterCartChange = async () => {
      updateCartBadges();
      syncQuickAddControls(document);
      if (STORE.getAppliedCoupon()) {
        const re = await STORE.revalidateCoupon();
        if (re && re.removed && re.error) {
          showCartToast("Coupon removed: " + re.error, true);
        }
      }
      onUpdate();
    };

    container.querySelectorAll(".btn-qty-dec").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const cur = Number(btn.getAttribute("data-qty"));
        STORE.updateQty(id, cur - 1);
        syncAfterCartChange();
      });
    });

    container.querySelectorAll(".btn-qty-inc").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const cur = Number(btn.getAttribute("data-qty"));
        STORE.updateQty(id, cur + 1);
        syncAfterCartChange();
      });
    });

    container.querySelectorAll(".btn-remove-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        STORE.removeItem(btn.getAttribute("data-id"));
        syncAfterCartChange();
      });
    });

    container.querySelectorAll(".coupon-form").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const input = form.querySelector(".coupon-code-input");
        const btn = form.querySelector(".coupon-apply-btn");
        const msgBox = form.closest(".coupon-block")?.querySelector(".coupon-msg");
        const code = input ? input.value.trim().toUpperCase() : "";
        if (!code) {
          if (msgBox) msgBox.innerHTML = `<span class="mono-label" style="color:var(--racex-red-bright);">Enter a coupon code.</span>`;
          if (input) input.focus();
          return;
        }
        if (btn) { btn.disabled = true; btn.textContent = "..."; }
        const res = await STORE.applyCoupon(code);
        if (!res.ok) {
          if (btn) { btn.disabled = false; btn.textContent = "Apply"; }
          if (msgBox) msgBox.innerHTML = `<span class="mono-label" style="color:var(--racex-red-bright);">${escapeHtml(res.error)}</span>`;
          return;
        }
        showCartToast(`Coupon ${res.coupon.code} applied (−${STORE.formatINR(res.coupon.discount)})`);
        onUpdate();
      });
    });

    container.querySelectorAll(".btn-remove-coupon").forEach((btn) => {
      btn.addEventListener("click", () => {
        STORE.removeCoupon();
        showCartToast("Coupon removed");
        onUpdate();
      });
    });
  }

  function renderCartItemsListHtml(summary) {
    return `
      <div class="cart-items-list">
        ${summary.items
        .map((item) => {
          const maxAllowed = Math.min(item.stock, CFG.store.maxQtyPerLine);
          const productKey = item.slug || item.id;
          return `
            <div class="cart-item-row">
              <a href="#/product/${escapeHtml(productKey)}" class="cart-item-thumb">
                ${mediaSlotHtml({
            src: item.image,
            alt: item.name,
            fallbackName: item.slug || item.id,
            lazy: true
          })}
              </a>
              <div>
                <span class="mono-label orange">${escapeHtml(item.category || item.brand)}</span>
                <p class="cart-item-title"><a href="#/product/${escapeHtml(productKey)}">${escapeHtml(item.name)}</a></p>
                <span class="mono-label">${STORE.formatINR(item.pricePaise)} each${item.fittingChargePaise > 0 ? " + " + STORE.formatINR(item.fittingChargePaise) + " fitting" : ""}</span>
                <div class="cart-item-controls">
                  <div class="stepper">
                    <button type="button" class="btn-qty-dec" data-id="${escapeHtml(item.id)}" data-qty="${item.qty}" aria-label="Decrease quantity">&minus;</button>
                    <span class="stepper-val">${item.qty}</span>
                    <button type="button" class="btn-qty-inc" data-id="${escapeHtml(item.id)}" data-qty="${item.qty}" ${item.qty >= maxAllowed ? "disabled" : ""} aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" class="text-link-orange btn-remove-item" data-id="${escapeHtml(item.id)}">Remove</button>
                </div>
              </div>
              <div class="mono-label" style="color: var(--white);">${STORE.formatINR(item.lineTotalPaise + item.lineFittingPaise)}</div>
            </div>
          `;
        })
        .join("")}
      </div>
    `;
  }

  // ---- Cart Drawer (Focus Trap + Escape) ----
  function renderCartDrawerContents() {
    if (!STORE.isProductsLoaded()) {
      cartDrawerBody.innerHTML = `<div class="inline-banner">LOADING GARAGE BAG...</div>`;
      STORE.ensureProducts()
        .then(() => {
          updateCartBadges();
          if (!cartDrawer.hidden) renderCartDrawerContents();
        })
        .catch((err) => {
          cartDrawerBody.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "COULD NOT LOAD CART.")}</div>`;
        });
      return;
    }

    const summary = STORE.calcSummary();
    if (summary.items.length === 0) {
      cartDrawerBody.innerHTML = `
        <div class="inline-banner">YOUR CART IS CURRENTLY EMPTY.</div>
        <a href="#/shop" id="drawer-go-shop" class="btn btn-primary btn-full">Browse Accessories</a>
      `;
      const goShop = document.getElementById("drawer-go-shop");
      if (goShop) goShop.addEventListener("click", closeCartDrawer);
      return;
    }

    cartDrawerBody.innerHTML = `
      ${renderCartItemsListHtml(summary)}
      ${renderSummaryBoxHtml(summary, { showCheckoutBtn: true })}
      <a href="#/cart" id="drawer-view-cart" class="btn btn-ghost btn-full">View full cart</a>
    `;

    bindCartItemAndCouponHandlers(cartDrawerBody, () => {
      renderCartDrawerContents();
      if (currentRoute === "cart") renderCartPage();
      if (currentRoute === "checkout") renderCheckoutPage();
    });

    cartDrawerBody.querySelectorAll(".btn-go-checkout, #drawer-view-cart, .cart-item-row a").forEach((link) => {
      link.addEventListener("click", closeCartDrawer);
    });
  }

  function openCartDrawer() {
    lastFocusBeforeDrawer = document.activeElement;
    renderCartDrawerContents();
    cartBackdrop.hidden = false;
    cartDrawer.hidden = false;
    document.body.classList.add("drawer-open");
    cartDrawerClose.focus();
  }

  function closeCartDrawer() {
    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;
    document.body.classList.remove("drawer-open");
    if (lastFocusBeforeDrawer && typeof lastFocusBeforeDrawer.focus === "function") {
      lastFocusBeforeDrawer.focus();
    }
  }

  // ---- Store Route Views ----
  const shopFilterState = { search: "", category: "All", sort: "featured", make: "", model: "", frameSize: "", frameType: "" };
  const shopReturnState = { visitedShop: false, scrollY: 0, restorePending: false };

  function normalizeFilterText(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/(\d+)\s*(?:"|″|”|-?\s*inch(?:es)?\b|-?\s*in\b)/g, "$1 inch")
      .replace(/[→]/g, " to ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function isProductVehicleSpecific(prod) {
    if (!prod) return false;
    if (Array.isArray(prod.vehicleMake) && prod.vehicleMake.length > 0) return true;
    const cat = String(prod.category || "").toLowerCase();
    const text = `${prod.name || ""} ${prod.compatibility || ""}`.toLowerCase();
    if (/frame|seat cover/i.test(cat)) return true;
    const makes = (CFG.navigation && CFG.navigation.seatCoverMakes) || [];
    if (/\buniversal\b|\bmulti-socket\b|\ball\b/i.test(text)) return false;
    return makes.some((m) => text.includes(m.name.toLowerCase()));
  }

  function productMatchesVehicle(prod, makeName, modelName) {
    if (!makeName && !modelName) return true;

    // Structured exact matching for Android Frames (prevents false positives & cross-brand misses)
    if (Array.isArray(prod.vehicleMake) && prod.vehicleMake.length > 0) {
      const targetMake = normalizeFilterText(makeName);
      if (targetMake) {
        const makeHit = prod.vehicleMake.some((mk) => normalizeFilterText(mk) === targetMake);
        if (!makeHit) return false;
      }
      if (modelName) {
        const targetModel = normalizeFilterText(modelName);
        const models = Array.isArray(prod.vehicleModels) ? prod.vehicleModels : [];
        return models.some((m) => normalizeFilterText(m) === targetModel);
      }
      return true;
    }

    if (!isProductVehicleSpecific(prod)) return true; // Keep universal products accessible outside Android Frames
    const hay = normalizeFilterText(`${prod.name || ""} ${prod.compatibility || ""} ${prod.summary || ""} ${prod.description || ""}`);
    if (modelName) {
      const nm = normalizeFilterText(modelName);
      const compactHay = hay.replace(/\s+/g, "");
      const compactModel = nm.replace(/\s+/g, "");
      return hay.includes(nm) || compactHay.includes(compactModel);
    }
    const cleanMake = normalizeFilterText(makeName.replace(/maruti\s+suzuki/i, "suzuki"));
    return hay.includes(normalizeFilterText(makeName)) || hay.includes(cleanMake);
  }

  function productMatchesFrameFilters(prod, frameSize, frameType) {
    if (!frameSize && !frameType) return true;
    if (String(prod.category || "").toLowerCase() !== "android frames") return false;
    if (frameSize) {
      if (frameSize === "Converter") {
        if (prod.frameType !== "Size Converter") return false;
      } else if (String(prod.screenSize || "") !== frameSize) {
        return false;
      }
    }
    if (frameType && String(prod.frameType || "") !== frameType) {
      return false;
    }
    return true;
  }

  function productMatchesSearch(prod, rawQuery) {
    const q = normalizeFilterText(rawQuery);
    if (!q) return true;
    const rawHay = [
      prod.name,
      prod.category,
      prod.summary,
      prod.description,
      prod.compatibility,
      prod.brand,
      prod.partNo,
      prod.screenSize,
      prod.frameType,
      prod.yearRange,
      prod.searchKeywords,
      ...(Array.isArray(prod.vehicleMake) ? prod.vehicleMake : []),
      ...(Array.isArray(prod.vehicleModels) ? prod.vehicleModels : []),
      ...(Array.isArray(prod.specs) ? prod.specs : []),
      ...(Array.isArray(prod.variants) ? prod.variants : [])
    ].filter(Boolean).join(" ");
    const normHay = normalizeFilterText(rawHay);
    const tokens = q.split(" ").filter(Boolean);
    const hayWords = new Set(normHay.split(" ").filter(Boolean));
    const compactHay = normHay.replace(/\s+/g, "");

    return tokens.every((tok) => {
      if (hayWords.has(tok)) return true;
      // Short tokens (<=2 chars like "c3", "n", "mg", "sx") require exact word boundary or hyphenless model match
      if (tok.length <= 2) return false;
      if (normHay.includes(tok)) return true;
      if (tok.length >= 4 && compactHay.includes(tok)) return true;
      return false;
    });
  }

  function getAndroidFrameMakeModelMap(products) {
    const map = new Map();
    for (const p of products || []) {
      if (String(p.category || "").toLowerCase() !== "android frames") continue;
      const makes = Array.isArray(p.vehicleMake) ? p.vehicleMake : [];
      const models = Array.isArray(p.vehicleModels) ? p.vehicleModels : [];
      for (const mk of makes) {
        if (!map.has(mk)) map.set(mk, new Set());
        const set = map.get(mk);
        for (const mdl of models) set.add(mdl);
      }
    }
    return map;
  }

  function renderGeneralProductsPage() {
    let searchText = "";
    let sortMode = "featured";

    appEl.innerHTML = `
      <div class="store-page" id="general-products-page">
        <div class="container">
          ${renderBackBarHtml("#/")}
          <div class="section-header" style="margin-bottom: 24px;">
            <span class="mono-label orange">GENERAL PRODUCTS</span>
            <h1 class="display-store" data-page-heading tabindex="-1">Everyday <span class="accent-word">essentials</span>, built to last</h1>
          </div>
          <p class="page-intro body-copy">
            Seat covers, neck pillows, floor mats, steering covers, sunshades, chrome kits and car care products for everyday driving, available from Royal Car Accessories in Governorpet, Vijayawada. <a href="#/shop">Shop performance, lighting and audio upgrades</a>.
          </p>

          <div class="shop-controls">
            <div class="shop-search-wrap">
              <label for="gen-search" class="sr-only">Search general products</label>
              <input id="gen-search" type="search" class="input" placeholder="Search mats, seat covers, visors, dash camera, chargers..." />
            </div>

            <div class="shop-sort-meta shop-filter-meta">
              <span id="gen-result-count" class="mono-label"></span>
              <div class="shop-fitment-selects">
                <label for="gen-sort" class="sr-only">Sort general products</label>
                <select id="gen-sort" class="select">
                  <option value="featured">Sort</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          <div id="gen-grid-mount">
            <div class="inline-banner">LOADING GENERAL PRODUCTS...</div>
          </div>
        </div>
      </div>
    `;

    const searchInput = document.getElementById("gen-search");
    const sortSelect = document.getElementById("gen-sort");
    const countEl = document.getElementById("gen-result-count");
    const gridMount = document.getElementById("gen-grid-mount");

    function updateGenGrid() {
      const q = searchText.trim();
      let list = STORE.getProducts().filter((p) => isGeneralProduct(p) && (!q || productMatchesSearch(p, q)));
      if (sortMode === "price-asc") {
        list = [...list].sort((a, b) => a.pricePaise - b.pricePaise);
      } else if (sortMode === "price-desc") {
        list = [...list].sort((a, b) => b.pricePaise - a.pricePaise);
      }
      if (countEl) {
        countEl.textContent = list.length + (list.length === 1 ? " PRODUCT" : " PRODUCTS");
      }
      if (!gridMount) return;
      if (list.length === 0) {
        gridMount.innerHTML = `<div class="summary-box" style="max-width: 520px;"><p class="body-copy">No general products match "${escapeHtml(q)}".</p></div>`;
        return;
      }
      gridMount.innerHTML = `<div class="product-grid">${list.map((p) => renderProductCardHtml(p)).join("")}</div>`;
      bindQuickAddButtons(gridMount);
      bindShopSwarmCursor(gridMount);
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchText = searchInput.value;
        updateGenGrid();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        sortMode = sortSelect.value;
        updateGenGrid();
      });
    }

    if (STORE.isProductsLoaded()) {
      updateGenGrid();
    } else {
      STORE.ensureProducts()
        .then(() => {
          if (currentRoute === "general-products") updateGenGrid();
        })
        .catch(() => {
          if (gridMount) gridMount.innerHTML = `<div class="inline-banner is-error">COULD NOT LOAD GENERAL PRODUCTS.</div>`;
        });
    }
  }

  function renderShopPage() {
    const hashQuery = getHashQueryParams();
    const initialCategory = hashQuery.get("cat") || hashQuery.get("category");
    const initialQuery = hashQuery.get("q");
    if (initialCategory && initialCategory.trim().toLowerCase() === "general products") {
      window.location.hash = "#/general-products";
      return;
    }
    if (initialCategory !== null && initialCategory.trim() !== "") {
      const meta = resolveCategoryMeta(initialCategory);
      shopFilterState.category = meta ? meta.category || meta.label : initialCategory.trim();
      shopFilterState.search = "";
    } else if (initialQuery !== null) {
      shopFilterState.search = initialQuery;
      shopFilterState.category = "All";
    } else if (!shopReturnState.restorePending) {
      shopFilterState.search = "";
      shopFilterState.category = "All";
    }
    shopFilterState.make = "";
    shopFilterState.model = "";
    shopFilterState.frameSize = "";
    shopFilterState.frameType = "";

    appEl.innerHTML = `
      <div class="store-page" id="shop-store-page">
        <div id="shop-led-bg" class="shop-video-bg" aria-hidden="true" hidden>
          <video id="shop-led-bg-video" class="shop-video-bg-media" muted loop playsinline preload="metadata" hidden>
            <source src="/assets/videos/car-glass-films-bg.mp4" type="video/mp4" />
          </video>
          <div class="shop-video-bg-scrim"></div>
        </div>
        <div class="container">
          ${renderBackBarHtml("#/")}
          <div class="section-header" style="margin-bottom: 24px;">
            <span class="mono-label orange">SHOP — ROYAL ACCESSORIES</span>
            <h1 class="display-store" data-page-heading tabindex="-1"><span class="accent-word">Shop</span> accessories</h1>
          </div>
          <p class="page-intro body-copy">
            Browse RaceX window films, LED headlight bulbs and projectors, Android frames and stereos, speakers and general car accessories with studio fitting in Vijayawada. Prices are listed in INR including 18% GST. Looking for <a href="#/seat-covers">model-specific seat covers</a> or <a href="#/general-products">everyday essentials</a>?
          </p>

          <div class="shop-controls">
            <div class="shop-search-wrap">
              <label for="shop-search" class="sr-only">Search products by name, car model, part number or category</label>
              <input id="shop-search" type="search" class="input" placeholder="Search model, part no, 9&quot;/10&quot; frame, CANBUS, LED bulbs, speakers..." value="${escapeHtml(shopFilterState.search)}" />
            </div>

            <div id="shop-chips" class="shop-chips" role="group" aria-label="Filter by category"></div>

            <div class="shop-sort-meta shop-filter-meta">
              <span id="shop-result-count" class="mono-label"></span>
              <div class="shop-fitment-selects">
                <label for="shop-sort" class="sr-only">Sort products</label>
                <select id="shop-sort" class="select">
                  <option value="featured" ${shopFilterState.sort === "featured" ? "selected" : ""}>Sort</option>
                  <option value="price-asc" ${shopFilterState.sort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
                  <option value="price-desc" ${shopFilterState.sort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          <div id="shop-grid-mount">
            <div class="inline-banner">LOADING STUDIO CATALOGUE...</div>
          </div>
        </div>
      </div>
    `;

    const searchInput = document.getElementById("shop-search");
    const chipsWrap = document.getElementById("shop-chips");
    const sortSelect = document.getElementById("shop-sort");
    const countEl = document.getElementById("shop-result-count");
    const gridMount = document.getElementById("shop-grid-mount");

    function renderCategoryChips() {
      const products = STORE.getProducts().filter((p) => !isHiddenFromShop(p));
      const dynamicCats = Array.from(
        new Set(products.map((p) => p.category).filter(Boolean))
      );
      const navCats = ((CFG.navigation && CFG.navigation.productCategories) || [])
        .map((c) => c.category || c.label)
        .filter(Boolean);
      const sortedCats = Array.from(new Set([...dynamicCats, ...navCats]))
        .filter((c) => c && !HIDDEN_SHOP_CATEGORIES.has(c.trim().toLowerCase()))
        .sort((a, b) => a.localeCompare(b));
      const framesIdx = sortedCats.findIndex((c) => c.toLowerCase() === "android frames");
      const projectorsIdx = sortedCats.findIndex((c) => c.toLowerCase() === "led projectors");
      if (framesIdx !== -1 && projectorsIdx !== -1) {
        [sortedCats[framesIdx], sortedCats[projectorsIdx]] = [sortedCats[projectorsIdx], sortedCats[framesIdx]];
      }
      const speakersIdx = sortedCats.findIndex((c) => c.toLowerCase() === "car speakers");
      const audioTechIdx = sortedCats.findIndex((c) => c.toLowerCase() === "audio & tech");
      if (speakersIdx !== -1 && audioTechIdx !== -1) {
        [sortedCats[speakersIdx], sortedCats[audioTechIdx]] = [sortedCats[audioTechIdx], sortedCats[speakersIdx]];
      }
      const categories = ["All", ...sortedCats];
      const activeMeta = resolveCategoryMeta(shopFilterState.category);
      if (shopFilterState.category !== "All" && activeMeta && categories.includes(activeMeta.category)) {
        shopFilterState.category = activeMeta.category;
      } else if (!categories.includes(shopFilterState.category)) {
        shopFilterState.category = "All";
      }
      chipsWrap.innerHTML = categories
        .map(
          (cat) => `
          <button type="button" class="chip-btn ${shopFilterState.category === cat ? "is-active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
        `
        )
        .join("");
      chipsWrap.querySelectorAll(".chip-btn").forEach((chip) => {
        chip.addEventListener("click", () => {
          shopFilterState.category = chip.getAttribute("data-cat");
          if (shopFilterState.category !== "Android Frames") {
            shopFilterState.frameSize = "";
            shopFilterState.frameType = "";
          }
          chipsWrap.querySelectorAll(".chip-btn").forEach((c) => c.classList.toggle("is-active", c === chip));
          updateGrid();
        });
      });
    }

    const shopStorePage = document.getElementById("shop-store-page");
    const shopLedBg = document.getElementById("shop-led-bg");
    const shopLedVideo = document.getElementById("shop-led-bg-video");

    const SHOP_ALL_BG_VIDEOS = [
      "/assets/videos/car-glass-films-bg.mp4",
      "/assets/videos/android-systems-bg.mp4",
      "/assets/videos/led-projectors-bg.mp4",
      "/assets/videos/led-headlight-bg.mp4",
      "/assets/videos/car-speakers-bg.mp4",
      "/assets/videos/android-frames-bg.mp4",
      "/assets/videos/car-mats-bg.mp4",
      "/assets/videos/steering-accessories-bg.mp4",
      "/assets/videos/horns-bg.mp4",
      "/assets/videos/seat-covers-bg.mp4"
    ];
    let shopAllVideoIdx = 0;

    function playShopBgVideoSrc(src, loopSingle) {
      if (!shopLedBg || !shopLedVideo || !src) return;
      shopLedVideo.loop = Boolean(loopSingle);
      const sourceEl = shopLedVideo.querySelector("source");
      const currentSrc = shopLedVideo.getAttribute("data-active-src") || (sourceEl ? sourceEl.getAttribute("src") : "");
      if (currentSrc !== src) {
        if (sourceEl) sourceEl.setAttribute("src", src);
        shopLedVideo.setAttribute("src", src);
        shopLedVideo.setAttribute("data-active-src", src);
        shopLedVideo.load();
      }
      shopLedVideo.hidden = false;
      shopLedBg.hidden = false;
      if (!reducedMotionQuery.matches) {
        shopLedVideo.muted = true;
        shopLedVideo.playsInline = true;
        const p = shopLedVideo.play();
        if (p && typeof p.catch === "function") p.catch(() => { });
      } else {
        shopLedVideo.pause();
      }
    }

    if (shopLedVideo && shopLedVideo.dataset.playlistBound !== "1") {
      shopLedVideo.dataset.playlistBound = "1";
      const advanceAllPlaylist = () => {
        if (String(shopFilterState.category || "").trim().toLowerCase() !== "all") return;
        shopAllVideoIdx = (shopAllVideoIdx + 1) % SHOP_ALL_BG_VIDEOS.length;
        playShopBgVideoSrc(SHOP_ALL_BG_VIDEOS[shopAllVideoIdx], false);
      };
      shopLedVideo.addEventListener("ended", advanceAllPlaylist);
      shopLedVideo.addEventListener("error", advanceAllPlaylist);
    }

    function syncShopCategoryVideoBg() {
      const isAll = String(shopFilterState.category || "").trim().toLowerCase() === "all";
      const targetSrc = isAll
        ? SHOP_ALL_BG_VIDEOS[shopAllVideoIdx]
        : getCategoryVideoSrc(shopFilterState.category);
      const hasVideo = Boolean(targetSrc);
      if (shopStorePage) {
        shopStorePage.classList.toggle("has-video-bg", hasVideo);
      }
      if (!shopLedBg || !shopLedVideo) return;
      if (hasVideo) {
        playShopBgVideoSrc(targetSrc, !isAll);
      } else {
        shopLedVideo.pause();
        shopLedVideo.hidden = true;
        shopLedBg.hidden = true;
      }
    }

    function updateGrid() {
      syncShopCategoryVideoBg();
      const products = STORE.getProducts().filter((p) => !isHiddenFromShop(p));
      const q = shopFilterState.search.trim();
      let list = products.filter((p) => {
        const matchCat = shopFilterState.category === "All" || productMatchesCategory(p, shopFilterState.category);
        const matchQuery = !q || productMatchesSearch(p, q);
        return matchCat && matchQuery;
      });

      if (shopFilterState.sort === "price-asc") {
        list = [...list].sort((a, b) => a.pricePaise - b.pricePaise);
      } else if (shopFilterState.sort === "price-desc") {
        list = [...list].sort((a, b) => b.pricePaise - a.pricePaise);
      } else {
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
      }

      countEl.textContent = list.length + (list.length === 1 ? " PRODUCT" : " PRODUCTS");

      if (list.length === 0) {
        const activeLabel = shopFilterState.category !== "All" ? shopFilterState.category : "";
        const emptyMsg = activeLabel
          ? `No ${activeLabel} products are published from the uploaded catalogue yet. Enquire on WhatsApp for available models and custom-fit options.`
          : "Nothing matches that. Try another word, or ask us on WhatsApp.";
        const waQuery = activeLabel || shopFilterState.search;
        gridMount.innerHTML = `
          <div class="summary-box" style="max-width: 580px;">
            <p class="body-copy">${escapeHtml(emptyMsg)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <a href="${escapeHtml(whatsappUrl("Hi ROYAL ACCESSORIES, I'm looking for: " + waQuery))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Enquire on WhatsApp</a>
              <button type="button" id="shop-reset-filter-btn" class="btn btn-ghost">View All Products</button>
            </div>
          </div>
        `;
        const resetBtn = document.getElementById("shop-reset-filter-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            shopFilterState.category = "All";
            shopFilterState.search = "";
            shopFilterState.make = "";
            shopFilterState.model = "";
            shopFilterState.frameSize = "";
            shopFilterState.frameType = "";
            if (searchInput) searchInput.value = "";
            window.location.hash = "#/shop";
          });
        }
        return;
      }

      gridMount.innerHTML = `<div class="product-grid">${list.map((p) => renderProductCardHtml(p)).join("")}</div>`;
      bindQuickAddButtons(gridMount);
      bindShopSwarmCursor(gridMount);
      gridMount.querySelectorAll(".product-card-link").forEach((cardLink) => {
        cardLink.addEventListener("click", () => {
          shopReturnState.visitedShop = true;
          shopReturnState.scrollY = window.scrollY;
        });
      });
    }

    searchInput.addEventListener("input", () => {
      shopFilterState.search = searchInput.value;
      updateGrid();
    });

    sortSelect.addEventListener("change", () => {
      shopFilterState.sort = sortSelect.value;
      updateGrid();
    });

    function hydrateShop() {
      renderCategoryChips();
      updateGrid();
    }

    syncShopCategoryVideoBg();
    if (STORE.isProductsLoaded()) {
      hydrateShop();
    } else {
      countEl.textContent = "LOADING";
      STORE.ensureProducts()
        .then(() => {
          if (currentRoute !== "shop" && currentRoute !== "products") return;
          hydrateShop();
          updateCartBadges();
        })
        .catch((err) => {
          countEl.textContent = "ERROR";
          gridMount.innerHTML = `
            <div class="summary-box" style="max-width: 560px;">
              <div class="inline-banner is-error">${escapeHtml((err && err.message) || "COULD NOT LOAD PRODUCTS FROM BACKEND.")}</div>
              <button type="button" id="shop-retry-btn" class="btn btn-primary">Retry</button>
            </div>
          `;
          const retryBtn = document.getElementById("shop-retry-btn");
          if (retryBtn) retryBtn.addEventListener("click", () => renderShopPage());
        });
    }
  }

  function renderProductPage(productKey) {
    appEl.innerHTML = `
      <div class="store-page">
        <div class="container">
          ${renderBackBarHtml("#/shop")}
          <div class="inline-banner">LOADING PRODUCT DETAILS...</div>
        </div>
      </div>
    `;

    Promise.all([STORE.ensureProducts().catch(() => []), STORE.fetchProduct(productKey)])
      .then(([, product]) => {
        if (currentRoute !== "product") return;
        renderProductDetailView(product);
      })
      .catch((err) => {
        if (currentRoute !== "product") return;
        appEl.innerHTML = `
          <div class="store-page">
            <div class="container">
              ${renderBackBarHtml("#/shop")}
              <div class="inline-banner is-error">${escapeHtml((err && err.message) || "COULD NOT LOAD PRODUCT.")}</div>
              <a href="#/shop" class="btn btn-primary" style="margin-top: 16px;">Back to Shop</a>
            </div>
          </div>
        `;
      });
  }

  function renderProductDetailView(product) {
    if (!product) {
      appEl.innerHTML = `
        <div class="store-page">
          <div class="container">
            ${renderBackBarHtml("#/shop")}
            <h1 class="display-store" data-page-heading tabindex="-1">Product not <span class="accent-word">found</span></h1>
            <p class="body-copy" style="margin: 16px 0 24px;">This item may have moved or been removed from the catalogue.</p>
            <a href="#/shop" class="btn btn-primary">Back to Shop</a>
          </div>
        </div>
      `;
      return;
    }

    const allProducts = STORE.getProducts();
    const offPct = STORE.discountPercent(product.mrpPaise, product.pricePaise);
    const maxQty = Math.min(product.stock, CFG.store.maxQtyPerLine);
    const outOfStock = product.stock <= 0;
    const sameCat = allProducts.filter((p) => p.id !== product.id && p.category === product.category);
    const fallbackPool = allProducts.filter((p) => p.id !== product.id && p.category !== product.category);
    const related = [...sameCat, ...fallbackPool].slice(0, 3);
    const images = product.images && product.images.length > 0 ? product.images : [product.image || ""];
    const mainImg = images[0] || "";

    const pdpVideoSrc = getCategoryVideoSrc(product.category) || getCategoryVideoSrc(product.name);
    const pdpVideoHtml = pdpVideoSrc
      ? `<div class="shop-video-bg" aria-hidden="true">
           <video id="pdp-bg-video" class="shop-video-bg-media" ${reducedMotionQuery.matches ? "" : "autoplay "}muted loop playsinline preload="metadata">
             <source src="${escapeHtml(pdpVideoSrc)}" type="video/mp4" />
           </video>
           <div class="shop-video-bg-scrim"></div>
         </div>`
      : "";

    appEl.innerHTML = `
      <div class="store-page${pdpVideoSrc ? " has-video-bg pdp-has-video-bg" : ""}">
        ${pdpVideoHtml}
        <div class="container">
          <div class="pdp-top-nav">
            <button type="button" id="pdp-back-btn" class="page-back-btn" data-back-btn data-back-fallback="#/shop" aria-label="Go back">
              ${ICO.left}
              <span>BACK</span>
            </button>
            <nav class="breadcrumb mono-label" aria-label="Breadcrumb">
              <a href="#/">HOME</a>
              <span>/</span>
              <a href="#/shop">PRODUCTS</a>
              <span>/</span>
              <a href="#/shop?cat=${encodeURIComponent(product.category || "")}">${escapeHtml(product.category)}</a>
              <span>/</span>
              <span style="color: var(--white);" aria-current="page">${escapeHtml(product.name)}</span>
            </nav>
          </div>

          <div class="product-detail-grid">
            <div>
              <div class="bracket-frame">
                <div id="pdp-main-media" class="bracket-inner product-detail-media">
                  ${mediaSlotHtml({
      src: mainImg,
      alt: product.name,
      fallbackName: mainImg ? mainImg.split("/").pop() : product.slug,
      lazy: false
    })}
                </div>
              </div>
              ${images.length > 1
        ? `<div style="display:flex; gap:10px; margin-top:12px; flex-wrap:wrap;">
                       ${images
          .map(
            (imgUrl, idx) => `
                         <button type="button" class="chip-btn pdp-thumb-btn ${idx === 0 ? "is-active" : ""}" data-img="${escapeHtml(imgUrl)}" style="padding:0; overflow:hidden; height:60px; width:60px;">
                           <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(product.name)} view ${idx + 1}" style="width:100%; height:100%; object-fit:cover; display:block;" />
                         </button>`
          )
          .join("")}
                     </div>`
        : ""
      }
            </div>

            <div class="product-detail-info">
              <span class="mono-label orange">${escapeHtml(product.category + " · " + product.brand)}</span>
              <h1 class="display-store pdp-title" data-page-heading tabindex="-1">${escapeHtml(product.name)}</h1>

              <div class="price-row pdp-price-row">
                <span class="price-selling" style="font-size: 26px;">${STORE.formatINR(product.pricePaise)}</span>
                ${product.mrpPaise > product.pricePaise ? `<span class="price-mrp" style="font-size: 16px;">${STORE.formatINR(product.mrpPaise)}</span>` : ""}
                ${offPct > 0 ? `<span class="price-off-tag">${offPct}% OFF</span>` : ""}
              </div>
              <span class="mono-label pdp-stock-label">
                ${outOfStock ? "OUT OF STOCK" : "IN STOCK (" + product.stock + " AVAILABLE)"}
                ${product.fittingChargePaise > 0 ? " · +" + STORE.formatINR(product.fittingChargePaise) + " STUDIO FITTING" : " · STUDIO FITTING INCLUDED"}
                · INCL. 18% GST
              </span>

              <p class="body-copy pdp-desc">${escapeHtml(product.description)}</p>
              
              ${isGlassFilmProduct(product)
                      ? `<p class="pdp-compliance-note"><strong>Regulatory note:</strong> Indian vehicle glazing is regulated under the Central Motor Vehicles Rules and applicable standards, which specify permitted visible light transmission and other conditions. UV rejection or infrared rejection on its own does not make an installation road-legal. Royal Car Accessories confirms permitted film options for your vehicle before fitting; this information is technical and not legal advice.</p>`
                      : ""}

              ${(Array.isArray(product.specs) && product.specs.length > 0) ||
        (Array.isArray(product.variants) && product.variants.length > 0) ||
        product.compatibility
        ? `<div class="pdp-catalogue-meta">
                       ${Array.isArray(product.specs) && product.specs.length > 0
          ? `<div class="pdp-meta-block">
                                <span class="mono-label racex-kicker-gold">SPECIFICATIONS</span>
                                <div class="pdp-meta-pills">
                                  ${product.specs.map((s) => `<span class="pdp-meta-pill">${escapeHtml(s)}</span>`).join("")}
                                </div>
                              </div>`
          : ""
        }
                       ${Array.isArray(product.variants) && product.variants.length > 0
          ? `<div class="pdp-meta-block">
                                <span class="mono-label racex-kicker-gold">AVAILABLE OPTIONS</span>
                                <div class="pdp-meta-pills">
                                  ${product.variants.map((v) => `<span class="pdp-meta-pill">${escapeHtml(v)}</span>`).join("")}
                                </div>
                              </div>`
          : ""
        }
                       ${product.compatibility
          ? `<div class="pdp-meta-block">
                                <span class="mono-label racex-kicker-gold">VEHICLE COMPATIBILITY</span>
                                <p class="body-copy" style="margin:4px 0 0; font-size:13px; color:var(--text-secondary);">${escapeHtml(product.compatibility)}</p>
                              </div>`
          : ""
        }
                     </div>`
        : ""
      }

              <div class="pdp-qty-row">
                <span class="mono-label">QUANTITY</span>
                <div class="stepper">
                  <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity" ${outOfStock ? "disabled" : ""}>&minus;</button>
                  <span id="pdp-qty-val" class="stepper-val">1</span>
                  <button type="button" id="pdp-qty-inc" aria-label="Increase quantity" ${outOfStock ? "disabled" : ""}>+</button>
                </div>
              </div>

              <div class="product-buy-actions">
                <button type="button" id="pdp-add-btn" class="btn btn-primary" ${outOfStock ? "disabled" : ""}>
                  ${outOfStock ? "OUT OF STOCK" : "Add to cart"}
                </button>
                <button type="button" id="pdp-buy-btn" class="btn btn-outline-orange" ${outOfStock ? "disabled" : ""}>
                  Buy now
                </button>
              </div>

              <div class="pdp-notes-grid">
                <div class="product-note-box">
                  <span class="mono-label orange">BOOKING &amp; FITTING</span>
                  <p class="body-copy">Reserve online with instant booking code · Fitted at our Vijayawada studio</p>
                </div>

                <div class="product-note-box">
                  <span class="mono-label orange">FITMENT HELP</span>
                  <p class="body-copy">
                    Not sure it fits your car?
                    <a href="${escapeHtml(whatsappUrl("Hi ROYAL ACCESSORIES, will " + product.name + " fit my car?"))}" target="_blank" rel="noopener noreferrer" class="text-link-orange">Chat with us on WhatsApp ${ICO.right}</a>
                  </p>
                  ${product.isAudio
        ? `<p class="body-copy">
                           Installation available at our Vijayawada store.
                           <a href="#/visit" id="pdp-audio-enq" class="text-link-orange">Book audio installation ${ICO.right}</a>
                         </p>`
        : ""
      }
                </div>
              </div>

              <p class="pdp-internal-links body-copy">
                Looking for more ${escapeHtml(product.category)} options? <a href="#/shop?cat=${encodeURIComponent(product.category || "")}">Browse all ${escapeHtml(product.category)}</a> · <a href="#/services">installation services</a> · <a href="#/visit">book studio fitting in Vijayawada</a>.
              </p>
            </div>
          </div>

          ${related.length > 0
        ? `<section class="related-section" aria-label="You may also like">
                   <span class="mono-label orange">RELATED</span>
                   <h2 class="display-sub" style="margin-top: 8px;">You may also <span class="accent-word">like</span></h2>
                   <div class="related-grid">
                     ${related.map((p) => renderProductCardHtml(p)).join("")}
                   </div>
                 </section>`
        : ""
      }
        </div>
      </div>
    `;

    appEl.querySelectorAll(".pdp-thumb-btn").forEach((thumbBtn) => {
      thumbBtn.addEventListener("click", () => {
        const nextSrc = thumbBtn.getAttribute("data-img");
        const mediaWrap = document.getElementById("pdp-main-media");
        if (mediaWrap && nextSrc) {
          mediaWrap.innerHTML = mediaSlotHtml({
            src: nextSrc,
            alt: product.name,
            fallbackName: nextSrc.split("/").pop(),
            lazy: false
          });
        }
        appEl.querySelectorAll(".pdp-thumb-btn").forEach((b) => b.classList.toggle("is-active", b === thumbBtn));
      });
    });

    let qty = 1;
    const qtyVal = document.getElementById("pdp-qty-val");
    const decBtn = document.getElementById("pdp-qty-dec");
    const incBtn = document.getElementById("pdp-qty-inc");
    const addBtn = document.getElementById("pdp-add-btn");
    const buyBtn = document.getElementById("pdp-buy-btn");
    const audioEnq = document.getElementById("pdp-audio-enq");

    const syncQtyUI = () => {
      qtyVal.textContent = String(qty);
      decBtn.disabled = outOfStock || qty <= 1;
      incBtn.disabled = outOfStock || qty >= maxQty;
    };

    if (!outOfStock) {
      decBtn.addEventListener("click", () => {
        if (qty > 1) {
          qty--;
          syncQtyUI();
        }
      });
      incBtn.addEventListener("click", () => {
        if (qty < maxQty) {
          qty++;
          syncQtyUI();
        }
      });
      addBtn.addEventListener("click", () => {
        if (addBtn.dataset.adding === "1") return;
        const res = STORE.addToCart(product.id, qty);
        if (!res.ok) {
          showCartToast(res.reason || "Unable to add item to cart", true);
          return;
        }
        addBtn.dataset.adding = "1";
        updateCartBadges();
        triggerCartTruckAnimation();
        showCartToast(
          res.clamped
            ? `Added to cart (max ${res.maxAllowed} per order): ${product.name}`
            : `Added to cart: ${product.name}`
        );
        const origLabel = addBtn.dataset.origLabel || addBtn.textContent.trim();
        addBtn.dataset.origLabel = origLabel;
        addBtn.textContent = "ADDED ✓";
        addBtn.disabled = true;
        window.setTimeout(() => {
          addBtn.textContent = origLabel;
          addBtn.disabled = maxQty <= 0;
          delete addBtn.dataset.adding;
        }, 950);
      });
      buyBtn.addEventListener("click", () => {
        STORE.addToCart(product.id, qty);
        updateCartBadges();
        triggerCartTruckAnimation();
        window.location.hash = "#/checkout";
      });
      syncQtyUI();
    }

    if (audioEnq) {
      audioEnq.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.hash = "#/visit";
      });
    }

    bindQuickAddButtons(appEl);
    emitRouteRendered({ route: "product", path: "/product/" + encodeURIComponent(product.slug || product.id), product });
  }

  function renderCartPage(bannerMessage = "") {
    if (!STORE.isProductsLoaded()) {
      appEl.innerHTML = `
        <div class="store-page">
          <div class="container">
            ${renderBackBarHtml("#/shop")}
            <div class="inline-banner">LOADING YOUR CART...</div>
          </div>
        </div>
      `;
      STORE.ensureProducts()
        .then(() => {
          if (currentRoute === "cart") renderCartPage(bannerMessage);
        })
        .catch((err) => {
          appEl.innerHTML = `
            <div class="store-page">
              <div class="container">
                ${renderBackBarHtml("#/shop")}
                <div class="inline-banner is-error">${escapeHtml((err && err.message) || "COULD NOT LOAD CART.")}</div>
              </div>
            </div>
          `;
        });
      return;
    }

    const summary = STORE.calcSummary();
    appEl.innerHTML = `
      <div class="store-page">
        <div class="container">
          ${renderBackBarHtml("#/shop")}
          <div class="section-header" style="margin-bottom: 24px;">
            <span class="mono-label orange">CART — ROYAL ACCESSORIES</span>
            <h1 class="display-store" data-page-heading tabindex="-1">Your <span class="accent-word">cart</span></h1>
          </div>

          ${bannerMessage ? `<div class="inline-banner is-orange" style="margin-bottom: 20px;">${escapeHtml(bannerMessage)}</div>` : ""}

          ${summary.items.length === 0
        ? `<div class="summary-box" style="max-width: 560px;">
                   <p class="body-copy">Your cart is empty. Explore alloy wheels, 4×4 Thar mods, car audio, seat covers and detailing gear.</p>
                   <div><a href="#/shop" class="btn btn-primary">Shop Accessories</a></div>
                 </div>`
        : `<div class="cart-layout" id="cart-page-layout">
                   <div>${renderCartItemsListHtml(summary)}</div>
                   <div>${renderSummaryBoxHtml(summary, { showCheckoutBtn: true })}</div>
                 </div>`
      }
        </div>
      </div>
    `;

    const layout = document.getElementById("cart-page-layout");
    if (layout) {
      bindCartItemAndCouponHandlers(appEl, () => renderCartPage());
    }
  }

  // ---- Auth Pages (#/login, #/register, #/account) ----
  function renderAuthShell(titleHtml, formHtml, fallbackHash = "#/") {
    return `
      <div class="store-page">
        <div class="container">
          ${renderBackBarHtml(fallbackHash)}
          <div class="auth-grid">
            <div class="auth-brand-panel">
              <img src="${escapeHtml(CFG.brand.logoPath)}" alt="RACEX — Royal Accessories" class="auth-logo" />
              <span class="mono-label orange">MEMBER GARAGE</span>
              <h2 class="display-sub">Your garage, <span class="accent-word">online</span></h2>
              <ul class="auth-bullets">
                <li>01 · Track orders</li>
                <li>02 · Save your details</li>
                <li>03 · Use member coupons</li>
              </ul>
            </div>

            <div class="auth-form-panel">
              <h1 class="display-store" data-page-heading tabindex="-1" style="margin-bottom: 18px;">${titleHtml}</h1>
              ${formHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function getHashQueryParams() {
    const raw = window.location.hash || "";
    const qIdx = raw.indexOf("?");
    const searchParams = new URLSearchParams(window.location.search || "");
    if (qIdx >= 0) {
      const hashParams = new URLSearchParams(raw.slice(qIdx + 1));
      hashParams.forEach((v, k) => searchParams.set(k, v));
    }
    return searchParams;
  }

  function renderLoginPage() {
    if (STORE.auth.getUser()) {
      window.location.hash = "#/account";
      return;
    }

    const queryParams = getHashQueryParams();
    const oauthErrMsg = queryParams.get("message");

    appEl.innerHTML = renderAuthShell(
      `Sign <span class="accent-word">in</span>`,
      `
      <form id="login-form" class="form-stack" novalidate>
        <div class="field">
          <label for="login-id" class="field-label">Email address</label>
          <input id="login-id" type="email" class="input" required autocomplete="email" placeholder="you@example.com" />
          <span class="field-error" id="err-login-id" aria-live="polite"></span>
        </div>

        <div class="field">
          <label for="login-pw" class="field-label">Password</label>
          <div class="input-action-wrap">
            <input id="login-pw" type="password" class="input" required autocomplete="current-password" />
            <button type="button" class="input-inline-btn" id="toggle-login-pw">SHOW</button>
          </div>
          <span class="field-error" id="err-login-pw" aria-live="polite"></span>
        </div>

        <div class="field" id="login-code-field" style="display:none">
          <label for="login-code" class="field-label">6-digit code from your authenticator app</label>
          <input id="login-code" type="text" class="input" autocomplete="one-time-code" maxlength="24" />
          <span class="field-hint">LOST YOUR PHONE? ENTER A RECOVERY CODE</span>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <button type="button" id="forgot-pw-btn" class="text-link-orange">Forgot password?</button>
          <a href="#/register" class="text-link-orange">Create an account ${ICO.right}</a>
        </div>

        <div id="login-info" aria-live="polite">
          ${oauthErrMsg ? `<div class="inline-banner is-error">${escapeHtml(oauthErrMsg)}</div>` : ""}
        </div>
        <button type="submit" id="login-submit-btn" class="btn btn-primary btn-full">Sign In</button>
        <div id="login-oauth-slot"></div>
      </form>
      `
    );

    const idEl = document.getElementById("login-id");
    const pwEl = document.getElementById("login-pw");
    const codeEl = document.getElementById("login-code");
    const toggleBtn = document.getElementById("toggle-login-pw");
    const forgotBtn = document.getElementById("forgot-pw-btn");
    const infoEl = document.getElementById("login-info");
    const submitBtn = document.getElementById("login-submit-btn");
    const oauthSlot = document.getElementById("login-oauth-slot");

    STORE.auth.getProviders().then((providers) => {
      if (currentRoute !== "login" || !oauthSlot) return;
      if (providers && providers.google) {
        const nextHash = postLoginRedirect && postLoginRedirect !== "#/account" ? "/#/account" : "/";
        oauthSlot.innerHTML = `
          <a href="${escapeHtml(API.auth.googleStartUrl(nextHash))}" class="btn btn-ghost btn-full" style="margin-top: 8px;">
            Continue with Google
          </a>
        `;
      }
    });

    toggleBtn.addEventListener("click", () => {
      const nextType = pwEl.type === "password" ? "text" : "password";
      pwEl.type = nextType;
      toggleBtn.textContent = nextType === "password" ? "SHOW" : "HIDE";
    });

    forgotBtn.addEventListener("click", () => {
      infoEl.innerHTML = `<div class="inline-banner is-orange">CONTACT US ON WHATSAPP (${escapeHtml(CFG.contact.phoneDisplay)}) FOR PASSWORD RESET HELP.</div>`;
    });

    const validateField = (field) => {
      if (field === "id") {
        const val = idEl.value.trim();
        const ok = STORE.validateEmail(val);
        document.getElementById("err-login-id").textContent = ok ? "" : "ENTER A VALID EMAIL ADDRESS";
        idEl.classList.toggle("is-invalid", !ok);
        return ok;
      }
      const ok = pwEl.value.length > 0;
      document.getElementById("err-login-pw").textContent = ok ? "" : "ENTER YOUR PASSWORD";
      pwEl.classList.toggle("is-invalid", !ok);
      return ok;
    };

    idEl.addEventListener("blur", () => validateField("id"));
    pwEl.addEventListener("blur", () => validateField("pw"));

    document.getElementById("login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const okId = validateField("id");
      const okPw = validateField("pw");
      if (!okId) { idEl.focus(); return; }
      if (!okPw) { pwEl.focus(); return; }

      submitBtn.disabled = true;
      submitBtn.textContent = "Signing in...";
      infoEl.innerHTML = "";

      const res = await STORE.auth.login({
        email: idEl.value,
        password: pwEl.value,
        code: codeEl.value.trim()
      });
      if (!res.ok) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Sign In";
        if (res.code === "TWO_FACTOR_REQUIRED" || res.code === "TWO_FACTOR_INVALID") {
          document.getElementById("login-code-field").style.display = "";
          infoEl.innerHTML = `<div class="inline-banner ${res.code === "TWO_FACTOR_INVALID" ? "is-error" : "is-orange"}">${escapeHtml(res.error)}</div>`;
          codeEl.value = "";
          codeEl.focus();
          return;
        }
        infoEl.innerHTML = `<div class="inline-banner is-error">${escapeHtml(res.error)}</div>`;
        pwEl.focus();
        return;
      }
      updateAuthLinks();
      const dest =
        postLoginRedirect && postLoginRedirect !== "#/account"
          ? postLoginRedirect
          : STORE.auth.isStaff()
            ? "#/admin"
            : "#/account";
      postLoginRedirect = "#/account";
      window.location.hash = dest;
    });
  }

  function renderRegisterPage() {
    if (STORE.auth.getUser()) {
      window.location.hash = "#/account";
      return;
    }

    appEl.innerHTML = renderAuthShell(
      `Create <span class="accent-word">account</span>`,
      `
      <form id="register-form" class="form-stack" novalidate>
        <div class="field">
          <label for="reg-name" class="field-label">Full name</label>
          <input id="reg-name" type="text" class="input" required autocomplete="name" />
          <span class="field-error" id="err-reg-name" aria-live="polite"></span>
        </div>

        <div class="form-row-2">
          <div class="field">
            <label for="reg-email" class="field-label">Email address</label>
            <input id="reg-email" type="email" class="input" required autocomplete="email" />
            <span class="field-error" id="err-reg-email" aria-live="polite"></span>
          </div>

          <div class="field">
            <label for="reg-mobile" class="field-label">Mobile number</label>
            <div class="input-group">
              <span class="input-prefix">+91</span>
              <input id="reg-mobile" type="tel" class="input" inputmode="numeric" maxlength="10" required autocomplete="tel-national" />
            </div>
            <span class="field-error" id="err-reg-mobile" aria-live="polite"></span>
          </div>
        </div>

        <div class="field">
          <label for="reg-pw" class="field-label">Password (min 8 characters)</label>
          <div class="input-action-wrap">
            <input id="reg-pw" type="password" class="input" required autocomplete="new-password" />
            <button type="button" class="input-inline-btn" id="toggle-reg-pw">SHOW</button>
          </div>
          <span class="field-hint" id="reg-pw-strength">MINIMUM 8 CHARACTERS</span>
          <span class="field-error" id="err-reg-pw" aria-live="polite"></span>
        </div>

        <div class="field">
          <label for="reg-pw2" class="field-label">Confirm password</label>
          <input id="reg-pw2" type="password" class="input" required autocomplete="new-password" />
          <span class="field-error" id="err-reg-pw2" aria-live="polite"></span>
        </div>

        <label class="checkbox-row">
          <input type="checkbox" id="reg-terms" />
          <span>I agree to the ROYAL ACCESSORIES store terms &amp; privacy notice.</span>
        </label>
        <span class="field-error" id="err-reg-terms" aria-live="polite"></span>

        <div id="reg-info" aria-live="polite"></div>

        <button type="submit" id="reg-submit-btn" class="btn btn-primary btn-full">Create Account</button>
        <div style="text-align: right;">
          <a href="#/login" class="text-link-orange">Already have an account? Sign in ${ICO.right}</a>
        </div>
      </form>
      `,
      "#/login"
    );

    const nameEl = document.getElementById("reg-name");
    const emailEl = document.getElementById("reg-email");
    const mobEl = document.getElementById("reg-mobile");
    const pwEl = document.getElementById("reg-pw");
    const pw2El = document.getElementById("reg-pw2");
    const termsEl = document.getElementById("reg-terms");
    const strengthEl = document.getElementById("reg-pw-strength");
    const infoEl = document.getElementById("reg-info");
    const submitBtn = document.getElementById("reg-submit-btn");

    document.getElementById("toggle-reg-pw").addEventListener("click", (e) => {
      const nextType = pwEl.type === "password" ? "text" : "password";
      pwEl.type = nextType;
      e.currentTarget.textContent = nextType === "password" ? "SHOW" : "HIDE";
    });

    pwEl.addEventListener("input", () => {
      const st = STORE.passwordStrength(pwEl.value);
      strengthEl.textContent = "STRENGTH: " + st.label;
      strengthEl.classList.toggle("is-ok", st.ok && st.label !== "EMPTY");
    });

    function check(which) {
      if (which === "name") {
        const ok = nameEl.value.trim().length >= 2;
        document.getElementById("err-reg-name").textContent = ok ? "" : "ENTER YOUR FULL NAME";
        nameEl.classList.toggle("is-invalid", !ok);
        return ok;
      }
      if (which === "email") {
        const ok = STORE.validateEmail(emailEl.value);
        document.getElementById("err-reg-email").textContent = ok ? "" : "ENTER A VALID EMAIL ADDRESS";
        emailEl.classList.toggle("is-invalid", !ok);
        return ok;
      }
      if (which === "mobile") {
        const ok = STORE.validateMobile(mobEl.value);
        document.getElementById("err-reg-mobile").textContent = ok ? "" : "ENTER A VALID 10-DIGIT INDIAN MOBILE";
        mobEl.classList.toggle("is-invalid", !ok);
        return ok;
      }
      if (which === "pw") {
        const ok = pwEl.value.length >= 8;
        document.getElementById("err-reg-pw").textContent = ok ? "" : "PASSWORD MUST BE AT LEAST 8 CHARACTERS";
        pwEl.classList.toggle("is-invalid", !ok);
        return ok;
      }
      if (which === "pw2") {
        const ok = pw2El.value === pwEl.value && pw2El.value.length > 0;
        document.getElementById("err-reg-pw2").textContent = ok ? "" : "PASSWORDS DO NOT MATCH";
        pw2El.classList.toggle("is-invalid", !ok);
        return ok;
      }
      if (which === "terms") {
        const ok = termsEl.checked;
        document.getElementById("err-reg-terms").textContent = ok ? "" : "PLEASE ACCEPT THE TERMS";
        return ok;
      }
      return true;
    }

    nameEl.addEventListener("blur", () => check("name"));
    emailEl.addEventListener("blur", () => check("email"));
    mobEl.addEventListener("blur", () => check("mobile"));
    pwEl.addEventListener("blur", () => check("pw"));
    pw2El.addEventListener("blur", () => check("pw2"));

    document.getElementById("register-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const order = [
        ["name", nameEl],
        ["email", emailEl],
        ["mobile", mobEl],
        ["pw", pwEl],
        ["pw2", pw2El],
        ["terms", termsEl]
      ];
      let firstBad = null;
      for (const [k, el] of order) {
        if (!check(k) && !firstBad) firstBad = el;
      }
      if (firstBad) {
        firstBad.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Creating account...";
      infoEl.innerHTML = "";

      const res = await STORE.auth.register({
        name: nameEl.value,
        email: emailEl.value,
        mobile: mobEl.value,
        password: pwEl.value
      });

      if (!res.ok) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Create Account";
        infoEl.innerHTML = `<div class="inline-banner is-error">${escapeHtml(res.error)}</div>`;
        if (res.field === "email") emailEl.focus();
        else if (res.field === "mobile") mobEl.focus();
        return;
      }

      updateAuthLinks();
      const dest = postLoginRedirect || "#/account";
      postLoginRedirect = "#/account";
      window.location.hash = dest;
    });
  }

  function renderAccountPage() {
    if (!STORE.auth.isSessionChecked()) {
      appEl.innerHTML = `
        <div class="store-page">
          <div class="container">
            ${renderBackBarHtml("#/shop")}
            <div class="inline-banner">CHECKING SESSION...</div>
          </div>
        </div>
      `;
      STORE.auth.refreshSession().then(() => {
        updateAuthLinks();
        if (currentRoute === "account") renderAccountPage();
      });
      return;
    }

    const user = STORE.auth.getUser();
    if (!user) {
      postLoginRedirect = "#/account";
      window.location.hash = "#/login";
      return;
    }

    const recentOrders = STORE.getRecentOrders();
    const addr = user.address;
    const isStaff = STORE.auth.isStaff();

    appEl.innerHTML = `
      <div class="store-page">
        <div class="container">
          ${renderBackBarHtml("#/shop")}
          <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px; margin-bottom: 32px;">
            <div>
              <span class="mono-label orange">MY ACCOUNT · ${escapeHtml(user.role)}</span>
              <h1 class="display-store" data-page-heading tabindex="-1">Hello, <span class="accent-word">${escapeHtml(user.name.split(/\s+/)[0])}</span></h1>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              ${isStaff ? `<a href="#/admin" class="btn btn-primary">Admin Console</a>` : ""}
              <button type="button" id="logout-btn" class="btn btn-ghost">Log out</button>
            </div>
          </div>

          <div class="account-grid">
            <div class="order-card" style="display: flex; flex-direction: column; gap: 18px;">
              <div>
                <span class="mono-label orange">PROFILE</span>
                <p style="margin: 8px 0 4px; color: var(--white); font-weight: 500;">${escapeHtml(user.name)}</p>
                <p class="mono-label" style="text-transform:none; letter-spacing:0.02em; overflow-wrap:anywhere;">${escapeHtml(user.email)}</p>
                ${user.mobile ? `<p class="mono-label">+91 ${escapeHtml(user.mobile)}</p>` : ""}
              </div>
              <div style="border-top: 1px solid var(--hairline); padding-top: 16px;">
                <span class="mono-label orange">SAVED DETAILS</span>
                ${addr
        ? `<p style="margin: 8px 0 0; font-size: 14px; color: var(--white);">
                         ${addr.vehicle ? "Vehicle: " + escapeHtml(addr.vehicle) + "<br />" : ""}
                         ${addr.address1 ? escapeHtml(addr.address1) + (addr.address2 ? ", " + escapeHtml(addr.address2) : "") + "<br />" : ""}
                         ${addr.city ? escapeHtml(addr.city) + ", " + escapeHtml(addr.state) + (addr.pin ? " — " + escapeHtml(addr.pin) : "") : ""}
                       </p>`
        : `<p class="body-copy" style="margin-top: 8px;">Saved automatically on your first booking.</p>`
      }
              </div>
              <div style="border-top: 1px solid var(--hairline); padding-top: 16px;">
                <span class="mono-label orange">LOOKUP BOOKING BY CODE</span>
                <form id="acc-order-lookup" class="coupon-form" style="margin-top: 10px;">
                  <input id="acc-order-code" type="text" class="input" placeholder="e.g. RX-7K3M9Q2A" style="text-transform:uppercase;" />
                  <button type="submit" class="btn btn-ghost">Find</button>
                </form>
              </div>
            </div>

            <div class="order-card">
              <span class="mono-label orange">RECENT BOOKINGS (${recentOrders.length})</span>
              ${recentOrders.length === 0
        ? `<p class="body-copy" style="margin-top: 12px;">No bookings placed from this browser yet. Enter any booking code on the left to view it.</p>
                     <a href="#/shop" class="btn btn-primary" style="margin-top: 16px;">Shop Accessories</a>`
        : `<div class="hairline-list" style="margin-top: 16px;">
                       ${recentOrders
          .map(
            (o) => `
                         <div style="padding: 16px 0; border-bottom: 1px solid var(--hairline); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                           <div>
                             <span class="mono-label orange">${escapeHtml(o.code)}</span>
                             <p style="margin: 4px 0; color: var(--white);">${o.itemCount} item(s) · ${STORE.formatINR(o.total)}</p>
                             <span class="mono-label">${new Date(o.createdAt).toLocaleDateString("en-IN")} · ${escapeHtml(o.status)}</span>
                           </div>
                           <a href="#/order/${escapeHtml(o.code)}" class="btn btn-ghost btn-sm">View booking</a>
                         </div>`
          )
          .join("")}
                     </div>`
      }
            </div>
          </div>
        </div>
      </div>
    `;

    const lookupForm = document.getElementById("acc-order-lookup");
    if (lookupForm) {
      lookupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = (document.getElementById("acc-order-code").value || "").trim().toUpperCase();
        if (code) window.location.hash = "#/order/" + encodeURIComponent(code);
      });
    }

    document.getElementById("logout-btn").addEventListener("click", async () => {
      await STORE.auth.logout();
      updateAuthLinks();
      window.location.hash = "#/login";
    });
  }

  // ---- Checkout Page (#/checkout) ----
  function renderCheckoutPage() {
    if (!STORE.isProductsLoaded()) {
      appEl.innerHTML = `
        <div class="store-page">
          <div class="container">
            ${renderBackBarHtml("#/cart")}
            <div class="inline-banner">PREPARING CHECKOUT...</div>
          </div>
        </div>
      `;
      STORE.ensureProducts()
        .then(() => {
          if (currentRoute === "checkout") renderCheckoutPage();
        })
        .catch((err) => {
          appEl.innerHTML = `
            <div class="store-page">
              <div class="container">
                ${renderBackBarHtml("#/cart")}
                <div class="inline-banner is-error">${escapeHtml((err && err.message) || "COULD NOT LOAD CHECKOUT.")}</div>
              </div>
            </div>
          `;
        });
      return;
    }

    const summary = STORE.calcSummary();
    if (summary.items.length === 0) {
      renderCartPage("YOUR CART IS EMPTY. ADD ACCESSORIES BEFORE CHECKING OUT.");
      return;
    }

    const user = STORE.auth.getUser();
    const state = STORE.getCheckoutState();

    appEl.innerHTML = `
      <div class="store-page">
        <div class="container">
          ${renderBackBarHtml("#/cart")}
          <div class="section-header" style="margin-bottom: 20px;">
            <span class="mono-label orange">BOOKING CHECKOUT — ROYAL ACCESSORIES</span>
            <h1 class="display-store" data-page-heading tabindex="-1">Confirm <span class="accent-word">booking</span></h1>
          </div>

          ${!user
        ? `<div class="summary-box" style="margin-bottom: 24px; flex-direction: row; justify-content: space-between; align-items: center; flex-wrap: wrap;">
                   <div>
                     <span class="mono-label orange">ACCOUNT OR GUEST</span>
                     <p class="body-copy" style="margin-top: 4px;">Sign in to save your vehicle details, or continue below as a guest.</p>
                   </div>
                   <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                     <button type="button" id="chk-go-login" class="btn btn-ghost btn-sm">Login / Register</button>
                     <span class="chip-btn is-active" style="cursor: default;">Continuing as Guest</span>
                   </div>
                 </div>`
        : ""
      }

          <div class="checkout-stepper" role="tablist" aria-label="Checkout steps">
            <div class="step-pill ${state.step === 1 ? "is-active" : state.step > 1 ? "is-done" : ""}">
              <span class="num-badge">01</span> DETAILS
            </div>
            <div class="step-pill ${state.step === 2 ? "is-active" : state.step > 2 ? "is-done" : ""}">
              <span class="num-badge">02</span> PAYMENT PREF
            </div>
            <div class="step-pill ${state.step === 3 ? "is-active" : ""}">
              <span class="num-badge">03</span> REVIEW
            </div>
          </div>

          <div class="checkout-grid">
            <div id="checkout-step-mount"></div>

            <aside class="checkout-summary-sticky">
              <button type="button" id="mobile-summary-btn" class="btn btn-ghost mobile-summary-toggle" aria-expanded="false">
                <span>Order Summary (${summary.itemCount} items)</span>
                <span>${STORE.formatINR(summary.totalPaise)}</span>
              </button>
              <div id="checkout-summary-content" class="checkout-summary-content is-collapsed">
                ${renderSummaryBoxHtml(summary, { showCheckoutBtn: false })}
              </div>
            </aside>
          </div>
        </div>
      </div>
    `;

    const loginBtn = document.getElementById("chk-go-login");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        postLoginRedirect = "#/checkout";
        window.location.hash = "#/login";
      });
    }

    const mobileToggle = document.getElementById("mobile-summary-btn");
    const summaryContent = document.getElementById("checkout-summary-content");
    if (mobileToggle && summaryContent) {
      mobileToggle.addEventListener("click", () => {
        const collapsed = summaryContent.classList.toggle("is-collapsed");
        mobileToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
      });
    }

    const stepMount = document.getElementById("checkout-step-mount");
    if (state.step === 1) renderCheckoutStep1(stepMount, state);
    else if (state.step === 2) renderCheckoutStep2(stepMount, state, summary);
    else renderCheckoutStep3(stepMount, state, summary);

    if (summaryContent) {
      bindCartItemAndCouponHandlers(summaryContent, () => renderCheckoutPage());
    }
  }

  function renderCheckoutStep1(mount, state) {
    const d = state.details;
    const isDelivery = d.deliveryMode === "delivery";
    mount.innerHTML = `
      <form id="chk-step1-form" class="order-card" novalidate>
        <h2 class="display-sub">01 — Contact &amp; <span class="accent-word">vehicle</span> details</h2>
        <div class="form-stack">
          <div class="field">
            <span class="field-label">Fulfilment option</span>
            <div class="form-row-2">
              <label class="payment-panel ${!isDelivery ? "is-selected" : ""}" style="padding: 12px 14px; cursor: pointer;">
                <span class="radio-row" style="display:flex; align-items:center; gap:10px;">
                  <input type="radio" name="deliveryMode" value="pickup" ${!isDelivery ? "checked" : ""} />
                  <span>Studio pickup &amp; fitting</span>
                </span>
              </label>
              <label class="payment-panel ${isDelivery ? "is-selected" : ""}" style="padding: 12px 14px; cursor: pointer;">
                <span class="radio-row" style="display:flex; align-items:center; gap:10px;">
                  <input type="radio" name="deliveryMode" value="delivery" ${isDelivery ? "checked" : ""} />
                  <span>Delivery to address</span>
                </span>
              </label>
            </div>
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="chk-name" class="field-label">Full name</label>
              <input id="chk-name" type="text" class="input" value="${escapeHtml(d.name)}" required autocomplete="name" />
              <span class="field-error" id="err-chk-name" aria-live="polite"></span>
            </div>

            <div class="field">
              <label for="chk-vehicle" class="field-label">Vehicle make &amp; model</label>
              <input id="chk-vehicle" type="text" class="input" value="${escapeHtml(d.vehicle || "")}" placeholder="e.g. Mahindra Thar / Creta" />
              <span class="field-error" id="err-chk-vehicle" aria-live="polite"></span>
            </div>
          </div>

          <div class="form-row-2">
            <div class="field">
              <label for="chk-mobile" class="field-label">Mobile number</label>
              <div class="input-group">
                <span class="input-prefix">+91</span>
                <input id="chk-mobile" type="tel" class="input" inputmode="numeric" maxlength="10" value="${escapeHtml(d.mobile)}" required autocomplete="tel-national" />
              </div>
              <span class="field-error" id="err-chk-mobile" aria-live="polite"></span>
            </div>

            <div class="field">
              <label for="chk-email" class="field-label">Email address (optional)</label>
              <input id="chk-email" type="email" class="input" value="${escapeHtml(d.email)}" autocomplete="email" />
              <span class="field-error" id="err-chk-email" aria-live="polite"></span>
            </div>
          </div>

          <div id="chk-delivery-fields" style="display: ${isDelivery ? "flex" : "none"}; flex-direction: column; gap: 16px;">
            <div class="field">
              <label for="chk-addr1" class="field-label">Address line 1</label>
              <input id="chk-addr1" type="text" class="input" value="${escapeHtml(d.address1)}" autocomplete="address-line1" />
              <span class="field-error" id="err-chk-addr1" aria-live="polite"></span>
            </div>

            <div class="field">
              <label for="chk-addr2" class="field-label">Address line 2 (optional)</label>
              <input id="chk-addr2" type="text" class="input" value="${escapeHtml(d.address2)}" autocomplete="address-line2" />
            </div>

            <div class="form-row-2">
              <div class="field">
                <label for="chk-city" class="field-label">City</label>
                <input id="chk-city" type="text" class="input" value="${escapeHtml(d.city)}" autocomplete="address-level2" />
                <span class="field-error" id="err-chk-city" aria-live="polite"></span>
              </div>

              <div class="field">
                <label for="chk-state" class="field-label">State / UT</label>
                <select id="chk-state" class="select">
                  ${CFG.store.indianStates
        .map((st) => `<option value="${escapeHtml(st)}" ${d.state === st ? "selected" : ""}>${escapeHtml(st)}</option>`)
        .join("")}
                </select>
              </div>
            </div>

            <div class="form-row-2">
              <div class="field">
                <label for="chk-pin" class="field-label">PIN code (6 digits)</label>
                <input id="chk-pin" type="text" class="input" inputmode="numeric" maxlength="6" value="${escapeHtml(d.pin)}" autocomplete="postal-code" />
                <span class="field-error" id="err-chk-pin" aria-live="polite"></span>
              </div>

              <div class="field">
                <label for="chk-gstin" class="field-label">GSTIN (optional)</label>
                <input id="chk-gstin" type="text" class="input" maxlength="15" value="${escapeHtml(d.gstin)}" placeholder="e.g. 37AAAAA0000A1Z5" />
                <span class="field-error" id="err-chk-gstin" aria-live="polite"></span>
              </div>
            </div>
          </div>

          <div class="field">
            <label for="chk-note" class="field-label">Booking note (optional)</label>
            <textarea id="chk-note" class="textarea" placeholder="Preferred fitting date, colour choice, or delivery note">${escapeHtml(d.note)}</textarea>
          </div>

          <button type="submit" class="btn btn-primary btn-full">Continue ${ICO.right}</button>
        </div>
      </form>
    `;

    mount.querySelectorAll('input[name="deliveryMode"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        STORE.saveCheckoutState({ details: { deliveryMode: radio.value } });
        renderCheckoutPage();
      });
    });

    document.getElementById("chk-step1-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("chk-name");
      const vehicle = document.getElementById("chk-vehicle");
      const mobile = document.getElementById("chk-mobile");
      const email = document.getElementById("chk-email");
      const addr1 = document.getElementById("chk-addr1");
      const addr2 = document.getElementById("chk-addr2");
      const city = document.getElementById("chk-city");
      const stateSel = document.getElementById("chk-state");
      const pin = document.getElementById("chk-pin");
      const gstin = document.getElementById("chk-gstin");
      const note = document.getElementById("chk-note");
      const mode = mount.querySelector('input[name="deliveryMode"]:checked').value;

      const checks = [
        [name, name.value.trim().length >= 2, "err-chk-name", "ENTER YOUR FULL NAME"],
        [mobile, STORE.validateMobile(mobile.value), "err-chk-mobile", "ENTER A VALID 10-DIGIT INDIAN MOBILE"],
        [email, !email.value.trim() || STORE.validateEmail(email.value), "err-chk-email", "ENTER A VALID EMAIL ADDRESS"]
      ];

      if (mode === "delivery") {
        checks.push(
          [addr1, addr1.value.trim().length >= 4, "err-chk-addr1", "ENTER YOUR STREET ADDRESS"],
          [city, city.value.trim().length >= 2, "err-chk-city", "ENTER YOUR CITY"],
          [pin, STORE.validatePIN(pin.value), "err-chk-pin", "ENTER A VALID 6-DIGIT PIN CODE"],
          [gstin, STORE.validateGSTIN(gstin.value), "err-chk-gstin", "INVALID 15-CHARACTER GSTIN FORMAT"]
        );
      }

      let firstBad = null;
      for (const [el, ok, errId, msg] of checks) {
        const errSpan = document.getElementById(errId);
        if (errSpan) errSpan.textContent = ok ? "" : msg;
        el.classList.toggle("is-invalid", !ok);
        if (!ok && !firstBad) firstBad = el;
      }

      if (firstBad) {
        firstBad.focus();
        return;
      }

      STORE.saveCheckoutState({
        step: 2,
        details: {
          name: name.value.trim(),
          vehicle: vehicle.value.trim(),
          mobile: STORE.normalizeMobile(mobile.value),
          email: email.value.trim(),
          address1: addr1.value.trim(),
          address2: addr2.value.trim(),
          city: city.value.trim(),
          state: stateSel.value,
          pin: pin.value.trim(),
          gstin: gstin.value.trim().toUpperCase(),
          deliveryMode: mode,
          note: note.value.trim()
        }
      });

      renderCheckoutPage();
    });
  }

  function renderCheckoutStep2(mount, state, summary) {
    const pm = state.paymentMethod || "studio";
    const totalLabel = STORE.formatINR(summary.totalPaise);
    const meta = state.paymentMeta;

    mount.innerHTML = `
      <div class="order-card">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
          <h2 class="display-sub">02 — Payment <span class="accent-word">preference</span></h2>
          <button type="button" id="chk-back-1" class="text-link-orange">${ICO.left} Edit details</button>
        </div>

        <div class="payment-panels" role="radiogroup" aria-label="Payment preference">
          <!-- 1. Pay at Studio -->
          <div class="payment-panel ${pm === "studio" ? "is-selected" : ""}" data-pm="studio">
            <div class="payment-panel-head">
              <label>
                <input type="radio" name="paymentMethod" value="studio" ${pm === "studio" ? "checked" : ""} />
                <span>Pay at Studio / On Delivery</span>
              </label>
              <span class="mono-label orange">RECOMMENDED</span>
            </div>
            <div class="payment-panel-body">
              <p class="body-copy" style="margin-bottom: 14px;">Reserve your accessories now and pay at our Vijayawada studio via UPI, card, or cash after fitment check.</p>
              <button type="button" id="btn-pay-studio" class="btn btn-primary btn-full">Review Booking · ${totalLabel}</button>
            </div>
          </div>

          <!-- 2. UPI Preference -->
          <div class="payment-panel ${pm === "upi" ? "is-selected" : ""}" data-pm="upi">
            <div class="payment-panel-head">
              <label>
                <input type="radio" name="paymentMethod" value="upi" ${pm === "upi" ? "checked" : ""} />
                <span>UPI (Google Pay, PhonePe, Paytm, BHIM)</span>
              </label>
              <span class="mono-label">STUDIO COUNTER</span>
            </div>
            <div class="payment-panel-body">
              <div class="form-stack" style="margin-top: 0;">
                <div class="shop-chips" role="group" aria-label="UPI apps">
                  ${CFG.store.upiApps
        .map(
          (app) => `
                    <button type="button" class="chip-btn upi-app-chip ${meta.upiApp === app ? "is-active" : ""}" data-app="${escapeHtml(app)}">${escapeHtml(app)}</button>
                  `
        )
        .join("")}
                </div>
                <div class="field">
                  <label for="pay-upi-id" class="field-label">UPI ID</label>
                  <input id="pay-upi-id" type="text" class="input" placeholder="yourname@okhdfcbank" value="${escapeHtml(meta.upiId)}" autocomplete="off" />
                  <span class="field-error" id="err-pay-upi" aria-live="polite"></span>
                </div>
                <button type="button" id="btn-pay-upi" class="btn btn-primary btn-full">Continue · ${totalLabel}</button>
              </div>
            </div>
          </div>

          <!-- 3. Netbanking Preference -->
          <div class="payment-panel ${pm === "netbanking" ? "is-selected" : ""}" data-pm="netbanking">
            <div class="payment-panel-head">
              <label>
                <input type="radio" name="paymentMethod" value="netbanking" ${pm === "netbanking" ? "checked" : ""} />
                <span>Netbanking</span>
              </label>
              <span class="mono-label">INDIAN BANKS</span>
            </div>
            <div class="payment-panel-body">
              <div class="bank-grid">
                ${CFG.store.popularBanks
        .map(
          (bank) => `
                  <button type="button" class="bank-tile ${meta.bank === bank ? "is-selected" : ""}" data-bank="${escapeHtml(bank)}">${escapeHtml(bank)}</button>
                `
        )
        .join("")}
              </div>
              <div class="field" style="margin-bottom: 16px;">
                <label for="pay-other-bank" class="field-label">Other banks</label>
                <select id="pay-other-bank" class="select">
                  <option value="">Select another bank...</option>
                  ${CFG.store.otherBanks
        .map((b) => `<option value="${escapeHtml(b)}" ${meta.bank === b ? "selected" : ""}>${escapeHtml(b)}</option>`)
        .join("")}
                </select>
                <span class="field-error" id="err-pay-bank" aria-live="polite"></span>
              </div>
              <button type="button" id="btn-pay-netbanking" class="btn btn-primary btn-full">Continue · ${totalLabel}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("chk-back-1").addEventListener("click", () => {
      STORE.saveCheckoutState({ step: 1 });
      renderCheckoutPage();
    });

    mount.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        STORE.saveCheckoutState({ paymentMethod: radio.value });
        renderCheckoutPage();
      });
    });

    document.getElementById("btn-pay-studio").addEventListener("click", () => {
      STORE.saveCheckoutState({ step: 3, paymentMethod: "studio" });
      renderCheckoutPage();
    });

    const upiInput = document.getElementById("pay-upi-id");
    mount.querySelectorAll(".upi-app-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const app = chip.getAttribute("data-app");
        STORE.saveCheckoutState({ paymentMeta: { upiApp: app } });
        mount.querySelectorAll(".upi-app-chip").forEach((c) => c.classList.toggle("is-active", c === chip));
      });
    });

    document.getElementById("btn-pay-upi").addEventListener("click", () => {
      const val = upiInput.value.trim();
      const err = document.getElementById("err-pay-upi");
      if (!STORE.validateUPI(val)) {
        err.textContent = "ENTER A VALID UPI ID (FORMAT: NAME@BANK)";
        upiInput.classList.add("is-invalid");
        upiInput.focus();
        return;
      }
      err.textContent = "";
      upiInput.classList.remove("is-invalid");
      STORE.saveCheckoutState({
        step: 3,
        paymentMethod: "upi",
        paymentMeta: { upiId: val }
      });
      renderCheckoutPage();
    });

    const otherBankSel = document.getElementById("pay-other-bank");
    let chosenBank = meta.bank || "SBI";

    mount.querySelectorAll(".bank-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        chosenBank = tile.getAttribute("data-bank");
        otherBankSel.value = "";
        mount.querySelectorAll(".bank-tile").forEach((t) => t.classList.toggle("is-selected", t === tile));
      });
    });

    otherBankSel.addEventListener("change", () => {
      if (otherBankSel.value) {
        chosenBank = otherBankSel.value;
        mount.querySelectorAll(".bank-tile").forEach((t) => t.classList.remove("is-selected"));
      }
    });

    document.getElementById("btn-pay-netbanking").addEventListener("click", () => {
      if (!chosenBank) {
        document.getElementById("err-pay-bank").textContent = "SELECT A BANK TO CONTINUE";
        return;
      }
      STORE.saveCheckoutState({
        step: 3,
        paymentMethod: "netbanking",
        paymentMeta: { bank: chosenBank }
      });
      renderCheckoutPage();
    });
  }

  function renderCheckoutStep3(mount, state, summary) {
    const d = state.details;
    let methodLine = "Pay at Studio / On Delivery";
    if (state.paymentMethod === "upi") methodLine = "UPI (" + (state.paymentMeta.upiId || "Studio UPI") + ")";
    else if (state.paymentMethod === "netbanking") methodLine = "Netbanking (" + (state.paymentMeta.bank || "Bank") + ")";

    mount.innerHTML = `
      <div class="order-card" id="chk-review-box">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
          <h2 class="display-sub">03 — Review &amp; <span class="accent-word">confirm</span></h2>
          <button type="button" id="chk-back-2" class="text-link-orange">${ICO.left} Change payment</button>
        </div>

        <div class="hairline-list" style="margin-top: 20px;">
          <div style="padding: 14px 0; border-bottom: 1px solid var(--hairline);">
            <span class="mono-label orange">BOOKING DETAILS</span>
            <p style="margin: 6px 0 0; color: var(--white);">
              ${escapeHtml(d.name)} · +91 ${escapeHtml(d.mobile)}${d.email ? " · " + escapeHtml(d.email) : ""}
              ${d.vehicle ? "<br />Vehicle: " + escapeHtml(d.vehicle) : ""}
              ${d.deliveryMode === "delivery" && d.address1 ? "<br />" + escapeHtml(d.address1) + (d.address2 ? ", " + escapeHtml(d.address2) : "") + ", " + escapeHtml(d.city) + ", " + escapeHtml(d.state) + " — " + escapeHtml(d.pin) : "<br />Studio pickup &amp; fitting — Vijayawada"}
            </p>
          </div>
          <div style="padding: 14px 0; border-bottom: 1px solid var(--hairline);">
            <span class="mono-label orange">PAYMENT PREFERENCE</span>
            <p style="margin: 6px 0 0; color: var(--white);">${escapeHtml(methodLine)}</p>
          </div>
          <div style="padding: 14px 0; border-bottom: 1px solid var(--hairline);">
            <span class="mono-label orange">ITEMS (${summary.itemCount})</span>
            ${summary.items
        .map(
          (i) => `
              <div style="display:flex; justify-content:space-between; margin-top:8px; color:var(--white); font-size:14px;">
                <span>${escapeHtml(i.name)} &times; ${i.qty}</span>
                <span class="mono-label" style="color:var(--white);">${STORE.formatINR(i.lineTotalPaise + i.lineFittingPaise)}</span>
              </div>
            `
        )
        .join("")}
          </div>
        </div>

        <div class="form-stack">
          <label class="checkbox-row">
            <input type="checkbox" id="chk-terms" />
            <span>I accept the ROYAL ACCESSORIES booking terms and studio fitting schedule.</span>
          </label>
          <span class="field-error" id="err-chk-terms" aria-live="polite"></span>

          <div id="chk-process-status" aria-live="polite"></div>

          <button type="button" id="btn-place-order" class="btn btn-primary btn-full">Confirm Booking · ${STORE.formatINR(summary.totalPaise)}</button>
        </div>
      </div>
    `;

    document.getElementById("chk-back-2").addEventListener("click", () => {
      STORE.saveCheckoutState({ step: 2 });
      renderCheckoutPage();
    });

    const placeBtn = document.getElementById("btn-place-order");
    const termsChk = document.getElementById("chk-terms");
    const errTerms = document.getElementById("err-chk-terms");
    const statusBox = document.getElementById("chk-process-status");

    placeBtn.addEventListener("click", async () => {
      if (!termsChk.checked) {
        errTerms.textContent = "PLEASE ACCEPT THE BOOKING TERMS";
        termsChk.focus();
        return;
      }
      errTerms.textContent = "";
      placeBtn.disabled = true;
      statusBox.innerHTML = `<div class="inline-banner is-orange">SUBMITTING BOOKING TO STUDIO...</div>`;

      const res = await STORE.placeOrder(state);
      if (!res.ok) {
        statusBox.innerHTML = `<div class="inline-banner is-error">${escapeHtml(res.error || "COULD NOT PLACE BOOKING.")}</div>`;
        placeBtn.disabled = false;
        return;
      }

      updateCartBadges();
      window.location.hash = "#/order/" + encodeURIComponent(res.order.code);
    });
  }

  // ---- Order Confirmation & Printable Invoice (#/order/<code>) ----
  function renderOrderPage(orderCode) {
    appEl.innerHTML = `
      <div class="store-page">
        <div class="container">
          ${renderBackBarHtml("#/shop")}
          <div class="inline-banner">FETCHING BOOKING ${escapeHtml(orderCode)}...</div>
        </div>
      </div>
    `;

    STORE.fetchOrderByCode(orderCode)
      .then((order) => {
        if (currentRoute !== "order" && currentRoute !== "booking") return;
        if (!order) {
          appEl.innerHTML = `
            <div class="store-page">
              <div class="container">
                ${renderBackBarHtml("#/shop")}
                <h1 class="display-store" data-page-heading tabindex="-1">Booking not <span class="accent-word">found</span></h1>
                <p class="body-copy" style="margin: 16px 0 24px;">We could not find booking ${escapeHtml(orderCode)}.</p>
                <a href="#/shop" class="btn btn-primary">Continue shopping</a>
              </div>
            </div>
          `;
          return;
        }
        renderOrderDetailView(order);
      })
      .catch((err) => {
        if (currentRoute !== "order" && currentRoute !== "booking") return;
        appEl.innerHTML = `
          <div class="store-page">
            <div class="container">
              ${renderBackBarHtml("#/shop")}
              <h1 class="display-store" data-page-heading tabindex="-1">Booking not <span class="accent-word">found</span></h1>
              <div class="inline-banner is-error" style="margin: 16px 0 24px;">${escapeHtml((err && err.message) || "Could not load booking.")}</div>
              <a href="#/shop" class="btn btn-primary">Continue shopping</a>
            </div>
          </div>
        `;
      });
  }

  function renderOrderDetailView(order) {
    const firstName = (order.name || "Customer").split(/\s+/)[0];
    const waOrderMsg = "Hi ROYAL ACCESSORIES, regarding my booking " + order.code + ".";
    const gstIncludedPaise = Number.isFinite(order.tax) ? order.tax : Math.round((order.total * (CFG.store.gstRate || 0.18)) / (1 + (CFG.store.gstRate || 0.18)));

    appEl.innerHTML = `
      <div class="store-page">
        <div class="container">
          ${renderBackBarHtml("#/shop")}
          <div class="order-card" style="max-width: 820px;">
            <img src="${escapeHtml(CFG.brand.logoPath)}" alt="RACEX — Royal Accessories" style="max-width: 230px; width: 100%; height: auto; object-fit: contain; margin-bottom: 18px;" />
            <span class="mono-label orange">BOOKING ${escapeHtml(String(order.status || "NEW").toUpperCase())}</span>
            <h1 class="display-store" data-page-heading tabindex="-1" style="margin-top: 8px;">Thank you, <span class="accent-word">${escapeHtml(firstName)}</span></h1>
            <p class="mono-label" style="margin-top: 12px; color: var(--white);">BOOKING CODE: ${escapeHtml(order.code)} · ${new Date(order.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })}</p>
            ${order.vehicle ? `<p class="mono-label" style="margin-top: 6px;">VEHICLE: ${escapeHtml(order.vehicle)}</p>` : ""}

            <div class="hairline-list" style="margin-top: 24px;">
              ${order.items
        .map(
          (i) => `
                <div style="display:flex; justify-content:space-between; padding:12px 0; border-bottom:1px solid var(--hairline); color:var(--white); gap: 12px;">
                  <span>
                    ${escapeHtml(i.name)} &times; ${i.quantity}
                    ${i.fittingCharge > 0 ? `<br /><span class="mono-label" style="font-size:10px;">Fitting: ${STORE.formatINR(i.fittingCharge * i.quantity)}</span>` : ""}
                  </span>
                  <span class="mono-label" style="color:var(--white);">${STORE.formatINR((i.price + i.fittingCharge) * i.quantity)}</span>
                </div>
              `
        )
        .join("")}
            </div>

            <div class="summary-lines" style="margin-top: 16px;">
              <div class="summary-line"><span>Items Subtotal</span><span>${STORE.formatINR(order.subtotal)}</span></div>
              <div class="summary-line"><span>Studio Fitting</span><span>${order.fitting > 0 ? STORE.formatINR(order.fitting) : "INCLUDED"}</span></div>
              ${order.discount > 0 ? `<div class="summary-line" style="color:var(--racex-gold-bright);"><span>Coupon${order.couponCode ? " (" + escapeHtml(order.couponCode) + ")" : ""}</span><span>&minus;${STORE.formatINR(order.discount)}</span></div>` : ""}
              <div class="summary-line"><span>GST (incl. 18% GST)</span><span>${STORE.formatINR(gstIncludedPaise)}</span></div>
              <div class="summary-line total"><span>Total Quote</span><span>${STORE.formatINR(order.total)}</span></div>
            </div>

            ${order.notes ? `<p class="body-copy" style="margin-top: 14px; font-size: 13px;">Notes: ${escapeHtml(order.notes)}</p>` : ""}

            <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px;">
              <button type="button" id="btn-download-invoice" class="btn btn-primary">Print / Save Quote</button>
              <a href="${escapeHtml(whatsappUrl(waOrderMsg))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-orange">Chat on WhatsApp about this booking</a>
              <a href="#/shop" class="btn btn-ghost">Continue shopping</a>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btn-download-invoice").addEventListener("click", () => {
      const invMount = document.getElementById("print-invoice");
      invMount.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:2px solid #000; padding-bottom:14px;">
          <div>
            <img src="${escapeHtml(CFG.brand.logoPath)}" alt="RACEX — Royal Accessories" style="width:180px; height:auto; display:block; margin-bottom:8px;" />
            <h1 style="margin:0; font-size:22px;">ROYAL ACCESSORIES</h1>
            <p style="margin:4px 0 0; font-size:12px;">${escapeHtml(CFG.contact.address)}</p>
            <p style="margin:2px 0 0; font-size:12px;">Phone: ${escapeHtml(CFG.contact.phoneDisplay)}</p>
          </div>
          <div style="text-align:right;">
            <strong>BOOKING SUMMARY</strong><br />
            Code: ${escapeHtml(order.code)}<br />
            Status: ${escapeHtml(order.status)}<br />
            Date: ${new Date(order.createdAt).toLocaleDateString("en-IN")}
          </div>
        </div>
        <p style="margin-top:14px; font-size:13px;">
          <strong>Customer:</strong> ${escapeHtml(order.name)} (${escapeHtml(order.phone)})<br />
          ${order.email ? "Email: " + escapeHtml(order.email) + "<br />" : ""}
          ${order.vehicle ? "Vehicle: " + escapeHtml(order.vehicle) + "<br />" : ""}
          ${order.notes ? "Notes: " + escapeHtml(order.notes) : ""}
        </p>
        <table class="inv-table">
          <thead>
            <tr><th>Item</th><th>Qty</th><th>Unit Price</th><th>Fitting</th><th>Total</th></tr>
          </thead>
          <tbody>
            ${order.items
          .map(
            (i) => `
              <tr>
                <td>${escapeHtml(i.name)}</td>
                <td>${i.quantity}</td>
                <td>${STORE.formatINR(i.price)}</td>
                <td>${STORE.formatINR(i.fittingCharge * i.quantity)}</td>
                <td>${STORE.formatINR((i.price + i.fittingCharge) * i.quantity)}</td>
              </tr>`
          )
          .join("")}
          </tbody>
        </table>
        <p style="text-align:right; font-size:14px;">
          Subtotal: ${STORE.formatINR(order.subtotal)}<br />
          Fitting: ${STORE.formatINR(order.fitting)}<br />
          ${order.discount > 0 ? `Coupon${order.couponCode ? " (" + escapeHtml(order.couponCode) + ")" : ""}: &minus;${STORE.formatINR(order.discount)}<br />` : ""}
          Included 18% GST: ${STORE.formatINR(gstIncludedPaise)}<br />
          <strong>Total: ${STORE.formatINR(order.total)}</strong>
        </p>
      `;
      window.print();
    });
  }

  // ---- Admin Console (#/admin) ----
  const adminUiState = {
    tab: "overview",
    editingProductId: null,
    showProductForm: false,
    overviewRange: "all",
    productFilter: { q: "", category: "ALL", status: "ALL", stock: "all", sort: "newest" },
    orderFilter: { q: "", status: "ALL", sort: "newest" },
    enquiryFilter: { q: "", status: "ALL", service: "ALL" },
    customerFilter: { q: "", type: "ALL", sort: "recent" },
    couponFilter: { status: "ALL" },
    auditFilter: { q: "", action: "" }
  };

  const ADMIN_TABS = [
    { id: "overview", label: "Overview" },
    { id: "products", label: "Products" },
    { id: "categories", label: "Categories" },
    { id: "orders", label: "Orders" },
    { id: "customers", label: "Users" },
    { id: "enquiries", label: "Enquiries" },
    { id: "coupons", label: "Coupons" },
    { id: "settings", label: "Settings" },
    { id: "audit", label: "Audit Log" },
    { id: "security", label: "Security" }
  ];

  function renderAdminPage() {
    if (!STORE.auth.isSessionChecked()) {
      appEl.innerHTML = `
        <div class="store-page">
          <div class="container">
            ${renderBackBarHtml("#/")}
            <div class="inline-banner">VERIFYING ADMIN SESSION...</div>
          </div>
        </div>
      `;
      STORE.auth.refreshSession().then(() => {
        updateAuthLinks();
        if (currentRoute === "admin") renderAdminPage();
      });
      return;
    }

    const user = STORE.auth.getUser();
    if (!user) {
      postLoginRedirect = "#/admin";
      window.location.hash = "#/login";
      return;
    }

    if (!STORE.auth.isStaff()) {
      appEl.innerHTML = `
        <div class="store-page">
          <div class="container">
            ${renderBackBarHtml("#/account")}
            <div class="order-card" style="max-width: 560px;">
              <span class="mono-label orange">ACCESS DENIED</span>
              <h1 class="display-sub" data-page-heading tabindex="-1" style="margin-top:8px;">Staff permission required</h1>
              <p class="body-copy" style="margin: 12px 0 20px;">Signed in as ${escapeHtml(user.email)} (${escapeHtml(user.role)}). Only ADMIN or STAFF accounts can access the studio console.</p>
              <a href="#/account" class="btn btn-primary">Back to Account</a>
            </div>
          </div>
        </div>
      `;
      return;
    }

    appEl.innerHTML = `
      <div class="store-page">
        <div class="container adm-shell">
          ${renderBackBarHtml("#/account")}
          <div class="adm-head">
            <div>
              <span class="mono-label orange">STUDIO ADMIN CONSOLE · ${escapeHtml(user.role)}</span>
              <h1 class="display-store" data-page-heading tabindex="-1">Royal <span class="accent-word">Operations</span></h1>
            </div>
            <div class="adm-head-controls">
              <div class="adm-tab-bar" role="tablist" aria-label="Admin sections">
                ${ADMIN_TABS.map(
                  (t) => `<button type="button" class="chip-btn admin-tab-btn ${adminUiState.tab === t.id ? "is-active" : ""}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`
                ).join("")}
              </div>
              <select id="adm-mobile-tab-select" class="select adm-mobile-nav" aria-label="Jump to admin section">
                ${ADMIN_TABS.map(
                  (t) => `<option value="${t.id}" ${adminUiState.tab === t.id ? "selected" : ""}>${escapeHtml(t.label)}</option>`
                ).join("")}
              </select>
            </div>
          </div>

          <div id="admin-mount">
            <div class="inline-banner">LOADING STUDIO DATA...</div>
          </div>
        </div>
      </div>
    `;

    const switchTab = (nextTab) => {
      adminUiState.tab = nextTab || "overview";
      adminUiState.editingProductId = null;
      adminUiState.showProductForm = false;
      renderAdminPage();
    };

    appEl.querySelectorAll(".admin-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });
    const mobSel = document.getElementById("adm-mobile-tab-select");
    if (mobSel) mobSel.addEventListener("change", () => switchTab(mobSel.value));

    const mount = document.getElementById("admin-mount");
    if (adminUiState.tab === "overview") loadAdminOverview(mount);
    else if (adminUiState.tab === "products") loadAdminProducts(mount);
    else if (adminUiState.tab === "categories") loadAdminCategories(mount);
    else if (adminUiState.tab === "orders") loadAdminOrders(mount);
    else if (adminUiState.tab === "customers") loadAdminCustomers(mount);
    else if (adminUiState.tab === "enquiries") loadAdminEnquiries(mount);
    else if (adminUiState.tab === "coupons") loadAdminCoupons(mount);
    else if (adminUiState.tab === "settings") loadAdminSettings(mount);
    else if (adminUiState.tab === "audit") loadAdminAudit(mount);
    else if (adminUiState.tab === "security") loadAdminSecurity(mount);
  }

  async function loadAdminOverview(mount) {
    try {
      const range = adminUiState.overviewRange || "all";
      const summary = await API.admin.summary({ range });
      if (currentRoute !== "admin" || adminUiState.tab !== "overview") return;
      const period = summary.period || { label: "All time", orders: summary.orders, enquiries: summary.enquiries };
      const inv = summary.inventory || { low: 0, out: 0, threshold: 5, items: [] };
      mount.innerHTML = `
        <div class="adm-shell">
          <div class="adm-toolbar-simple" style="justify-content:space-between;">
            <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:flex-end;">
              <div class="adm-toolbar-field" style="min-width:170px;">
                <label for="adm-ov-range" class="adm-toolbar-label">Timeframe</label>
                <select id="adm-ov-range" class="select">
                  <option value="all" ${range === "all" ? "selected" : ""}>All time</option>
                  <option value="today" ${range === "today" ? "selected" : ""}>Today</option>
                  <option value="week" ${range === "week" ? "selected" : ""}>Last 7 days</option>
                  <option value="month" ${range === "month" ? "selected" : ""}>This month</option>
                </select>
              </div>
              <div class="adm-toolbar-field" style="min-width:190px;">
                <label for="adm-ov-quick" class="adm-toolbar-label">Quick Action</label>
                <select id="adm-ov-quick" class="select">
                  <option value="">Choose an action...</option>
                  <option value="add-product">+ Add New Product</option>
                  <option value="orders">Open Orders Queue</option>
                  <option value="enquiries">Open Enquiries Inbox</option>
                  <option value="coupons">Create / Manage Coupons</option>
                  <option value="categories">Manage Categories</option>
                  <option value="customers">View Users &amp; Guests</option>
                  <option value="settings">Edit Store &amp; GST Settings</option>
                  <option value="security">Password &amp; Session Security</option>
                  <option value="live-shop">Open Live Shop</option>
                </select>
              </div>
            </div>
            <button type="button" id="adm-ov-add-prod" class="btn btn-primary btn-sm">+ Add Product</button>
          </div>

          <div class="adm-kpi-grid">
            <button type="button" class="order-card adm-kpi-card" data-jump="products">
              <span class="mono-label orange">PUBLISHED PRODUCTS</span>
              <p class="adm-kpi-val">${summary.products.published}</p>
              <span class="mono-label">${summary.products.draft} draft · ${summary.products.archived} archived</span>
            </button>
            <button type="button" class="order-card adm-kpi-card" data-jump="orders">
              <span class="mono-label orange">ORDERS (${escapeHtml(period.label.toUpperCase())})</span>
              <p class="adm-kpi-val">${period.orders.total}</p>
              <span class="mono-label">${period.orders.new} new · ${STORE.formatINR(period.orders.value)}</span>
            </button>
            <button type="button" class="order-card adm-kpi-card" data-jump="enquiries">
              <span class="mono-label orange">ENQUIRIES (${escapeHtml(period.label.toUpperCase())})</span>
              <p class="adm-kpi-val">${period.enquiries.total}</p>
              <span class="mono-label">${period.enquiries.new} new · ${summary.enquiries.byStatus.CONTACTED} contacted</span>
            </button>
            <button type="button" class="order-card adm-kpi-card" data-jump="low-stock">
              <span class="mono-label orange">STOCK ALERTS (&le; ${inv.threshold})</span>
              <p class="adm-kpi-val">${inv.low + inv.out}</p>
              <span class="mono-label">${inv.low} low · ${inv.out} out of stock</span>
            </button>
          </div>

          ${inv.items && inv.items.length > 0
            ? `<div class="order-card">
                <div class="adm-meta-row">
                  <span class="mono-label orange">LOW &amp; OUT-OF-STOCK ITEMS</span>
                  <button type="button" class="btn btn-ghost btn-sm" id="adm-ov-manage-stock">Manage in Products ${ICO.right}</button>
                </div>
                <div class="hairline-list" style="margin-top:10px;">
                  ${inv.items
                    .map(
                      (it) => `
                    <div style="padding:10px 0; border-bottom:1px solid var(--hairline); display:flex; justify-content:space-between; align-items:center; gap:10px;">
                      <div>
                        <strong style="color:var(--white); font-size:14px;">${escapeHtml(it.name)}</strong>
                        <span class="mono-label" style="margin-left:8px; opacity:0.7;">${escapeHtml(it.category || "Uncategorized")}</span>
                      </div>
                      <span class="mono-label" style="color:${it.stock === 0 ? "var(--racex-red-bright)" : "var(--racex-gold-bright)"};">${it.stock === 0 ? "OUT OF STOCK" : it.stock + " LEFT"}</span>
                    </div>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""}
        </div>
      `;

      document.getElementById("adm-ov-range").addEventListener("change", (e) => {
        adminUiState.overviewRange = e.target.value;
        loadAdminOverview(mount);
      });
      document.getElementById("adm-ov-add-prod").addEventListener("click", () => {
        adminUiState.tab = "products";
        adminUiState.editingProductId = null;
        adminUiState.showProductForm = true;
        renderAdminPage();
      });
      document.getElementById("adm-ov-quick").addEventListener("change", (e) => {
        const v = e.target.value;
        if (!v) return;
        if (v === "live-shop") {
          window.location.hash = "#/shop";
          return;
        }
        if (v === "add-product") {
          adminUiState.tab = "products";
          adminUiState.editingProductId = null;
          adminUiState.showProductForm = true;
        } else {
          adminUiState.tab = v;
        }
        renderAdminPage();
      });
      const stockBtn = document.getElementById("adm-ov-manage-stock");
      if (stockBtn) {
        stockBtn.addEventListener("click", () => {
          adminUiState.tab = "products";
          adminUiState.productFilter.stock = "low";
          renderAdminPage();
        });
      }
      mount.querySelectorAll("[data-jump]").forEach((card) => {
        card.addEventListener("click", () => {
          const target = card.getAttribute("data-jump");
          if (target === "low-stock") {
            adminUiState.tab = "products";
            adminUiState.productFilter.stock = "low";
          } else {
            adminUiState.tab = target;
          }
          renderAdminPage();
        });
      });
    } catch (err) {
      mount.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Could not load summary.")}</div>`;
    }
  }

  async function loadAdminProducts(mount) {
    try {
      const f = adminUiState.productFilter;
      const [prodRes, catRes] = await Promise.all([
        API.admin.products.list({ page: 1, perPage: 400 }),
        API.admin.categories.list().catch(() => ({ categories: [] }))
      ]);
      if (currentRoute !== "admin" || adminUiState.tab !== "products") return;

      const allProducts = prodRes.products || [];
      const dbCategories = (catRes.categories || []).map((c) => c.name).filter(Boolean);
      const productCats = allProducts.map((p) => p.category).filter(Boolean);
      const allCategories = Array.from(new Set([...dbCategories, ...productCats])).sort((a, b) => a.localeCompare(b));

      const existingImageOptions = Array.from(
        new Set(allProducts.flatMap((p) => (Array.isArray(p.images) ? p.images : [])).filter(Boolean))
      ).sort();

      const editing = adminUiState.editingProductId
        ? allProducts.find((p) => p.id === adminUiState.editingProductId) || null
        : null;
      const formOpen = Boolean(editing || adminUiState.showProductForm);
      let attachedImages = editing && Array.isArray(editing.images) ? [...editing.images] : [];

      // Client-side filter + sort over the full 287 products for instant dropdown response
      const q = f.q.trim().toLowerCase();
      let list = allProducts.filter((p) => {
        if (f.category !== "ALL" && (p.category || "") !== f.category) return false;
        if (f.status !== "ALL" && p.status !== f.status) return false;
        if (f.stock === "out" && (!p.trackStock || p.stock > 0)) return false;
        if (f.stock === "low" && (!p.trackStock || p.stock > 5)) return false;
        if (f.stock.startsWith("max:")) {
          const cap = parseInt(f.stock.slice(4), 10);
          if (Number.isFinite(cap) && (!p.trackStock || p.stock > cap)) return false;
        }
        if (q) {
          const hay = `${p.name || ""} ${p.category || ""} ${p.slug || ""} ${p.summary || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      if (f.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
      else if (f.sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
      else if (f.sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
      else if (f.sort === "stock_asc") list = [...list].sort((a, b) => a.stock - b.stock);

      const editorHtml = formOpen
        ? `
          <div class="adm-editor-wrap">
            <div class="adm-editor-head">
              <div>
                <span class="mono-label orange">${editing ? "EDITING PRODUCT" : "NEW PRODUCT"}</span>
                <h2 class="display-sub" style="margin:4px 0 0;">${editing ? escapeHtml(editing.name) : "Add product"}</h2>
              </div>
              <button type="button" id="adm-cancel-edit" class="btn btn-ghost btn-sm">&times; Close</button>
            </div>

            <form id="admin-product-form" class="form-stack" novalidate>
              <div class="form-row-2">
                <div class="field">
                  <label for="adm-p-name" class="field-label">Product Name *</label>
                  <input id="adm-p-name" type="text" class="input" required placeholder="e.g. RACEX 3&quot; Tri-Colour Projector" value="${escapeHtml(editing ? editing.name : "")}" />
                </div>
                <div class="field">
                  <label for="adm-p-cat-sel" class="field-label">Category</label>
                  <select id="adm-p-cat-sel" class="select">
                    <option value="">Uncategorized</option>
                    ${allCategories
                      .map((c) => `<option value="${escapeHtml(c)}" ${editing && editing.category === c ? "selected" : ""}>${escapeHtml(c)}</option>`)
                      .join("")}
                    <option value="__NEW__">+ Add new category...</option>
                  </select>
                  <input id="adm-p-cat-new" type="text" class="input" placeholder="New category name" style="margin-top:6px;" hidden />
                </div>
              </div>

              <div class="form-row-2">
                <div class="field">
                  <label for="adm-p-price" class="field-label">Price (₹) *</label>
                  <input id="adm-p-price" type="number" min="0" step="1" class="input" required placeholder="4999" value="${editing ? Math.round(editing.price / 100) : ""}" />
                </div>
                <div class="field">
                  <label for="adm-p-fitting" class="field-label">Fitting Charge (₹)</label>
                  <input id="adm-p-fitting" type="number" min="0" step="1" class="input" value="${editing ? Math.round(editing.fittingCharge / 100) : 0}" />
                </div>
              </div>

              <div class="form-row-2">
                <div class="field">
                  <label for="adm-p-status" class="field-label">Visibility Status</label>
                  <select id="adm-p-status" class="select">
                    <option value="PUBLISHED" ${!editing || editing.status === "PUBLISHED" ? "selected" : ""}>PUBLISHED (Live in Shop)</option>
                    <option value="DRAFT" ${editing && editing.status === "DRAFT" ? "selected" : ""}>DRAFT (Hidden)</option>
                    <option value="ARCHIVED" ${editing && editing.status === "ARCHIVED" ? "selected" : ""}>ARCHIVED</option>
                  </select>
                </div>
                <div class="field">
                  <label for="adm-p-featured" class="field-label">Featured on Home</label>
                  <select id="adm-p-featured" class="select">
                    <option value="false" ${!editing || !editing.featured ? "selected" : ""}>No — Standard</option>
                    <option value="true" ${editing && editing.featured ? "selected" : ""}>Yes — Featured ★</option>
                  </select>
                </div>
              </div>

              <div class="form-row-2">
                <div class="field">
                  <label for="adm-p-track" class="field-label">Inventory Mode</label>
                  <select id="adm-p-track" class="select">
                    <option value="true" ${!editing || editing.trackStock !== false ? "selected" : ""}>Track Stock Quantity</option>
                    <option value="false" ${editing && editing.trackStock === false ? "selected" : ""}>Made-to-Order (Unlimited)</option>
                  </select>
                </div>
                <div class="field">
                  <label for="adm-p-stock" class="field-label">Stock Count</label>
                  <div style="display:flex; gap:8px;">
                    <input id="adm-p-stock" type="number" min="0" step="1" class="input" value="${editing ? editing.stock : 5}" style="flex:1;" />
                    <select id="adm-p-stock-preset" class="select" aria-label="Stock preset" style="width:120px;">
                      <option value="">Preset...</option>
                      <option value="0">0 (Out)</option>
                      <option value="5">5</option>
                      <option value="10">10</option>
                      <option value="20">20</option>
                      <option value="50">50</option>
                    </select>
                  </div>
                </div>
              </div>

              <div class="field">
                <label for="adm-p-summary" class="field-label">Short Summary</label>
                <input id="adm-p-summary" type="text" class="input" maxlength="200" placeholder="One-line highlight shown on product cards" value="${escapeHtml(editing && editing.summary ? editing.summary : "")}" />
              </div>

              <div class="field">
                <label for="adm-p-desc" class="field-label">Full Description</label>
                <textarea id="adm-p-desc" class="textarea" rows="3" placeholder="Specs, warranty, vehicle compatibility...">${escapeHtml(editing && editing.description ? editing.description : "")}</textarea>
              </div>

              <div class="field">
                <label class="field-label">Product Photos (up to 8)</label>
                <div id="adm-p-img-previews" class="adm-img-thumbs"></div>
                <div class="form-row-2">
                  <div>
                    <label for="adm-p-img-pick" class="adm-toolbar-label" style="display:block; margin-bottom:4px;">Pick existing studio photo</label>
                    <select id="adm-p-img-pick" class="select">
                      <option value="">Choose a photo to add...</option>
                      ${existingImageOptions
                        .slice(0, 120)
                        .map((src) => {
                          const lbl = src.split("/").pop() || src;
                          return `<option value="${escapeHtml(src)}">${escapeHtml(lbl)}</option>`;
                        })
                        .join("")}
                      <option value="__CUSTOM__">+ Custom image path / URL...</option>
                    </select>
                    <div id="adm-p-img-custom-wrap" style="display:flex; gap:6px; margin-top:6px;" hidden>
                      <input id="adm-p-img-custom" type="text" class="input" maxlength="600" placeholder="assets/images/catalogue/photo.jpg" style="flex:1;" />
                      <button type="button" id="adm-p-img-custom-add" class="btn btn-outline btn-sm">Add</button>
                    </div>
                  </div>
                  <div>
                    <label for="adm-p-files" class="adm-toolbar-label" style="display:block; margin-bottom:4px;">Or upload new image file</label>
                    <input id="adm-p-files" type="file" accept="image/*" multiple class="input" style="padding:7px 10px;" />
                  </div>
                </div>
                <span class="field-hint">Picking an existing photo works immediately. Uploading new files needs image storage to be set up on the server.</span>
              </div>

              <div id="adm-p-status-msg" aria-live="polite"></div>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button type="submit" id="adm-p-submit" class="btn btn-primary">${editing ? "Save Changes" : "Create Product"}</button>
                <button type="button" id="adm-cancel-edit-2" class="btn btn-ghost">Cancel</button>
              </div>
            </form>

            <aside class="adm-preview-card" aria-label="Live storefront preview">
              <div class="adm-preview-media" id="adm-prev-media">
                <span class="adm-pcard-placeholder">NO PHOTO</span>
              </div>
              <div class="adm-preview-body">
                <span class="mono-label orange" id="adm-prev-cat">CATEGORY</span>
                <h3 class="adm-preview-title" id="adm-prev-title">Product name</h3>
                <p class="body-copy" id="adm-prev-sum" style="margin:0; font-size:12px;">Short summary preview...</p>
                <div class="adm-pcard-price-row" style="margin-top:6px;">
                  <span class="adm-pcard-price" id="adm-prev-price">₹0</span>
                  <span class="mono-label" id="adm-prev-stock">STOCK 5</span>
                </div>
              </div>
            </aside>
          </div>
        `
        : "";

      mount.innerHTML = `
        <div class="adm-shell">
          <div class="adm-toolbar">
            <div class="adm-toolbar-field">
              <label for="adm-pf-q" class="adm-toolbar-label">Search Products</label>
              <input id="adm-pf-q" type="search" class="input" placeholder="Name, SKU, category..." value="${escapeHtml(f.q)}" />
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-pf-cat" class="adm-toolbar-label">Category</label>
              <select id="adm-pf-cat" class="select">
                <option value="ALL" ${f.category === "ALL" ? "selected" : ""}>All Categories (${allCategories.length})</option>
                ${allCategories.map((c) => `<option value="${escapeHtml(c)}" ${f.category === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("")}
              </select>
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-pf-status" class="adm-toolbar-label">Status</label>
              <select id="adm-pf-status" class="select">
                <option value="ALL" ${f.status === "ALL" ? "selected" : ""}>All Statuses</option>
                <option value="PUBLISHED" ${f.status === "PUBLISHED" ? "selected" : ""}>Published</option>
                <option value="DRAFT" ${f.status === "DRAFT" ? "selected" : ""}>Draft</option>
                <option value="ARCHIVED" ${f.status === "ARCHIVED" ? "selected" : ""}>Archived</option>
              </select>
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-pf-stock" class="adm-toolbar-label">Stock</label>
              <select id="adm-pf-stock" class="select">
                <option value="all" ${f.stock === "all" ? "selected" : ""}>All Stock</option>
                <option value="low" ${f.stock === "low" ? "selected" : ""}>Low Stock (&le; 5)</option>
                <option value="out" ${f.stock === "out" ? "selected" : ""}>Out of Stock</option>
                <option value="__CUSTOM__" ${f.stock.startsWith("max:") ? "selected" : ""}>Custom max (${f.stock.startsWith("max:") ? "&le; " + escapeHtml(f.stock.slice(4)) : "N"})...</option>
              </select>
              <input id="adm-pf-stock-custom" type="number" min="0" max="100000" step="1" class="input" placeholder="Max stock (e.g. 12)" value="${f.stock.startsWith("max:") ? escapeHtml(f.stock.slice(4)) : ""}" style="margin-top:6px;" ${f.stock.startsWith("max:") ? "" : "hidden"} />
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-pf-sort" class="adm-toolbar-label">Sort By</label>
              <select id="adm-pf-sort" class="select">
                <option value="newest" ${f.sort === "newest" ? "selected" : ""}>Newest / Featured</option>
                <option value="name" ${f.sort === "name" ? "selected" : ""}>Name (A–Z)</option>
                <option value="price_asc" ${f.sort === "price_asc" ? "selected" : ""}>Price (Low to High)</option>
                <option value="price_desc" ${f.sort === "price_desc" ? "selected" : ""}>Price (High to Low)</option>
                <option value="stock_asc" ${f.sort === "stock_asc" ? "selected" : ""}>Stock (Low to High)</option>
              </select>
            </div>
          </div>

          <div class="adm-meta-row">
            <span class="mono-label orange">SHOWING ${list.length} OF ${allProducts.length} PRODUCTS</span>
            <div class="adm-toolbar-actions">
              ${f.q || f.category !== "ALL" || f.status !== "ALL" || f.stock !== "all"
                ? `<button type="button" id="adm-pf-reset" class="btn btn-ghost btn-sm">Reset Filters</button>`
                : ""}
              <button type="button" id="adm-open-add-prod" class="btn btn-primary btn-sm">+ Add Product</button>
            </div>
          </div>

          ${editorHtml}

          ${list.length === 0
            ? `<div class="order-card"><p class="body-copy" style="margin:0;">No products match these filters.</p></div>`
            : `<div class="adm-product-grid">
                ${list
                  .map((p) => {
                    const thumb = p.images && p.images[0] ? STORE.resolveProductImage(p.images[0]) || p.images[0] : "";
                    const stockCls = !p.trackStock ? "" : p.stock === 0 ? "is-out" : p.stock <= 5 ? "is-low" : "";
                    return `
                  <article class="adm-pcard">
                    <div class="adm-pcard-media">
                      ${thumb
                        ? `<img src="${escapeHtml(thumb)}" alt="${escapeHtml(p.name)}" loading="lazy" />`
                        : `<div class="adm-pcard-placeholder">NO PHOTO</div>`}
                      <span class="adm-pcard-badge">${escapeHtml(p.category || "Item")}</span>
                      <button type="button" class="adm-pcard-star ${p.featured ? "is-featured" : ""}" data-id="${escapeHtml(p.id)}" data-featured="${p.featured ? "1" : "0"}" title="${p.featured ? "Remove from featured" : "Feature on home"}">${p.featured ? "★" : "☆"}</button>
                    </div>
                    <div class="adm-pcard-body">
                      <h3 class="adm-pcard-title">${escapeHtml(p.name)}</h3>
                      <div class="adm-pcard-price-row">
                        <span class="adm-pcard-price">${STORE.formatINR(p.price)}</span>
                        <span class="mono-label" style="font-size:10px;">${p.fittingCharge > 0 ? "+" + STORE.formatINR(p.fittingCharge) + " fit" : "Fit incl."}</span>
                      </div>
                      <div class="adm-pcard-controls">
                        <select class="select adm-quick-status" data-id="${escapeHtml(p.id)}" aria-label="Status for ${escapeHtml(p.name)}">
                          <option value="PUBLISHED" ${p.status === "PUBLISHED" ? "selected" : ""}>PUBLISHED</option>
                          <option value="DRAFT" ${p.status === "DRAFT" ? "selected" : ""}>DRAFT</option>
                          <option value="ARCHIVED" ${p.status === "ARCHIVED" ? "selected" : ""}>ARCHIVED</option>
                        </select>
                        ${p.trackStock === false
                          ? `<span class="mono-label" style="font-size:10px; opacity:0.75;">SERVICE</span>`
                          : `<div class="adm-stock-pill ${stockCls}">
                              <button type="button" class="adm-stock-step" data-id="${escapeHtml(p.id)}" data-stock="${p.stock}" data-delta="-1" aria-label="Decrease stock">&minus;</button>
                              <span id="adm-stk-${escapeHtml(p.id)}">${p.stock}</span>
                              <button type="button" class="adm-stock-step" data-id="${escapeHtml(p.id)}" data-stock="${p.stock}" data-delta="1" aria-label="Increase stock">+</button>
                            </div>`}
                      </div>
                      <div class="adm-pcard-actions">
                        <button type="button" class="btn btn-outline btn-sm adm-edit-prod" data-id="${escapeHtml(p.id)}">Edit</button>
                        <button type="button" class="btn btn-ghost btn-sm adm-del-prod" data-id="${escapeHtml(p.id)}" data-name="${escapeHtml(p.name)}">Delete</button>
                      </div>
                    </div>
                  </article>`;
                  })
                  .join("")}
              </div>`}
        </div>
      `;

      // Filter toolbar bindings
      let searchTimer = null;
      document.getElementById("adm-pf-q").addEventListener("input", (e) => {
        f.q = e.target.value;
        window.clearTimeout(searchTimer);
        searchTimer = window.setTimeout(() => loadAdminProducts(mount), 180);
      });
      document.getElementById("adm-pf-cat").addEventListener("change", (e) => {
        f.category = e.target.value;
        loadAdminProducts(mount);
      });
      document.getElementById("adm-pf-status").addEventListener("change", (e) => {
        f.status = e.target.value;
        loadAdminProducts(mount);
      });
      const pfStockSel = document.getElementById("adm-pf-stock");
      const pfStockCustom = document.getElementById("adm-pf-stock-custom");
      pfStockSel.addEventListener("change", (e) => {
        if (e.target.value === "__CUSTOM__") {
          pfStockCustom.hidden = false;
          pfStockCustom.focus();
          return;
        }
        pfStockCustom.hidden = true;
        f.stock = e.target.value;
        loadAdminProducts(mount);
      });
      pfStockCustom.addEventListener("change", () => {
        const n = parseInt(pfStockCustom.value, 10);
        if (!Number.isInteger(n) || n < 0 || n > 100000) {
          showCartToast("Enter a whole number between 0 and 100000", true);
          return;
        }
        f.stock = "max:" + n;
        loadAdminProducts(mount);
      });
      document.getElementById("adm-pf-sort").addEventListener("change", (e) => {
        f.sort = e.target.value;
        loadAdminProducts(mount);
      });
      const resetBtn = document.getElementById("adm-pf-reset");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          adminUiState.productFilter = { q: "", category: "ALL", status: "ALL", stock: "all", sort: "newest" };
          loadAdminProducts(mount);
        });
      }
      document.getElementById("adm-open-add-prod").addEventListener("click", () => {
        adminUiState.editingProductId = null;
        adminUiState.showProductForm = true;
        loadAdminProducts(mount);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      // Card inline controls (instant API update!)
      mount.querySelectorAll(".adm-quick-status").forEach((sel) => {
        sel.addEventListener("change", async () => {
          const id = sel.getAttribute("data-id");
          sel.disabled = true;
          try {
            await API.admin.products.update(id, { status: sel.value });
            STORE.loadProducts(true).catch(() => {});
            showCartToast("Status updated to " + sel.value);
          } catch (err) {
            showCartToast((err && err.message) || "Status update failed", true);
          } finally {
            sel.disabled = false;
          }
        });
      });

      mount.querySelectorAll(".adm-pcard-star").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.getAttribute("data-id");
          const nextFeat = btn.getAttribute("data-featured") !== "1";
          btn.disabled = true;
          try {
            await API.admin.products.update(id, { featured: nextFeat });
            btn.setAttribute("data-featured", nextFeat ? "1" : "0");
            btn.classList.toggle("is-featured", nextFeat);
            btn.textContent = nextFeat ? "★" : "☆";
            STORE.loadProducts(true).catch(() => {});
            showCartToast(nextFeat ? "Marked as featured" : "Removed from featured");
          } catch (err) {
            showCartToast((err && err.message) || "Update failed", true);
          } finally {
            btn.disabled = false;
          }
        });
      });

      mount.querySelectorAll(".adm-stock-step").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.getAttribute("data-id");
          const cur = Number(btn.getAttribute("data-stock") || 0);
          const delta = Number(btn.getAttribute("data-delta") || 0);
          const next = Math.max(0, cur + delta);
          if (next === cur) return;
          try {
            await API.admin.products.update(id, { stock: next });
            mount.querySelectorAll(`.adm-stock-step[data-id="${id}"]`).forEach((b) => b.setAttribute("data-stock", String(next)));
            const span = document.getElementById("adm-stk-" + id);
            if (span) span.textContent = String(next);
            const pill = btn.closest(".adm-stock-pill");
            if (pill) {
              pill.classList.toggle("is-out", next === 0);
              pill.classList.toggle("is-low", next > 0 && next <= 5);
            }
            STORE.loadProducts(true).catch(() => {});
          } catch (err) {
            showCartToast((err && err.message) || "Stock update failed", true);
          }
        });
      });

      mount.querySelectorAll(".adm-edit-prod").forEach((btn) => {
        btn.addEventListener("click", () => {
          adminUiState.editingProductId = btn.getAttribute("data-id");
          adminUiState.showProductForm = true;
          loadAdminProducts(mount);
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      mount.querySelectorAll(".adm-del-prod").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.getAttribute("data-id");
          const name = btn.getAttribute("data-name");
          if (!window.confirm('Delete product "' + name + '"?')) return;
          try {
            await API.admin.products.remove(id);
            await STORE.loadProducts(true).catch(() => {});
            showCartToast("Product deleted");
            loadAdminProducts(mount);
          } catch (err) {
            showCartToast((err && err.message) || "Delete failed", true);
          }
        });
      });

      // Editor form bindings + live storefront card preview
      if (formOpen) {
        const closeEditor = () => {
          adminUiState.editingProductId = null;
          adminUiState.showProductForm = false;
          loadAdminProducts(mount);
        };
        document.getElementById("adm-cancel-edit").addEventListener("click", closeEditor);
        document.getElementById("adm-cancel-edit-2").addEventListener("click", closeEditor);

        const catSel = document.getElementById("adm-p-cat-sel");
        const catNew = document.getElementById("adm-p-cat-new");
        const stockInput = document.getElementById("adm-p-stock");
        const stockPreset = document.getElementById("adm-p-stock-preset");
        const imgPreviewsEl = document.getElementById("adm-p-img-previews");
        const imgPick = document.getElementById("adm-p-img-pick");
        const prevMedia = document.getElementById("adm-prev-media");
        const prevCat = document.getElementById("adm-prev-cat");
        const prevTitle = document.getElementById("adm-prev-title");
        const prevSum = document.getElementById("adm-prev-sum");
        const prevPrice = document.getElementById("adm-prev-price");
        const prevStock = document.getElementById("adm-prev-stock");

        function updateLivePreview() {
          const nm = document.getElementById("adm-p-name").value.trim() || "Product name";
          const sm = document.getElementById("adm-p-summary").value.trim() || "Short summary preview...";
          const pr = Number(document.getElementById("adm-p-price").value || 0);
          const ct = catSel.value === "__NEW__" ? catNew.value.trim() || "NEW CATEGORY" : catSel.value || "UNCATEGORIZED";
          const trackOn = document.getElementById("adm-p-track").value === "true";
          const st = Number(stockInput.value || 0);
          prevTitle.textContent = nm;
          prevSum.textContent = sm;
          prevPrice.textContent = STORE.formatINR(Math.round(pr * 100));
          prevCat.textContent = ct.toUpperCase();
          prevStock.textContent = trackOn ? "STOCK " + st : "MADE TO ORDER";
          if (attachedImages[0]) {
            prevMedia.innerHTML = `<img src="${escapeHtml(STORE.resolveProductImage(attachedImages[0]) || attachedImages[0])}" alt="Preview" />`;
          } else {
            prevMedia.innerHTML = `<span class="adm-pcard-placeholder">NO PHOTO</span>`;
          }
        }

        function renderImgPreviews() {
          imgPreviewsEl.innerHTML = attachedImages
            .map(
              (src, idx) => `
            <div class="adm-img-thumb">
              <img src="${escapeHtml(STORE.resolveProductImage(src) || src)}" alt="Product image ${idx + 1}" />
              <button type="button" class="adm-img-rm" data-idx="${idx}" aria-label="Remove image">&times;</button>
            </div>`
            )
            .join("");
          imgPreviewsEl.querySelectorAll(".adm-img-rm").forEach((b) => {
            b.addEventListener("click", () => {
              attachedImages.splice(Number(b.getAttribute("data-idx")), 1);
              renderImgPreviews();
              updateLivePreview();
            });
          });
          updateLivePreview();
        }

        catSel.addEventListener("change", () => {
          catNew.hidden = catSel.value !== "__NEW__";
          if (!catNew.hidden) catNew.focus();
          updateLivePreview();
        });
        stockPreset.addEventListener("change", () => {
          if (stockPreset.value !== "") {
            stockInput.value = stockPreset.value;
            stockPreset.value = "";
            updateLivePreview();
          }
        });
        const imgCustomWrap = document.getElementById("adm-p-img-custom-wrap");
        const imgCustomInput = document.getElementById("adm-p-img-custom");
        const imgCustomAdd = document.getElementById("adm-p-img-custom-add");
        imgPick.addEventListener("change", () => {
          const val = imgPick.value;
          if (val === "__CUSTOM__") {
            imgCustomWrap.hidden = false;
            imgCustomInput.focus();
            return;
          }
          imgCustomWrap.hidden = true;
          if (val && attachedImages.length < 8 && !attachedImages.includes(val)) {
            attachedImages.push(val);
            renderImgPreviews();
          }
          imgPick.value = "";
        });
        imgCustomAdd.addEventListener("click", () => {
          const val = imgCustomInput.value.trim();
          const isLocal = /^\/?(assets|products|services)\/[a-zA-Z0-9._\-\/]+$/.test(val) && !val.includes("..");
          let isUrl = false;
          try {
            const parsed = new URL(val);
            isUrl = parsed.protocol === "https:" || parsed.protocol === "http:";
          } catch (_) {}
          if (!isLocal && !isUrl) {
            showCartToast("Enter a valid asset path (assets/...) or http(s) URL", true);
            return;
          }
          if (attachedImages.length >= 8) {
            showCartToast("Maximum 8 images per product", true);
            return;
          }
          if (!attachedImages.includes(val)) {
            attachedImages.push(val);
            renderImgPreviews();
          }
          imgCustomInput.value = "";
          imgCustomWrap.hidden = true;
          imgPick.value = "";
        });
        ["adm-p-name", "adm-p-summary", "adm-p-price", "adm-p-stock", "adm-p-track", "adm-p-cat-new"].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.addEventListener("input", updateLivePreview);
          if (el) el.addEventListener("change", updateLivePreview);
        });
        renderImgPreviews();

        document.getElementById("admin-product-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          const msgBox = document.getElementById("adm-p-status-msg");
          const submitBtn = document.getElementById("adm-p-submit");
          const filesInput = document.getElementById("adm-p-files");

          submitBtn.disabled = true;
          msgBox.innerHTML = `<div class="inline-banner is-orange">SAVING PRODUCT...</div>`;

          try {
            let categoryVal = catSel.value === "__NEW__" ? catNew.value.trim() : catSel.value;
            if (catSel.value === "__NEW__" && categoryVal) {
              await API.admin.categories.create({ name: categoryVal, sortOrder: 0 }).catch(() => {});
            }

            let uploadedUrls = [...attachedImages];
            if (filesInput.files && filesInput.files.length > 0) {
              const upRes = await API.admin.uploads.upload(filesInput.files, "products");
              const newUrls = (upRes.images || []).map((img) => img.url).filter(Boolean);
              uploadedUrls = [...uploadedUrls, ...newUrls].slice(0, 8);
            }

            const payload = {
              name: document.getElementById("adm-p-name").value.trim(),
              price: Math.round(Number(document.getElementById("adm-p-price").value || 0) * 100),
              fittingCharge: Math.round(Number(document.getElementById("adm-p-fitting").value || 0) * 100),
              stock: parseInt(stockInput.value || "0", 10),
              trackStock: document.getElementById("adm-p-track").value === "true",
              featured: document.getElementById("adm-p-featured").value === "true",
              status: document.getElementById("adm-p-status").value,
              images: uploadedUrls,
              category: categoryVal || null,
              summary: document.getElementById("adm-p-summary").value.trim() || null,
              description: document.getElementById("adm-p-desc").value.trim() || null
            };

            if (editing) {
              await API.admin.products.update(editing.id, payload);
              showCartToast("Product updated");
            } else {
              await API.admin.products.create(payload);
              showCartToast("Product created");
            }
            adminUiState.editingProductId = null;
            adminUiState.showProductForm = false;
            await STORE.loadProducts(true).catch(() => {});
            loadAdminProducts(mount);
          } catch (err) {
            msgBox.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Save failed.")}</div>`;
            submitBtn.disabled = false;
          }
        });
      }
    } catch (err) {
      mount.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Could not load products.")}</div>`;
    }
  }

  async function loadAdminOrders(mount) {
    const statuses = ["NEW", "CONFIRMED", "READY", "COMPLETED", "CANCELLED"];
    const f = adminUiState.orderFilter;
    try {
      const params = { page: 1, perPage: 100, sort: f.sort };
      if (f.status !== "ALL") params.status = f.status;
      if (f.q.trim()) params.q = f.q.trim();
      const res = await API.admin.orders.list(params);
      if (currentRoute !== "admin" || adminUiState.tab !== "orders") return;
      const orders = res.orders || [];
      mount.innerHTML = `
        <div class="adm-shell">
          <form id="adm-ord-filter-form" class="adm-toolbar">
            <div class="adm-toolbar-field">
              <label for="adm-of-q" class="adm-toolbar-label">Search Orders</label>
              <input id="adm-of-q" type="search" class="input" placeholder="Code, name or phone..." value="${escapeHtml(f.q)}" />
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-of-status" class="adm-toolbar-label">Status Filter</label>
              <select id="adm-of-status" class="select">
                <option value="ALL" ${f.status === "ALL" ? "selected" : ""}>All Statuses</option>
                ${statuses.map((st) => `<option value="${st}" ${f.status === st ? "selected" : ""}>${st}</option>`).join("")}
              </select>
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-of-sort" class="adm-toolbar-label">Sort By</label>
              <select id="adm-of-sort" class="select">
                <option value="newest" ${f.sort === "newest" ? "selected" : ""}>Newest First</option>
                <option value="oldest" ${f.sort === "oldest" ? "selected" : ""}>Oldest First</option>
                <option value="value_desc" ${f.sort === "value_desc" ? "selected" : ""}>Highest Value</option>
              </select>
            </div>
            <div class="adm-toolbar-actions">
              <button type="submit" class="btn btn-outline btn-sm">Apply</button>
            </div>
          </form>

          <div class="order-card">
            <span class="mono-label orange">BOOKING QUEUE (${orders.length})</span>
            ${orders.length === 0
            ? `<p class="body-copy" style="margin-top: 12px;">No bookings match these filters.</p>`
            : `<div class="hairline-list" style="margin-top: 12px;">
                     ${orders
              .map(
                (o) => `
                       <div style="padding: 16px 0; border-bottom:1px solid var(--hairline); display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
                         <div>
                           <span class="mono-label orange">${escapeHtml(o.code)} · ${new Date(o.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })}</span>
                           <p style="margin:4px 0; color:var(--white);">${escapeHtml(o.name)} (${escapeHtml(o.phone)})${o.vehicle ? " · " + escapeHtml(o.vehicle) : ""}</p>
                           <span class="mono-label">${o.items.length} item(s) · Total ${STORE.formatINR(o.total)}</span>
                           ${o.notes ? `<p class="body-copy" style="margin:6px 0 0; font-size:12px;">${escapeHtml(o.notes)}</p>` : ""}
                         </div>
                         <div style="display:flex; gap:8px; align-items:center;">
                           <select class="select adm-order-status" data-id="${escapeHtml(o.id)}" style="min-width: 150px;">
                             ${statuses.map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
                           </select>
                           <a href="#/order/${escapeHtml(o.code)}" class="btn btn-ghost btn-sm">View</a>
                         </div>
                       </div>`
              )
              .join("")}
                   </div>`}
          </div>
        </div>
      `;

      document.getElementById("adm-ord-filter-form").addEventListener("submit", (e) => {
        e.preventDefault();
        f.q = document.getElementById("adm-of-q").value;
        loadAdminOrders(mount);
      });
      document.getElementById("adm-of-status").addEventListener("change", (e) => {
        f.status = e.target.value;
        loadAdminOrders(mount);
      });
      document.getElementById("adm-of-sort").addEventListener("change", (e) => {
        f.sort = e.target.value;
        loadAdminOrders(mount);
      });
      mount.querySelectorAll(".adm-order-status").forEach((sel) => {
        sel.addEventListener("change", async () => {
          const id = sel.getAttribute("data-id");
          sel.disabled = true;
          try {
            await API.admin.orders.updateStatus(id, sel.value);
            showCartToast("Booking status updated to " + sel.value);
          } catch (err) {
            showCartToast((err && err.message) || "Status update failed", true);
          } finally {
            sel.disabled = false;
          }
        });
      });
    } catch (err) {
      mount.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Could not load orders.")}</div>`;
    }
  }

  async function loadAdminEnquiries(mount) {
    const statuses = ["NEW", "CONTACTED", "QUOTED", "WON", "LOST"];
    const f = adminUiState.enquiryFilter;
    try {
      const params = { take: 100 };
      if (f.status !== "ALL") params.status = f.status;
      const res = await API.admin.enquiries.list(params);
      if (currentRoute !== "admin" || adminUiState.tab !== "enquiries") return;
      const allEnq = res.enquiries || [];
      const services = Array.from(new Set(allEnq.map((e) => e.service).filter(Boolean))).sort();
      const q = f.q.trim().toLowerCase();
      const enquiries = allEnq.filter((e) => {
        if (f.service !== "ALL" && e.service !== f.service) return false;
        if (q) {
          const hay = `${e.name || ""} ${e.phone || ""} ${e.vehicle || ""} ${e.requirement || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      mount.innerHTML = `
        <div class="adm-shell">
          <div class="adm-toolbar">
            <div class="adm-toolbar-field">
              <label for="adm-ef-q" class="adm-toolbar-label">Search Enquiries</label>
              <input id="adm-ef-q" type="search" class="input" placeholder="Name, phone, vehicle..." value="${escapeHtml(f.q)}" />
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-ef-status" class="adm-toolbar-label">Status</label>
              <select id="adm-ef-status" class="select">
                <option value="ALL" ${f.status === "ALL" ? "selected" : ""}>All Statuses</option>
                ${statuses.map((st) => `<option value="${st}" ${f.status === st ? "selected" : ""}>${st}</option>`).join("")}
              </select>
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-ef-service" class="adm-toolbar-label">Service</label>
              <select id="adm-ef-service" class="select">
                <option value="ALL" ${f.service === "ALL" ? "selected" : ""}>All Services</option>
                ${services.map((s) => `<option value="${escapeHtml(s)}" ${f.service === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="order-card">
            <span class="mono-label orange">SERVICE ENQUIRIES (${enquiries.length})</span>
            ${enquiries.length === 0
            ? `<p class="body-copy" style="margin-top: 12px;">No enquiries match these filters.</p>`
            : `<div class="hairline-list" style="margin-top: 12px;">
                     ${enquiries
              .map(
                (enq) => `
                       <div style="padding: 16px 0; border-bottom:1px solid var(--hairline); display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
                         <div style="max-width: 600px;">
                           <span class="mono-label orange">${escapeHtml(enq.service)} · ${new Date(enq.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })}</span>
                           <p style="margin:4px 0; color:var(--white);">${escapeHtml(enq.name)} (${escapeHtml(enq.phone)})${enq.vehicle ? " · " + escapeHtml(enq.vehicle) : ""}</p>
                           ${enq.requirement ? `<p class="body-copy" style="margin:4px 0 0; font-size:13px;">${escapeHtml(enq.requirement)}</p>` : ""}
                         </div>
                         <div style="display:flex; gap:8px; align-items:center;">
                           <select class="select adm-enq-status" data-id="${escapeHtml(enq.id)}" style="min-width: 150px;">
                             ${statuses.map((st) => `<option value="${st}" ${enq.status === st ? "selected" : ""}>${st}</option>`).join("")}
                           </select>
                         </div>
                       </div>`
              )
              .join("")}
                   </div>`}
          </div>
        </div>
      `;

      let timer = null;
      document.getElementById("adm-ef-q").addEventListener("input", (e) => {
        f.q = e.target.value;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => loadAdminEnquiries(mount), 180);
      });
      document.getElementById("adm-ef-status").addEventListener("change", (e) => {
        f.status = e.target.value;
        loadAdminEnquiries(mount);
      });
      document.getElementById("adm-ef-service").addEventListener("change", (e) => {
        f.service = e.target.value;
        loadAdminEnquiries(mount);
      });
      mount.querySelectorAll(".adm-enq-status").forEach((sel) => {
        sel.addEventListener("change", async () => {
          const id = sel.getAttribute("data-id");
          sel.disabled = true;
          try {
            await API.admin.enquiries.update(id, { status: sel.value });
            showCartToast("Enquiry updated to " + sel.value);
          } catch (err) {
            showCartToast((err && err.message) || "Enquiry update failed", true);
          } finally {
            sel.disabled = false;
          }
        });
      });
    } catch (err) {
      mount.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Could not load enquiries.")}</div>`;
    }
  }

  async function loadAdminCategories(mount) {
    try {
      const [res, prodRes] = await Promise.all([
        API.admin.categories.list(),
        API.admin.products.list({ page: 1, perPage: 400 }).catch(() => ({ products: [] }))
      ]);
      if (currentRoute !== "admin" || adminUiState.tab !== "categories") return;
      const categories = res.categories || [];
      const counts = {};
      (prodRes.products || []).forEach((p) => {
        if (p.category) counts[p.category] = (counts[p.category] || 0) + 1;
      });
      mount.innerHTML = `
        <div class="adm-shell">
          <div class="order-card">
            <span class="mono-label orange">ADD CATEGORY</span>
            <form id="adm-cat-form" style="display:flex; flex-wrap:wrap; gap:10px; margin-top:12px; align-items:flex-end;">
              <div class="adm-toolbar-field" style="flex:1; min-width:220px;">
                <label for="adm-cat-name" class="adm-toolbar-label">Category Name</label>
                <input id="adm-cat-name" class="input" type="text" required minlength="2" maxlength="60" placeholder="e.g. LED Projectors" />
              </div>
              <div class="adm-toolbar-field" style="width:160px;">
                <label for="adm-cat-order" class="adm-toolbar-label">Sort Position</label>
                <select id="adm-cat-order" class="select">
                  ${Array.from({ length: 21 }, (_, i) => `<option value="${i}">${i}</option>`).join("")}
                  <option value="__CUSTOM__">Custom (0–999)...</option>
                </select>
                <input id="adm-cat-order-custom" type="number" min="0" max="999" step="1" class="input" placeholder="0–999" style="margin-top:6px;" hidden />
              </div>
              <button type="submit" class="btn btn-primary btn-sm" style="height:40px;">+ Add Category</button>
            </form>
          </div>
          <div class="order-card">
            <span class="mono-label orange">CATEGORIES (${categories.length})</span>
            ${categories.length === 0
            ? `<p class="body-copy" style="margin-top:12px;">No categories yet.</p>`
            : `<div class="hairline-list" style="margin-top:12px;">
                ${categories
                  .map(
                    (c) => `
                  <div style="padding:12px 0; border-bottom:1px solid var(--hairline); display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <div>
                      <strong style="color:var(--white);">${escapeHtml(c.name)}</strong>
                      <span class="mono-label gold" style="margin-left:10px;">${counts[c.name] || 0} PRODUCTS</span>
                    </div>
                    <div style="display:flex; gap:8px; align-items:center;">
                      <select class="select adm-cat-sort" data-id="${escapeHtml(c.id)}" aria-label="Sort order for ${escapeHtml(c.name)}" style="width:120px; height:34px;">
                        ${Number(c.sortOrder || 0) > 20 ? `<option value="${Number(c.sortOrder)}" selected>Order ${Number(c.sortOrder)}</option>` : ""}
                        ${Array.from({ length: 21 }, (_, i) => `<option value="${i}" ${Number(c.sortOrder || 0) === i ? "selected" : ""}>Order ${i}</option>`).join("")}
                        <option value="__CUSTOM__">Custom...</option>
                      </select>
                      <button type="button" class="btn btn-outline btn-sm adm-cat-del" data-id="${escapeHtml(c.id)}" data-name="${escapeHtml(c.name)}">Delete</button>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>`}
          </div>
        </div>
      `;

      const catOrderSel = document.getElementById("adm-cat-order");
      const catOrderCustom = document.getElementById("adm-cat-order-custom");
      catOrderSel.addEventListener("change", () => {
        const isCustom = catOrderSel.value === "__CUSTOM__";
        catOrderCustom.hidden = !isCustom;
        catOrderCustom.required = isCustom;
        if (isCustom) catOrderCustom.focus();
      });

      document.getElementById("adm-cat-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("adm-cat-name").value.trim();
        let sortOrder = 0;
        if (catOrderSel.value === "__CUSTOM__") {
          const parsed = Number(catOrderCustom.value);
          if (!Number.isInteger(parsed) || parsed < 0 || parsed > 999) {
            showCartToast("Sort order must be a whole number (0–999)", true);
            catOrderCustom.focus();
            return;
          }
          sortOrder = parsed;
        } else {
          sortOrder = Number(catOrderSel.value) || 0;
        }
        try {
          await API.admin.categories.create({ name, sortOrder });
          showCartToast("Category added");
          loadAdminCategories(mount);
        } catch (err) {
          showCartToast((err && err.message) || "Could not create category", true);
        }
      });

      mount.querySelectorAll(".adm-cat-sort").forEach((sel) => {
        sel.addEventListener("change", async () => {
          const id = sel.getAttribute("data-id");
          let nextOrder;
          if (sel.value === "__CUSTOM__") {
            const raw = window.prompt("Enter sort order (whole number 0–999):");
            if (raw === null) {
              loadAdminCategories(mount);
              return;
            }
            const parsed = Number(raw.trim());
            if (!Number.isInteger(parsed) || parsed < 0 || parsed > 999) {
              showCartToast("Sort order must be a whole number (0–999)", true);
              loadAdminCategories(mount);
              return;
            }
            nextOrder = parsed;
          } else {
            nextOrder = Number(sel.value);
          }
          try {
            await API.admin.categories.update(id, { sortOrder: nextOrder });
            showCartToast("Sort order updated to " + nextOrder);
            if (nextOrder > 20) loadAdminCategories(mount);
          } catch (err) {
            showCartToast((err && err.message) || "Could not update order", true);
          }
        });
      });

      mount.querySelectorAll(".adm-cat-del").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.getAttribute("data-id");
          const nm = btn.getAttribute("data-name");
          if (!window.confirm(`Delete category "${nm}"?`)) return;
          btn.disabled = true;
          try {
            await API.admin.categories.remove(id);
            showCartToast("Category deleted");
            loadAdminCategories(mount);
          } catch (err) {
            showCartToast((err && err.message) || "Could not delete category", true);
            btn.disabled = false;
          }
        });
      });
    } catch (err) {
      mount.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Could not load categories.")}</div>`;
    }
  }

  async function loadAdminCustomers(mount) {
    const f = adminUiState.customerFilter;
    try {
      const params = { page: 1, perPage: 100 };
      if (f.q.trim()) params.q = f.q.trim();
      const res = await API.admin.customers.list(params);
      if (currentRoute !== "admin" || adminUiState.tab !== "customers") return;
      let customers = res.customers || [];
      if (f.type === "ACCOUNT") customers = customers.filter((c) => c.hasAccount);
      else if (f.type === "GUEST") customers = customers.filter((c) => !c.hasAccount);
      if (f.sort === "orders") customers = [...customers].sort((a, b) => (b.orderCount || 0) - (a.orderCount || 0));
      else if (f.sort === "spend") customers = [...customers].sort((a, b) => (b.lifetimeValue || 0) - (a.lifetimeValue || 0));

      mount.innerHTML = `
        <div class="adm-shell">
          <form id="adm-cust-search" class="adm-toolbar">
            <div class="adm-toolbar-field">
              <label for="adm-cust-q" class="adm-toolbar-label">Search Users</label>
              <input id="adm-cust-q" class="input" type="search" placeholder="Name, email or phone..." value="${escapeHtml(f.q)}" />
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-cust-type" class="adm-toolbar-label">User Type</label>
              <select id="adm-cust-type" class="select">
                <option value="ALL" ${f.type === "ALL" ? "selected" : ""}>All Users</option>
                <option value="ACCOUNT" ${f.type === "ACCOUNT" ? "selected" : ""}>Registered Accounts</option>
                <option value="GUEST" ${f.type === "GUEST" ? "selected" : ""}>Walk-in Guests</option>
              </select>
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-cust-sort" class="adm-toolbar-label">Sort By</label>
              <select id="adm-cust-sort" class="select">
                <option value="recent" ${f.sort === "recent" ? "selected" : ""}>Most Recent</option>
                <option value="orders" ${f.sort === "orders" ? "selected" : ""}>Most Orders</option>
                <option value="spend" ${f.sort === "spend" ? "selected" : ""}>Highest Spend</option>
              </select>
            </div>
            <div class="adm-toolbar-actions">
              <button type="submit" class="btn btn-outline btn-sm">Search</button>
            </div>
          </form>

          <div class="order-card">
            <span class="mono-label orange">USERS &amp; CUSTOMERS (${customers.length})</span>
            ${customers.length === 0
            ? `<p class="body-copy" style="margin-top:12px;">No users or customers found.</p>`
            : `<div class="hairline-list" style="margin-top:12px;">
                ${customers
                  .map(
                    (c) => `
                  <div style="padding:14px 0; border-bottom:1px solid var(--hairline); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                    <div>
                      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                        <strong style="color:var(--white);">${escapeHtml(c.name)}</strong>
                        <span class="gloss-pill" style="min-width:auto; padding:2px 8px; font-size:10px;">${c.hasAccount ? "ACCOUNT" : "GUEST"}</span>
                        ${!c.isActive ? `<span class="mono-label" style="color:var(--racex-red-bright);">INACTIVE</span>` : ""}
                      </div>
                      <p class="body-copy" style="margin:4px 0 0; font-size:13px;">
                        ${c.email ? escapeHtml(c.email) : "No email"}${c.phone ? " · " + escapeHtml(c.phone) : ""}
                      </p>
                    </div>
                    <div style="text-align:right;">
                      <span class="mono-label gold">${Number(c.orderCount || 0)} ORDERS · ${STORE.formatINR(c.lifetimeValue || 0)}</span>
                      <p class="mono-label" style="margin:4px 0 0; opacity:0.7;">${Number(c.enquiryCount || 0)} ENQUIRIES</p>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>`}
          </div>
        </div>
      `;

      document.getElementById("adm-cust-search").addEventListener("submit", (e) => {
        e.preventDefault();
        f.q = document.getElementById("adm-cust-q").value;
        loadAdminCustomers(mount);
      });
      document.getElementById("adm-cust-type").addEventListener("change", (e) => {
        f.type = e.target.value;
        loadAdminCustomers(mount);
      });
      document.getElementById("adm-cust-sort").addEventListener("change", (e) => {
        f.sort = e.target.value;
        loadAdminCustomers(mount);
      });
    } catch (err) {
      mount.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Could not load users.")}</div>`;
    }
  }

  async function loadAdminCoupons(mount) {
    const f = adminUiState.couponFilter;
    try {
      const res = await API.admin.coupons.list({ take: 100 });
      if (currentRoute !== "admin" || adminUiState.tab !== "coupons") return;
      const allCoupons = res.coupons || [];
      const coupons = allCoupons.filter((cp) => {
        if (f.status === "ACTIVE") return cp.active;
        if (f.status === "DISABLED") return !cp.active;
        return true;
      });
      mount.innerHTML = `
        <div class="adm-shell">
          <div class="order-card">
            <span class="mono-label orange">CREATE COUPON</span>
            <form id="adm-cpn-form" class="adm-toolbar" style="margin-top:12px; padding:0; background:none; border:none;">
              <div class="adm-toolbar-field">
                <label for="adm-cpn-code" class="adm-toolbar-label">Code</label>
                <input id="adm-cpn-code" class="input" type="text" required minlength="3" maxlength="24" placeholder="ROYAL10" />
              </div>
              <div class="adm-toolbar-field">
                <label for="adm-cpn-type" class="adm-toolbar-label">Discount Type</label>
                <select id="adm-cpn-type" class="select">
                  <option value="PERCENT">Percent (%)</option>
                  <option value="FLAT">Flat (₹)</option>
                </select>
              </div>
              <div class="adm-toolbar-field">
                <label for="adm-cpn-val" class="adm-toolbar-label">Value</label>
                <input id="adm-cpn-val" class="input" type="number" required min="1" placeholder="10" />
              </div>
              <div class="adm-toolbar-field">
                <label for="adm-cpn-min" class="adm-toolbar-label">Min Order (₹)</label>
                <input id="adm-cpn-min" class="input" type="number" min="0" value="0" />
              </div>
              <div class="adm-toolbar-field">
                <label for="adm-cpn-max" class="adm-toolbar-label">Usage Limit</label>
                <select id="adm-cpn-max" class="select">
                  <option value="">Unlimited</option>
                  <option value="10">10 uses</option>
                  <option value="25">25 uses</option>
                  <option value="50">50 uses</option>
                  <option value="100">100 uses</option>
                  <option value="__CUSTOM__">Custom (1–100000)...</option>
                </select>
                <input id="adm-cpn-max-custom" type="number" min="1" max="100000" step="1" class="input" placeholder="e.g. 200" style="margin-top:6px;" hidden />
              </div>
              <div class="adm-toolbar-field">
                <label for="adm-cpn-active" class="adm-toolbar-label">Initial State</label>
                <select id="adm-cpn-active" class="select">
                  <option value="true">Active</option>
                  <option value="false">Disabled</option>
                </select>
              </div>
              <button type="submit" class="btn btn-primary btn-sm" style="height:40px;">+ Add Coupon</button>
            </form>
          </div>

          <div class="order-card">
            <div class="adm-meta-row">
              <span class="mono-label orange">COUPONS (${coupons.length})</span>
              <select id="adm-cpn-filter" class="select" aria-label="Filter coupons" style="width:160px; height:36px;">
                <option value="ALL" ${f.status === "ALL" ? "selected" : ""}>All Coupons</option>
                <option value="ACTIVE" ${f.status === "ACTIVE" ? "selected" : ""}>Active Only</option>
                <option value="DISABLED" ${f.status === "DISABLED" ? "selected" : ""}>Disabled Only</option>
              </select>
            </div>
            ${coupons.length === 0
            ? `<p class="body-copy" style="margin-top:12px;">No coupons found.</p>`
            : `<div class="hairline-list" style="margin-top:12px;">
                ${coupons
                  .map((cp) => {
                    const off = cp.type === "PERCENT" ? `${cp.percentOff}% OFF` : `${STORE.formatINR(cp.amountOff || 0)} OFF`;
                    return `
                  <div style="padding:12px 0; border-bottom:1px solid var(--hairline); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <div>
                      <strong style="color:var(--white); letter-spacing:0.06em;">${escapeHtml(cp.code)}</strong>
                      <span class="mono-label gold" style="margin-left:10px;">${escapeHtml(off)}</span>
                      <span class="mono-label" style="margin-left:10px; opacity:0.7;">MIN ${STORE.formatINR(cp.minSubtotal || 0)} · USED ${Number(cp.usedCount || 0)}${cp.maxRedemptions ? `/${Number(cp.maxRedemptions)}` : ""}</span>
                    </div>
                    <div style="display:flex; gap:8px; align-items:center;">
                      <select class="select adm-cpn-state" data-id="${escapeHtml(cp.id)}" style="width:120px; height:34px;">
                        <option value="true" ${cp.active ? "selected" : ""}>ACTIVE</option>
                        <option value="false" ${!cp.active ? "selected" : ""}>DISABLED</option>
                      </select>
                      <button type="button" class="btn btn-outline btn-sm adm-cpn-del" data-id="${escapeHtml(cp.id)}" data-code="${escapeHtml(cp.code)}">Delete</button>
                    </div>
                  </div>`;
                  })
                  .join("")}
              </div>`}
          </div>
        </div>
      `;

      document.getElementById("adm-cpn-filter").addEventListener("change", (e) => {
        f.status = e.target.value;
        loadAdminCoupons(mount);
      });
      const cpnMaxSel = document.getElementById("adm-cpn-max");
      const cpnMaxCustom = document.getElementById("adm-cpn-max-custom");
      cpnMaxSel.addEventListener("change", () => {
        const isCustom = cpnMaxSel.value === "__CUSTOM__";
        cpnMaxCustom.hidden = !isCustom;
        cpnMaxCustom.required = isCustom;
        if (isCustom) cpnMaxCustom.focus();
      });

      document.getElementById("adm-cpn-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const code = document.getElementById("adm-cpn-code").value.trim().toUpperCase();
        const type = document.getElementById("adm-cpn-type").value;
        const val = Math.round(Number(document.getElementById("adm-cpn-val").value) || 0);
        const minSubtotal = Math.round((Number(document.getElementById("adm-cpn-min").value) || 0) * 100);
        const maxRed = cpnMaxSel.value;
        const body = {
          code,
          type,
          minSubtotal,
          active: document.getElementById("adm-cpn-active").value === "true"
        };
        if (maxRed === "__CUSTOM__") {
          const parsedMax = Number(cpnMaxCustom.value);
          if (!Number.isInteger(parsedMax) || parsedMax < 1 || parsedMax > 100000) {
            showCartToast("Usage limit must be a whole number (1–100000)", true);
            cpnMaxCustom.focus();
            return;
          }
          body.maxRedemptions = parsedMax;
        } else if (maxRed) {
          body.maxRedemptions = Number(maxRed);
        }
        if (type === "PERCENT") body.percentOff = val;
        else body.amountOff = val * 100;
        try {
          await API.admin.coupons.create(body);
          showCartToast("Coupon created: " + code);
          loadAdminCoupons(mount);
        } catch (err) {
          showCartToast((err && err.message) || "Could not create coupon", true);
        }
      });

      mount.querySelectorAll(".adm-cpn-state").forEach((sel) => {
        sel.addEventListener("change", async () => {
          const id = sel.getAttribute("data-id");
          const active = sel.value === "true";
          sel.disabled = true;
          try {
            await API.admin.coupons.update(id, { active });
            showCartToast(active ? "Coupon enabled" : "Coupon disabled");
          } catch (err) {
            showCartToast((err && err.message) || "Could not update coupon", true);
          } finally {
            sel.disabled = false;
          }
        });
      });

      mount.querySelectorAll(".adm-cpn-del").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.getAttribute("data-id");
          const code = btn.getAttribute("data-code");
          if (!window.confirm(`Delete coupon "${code}"?`)) return;
          btn.disabled = true;
          try {
            await API.admin.coupons.remove(id);
            showCartToast("Coupon deleted");
            loadAdminCoupons(mount);
          } catch (err) {
            showCartToast((err && err.message) || "Could not delete coupon", true);
            btn.disabled = false;
          }
        });
      });
    } catch (err) {
      mount.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Could not load coupons.")}</div>`;
    }
  }

  async function loadAdminSettings(mount) {
    try {
      const s = await API.admin.settings.get();
      if (currentRoute !== "admin" || adminUiState.tab !== "settings") return;
      const store = s.store || {};
      const tax = s.tax || {};
      const inv = s.inventory || {};
      mount.innerHTML = `
        <div class="order-card" style="max-width:680px;">
          <span class="mono-label orange">STORE &amp; TAX SETTINGS</span>
          <form id="adm-settings-form" style="display:grid; gap:14px; margin-top:14px;">
            <div>
              <label for="adm-set-name" class="mono-label" style="display:block; margin-bottom:4px;">Store Name</label>
              <input id="adm-set-name" class="input" type="text" required value="${escapeHtml(store.name || "")}" />
            </div>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
              <div>
                <label for="adm-set-phone" class="mono-label" style="display:block; margin-bottom:4px;">Phone</label>
                <input id="adm-set-phone" class="input" type="text" value="${escapeHtml(store.phone || "")}" />
              </div>
              <div>
                <label for="adm-set-email" class="mono-label" style="display:block; margin-bottom:4px;">Email</label>
                <input id="adm-set-email" class="input" type="email" value="${escapeHtml(store.email || "")}" />
              </div>
            </div>
            <div>
              <label for="adm-set-gstin" class="mono-label" style="display:block; margin-bottom:4px;">GSTIN</label>
              <input id="adm-set-gstin" class="input" type="text" value="${escapeHtml(store.gstin || "")}" placeholder="Optional" />
            </div>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap:12px; align-items:end;">
              <div>
                <label for="adm-set-tax-on" class="mono-label" style="display:block; margin-bottom:4px;">GST Enabled</label>
                <select id="adm-set-tax-on" class="select">
                  <option value="true" ${tax.enabled !== false ? "selected" : ""}>Enabled</option>
                  <option value="false" ${tax.enabled === false ? "selected" : ""}>Disabled</option>
                </select>
              </div>
              <div>
                <label for="adm-set-tax-rate" class="mono-label" style="display:block; margin-bottom:4px;">GST Slab (%)</label>
                <select id="adm-set-tax-rate" class="select">
                  ${[0, 5, 12, 18, 28].map((r) => `<option value="${r}" ${Number(tax.ratePercent) === r ? "selected" : ""}>${r}%</option>`).join("")}
                  <option value="__CUSTOM__" ${![0, 5, 12, 18, 28].includes(Number(tax.ratePercent)) ? "selected" : ""}>Custom (0–28%)...</option>
                </select>
                <input id="adm-set-tax-custom" type="number" min="0" max="28" step="1" class="input" placeholder="0–28" value="${escapeHtml(String(tax.ratePercent ?? ""))}" style="margin-top:6px;" ${![0, 5, 12, 18, 28].includes(Number(tax.ratePercent)) ? "" : "hidden"} />
              </div>
              <div>
                <label for="adm-set-low" class="mono-label" style="display:block; margin-bottom:4px;">Low-Stock Alert</label>
                <select id="adm-set-low" class="select">
                  ${[1, 2, 3, 5, 10, 15, 20, 50].map((n) => `<option value="${n}" ${Number(inv.lowStockThreshold || 5) === n ? "selected" : ""}>${n} units</option>`).join("")}
                  <option value="__CUSTOM__" ${![1, 2, 3, 5, 10, 15, 20, 50].includes(Number(inv.lowStockThreshold || 5)) ? "selected" : ""}>Custom (1–1000)...</option>
                </select>
                <input id="adm-set-low-custom" type="number" min="1" max="1000" step="1" class="input" placeholder="1–1000" value="${escapeHtml(String(inv.lowStockThreshold || 5))}" style="margin-top:6px;" ${![1, 2, 3, 5, 10, 15, 20, 50].includes(Number(inv.lowStockThreshold || 5)) ? "" : "hidden"} />
              </div>
            </div>
            <div>
              <button type="submit" class="btn btn-primary btn-sm">Save Settings</button>
            </div>
          </form>
        </div>
      `;

      const taxRateSel = document.getElementById("adm-set-tax-rate");
      const taxRateCustom = document.getElementById("adm-set-tax-custom");
      const lowSel = document.getElementById("adm-set-low");
      const lowCustom = document.getElementById("adm-set-low-custom");

      taxRateSel.addEventListener("change", () => {
        const isCustom = taxRateSel.value === "__CUSTOM__";
        taxRateCustom.hidden = !isCustom;
        taxRateCustom.required = isCustom;
        if (isCustom) taxRateCustom.focus();
      });
      lowSel.addEventListener("change", () => {
        const isCustom = lowSel.value === "__CUSTOM__";
        lowCustom.hidden = !isCustom;
        lowCustom.required = isCustom;
        if (isCustom) lowCustom.focus();
      });

      document.getElementById("adm-settings-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        let ratePercent = Number(taxRateSel.value);
        if (taxRateSel.value === "__CUSTOM__") {
          ratePercent = Number(taxRateCustom.value);
          if (!Number.isInteger(ratePercent) || ratePercent < 0 || ratePercent > 28) {
            showCartToast("GST slab must be a whole number (0–28%)", true);
            taxRateCustom.focus();
            return;
          }
        }
        let lowStockThreshold = Number(lowSel.value) || 5;
        if (lowSel.value === "__CUSTOM__") {
          lowStockThreshold = Number(lowCustom.value);
          if (!Number.isInteger(lowStockThreshold) || lowStockThreshold < 1 || lowStockThreshold > 1000) {
            showCartToast("Low-stock alert must be a whole number (1–1000)", true);
            lowCustom.focus();
            return;
          }
        }
        const storeEmail = document.getElementById("adm-set-email").value.trim();
        const storePayload = {
          name: document.getElementById("adm-set-name").value.trim(),
          phone: document.getElementById("adm-set-phone").value.trim(),
          gstin: document.getElementById("adm-set-gstin").value.trim()
        };
        if (storeEmail) storePayload.email = storeEmail;
        const payload = {
          store: storePayload,
          tax: {
            enabled: document.getElementById("adm-set-tax-on").value === "true",
            ratePercent
          },
          inventory: {
            lowStockThreshold
          }
        };
        try {
          await API.admin.settings.update(payload);
          showCartToast("Store settings saved");
        } catch (err) {
          showCartToast((err && err.message) || "Could not save settings", true);
        }
      });
    } catch (err) {
      mount.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Could not load settings.")}</div>`;
    }
  }

  const AUDIT_LABELS = {
    "auth.login.succeeded": "Signed in",
    "auth.login.failed": "Failed sign-in",
    "auth.login.blocked": "Sign-in blocked",
    "auth.logout": "Signed out",
    "auth.logout_all": "Signed out of all devices",
    "auth.signup": "New account",
    "auth.password.changed": "Password changed",
    "auth.2fa.enabled": "2-step verification turned on",
    "auth.2fa.disabled": "2-step verification turned off",
    "auth.2fa.disable_failed": "2-step turn-off failed"
  };
  /** "product.updated" -> "Product updated" for anything not named above. */
  function auditLabel(action) {
    const key = String(action || "");
    if (AUDIT_LABELS[key]) return AUDIT_LABELS[key];
    const words = key.replace(/[._]+/g, " ").trim();
    return words ? words.charAt(0).toUpperCase() + words.slice(1) : "Event";
  }

  async function loadAdminAudit(mount, page = 1) {
    const f = adminUiState.auditFilter;
    try {
      const params = { page, perPage: 40 };
      if (f.action) params.action = f.action;
      else if (f.q.trim()) params.q = f.q.trim();
      const res = await API.admin.audit.list(params);
      if (currentRoute !== "admin" || adminUiState.tab !== "audit") return;
      const logs = res.logs || [];
      const pages = Math.max(1, Number(res.pages || 1));
      mount.innerHTML = `
        <div class="adm-shell">
          <form id="adm-audit-search" class="adm-toolbar">
            <div class="adm-toolbar-field">
              <label for="adm-audit-q" class="adm-toolbar-label">Search Action or IP</label>
              <input id="adm-audit-q" class="input" type="search" placeholder="e.g. login or IP..." value="${escapeHtml(f.q)}" />
            </div>
            <div class="adm-toolbar-field">
              <label for="adm-audit-action" class="adm-toolbar-label">Event Type</label>
              <select id="adm-audit-action" class="select">
                <option value="" ${f.action === "" ? "selected" : ""}>All Events</option>
                <option value="auth.login" ${f.action === "auth.login" ? "selected" : ""}>Logins</option>
                <option value="auth.password" ${f.action === "auth.password" ? "selected" : ""}>Password Changes</option>
                <option value="auth.logout" ${f.action === "auth.logout" ? "selected" : ""}>Logouts</option>
                <option value="product." ${f.action === "product." ? "selected" : ""}>Products</option>
                <option value="order." ${f.action === "order." ? "selected" : ""}>Orders</option>
                <option value="enquiry." ${f.action === "enquiry." ? "selected" : ""}>Enquiries</option>
                <option value="category." ${f.action === "category." ? "selected" : ""}>Categories</option>
                <option value="coupon." ${f.action === "coupon." ? "selected" : ""}>Coupons</option>
                <option value="settings." ${f.action === "settings." ? "selected" : ""}>Settings</option>
                <option value="__CUSTOM__" ${f.action && !["auth.login", "auth.password", "auth.logout", "product.", "order.", "enquiry.", "category.", "coupon.", "settings."].includes(f.action) ? "selected" : ""}>Custom action...</option>
              </select>
              <input id="adm-audit-action-custom" type="text" maxlength="80" class="input" placeholder="e.g. product.update" value="${escapeHtml(f.action && !["auth.login", "auth.password", "auth.logout", "product.", "order.", "enquiry.", "category.", "coupon.", "settings."].includes(f.action) ? f.action : "")}" style="margin-top:6px;" ${f.action && !["auth.login", "auth.password", "auth.logout", "product.", "order.", "enquiry.", "category.", "coupon.", "settings."].includes(f.action) ? "" : "hidden"} />
            </div>
            <div class="adm-toolbar-actions">
              <button type="submit" class="btn btn-outline btn-sm">Filter</button>
            </div>
          </form>

          <div class="order-card">
            <span class="mono-label orange">AUDIT LOG (${Number(res.total ?? logs.length)})</span>
            ${logs.length === 0
            ? `<p class="body-copy" style="margin-top:12px;">No audit events found.</p>`
            : `<div class="hairline-list" style="margin-top:12px;">
                ${logs
                  .map((log) => {
                    const actor = log.user ? `${log.user.name} (${log.user.email})` : "Anonymous / System";
                    const metaStr = log.meta
                      ? Object.entries(log.meta).map(([k, v]) => `${k}: ${v !== null && typeof v === "object" ? JSON.stringify(v) : v}`).join(" · ")
                      : "";
                    return `
                  <div style="padding:12px 0; border-bottom:1px solid var(--hairline); display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
                    <div style="max-width:680px;">
                      <span class="mono-label gold">${escapeHtml(auditLabel(log.action))}</span>
                      <p style="margin:4px 0 0; color:var(--white); font-size:13px;">${escapeHtml(actor)}</p>
                      ${metaStr ? `<p class="mono-label" style="margin:4px 0 0; opacity:0.65; word-break:break-word;">${escapeHtml(metaStr)}</p>` : ""}
                    </div>
                    <div style="text-align:right;">
                      <span class="mono-label">${escapeHtml(new Date(log.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }))}</span>
                      <p class="mono-label" style="margin:4px 0 0; opacity:0.6;">IP ${escapeHtml(log.ip || "—")}</p>
                    </div>
                  </div>`;
                  })
                  .join("")}
              </div>`}
            ${pages > 1
            ? `<div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px;">
                <button type="button" class="btn btn-ghost btn-sm" id="adm-audit-prev" ${page <= 1 ? "disabled" : ""}>${ICO.left} Prev</button>
                <span class="mono-label">PAGE ${page} / ${pages}</span>
                <button type="button" class="btn btn-ghost btn-sm" id="adm-audit-next" ${page >= pages ? "disabled" : ""}>Next ${ICO.right}</button>
              </div>`
            : ""}
          </div>
        </div>
      `;

      document.getElementById("adm-audit-search").addEventListener("submit", (e) => {
        e.preventDefault();
        f.q = document.getElementById("adm-audit-q").value;
        f.action = "";
        loadAdminAudit(mount, 1);
      });
      const auditActSel = document.getElementById("adm-audit-action");
      const auditActCustom = document.getElementById("adm-audit-action-custom");
      auditActSel.addEventListener("change", (e) => {
        if (e.target.value === "__CUSTOM__") {
          auditActCustom.hidden = false;
          auditActCustom.focus();
          return;
        }
        auditActCustom.hidden = true;
        f.action = e.target.value;
        loadAdminAudit(mount, 1);
      });
      auditActCustom.addEventListener("change", () => {
        f.action = auditActCustom.value.trim();
        loadAdminAudit(mount, 1);
      });
      const prevBtn = document.getElementById("adm-audit-prev");
      if (prevBtn) prevBtn.addEventListener("click", () => loadAdminAudit(mount, page - 1));
      const nextBtn = document.getElementById("adm-audit-next");
      if (nextBtn) nextBtn.addEventListener("click", () => loadAdminAudit(mount, page + 1));
    } catch (err) {
      mount.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Could not load audit log.")}</div>`;
    }
  }

  async function loadAdminSecurity(mount) {
    mount.innerHTML = `
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:20px;">
        <div class="order-card">
          <span class="mono-label orange">CHANGE PASSWORD</span>
          <p class="body-copy" style="margin:6px 0 14px; font-size:13px;">Changing your password signs out every other device automatically.</p>
          <form id="adm-sec-pw-form" class="form-stack">
            <div class="field">
              <label for="adm-sec-cur" class="field-label">Current password</label>
              <input id="adm-sec-cur" type="password" class="input" autocomplete="current-password" />
            </div>
            <div class="field">
              <label for="adm-sec-new" class="field-label">New password (min 12 chars)</label>
              <input id="adm-sec-new" type="password" class="input" required minlength="12" maxlength="72" autocomplete="new-password" />
            </div>
            <div class="field">
              <label for="adm-sec-cfm" class="field-label">Confirm new password</label>
              <input id="adm-sec-cfm" type="password" class="input" required minlength="12" maxlength="72" autocomplete="new-password" />
            </div>
            <div id="adm-sec-pw-msg" aria-live="polite"></div>
            <button type="submit" class="btn btn-primary btn-sm">Update Password</button>
          </form>
        </div>

        <div class="order-card" id="adm-2fa-card"><span class="mono-label orange">2-STEP VERIFICATION</span></div>

        <div class="order-card">
          <span class="mono-label orange">ACTIVE SESSIONS</span>
          <p class="body-copy" style="margin:6px 0 14px; font-size:13px;">Sign out of this account on every phone, tablet and browser.</p>
          <button type="button" id="adm-logout-all-btn" class="btn btn-outline btn-sm">Log Out All Devices</button>
        </div>
      </div>
    `;

    renderTwoFactorCard(document.getElementById("adm-2fa-card"));

    document.getElementById("adm-sec-pw-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const cur = document.getElementById("adm-sec-cur").value;
      const nxt = document.getElementById("adm-sec-new").value;
      const cfm = document.getElementById("adm-sec-cfm").value;
      const msg = document.getElementById("adm-sec-pw-msg");
      if (nxt !== cfm) {
        msg.innerHTML = `<div class="inline-banner is-error">New passwords do not match.</div>`;
        return;
      }
      try {
        await API.auth.changePassword({
          ...(cur ? { currentPassword: cur } : {}),
          newPassword: nxt
        });
        msg.innerHTML = `<div class="inline-banner is-orange">Password updated. Other devices have been signed out.</div>`;
        document.getElementById("adm-sec-pw-form").reset();
      } catch (err) {
        msg.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Password change failed.")}</div>`;
      }
    });

    document.getElementById("adm-logout-all-btn").addEventListener("click", async () => {
      if (!window.confirm("Sign out of ALL devices including this one?")) return;
      try {
        await API.auth.logoutAll();
        await STORE.auth.refreshSession(true);
        updateAuthLinks();
        showCartToast("Signed out from all devices");
        window.location.hash = "#/login";
      } catch (err) {
        showCartToast((err && err.message) || "Could not sign out all devices", true);
      }
    });
  }

  /** 2-step verification card on the admin Security tab. */
  async function renderTwoFactorCard(box) {
    const fail = (err) => {
      const msg = box.querySelector("[data-2fa-msg]");
      if (msg) msg.innerHTML = `<div class="inline-banner is-error">${escapeHtml((err && err.message) || "Something went wrong. Please try again.")}</div>`;
    };
    const field = (id, label, type, auto) => `
      <div class="field">
        <label for="${id}" class="field-label">${label}</label>
        <input id="${id}" type="${type}" class="input" required autocomplete="${auto}" />
      </div>`;
    const onSubmit = (fn) => {
      const form = box.querySelector("form");
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = form.querySelector("button[type=submit]");
        btn.disabled = true;
        try { await fn(); } catch (err) { fail(err); btn.disabled = false; }
      });
    };
    const val = (id) => document.getElementById(id).value;

    let status;
    try {
      status = await API.auth.twoFactorStatus();
    } catch (err) {
      box.innerHTML = `<span class="mono-label orange">2-STEP VERIFICATION</span><div data-2fa-msg></div>`;
      fail(err);
      return;
    }

    if (status.enabled) {
      box.innerHTML = `
        <span class="mono-label orange">2-STEP VERIFICATION: ON</span>
        <p class="body-copy" style="margin:6px 0 14px; font-size:13px;">Signing in needs your password and a code from your phone. Recovery codes left: ${Number(status.recoveryCodesLeft) || 0}.</p>
        <form class="form-stack">
          ${field("tfa-off-pw", "Password", "password", "current-password")}
          ${field("tfa-off-code", "6-digit code or recovery code", "text", "one-time-code")}
          <div data-2fa-msg aria-live="polite"></div>
          <button type="submit" class="btn btn-ghost btn-sm">Turn Off</button>
        </form>`;
      onSubmit(async () => {
        await API.auth.twoFactorStop({ password: val("tfa-off-pw"), code: val("tfa-off-code").trim() });
        showCartToast("2-step verification is off");
        renderTwoFactorCard(box);
      });
      return;
    }

    box.innerHTML = `
      <span class="mono-label orange">2-STEP VERIFICATION: OFF</span>
      <p class="body-copy" style="margin:6px 0 14px; font-size:13px;">Recommended. Even if someone learns your password, they cannot sign in without your phone. You need an app such as Google Authenticator.</p>
      <form class="form-stack">
        ${field("tfa-pw", "Your password", "password", "current-password")}
        <div data-2fa-msg aria-live="polite"></div>
        <button type="submit" class="btn btn-primary btn-sm">Turn On</button>
      </form>`;
    onSubmit(async () => {
      const setup = await API.auth.twoFactorStart({ password: val("tfa-pw") });
      box.innerHTML = `
        <span class="mono-label orange">SCAN WITH YOUR AUTHENTICATOR APP</span>
        <img src="${escapeHtml(setup.qr)}" alt="QR code for your authenticator app" width="220" height="220" style="display:block; margin:12px 0; background:#fff;" />
        <p class="body-copy" style="font-size:13px; word-break:break-all;">Cannot scan? Type this key: <strong>${escapeHtml(setup.key)}</strong></p>
        <form class="form-stack">
          ${field("tfa-code", "6-digit code from the app", "text", "one-time-code")}
          <div data-2fa-msg aria-live="polite"></div>
          <button type="submit" class="btn btn-primary btn-sm">Confirm</button>
        </form>`;
      onSubmit(async () => {
        const done = await API.auth.twoFactorFinish({ code: val("tfa-code").trim() });
        box.innerHTML = `
          <span class="mono-label orange">2-STEP VERIFICATION IS ON</span>
          <p class="body-copy" style="margin:6px 0 10px; font-size:13px;">Write these recovery codes on paper and keep them safe. Each works once if you lose your phone. They will not be shown again.</p>
          <pre style="color:var(--white); font-size:14px; line-height:1.8;">${done.recoveryCodes.map(escapeHtml).join("\n")}</pre>
          <button type="button" class="btn btn-primary btn-sm" data-2fa-done>I have saved them</button>`;
        box.querySelector("[data-2fa-done]").addEventListener("click", () => renderTwoFactorCard(box));
      });
    });
  }

  // ---- Router ----
  function resolveRoute() {
    const rawRoute = readRouteFromLocation();
    const rawWithoutQuery = String(rawRoute || "/").split("?")[0] || "/";
    const path = rawWithoutQuery || "/";
    const parts = path.split("/").filter(Boolean);
    const raw = routeUrlForPath(rawRoute || "/");

    // Rewrite legacy /#/shop URLs to clean /shop paths without adding history.
    normalizeLocationToPath(raw);

    let restoreEntry = null;
    if (!initialRouteResolved) {
      initialRouteResolved = true;
      activeHash = raw;
    } else {
      const stHc =
        window.history.state && typeof window.history.state.hc === "number"
          ? window.history.state.hc
          : null;
      if (stHc !== null && stHc < activeHistoryIdx) {
        while (navHistoryStack.length > 0 && navHistoryStack[navHistoryStack.length - 1].hc > stHc) {
          navHistoryStack.pop();
        }
        if (navHistoryStack.length > 0 && navHistoryStack[navHistoryStack.length - 1].hc === stHc) {
          restoreEntry = navHistoryStack.pop();
        }
        activeHistoryIdx = stHc;
      } else if (stHc !== null && stHc > activeHistoryIdx) {
        navHistoryStack.push({ hash: activeHash, scrollY: lastScrollY, hc: activeHistoryIdx });
        activeHistoryIdx = stHc;
      } else {
        navHistoryStack.push({ hash: activeHash, scrollY: lastScrollY, hc: activeHistoryIdx });
        activeHistoryIdx = navHistoryStack.length;
        try {
          window.history.replaceState({ hc: activeHistoryIdx }, "", window.location.href);
        } catch { }
      }
      activeHash = raw;
    }

    const homeSectionAlias = {
      services: "section-services",
      "interior-seat-covers": "section-dismantle",
      about: "section-services",
      visit: "section-visit"
    };

    const isHomeRoute = path === "/" || Boolean(homeSectionAlias[parts[0]]);
    const alreadyOnMountedHome =
      isHomeRoute &&
      currentRoute === "home" &&
      Boolean(document.getElementById("services-accordion"));

    if (alreadyOnMountedHome) {
      closeMobileMenu();
      document.body.classList.toggle("is-home", true);
      navEl.classList.toggle("is-solid", false);
      if (restoreEntry && typeof restoreEntry.scrollY === "number") {
        const y = restoreEntry.scrollY;
        window.requestAnimationFrame(() => window.scrollTo(0, y));
      } else if (parts[0] === "interior-seat-covers") {
        window.requestAnimationFrame(() => openShowroomHotspot("seat-covers"));
      } else if (parts[0] && homeSectionAlias[parts[0]]) {
        const targetEl = document.getElementById(homeSectionAlias[parts[0]]);
        if (targetEl) {
          window.requestAnimationFrame(() => scrollToWithNavOffset(targetEl, { instant: true, settle: true }));
        }
      } else if (pendingHeroFinalJump) {
        pendingHeroFinalJump = false;
        window.requestAnimationFrame(() => scrollToHeroFinalFrame());
      } else {
        window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
      }
      syncNavScrollState();
      syncNavActiveLinks(path);
      emitRouteRendered({ route: "home", path });
      return;
    }

    stopHomeEffects();
    closeMobileMenu();

    document.body.classList.toggle("is-home", isHomeRoute);
    navEl.classList.toggle("is-solid", !isHomeRoute);

    if (isHomeRoute) {
      currentRoute = "home";
      renderHome();
      startFramePreloading(landedOnHome && !preloaderStarted);

      if (restoreEntry && typeof restoreEntry.scrollY === "number") {
        const y = restoreEntry.scrollY;
        window.requestAnimationFrame(() => window.scrollTo(0, y));
      } else if (parts[0] === "interior-seat-covers") {
        window.requestAnimationFrame(() => openShowroomHotspot("seat-covers"));
      } else if (parts[0] && homeSectionAlias[parts[0]]) {
        const targetEl = document.getElementById(homeSectionAlias[parts[0]]);
        if (targetEl) {
          window.requestAnimationFrame(() => scrollToWithNavOffset(targetEl, { instant: true, settle: true }));
        }
      } else if (pendingHeroFinalJump) {
        pendingHeroFinalJump = false;
        window.requestAnimationFrame(() => scrollToHeroFinalFrame());
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      currentRoute = parts[0];
      preloaderEl.classList.add("is-hidden");

      if (!restoreEntry) {
        window.scrollTo(0, 0);
      }

      if (parts[0] === "shop" || parts[0] === "products") {
        renderShopPage();
      } else if (parts[0] === "general-products") {
        renderGeneralProductsPage();
      } else if (parts[0] === "seat-covers") {
        renderSeatCoversCollectionPage(parts[1] || "honda", parts[2] || "");
      } else if (parts[0] === "product" && parts[1]) renderProductPage(parts[1]);
      else if (parts[0] === "cart") renderCartPage();
      else if (parts[0] === "login") renderLoginPage();
      else if (parts[0] === "register") renderRegisterPage();
      else if (parts[0] === "account") renderAccountPage();
      else if (parts[0] === "admin") renderAdminPage();
      else if (parts[0] === "checkout") renderCheckoutPage();
      else if ((parts[0] === "order" || parts[0] === "booking") && parts[1]) renderOrderPage(parts[1]);
      else {
        window.location.hash = "#/";
        return;
      }

      if (restoreEntry && typeof restoreEntry.scrollY === "number") {
        const y = restoreEntry.scrollY;
        window.requestAnimationFrame(() => window.scrollTo(0, y));
      }
    }

    // Move keyboard focus to page heading after route render (unless restoring scroll position)
    const heading = appEl.querySelector("[data-page-heading]");
    if (heading && !restoreEntry) {
      heading.focus({ preventScroll: true });
    }
    syncNavScrollState();
    syncNavActiveLinks(path);
    emitRouteRendered({ route: currentRoute, path });
  }

  function syncNavActiveLinks(path) {
    const shopTrigger = document.getElementById("mega-trigger-products");
    const seatsTrigger = document.getElementById("mega-trigger-seats");
    const servicesLink = document.querySelector('.nav-link[data-scroll-target="services"]');
    const generalLink = document.querySelector('.nav-link[href="#/general-products"]');
    const interiorSeatsLink = document.querySelector('.nav-link[data-scroll-target="seat-covers-interior"]');
    const allProductsLink = document.querySelector('.nav-link[href="#/shop"]');
    const aboutLink = document.querySelector('.nav-link[href="#/about"]');
    if (shopTrigger) shopTrigger.classList.toggle("is-active", path.startsWith("/shop") || path.startsWith("/product"));
    if (allProductsLink) allProductsLink.classList.toggle("is-active", path === "/shop");
    if (seatsTrigger) seatsTrigger.classList.toggle("is-active", path.startsWith("/seat-covers"));
    if (servicesLink) servicesLink.classList.toggle("is-active", path === "/services");
    if (generalLink) generalLink.classList.toggle("is-active", path === "/general-products");
    if (interiorSeatsLink) interiorSeatsLink.classList.toggle("is-active", path === "/interior-seat-covers");
    if (aboutLink) aboutLink.classList.toggle("is-active", path === "/about");
  }

  // ---- Desktop Mega Menus & Mobile Accordion / Drilldown ----
  function slugifyNav(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function productCategoryIconSvg(iconKey) {
    const common = 'width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    switch (iconKey) {
      case "android":
        return `<svg ${common}><rect x="2.5" y="4.5" width="19" height="12.5" rx="2" /><path d="M6.5 20h11M9.5 17v3M14.5 17v3" /><circle cx="12" cy="10.7" r="2.2" /></svg>`;
      case "bulb":
        return `<svg ${common}><path d="M9 14.5c-1.8-1.1-3-3-3-5.2a6 6 0 1 1 12 0c0 2.2-1.2 4.1-3 5.2V17H9v-2.5Z" /><path d="M9.5 20h5M10 17v3M14 17v3" /></svg>`;
      case "projector":
        return `<svg ${common}><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="2" /><path d="M3 12h4M17 12h4M5.5 7l2 1.5M18.5 7l-2 1.5M5.5 17l2-1.5M18.5 17l-2-1.5" /></svg>`;
      case "film":
        return `<svg ${common}><path d="M4 17 8.5 7H19a2 2 0 0 1 2 2v8H4Z" /><path d="M9 11l3-2M12 14l4-3" /></svg>`;
      case "speaker":
        return `<svg ${common}><path d="M4 10v4h4l5 4V6L8 10H4Z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></svg>`;
      case "mats":
        return `<svg ${common}><rect x="4" y="4" width="7" height="16" rx="1.5" /><rect x="13" y="4" width="7" height="16" rx="1.5" /><path d="M6.5 8.5h2M6.5 12h2M6.5 15.5h2M15.5 8.5h2M15.5 12h2M15.5 15.5h2" /></svg>`;
      case "steering":
        return `<svg ${common}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="2.2" /><path d="M4 11h6M14 11h6M12 14.2V20" /></svg>`;
      case "pillow":
        return `<svg ${common}><path d="M5 7c2.5 1.5 11.5 1.5 14 0a2.5 2.5 0 0 1 1.5 3.5c-1.2 1.2-1.2 1.8 0 3A2.5 2.5 0 0 1 19 17c-2.5-1.5-11.5-1.5-14 0a2.5 2.5 0 0 1-1.5-3.5c1.2-1.2 1.2-1.8 0-3A2.5 2.5 0 0 1 5 7Z" /></svg>`;
      default:
        return `<svg ${common}><circle cx="12" cy="12" r="8" /></svg>`;
    }
  }

  const preloadedMenuAssets = new Set();

  function preloadImageAsset(url) {
    if (!url || preloadedMenuAssets.has(url)) return;
    preloadedMenuAssets.add(url);
    const img = new Image();
    img.src = url;
  }

  function preloadMakeVehicles(make) {
    if (!make || !Array.isArray(make.models)) return;
    if (make.officialLogo) preloadImageAsset(make.officialLogo);
    make.models.forEach((m) => {
      if (m && m.vehicleImage) preloadImageAsset(m.vehicleImage);
    });
  }

  function manufacturerLogoHtml(make) {
    const src = (make && make.officialLogo) || "";
    const alt = (make && make.name) || "Manufacturer";
    const fallbackText = escapeHtml(alt.slice(0, 3).toUpperCase());
    if (!src) return `<span class="mega-logo-fallback">${fallbackText}</span>`;
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)} logo" loading="eager" decoding="async" data-img-fallback="mega-logo-fallback" data-img-text="${fallbackText}" />`;
  }

  function getModelEntry(make, modelNameOrObj) {
    const models = (make && make.models) || [];
    const targetName =
      typeof modelNameOrObj === "string"
        ? modelNameOrObj
        : modelNameOrObj && modelNameOrObj.modelName;
    const found = models.find((m) => (typeof m === "string" ? m : m.modelName) === targetName) || models[0];
    if (!found) {
      return { modelName: String(targetName || ""), vehicleImage: "", bodyType: "sedan", compatibleSeatCoverProducts: [] };
    }
    if (typeof found === "string") {
      return { modelName: found, vehicleImage: "", bodyType: "sedan", compatibleSeatCoverProducts: [] };
    }
    return found;
  }

  function vehicleThumbHtml(modelObj, isLarge = false) {
    const name = (modelObj && modelObj.modelName) || "Vehicle";
    const src = (modelObj && modelObj.vehicleImage) || "";
    const cls = isLarge ? "mega-col-stage-img" : "";
    const eagerAttr = isLarge ? 'loading="eager" decoding="async"' : 'loading="lazy" decoding="async"';
    if (!src) {
      return `<span class="mega-car-fallback">${escapeHtml(name)}</span>`;
    }
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(name)}" ${cls ? `class="${cls}"` : ""} ${eagerAttr} data-img-fallback="mega-car-fallback" data-img-text="${escapeHtml(name)}" />`;
  }

  function resolveCompatibleSeatOptions(make, modelObj) {
    const catalogOptions = (CFG.navigation && CFG.navigation.seatCoverOptions) || [];
    const compatIds = (modelObj && Array.isArray(modelObj.compatibleSeatCoverProducts) && modelObj.compatibleSeatCoverProducts.length)
      ? modelObj.compatibleSeatCoverProducts
      : catalogOptions.map((o) => o.id);
    const ordered = compatIds
      .map((id) => catalogOptions.find((o) => o.id === id))
      .filter(Boolean);
    return ordered.length ? ordered : catalogOptions;
  }

  function findSeatCoverProducts(make, modelName) {
    const all = STORE.getProducts();
    if (!all.length) return [];
    const mLow = String(modelName || "").toLowerCase().trim();
    const makeLow = String((make && make.name) || "").toLowerCase().trim();
    const makes = (CFG.navigation && CFG.navigation.seatCoverMakes) || [];
    const allModels = makes.flatMap((mk) =>
      (mk.models || []).map((m) => String(typeof m === "string" ? m : m.modelName).toLowerCase().trim())
    );
    const otherModels = allModels.filter((m) => m && m !== mLow);
    const otherMakes = makes.map((mk) => mk.name.toLowerCase()).filter((n) => n && n !== makeLow);

    const seatLike = all.filter((p) => {
      const hay = (p.name + " " + p.category + " " + p.summary + " " + p.description).toLowerCase();
      return /seat\s*cover|upholstery/i.test(hay) || (/nappa|leatherette/i.test(hay) && /seat/i.test(hay));
    });

    const exactModelMatches = seatLike.filter((p) => {
      const hay = (p.name + " " + p.summary + " " + p.description).toLowerCase();
      return mLow && hay.includes(mLow);
    });
    if (exactModelMatches.length > 0) return exactModelMatches;

    return seatLike.filter((p) => {
      const hay = (p.name + " " + p.summary + " " + p.description).toLowerCase();
      const mentionsOtherModel = otherModels.some((om) => hay.includes(om));
      const mentionsOtherMake = otherMakes.some((omk) => hay.includes(omk));
      if (mentionsOtherModel || mentionsOtherMake) return false;
      return (makeLow && hay.includes(makeLow)) || /universal|custom\s*-?fit|tailored|all\s*cars/i.test(hay);
    });
  }

  function getSeatCoverStudioRate(modelObj) {
    const pricingRow = (CFG.pricing || []).find((r) => /seat cover|interior/i.test(r.service));
    const body = (modelObj && modelObj.bodyType) || "sedan";
    if (!pricingRow) return "on enquiry";
    return body === "suv" || body === "mpv" || body === "csuv" ? pricingRow.suvPickup : pricingRow.hatchSedan;
  }

  function initMegaMenus() {
    if (!CFG.navigation) return;
    const categories = CFG.navigation.productCategories || [];
    const makes = CFG.navigation.seatCoverMakes || [];
    if (!makes.length) return;

    const megaSeatsPanel = document.getElementById("mega-panel-seats");
    const megaModelsPanel = document.getElementById("mega-panel-models");
    const megaCollectionPanel = document.getElementById("mega-collection");

    const state = {
      openMenu: null,
      seatStage: 0,
      makeId: "",
      model: "",
      productIdx: 0
    };

    function getActiveMake() {
      return makes.find((m) => m.id === state.makeId) || null;
    }

    function positionSeatsDropdown() {
      if (!megaSeatsItem || !megaSeatsPanel || state.openMenu !== "seats") return;
      megaSeatsPanel.style.setProperty("--seats-offset-x", "0px");
      const rect = megaSeatsPanel.getBoundingClientRect();
      const gutter = 12;
      const rightOverflow = rect.right - (window.innerWidth - gutter);
      if (rightOverflow > 0) {
        const minLeftShift = -(rect.left - gutter);
        const shift = Math.max(minLeftShift, -Math.ceil(rightOverflow));
        megaSeatsPanel.style.setProperty("--seats-offset-x", shift + "px");
      }
    }

    function syncSeatStageDom() {
      if (!megaSeatsPanel) return;
      megaSeatsPanel.setAttribute("data-stage", String(state.seatStage));
      if (megaModelsPanel) megaModelsPanel.hidden = state.seatStage < 2;
      if (megaCollectionPanel) megaCollectionPanel.hidden = state.seatStage < 3;
      if (state.openMenu === "seats") {
        window.requestAnimationFrame(positionSeatsDropdown);
      }
    }

    let makeHoverTimer = null;
    let modelHoverTimer = null;

    function clearCascadeTimers() {
      if (makeHoverTimer !== null) {
        window.clearTimeout(makeHoverTimer);
        makeHoverTimer = null;
      }
      if (modelHoverTimer !== null) {
        window.clearTimeout(modelHoverTimer);
        modelHoverTimer = null;
      }
    }

    function openMenu(which) {
      clearCascadeTimers();
      state.openMenu = which;
      if (which === "seats") {
        state.seatStage = 1;
        state.makeId = "";
        state.model = "";
        state.productIdx = 0;
        renderMakesColumn();
        syncSeatStageDom();
        makes.forEach((m) => {
          if (m.officialLogo) preloadImageAsset(m.officialLogo);
        });
      }
      [megaProductsItem, megaSeatsItem].forEach((item) => {
        if (!item) return;
        const isOpen = item.getAttribute("data-mega") === which;
        item.classList.toggle("is-open", isOpen);
        const btn = item.querySelector(".nav-mega-trigger");
        if (btn) btn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    function closeAllMenus() {
      clearCascadeTimers();
      state.openMenu = null;
      state.seatStage = 0;
      state.makeId = "";
      state.model = "";
      if (megaSeatsPanel) {
        megaSeatsPanel.style.setProperty("--seats-offset-x", "0px");
      }
      syncSeatStageDom();
      [megaProductsItem, megaSeatsItem].forEach((item) => {
        if (!item) return;
        item.classList.remove("is-open");
        const btn = item.querySelector(".nav-mega-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }

    function renderProductsList() {
      if (megaProductsList) {
        megaProductsList.innerHTML = categories
          .map(
            (cat) => `
            <li>
              <a href="#/shop?cat=${encodeURIComponent(cat.label)}" class="mega-cat-link" data-mega-close="true">
                <span class="mega-row-left">
                  <span class="mega-cat-icon">${productCategoryIconSvg(cat.icon)}</span>
                  <span class="mega-row-label">${escapeHtml(cat.label)}</span>
                </span>
              </a>
            </li>
          `
          )
          .join("");
      }
      if (mobileProductsList) {
        mobileProductsList.innerHTML = categories
          .map(
            (cat) => `
            <li>
              <a href="#/shop?cat=${encodeURIComponent(cat.label)}" class="m-item-link">
                <span class="mega-row-left">
                  <span class="mega-cat-icon">${productCategoryIconSvg(cat.icon)}</span>
                  <span class="mega-row-label">${escapeHtml(cat.label)}</span>
                </span>
                <span class="mega-row-arrow" aria-hidden="true">${ICO.chevron}</span>
              </a>
            </li>
          `
          )
          .join("");
      }
    }

    function renderMakesColumn() {
      if (!megaMakesList) return;
      megaMakesList.innerHTML = makes
        .map(
          (mk) => `
          <li>
            <button type="button"
                    class="mega-row-btn ${mk.id === state.makeId ? "is-active" : ""}"
                    data-make-id="${escapeHtml(mk.id)}"
                    aria-pressed="${mk.id === state.makeId}">
              <span class="mega-row-left">
                <span class="mega-make-badge">${manufacturerLogoHtml(mk)}</span>
                <span class="mega-row-label">${escapeHtml(mk.name)}</span>
              </span>
              <span class="mega-row-arrow" aria-hidden="true">${ICO.chevron}</span>
            </button>
          </li>
        `
        )
        .join("");
    }

    function renderModelsColumn() {
      const mk = getActiveMake();
      if (!mk) {
        if (megaModelsHead) megaModelsHead.innerHTML = "";
        if (megaModelsList) megaModelsList.innerHTML = "";
        return;
      }
      preloadMakeVehicles(mk);
      if (megaModelsHead) {
        megaModelsHead.innerHTML = `
          <span class="mega-make-badge">${manufacturerLogoHtml(mk)}</span>
          <span>${escapeHtml(mk.name)} Models</span>
        `;
      }
      if (!megaModelsList) return;

      megaModelsList.innerHTML = mk.models
        .map((rawModel) => {
          const mObj = getModelEntry(mk, rawModel);
          const on = mObj.modelName === state.model;
          return `
          <li>
            <button type="button"
                    class="mega-row-btn ${on ? "is-active" : ""}"
                    data-model-name="${escapeHtml(mObj.modelName)}"
                    aria-pressed="${on}">
              <span class="mega-row-left">
                <span class="mega-car-thumb">${vehicleThumbHtml(mObj, false)}</span>
                <span class="mega-row-label">${escapeHtml(mObj.modelName)}</span>
              </span>
              <span class="mega-row-arrow" aria-hidden="true">${ICO.chevron}</span>
            </button>
          </li>
        `;
        })
        .join("");
    }

    function syncActiveMakeClasses() {
      if (!megaMakesList) return;
      megaMakesList.querySelectorAll("[data-make-id]").forEach((btn) => {
        const on = btn.getAttribute("data-make-id") === state.makeId;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", String(on));
      });
    }

    function syncActiveModelClasses() {
      if (!megaModelsList) return;
      megaModelsList.querySelectorAll("[data-model-name]").forEach((btn) => {
        const on = btn.getAttribute("data-model-name") === state.model;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", String(on));
      });
    }

    function renderCollectionColumn() {
      if (!megaCollectionEl) return;
      const mk = getActiveMake();
      if (!mk || !state.model) {
        megaCollectionEl.innerHTML = "";
        return;
      }
      const modelObj = getModelEntry(mk, state.model);
      const mdl = modelObj.modelName;
      const matches = findSeatCoverProducts(mk, mdl);
      const collectionHash = "#/seat-covers/" + encodeURIComponent(mk.id) + "/" + encodeURIComponent(slugifyNav(mdl));
      const waMsg = `Hi ROYAL ACCESSORIES, I'd like compatible seat cover options and pricing for my ${mk.name} ${mdl}.`;

      let middleHtml = "";
      let headerRightHtml = `<span class="mega-col-rate">ON ENQUIRY</span>`;

      if (matches.length > 0) {
        const minPrice = Math.min(...matches.map((p) => Number(p.pricePaise || 0)).filter((n) => n > 0));
        headerRightHtml = minPrice > 0 ? `<span class="mega-col-rate">from ${escapeHtml(STORE.formatINR(minPrice))}</span>` : "";
        middleHtml = `
          <div class="mega-col-sku-list">
            ${matches
            .slice(0, 3)
            .map((p) => {
              const displayName = (p.name || "Seat Cover Set").replace(/^royal accessories\s*/i, "");
              const metaParts = [p.summary || p.category || "", p.stock > 0 ? "In stock" : "Made to order"].filter(Boolean);
              return `
                <a href="#/product/${escapeHtml(encodeURIComponent(p.slug || p.id))}" class="mega-col-sku" data-mega-close="true">
                  <img src="${escapeHtml(p.image || modelObj.vehicleImage)}" alt="${escapeHtml(displayName)}" loading="lazy" />
                  <span class="mega-col-sku-info">
                    <span class="mega-col-sku-name">${escapeHtml(displayName)}</span>
                    <span class="mega-col-sku-meta">${escapeHtml(metaParts.join(" · "))}</span>
                  </span>
                  <span class="mega-col-sku-price">${escapeHtml(STORE.formatINR(p.pricePaise))}</span>
                </a>
              `;
            })
            .join("")}
          </div>
        `;
      } else {
        middleHtml = `
          <div class="mega-col-enquiry">
            <div class="mega-col-enquiry-title">Custom Pattern &amp; Stock Enquiry</div>
            <p class="mega-col-enquiry-copy">
              No ready-stocked SKU is listed in the catalogue for the ${escapeHtml(mk.name + " " + mdl)}. Enquire for verified model-year fitment, leatherette/Nappa material swatches and fitting slot.
            </p>
            <a href="${escapeHtml(whatsappUrl(waMsg))}" target="_blank" rel="noopener noreferrer" class="mega-col-enquiry-link" data-mega-close="true">
              WhatsApp Enquiry for ${escapeHtml(mdl)} ${ICO.right}
            </a>
          </div>
        `;
      }

      megaCollectionEl.innerHTML = `
        <div class="mega-col-head">
          <div>
            <div class="mega-col-crumb">SEAT COVERS ${ICO.chevron} ${escapeHtml(mk.name)} ${ICO.chevron} ${escapeHtml(mdl)}</div>
            <h3 class="mega-col-title">${escapeHtml(mk.name + " " + mdl)} Seat Covers</h3>
          </div>
          ${headerRightHtml}
        </div>

        <div class="mega-col-stage">
          ${vehicleThumbHtml(modelObj, true)}
        </div>

        ${middleHtml}

        <div class="mega-col-actions">
          <a href="${collectionHash}" class="mega-col-btn-gold" data-mega-close="true">View Collection ${ICO.chevron}</a>
          <a href="#/visit" class="mega-col-btn-dark" data-scroll-target="enquiry-form" data-mega-close="true">Book Fitting</a>
        </div>
      `;
    }

    // Mobile drilldown state: stage 0 = makes, stage 1 = models, stage 2 = model collection summary
    const mState = { stage: 0, makeId: makes[0].id, model: getModelEntry(makes[0], makes[0].models[0]).modelName };
    function renderMobileSeatsDrill() {
      if (!mobileSeatsDrill) return;
      const mk = makes.find((m) => m.id === mState.makeId) || makes[0];
      if (mState.stage === 0) {
        mobileSeatsDrill.innerHTML = `
          <ul class="m-list">
            ${makes
            .map(
              (m) => `
              <li>
                <button type="button" class="m-item-btn" data-m-make="${escapeHtml(m.id)}">
                  <span class="mega-row-left">
                    <span class="mega-make-badge">${manufacturerLogoHtml(m)}</span>
                    <span class="mega-row-label">${escapeHtml(m.name)}</span>
                  </span>
                  <span class="mega-row-arrow" aria-hidden="true">${ICO.chevron}</span>
                </button>
              </li>
            `
            )
            .join("")}
          </ul>
        `;
      } else if (mState.stage === 1) {
        mobileSeatsDrill.innerHTML = `
          <div class="m-drill-head">
            <button type="button" class="m-drill-back" data-m-back="0">${ICO.left} MANUFACTURERS</button>
            <span class="m-drill-title">${escapeHtml(mk.name)} Models</span>
          </div>
          <ul class="m-list">
            ${mk.models
            .map((rawModel) => {
              const mObj = getModelEntry(mk, rawModel);
              return `
              <li>
                <button type="button" class="m-item-btn" data-m-model="${escapeHtml(mObj.modelName)}">
                  <span class="mega-row-left">
                    <span class="mega-car-thumb">${vehicleThumbHtml(mObj, false)}</span>
                    <span class="mega-row-label">${escapeHtml(mObj.modelName)}</span>
                  </span>
                  <span class="mega-row-arrow" aria-hidden="true">${ICO.chevron}</span>
                </button>
              </li>
            `;
            })
            .join("")}
          </ul>
        `;
      } else {
        const modelObj = getModelEntry(mk, mState.model);
        const mdl = modelObj.modelName;
        const colUrl = "#/seat-covers/" + encodeURIComponent(mk.id) + "/" + encodeURIComponent(slugifyNav(mdl));
        const matches = findSeatCoverProducts(mk, mdl);
        const waMsg = `Hi ROYAL ACCESSORIES, I'd like compatible seat cover options and pricing for my ${mk.name} ${mdl}.`;
        mobileSeatsDrill.innerHTML = `
          <div class="m-drill-head">
            <button type="button" class="m-drill-back" data-m-back="1">${ICO.left} ${escapeHtml(mk.name)}</button>
            <span class="m-drill-title">${escapeHtml(mdl)}</span>
          </div>
          <div class="m-drill-card">
            <div class="mega-col-hero">
              <div class="mega-col-hero-car" style="width:92px;">${vehicleThumbHtml(modelObj, false)}</div>
              <div class="mega-col-compat">
                <strong>${escapeHtml(mk.name + " " + mdl)} Seat Covers</strong>
                <span>${matches.length > 0 ? escapeHtml(matches[0].name + " · " + STORE.formatINR(matches[0].pricePaise)) : "Custom pattern &amp; fitment confirmed on enquiry."}</span>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">
              <a href="${colUrl}" class="btn btn-primary btn-sm">View Collection ${ICO.right}</a>
              ${matches.length === 0
            ? `<a href="${escapeHtml(whatsappUrl(waMsg))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Enquire on WhatsApp</a>`
            : `<a href="#/visit" class="btn btn-outline btn-sm" data-scroll-target="enquiry-form">Book Fitting</a>`
          }
            </div>
          </div>
        `;
      }
    }

    renderProductsList();
    renderMakesColumn();
    syncSeatStageDom();
    renderMobileSeatsDrill();

    function activateMake(makeId) {
      if (!makeId) return;
      if (state.makeId === makeId && state.seatStage >= 2) return;
      state.makeId = makeId;
      state.model = "";
      state.productIdx = 0;
      state.seatStage = 2;
      syncActiveMakeClasses();
      renderModelsColumn();
      syncSeatStageDom();
    }

    function activateModelPreview(mdl) {
      if (!mdl) return;
      if (state.model === mdl && state.seatStage >= 3) return;
      state.model = mdl;
      state.productIdx = 0;
      state.seatStage = 3;
      syncActiveModelClasses();
      renderCollectionColumn();
      syncSeatStageDom();
    }

    // Desktop triggers (click to open/toggle)
    [megaProductsItem, megaSeatsItem].forEach((item) => {
      if (!item) return;
      const key = item.getAttribute("data-mega");
      const trigger = item.querySelector(".nav-mega-trigger");
      if (trigger) {
        trigger.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          clearCascadeTimers();
          if (state.openMenu === key) closeAllMenus();
          else openMenu(key);
        });
      }
    });

    // Manufacturer Level 1 -> Level 2 Models on hover (also click/focus)
    if (megaMakesList) {
      megaMakesList.addEventListener("mouseover", (e) => {
        if (state.openMenu !== "seats") return;
        const btn = e.target.closest("[data-make-id]");
        if (!btn) return;
        const makeId = btn.getAttribute("data-make-id");
        if (makeHoverTimer !== null) window.clearTimeout(makeHoverTimer);
        makeHoverTimer = window.setTimeout(() => {
          makeHoverTimer = null;
          if (state.openMenu === "seats") activateMake(makeId);
        }, 55);
      });
      megaMakesList.addEventListener("mouseleave", () => {
        if (makeHoverTimer !== null) {
          window.clearTimeout(makeHoverTimer);
          makeHoverTimer = null;
        }
      });
      megaMakesList.addEventListener("focusin", (e) => {
        const btn = e.target.closest("[data-make-id]");
        if (btn && state.openMenu === "seats") activateMake(btn.getAttribute("data-make-id"));
      });
      megaMakesList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-make-id]");
        if (!btn) return;
        e.stopPropagation();
        if (makeHoverTimer !== null) {
          window.clearTimeout(makeHoverTimer);
          makeHoverTimer = null;
        }
        activateMake(btn.getAttribute("data-make-id"));
      });
    }

    // Car Model Level 2 -> Level 3 Preview on hover; Click navigates directly to collection
    if (megaModelsList) {
      megaModelsList.addEventListener("mouseover", (e) => {
        if (state.openMenu !== "seats" || state.seatStage < 2) return;
        const btn = e.target.closest("[data-model-name]");
        if (!btn) return;
        const mdl = btn.getAttribute("data-model-name");
        if (modelHoverTimer !== null) window.clearTimeout(modelHoverTimer);
        modelHoverTimer = window.setTimeout(() => {
          modelHoverTimer = null;
          if (state.openMenu === "seats" && state.seatStage >= 2) activateModelPreview(mdl);
        }, 55);
      });
      megaModelsList.addEventListener("mouseleave", () => {
        if (modelHoverTimer !== null) {
          window.clearTimeout(modelHoverTimer);
          modelHoverTimer = null;
        }
      });
      megaModelsList.addEventListener("focusin", (e) => {
        const btn = e.target.closest("[data-model-name]");
        if (btn && state.openMenu === "seats" && state.seatStage >= 2) {
          activateModelPreview(btn.getAttribute("data-model-name"));
        }
      });
      megaModelsList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-model-name]");
        if (!btn) return;
        e.stopPropagation();
        clearCascadeTimers();
        const mdl = btn.getAttribute("data-model-name");
        const mk = getActiveMake();
        if (mk && mdl) {
          window.location.hash = "#/seat-covers/" + encodeURIComponent(mk.id) + "/" + encodeURIComponent(slugifyNav(mdl));
          closeAllMenus();
        }
      });
    }

    window.addEventListener("resize", () => {
      if (state.openMenu === "seats") positionSeatsDropdown();
    });

    // Close mega menu on link click or outside click
    document.addEventListener("click", (e) => {
      if (e.target.closest('[data-mega-close="true"]')) {
        closeAllMenus();
        return;
      }
      if (state.openMenu && !e.target.closest(".nav-mega-item")) {
        closeAllMenus();
      }
    });

    // Keyboard navigation inside desktop mega menus
    document.addEventListener("keydown", (e) => {
      if (!state.openMenu) return;
      if (e.key === "Escape") {
        const activeTrigger = document.querySelector(`.nav-mega-item[data-mega="${state.openMenu}"] .nav-mega-trigger`);
        closeAllMenus();
        if (activeTrigger) activeTrigger.focus();
        return;
      }

      const activeEl = document.activeElement;
      const moveVertical = (container, selector, delta) => {
        if (!container) return false;
        const items = Array.from(container.querySelectorAll(selector));
        if (!items.length) return false;
        const idx = items.indexOf(activeEl);
        const nextIdx = idx < 0 ? 0 : (idx + delta + items.length) % items.length;
        items[nextIdx].focus();
        return true;
      };

      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const delta = e.key === "ArrowDown" ? 1 : -1;
        if (state.openMenu === "products" && megaProductsList && (megaProductsList.contains(activeEl) || activeEl.id === "mega-trigger-products")) {
          e.preventDefault();
          moveVertical(megaProductsList, ".mega-cat-link", delta);
        } else if (state.openMenu === "seats") {
          if (megaMakesList && (megaMakesList.contains(activeEl) || activeEl.id === "mega-trigger-seats")) {
            e.preventDefault();
            moveVertical(megaMakesList, "[data-make-id]", delta);
          } else if (megaModelsList && !megaModelsPanel?.hidden && megaModelsList.contains(activeEl)) {
            e.preventDefault();
            moveVertical(megaModelsList, "[data-model-name]", delta);
          }
        }
      } else if (e.key === "ArrowRight" && state.openMenu === "seats") {
        if (megaMakesList && megaMakesList.contains(activeEl) && state.seatStage >= 2 && megaModelsList) {
          e.preventDefault();
          const target = megaModelsList.querySelector(".is-active") || megaModelsList.querySelector("[data-model-name]");
          if (target) target.focus();
        } else if (megaModelsList && megaModelsList.contains(activeEl) && state.seatStage >= 3 && megaCollectionEl) {
          e.preventDefault();
          const target = megaCollectionEl.querySelector("a, button");
          if (target) target.focus();
        }
      } else if (e.key === "ArrowLeft" && state.openMenu === "seats") {
        if (megaCollectionEl && megaCollectionEl.contains(activeEl) && megaModelsList) {
          e.preventDefault();
          const target = megaModelsList.querySelector(".is-active") || megaModelsList.querySelector("[data-model-name]");
          if (target) target.focus();
        } else if (megaModelsList && megaModelsList.contains(activeEl) && megaMakesList) {
          e.preventDefault();
          const target = megaMakesList.querySelector(".is-active") || megaMakesList.querySelector("[data-make-id]");
          if (target) target.focus();
        }
      }
    });

    // Mobile accordions & drilldown click wiring
    if (mobileMenu) {
      mobileMenu.querySelectorAll(".m-acc-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
          const panelId = btn.getAttribute("aria-controls");
          const panel = panelId ? document.getElementById(panelId) : null;
          if (!panel) return;
          const willOpen = btn.getAttribute("aria-expanded") !== "true";
          btn.setAttribute("aria-expanded", String(willOpen));
          panel.hidden = !willOpen;
          if (panelId === "m-acc-seats" && willOpen) {
            mState.stage = 0;
            renderMobileSeatsDrill();
          }
        });
      });

      if (mobileSeatsDrill) {
        mobileSeatsDrill.addEventListener("click", (e) => {
          const makeBtn = e.target.closest("[data-m-make]");
          if (makeBtn) {
            mState.makeId = makeBtn.getAttribute("data-m-make");
            mState.stage = 1;
            renderMobileSeatsDrill();
            return;
          }
          const modelBtn = e.target.closest("[data-m-model]");
          if (modelBtn) {
            mState.model = modelBtn.getAttribute("data-m-model");
            mState.stage = 2;
            renderMobileSeatsDrill();
            return;
          }
          const backBtn = e.target.closest("[data-m-back]");
          if (backBtn) {
            mState.stage = Number(backBtn.getAttribute("data-m-back") || 0);
            renderMobileSeatsDrill();
          }
        });
      }
    }

    // Re-render Column 3 & mobile drilldown when live product catalogue finishes loading
    window.addEventListener("racex:products-ready", () => {
      if (state.seatStage >= 3) renderCollectionColumn();
      renderMobileSeatsDrill();
    });
  }

  function renderSeatCoversCollectionPage(makeId, modelSlug) {
    const makes = (CFG.navigation && CFG.navigation.seatCoverMakes) || [];
    const make = makes.find((m) => m.id === String(makeId || "").toLowerCase()) || makes[0];
    if (!make) {
      window.location.hash = "#/shop";
      return;
    }
    const targetSlug = String(modelSlug || "").toLowerCase();
    const matchedEntry = make.models.find((m) => slugifyNav(typeof m === "string" ? m : m.modelName) === targetSlug);
    const modelObj = getModelEntry(make, matchedEntry || make.models[0]);
    const model = modelObj.modelName;
    const waMsg = `Hi ROYAL ACCESSORIES, I'd like custom-fit seat covers for ${make.name} ${model}.`;

    appEl.innerHTML = `
      <div class="store-page has-video-bg" id="seat-covers-store-page">
        <div class="shop-video-bg" aria-hidden="true">
          <video id="seat-covers-bg-video" class="shop-video-bg-media" autoplay muted loop playsinline preload="metadata">
            <source src="/assets/videos/seat-covers-bg.mp4" type="video/mp4" />
          </video>
          <div class="shop-video-bg-scrim"></div>
        </div>
        <div class="container">
          ${renderBackBarHtml("#/")}
          <div class="seat-col-banner">
            <div>
              <div class="seat-col-crumb">
                <a href="#/seat-covers">SEAT COVERS</a>
                <span>${ICO.chevron}</span>
                <a href="#/seat-covers/${escapeHtml(make.id)}">${escapeHtml(make.name)}</a>
                <span>${ICO.chevron}</span>
                <span>${escapeHtml(model)}</span>
              </div>
              <h1 class="display-store" data-page-heading tabindex="-1">
                ${escapeHtml(make.name)} <span class="accent-word">${escapeHtml(model)}</span> Seat Covers
              </h1>
              <p class="body-copy" style="margin-top: 12px;">
                Tailored seat covers and upholstery upgrades prepared for the ${escapeHtml(make.name + " " + model)} at our Vijayawada studio.
              </p>
              <p class="page-intro body-copy" style="margin: 8px 0 0;">
                Choose custom-fit seat covers in Nappa leather, art leather or suede for your ${escapeHtml(make.name + " " + model)}. <a href="#/shop">Browse all car accessories</a> or <a href="#/visit">book a studio fitting in Governorpet, Vijayawada</a>.
              </p>
              <div class="seat-col-specs">
                <span class="seat-col-pill">STUDIO INSTALLATION: VIJAYAWADA</span>
                <span class="seat-col-pill">FITMENT: VERIFIED PER MODEL YEAR ON ENQUIRY</span>
                <span class="seat-col-pill">PRICING: LIVE CATALOGUE OR STUDIO QUOTE</span>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:20px;">
                <a href="${escapeHtml(whatsappUrl(waMsg))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" data-cursor="BOOK">Enquire for ${escapeHtml(model)}</a>
                <a href="#/visit" class="btn btn-outline" data-scroll-target="enquiry-form" data-cursor="BOOK">Book Studio Fitting</a>
              </div>
            </div>
            <div class="seat-col-visual">
              <span class="mega-make-badge">${manufacturerLogoHtml(make)}</span>
              ${vehicleThumbHtml(modelObj, true)}
              <span class="mono-label">${escapeHtml(make.name.toUpperCase() + " · " + model.toUpperCase())}</span>
            </div>
          </div>

          <div class="seat-model-tabs" role="navigation" aria-label="${escapeHtml(make.name)} models">
            ${make.models
        .map((rawM) => {
          const mdl = typeof rawM === "string" ? rawM : rawM.modelName;
          return `
              <a href="#/seat-covers/${escapeHtml(make.id)}/${escapeHtml(slugifyNav(mdl))}"
                 class="chip-btn ${mdl === model ? "is-active" : ""}"
                 data-cursor="VIEW">${escapeHtml(mdl)}</a>
            `;
        })
        .join("")}
          </div>

          <div id="seat-collection-grid">
            <div class="inline-banner">CHECKING LIVE SEAT COVER CATALOGUE...</div>
          </div>
        </div>
      </div>
    `;

    const seatBgVideo = document.getElementById("seat-covers-bg-video");
    if (seatBgVideo) {
      if (!reducedMotionQuery.matches) {
        seatBgVideo.muted = true;
        seatBgVideo.playsInline = true;
        const p = seatBgVideo.play();
        if (p && typeof p.catch === "function") p.catch(() => { });
      } else {
        seatBgVideo.pause();
      }
    }

    const gridMount = document.getElementById("seat-collection-grid");
    function paintMatches() {
      if (!gridMount) return;
      const matches = findSeatCoverProducts(make, model);
      if (matches.length > 0) {
        gridMount.innerHTML = `<div class="product-grid">${matches.map((p) => renderProductCardHtml(p)).join("")}</div>`;
        bindQuickAddButtons(gridMount);
      } else {
        gridMount.innerHTML = `
          <div class="inline-banner" style="display:flex; flex-direction:column; align-items:flex-start; gap:14px; padding:24px;">
            <div>
              <strong style="display:block; font-size:16px; color:var(--racex-white); margin-bottom:6px;">
                Custom-Pattern Seat Covers for ${escapeHtml(make.name + " " + model)} — Available on Studio Enquiry
              </strong>
              <p class="body-copy" style="margin:0;">
                There is currently no pre-stocked ready SKU listed in the online catalogue for ${escapeHtml(make.name + " " + model)}.
                Contact ROYAL ACCESSORIES on WhatsApp or visit our Beside New Andhra Hospital, Beside 5th Number Bus Stop, Governorpet, Vijayawada studio to inspect Nappa/art-leather swatches and confirm exact model-year pricing and fitting slots.
              </p>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:12px;">
              <a href="${escapeHtml(whatsappUrl(waMsg))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Enquire on WhatsApp</a>
              <a href="tel:${escapeHtml(CFG.contact.phoneHref || CFG.contact.phoneTel || "+916309941111")}" class="btn btn-outline btn-sm">Call ${escapeHtml(CFG.contact.phoneDisplay || "63099 41111")}</a>
              <a href="#/visit" class="btn btn-outline btn-sm" data-scroll-target="enquiry-form">Book Studio Fitting</a>
            </div>
          </div>
        `;
      }
    }

    if (STORE.isProductsLoaded()) {
      paintMatches();
    } else {
      STORE.ensureProducts()
        .then(() => {
          if (currentRoute === "seat-covers") paintMatches();
        })
        .catch(() => {
          if (currentRoute === "seat-covers") paintMatches();
        });
    }
  }

  // ---- Nav, Scroll, Mobile Menu & Drawer Events ----
  function syncNavScrollState() {
    const y = window.scrollY;
    if (currentRoute === "home") {
      navEl.classList.toggle("is-scrolled", y > 24);
    } else {
      navEl.classList.add("is-solid");
      navEl.classList.add("is-scrolled");
    }
    navEl.classList.remove("is-hidden");
    lastScrollY = y;

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", y > 420);
    }
  }

  function openMobileMenu() {
    mobileMenu.hidden = false;
    document.body.classList.add("menu-open");
    navMenuBtn.setAttribute("aria-expanded", "true");
    mobileMenuClose.focus();
  }

  function closeMobileMenu() {
    if (mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    document.body.classList.remove("menu-open");
    navMenuBtn.setAttribute("aria-expanded", "false");
  }

  window.addEventListener("scroll", syncNavScrollState, { passive: true });
  window.addEventListener("hashchange", resolveRoute);

  navCartBtn.addEventListener("click", openCartDrawer);
  cartDrawerClose.addEventListener("click", closeCartDrawer);
  cartBackdrop.addEventListener("click", closeCartDrawer);
  navMenuBtn.addEventListener("click", openMobileMenu);
  mobileMenuClose.addEventListener("click", closeMobileMenu);
  if (mobileMenu) {
    mobileMenu.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMobileMenu();
    });
  }

  function getHeroFinalScrollTop() {
    const heroWrapper = document.getElementById("section-hero");
    if (!heroWrapper) return 0;
    const heroStage = heroWrapper.querySelector(".sticky-stage");
    const heroStageH = heroStage ? heroStage.offsetHeight : window.innerHeight;
    const heroTop = heroWrapper.getBoundingClientRect().top + window.scrollY;
    return Math.max(0, Math.round(heroTop + Math.max(0, heroWrapper.offsetHeight - heroStageH)));
  }

  function scrollToHeroFinalFrame() {
    const lastIdx = Math.max(0, CFG.frames.hero.count - 1);
    loadSingleFrame("hero", lastIdx);
    const targetY = getHeroFinalScrollTop();
    window.scrollTo({
      top: targetY,
      behavior: reducedMotionQuery.matches ? "auto" : "smooth"
    });
  }

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
  });

  const floatingHomeBtn = document.getElementById("floating-home");
  if (floatingHomeBtn) {
    floatingHomeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (currentRoute === "home" && document.getElementById("section-hero")) {
        scrollToHeroFinalFrame();
      } else {
        pendingHeroFinalJump = true;
        window.location.hash = "#/";
      }
    });
  }

  // Delegated universal BACK button handler across all inner pages
  document.addEventListener("click", (e) => {
    const backBtn = e.target.closest("[data-back-btn]");
    if (!backBtn) return;
    e.preventDefault();
    goBackInRouter(backBtn.getAttribute("data-back-fallback"));
  });

  // Same-route smooth scroll for Services/Pricing/Visit links
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-scroll-target]");
    if (!link) return;
    const targetKey = link.getAttribute("data-scroll-target");
    const idMap = {
      services: "section-services",
      "seat-covers-interior": "section-dismantle",
      about: "section-services",
      visit: "section-visit",
      "enquiry-form": "enquiry-form"
    };
    if (targetKey === "seat-covers-interior") {
      if (currentRoute === "home") {
        e.preventDefault();
        closeMobileMenu();
        openShowroomHotspot("seat-covers");
        return;
      }
      pendingShowroomHotspot = "seat-covers";
      return;
    }
    const targetId = idMap[targetKey];
    if (currentRoute === "home" && targetId) {
      e.preventDefault();
      closeMobileMenu();
      const el = document.getElementById(targetId);
      if (el) {
        const href = link.getAttribute("href");
        if (href && href.startsWith("#/")) {
          syncNavActiveLinks(href.replace(/^#/, ""));
        }
        scrollToWithNavOffset(el, { instant: true, settle: true });
      }
    }
  });

  // Clean-path navigation: intercept internal hash/path links so the address
  // bar shows canonical paths (/shop, /product/slug) while the SPA renders.
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target && e.target.nodeType === 1 ? e.target.closest("a[href]") : null;
    if (!link) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;
    const href = link.getAttribute("href") || "";
    let routePath = null;
    if (href.startsWith("#/")) {
      routePath = href.slice(1);
    } else if (
      href.startsWith("/") &&
      !href.startsWith("//") &&
      !/^\/(api|assets|app|f2|f3|f4|f5|draco|car-colors|generated-products)\//.test(href) &&
      !/\.[a-z0-9]{2,5}(\?|#|$)/i.test(href)
    ) {
      routePath = href;
    }
    if (routePath == null) return;
    e.preventDefault();
    closeMobileMenu();
    navigateToPath(routePath);
  });

  window.addEventListener("popstate", resolveRoute);

  // Escape & Focus trap for Cart Drawer + Mobile Menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!cartDrawer.hidden) closeCartDrawer();
      else if (!mobileMenu.hidden) closeMobileMenu();
    } else if (e.key === "Tab" && !cartDrawer.hidden) {
      const focusables = cartDrawer.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])');
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  reducedMotionQuery.addEventListener("change", () => {
    updateMotionClasses();
    resolveRoute();
  });
  finePointerQuery.addEventListener("change", updateMotionClasses);

  function initRoyalCinemaBand() {
    const band = document.getElementById("royal-cinema-band");
    const scaler = document.getElementById("royal-cinema-scaler");
    const video = document.getElementById("royal-mask-video");
    if (!band || !scaler) return;

    let isBandVisible = false;
    let scrollRaf = null;

    function syncRoyalVideoPlayback() {
      if (!video) return;
      if (reducedMotionQuery.matches) {
        video.pause();
        scaler.style.setProperty("--royal-scroll-scale", "1");
        return;
      }
      video.muted = true;
      video.playsInline = true;
      if (isBandVisible) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => { });
        }
      }
    }

    function updateRoyalScrollScale() {
      scrollRaf = null;
      if (reducedMotionQuery.matches) {
        scaler.style.setProperty("--royal-scroll-scale", "1");
        return;
      }
      const rect = band.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      const totalTravel = vh + rect.height;
      const progress = totalTravel > 0 ? clamp((vh - rect.top) / totalTravel, 0, 1) : 0;
      const scale = 1.04 - progress * 0.14;
      scaler.style.setProperty("--royal-scroll-scale", scale.toFixed(4));
    }

    function scheduleRoyalScale() {
      if (scrollRaf === null) {
        scrollRaf = requestAnimationFrame(updateRoyalScrollScale);
      }
    }

    if ("IntersectionObserver" in window) {
      if (!reducedMotionQuery.matches) {
        band.classList.add("js-royal-reveal");
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isBandVisible = entry.isIntersecting;
            if (entry.isIntersecting) {
              band.classList.add("is-revealed");
              syncRoyalVideoPlayback();
              scheduleRoyalScale();
            } else if (video && !video.paused) {
              video.pause();
            }
          });
        },
        { threshold: 0.12 }
      );
      io.observe(band);
    } else {
      isBandVisible = true;
      band.classList.add("is-revealed");
      syncRoyalVideoPlayback();
    }

    window.addEventListener("scroll", scheduleRoyalScale, { passive: true });
    window.addEventListener("resize", scheduleRoyalScale, { passive: true });
    reducedMotionQuery.addEventListener("change", () => {
      if (reducedMotionQuery.matches) {
        band.classList.add("is-revealed");
      }
      syncRoyalVideoPlayback();
      scheduleRoyalScale();
    });

    updateRoyalScrollScale();
  }

  // ---- Boot ----
  updateMotionClasses();
  initCustomCursor();
  syncGlobalChrome();
  initMegaMenus();
  preloadServiceImages();
  initRoyalCinemaBand();
  STORE.auth.refreshSession().then(() => {
    updateAuthLinks();
    if (currentRoute === "account") renderAccountPage();
    else if (currentRoute === "admin") renderAdminPage();
    else if (currentRoute === "login" && STORE.auth.getUser()) {
      window.location.hash = STORE.auth.isStaff() ? "#/admin" : "#/account";
    }
  });
  STORE.ensureProducts()
    .then(() => {
      updateCartBadges();
      window.dispatchEvent(new CustomEvent("racex:products-ready"));
    })
    .catch(() => { });
  resolveRoute();
})();
