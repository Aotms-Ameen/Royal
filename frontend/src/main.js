import './styles/racex-brand.css';
import './styles/styles.css';
import './styles/showroom3d.css';
import './styles/ChromaGrid.css';
import './styles/PixelCard.css';
import './styles/InfiniteMenu.css';
import './styles/ShopCardEffects.css';
import './styles/SwarmCursor.css';
import './styles/AdminConsole.css';
import './styles/SeoSections.css';
import './jarvis/jarvis.css';
import './styles/layout-fixes.css';
import { mountIndexShell } from './components/indexHtml.js';
import { createHeroGoldShaderScene } from './three/HeroGoldShaderScene.js';
import { initJarvis } from './jarvis/jarvis.js';
import './seo/runtime.js';
import './seo/analytics.js';

// 1. Render complete index.html DOM shell via JavaScript
mountIndexShell();

// 1a. Mount the floating JARVIS voice assistant after the shell exists
initJarvis();

// 1b. Expose safe frontend-only API env vars to the classic app scripts
window.__ROYAL_ENV__ = {
  // A built site always calls its own address and vercel.json forwards /api.
  // Calling the server directly would be refused by the security policy and
  // would lose the sign-in cookie.
  apiBaseUrl: import.meta.env.PROD ? '/api/v1' : import.meta.env.VITE_API_BASE_URL || '/api/v1',
  apiFallbackBaseUrl: import.meta.env.VITE_API_FALLBACK_URL || 'http://localhost:4000/api/v1',
};

// 2. Register Three.js ShaderMaterial port of createHeroGoldRenderer
//    and lazy-load optional menu helper only when needed.
window.ROYAL_THREE = {
  createHeroGoldRenderer: createHeroGoldShaderScene,
  mountInfiniteMenu: (...args) =>
    import('./three/infiniteMenu.js').then((mod) => mod.mountInfiniteMenu(...args)),
};

// 3. Load converted storefront scripts sequentially in exact original dependency order
async function bootScripts() {
  const scripts = [
    '/app/config.js',
    '/app/api.js',
    '/app/products.js',
    '/app/store.js',
    '/app/main.js',
  ];
  for (const src of scripts) {
    await new Promise((resolve, reject) => {
      const s = document.createElement('script');
      // A new address per release, so nobody runs last week's script with today's styles.
      s.src = `${src}?v=${__BUILD_ID__}`;
      s.async = false;
      s.onload = resolve;
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.body.appendChild(s);
    });
  }
}

// 4. Load the interactive showroom module in the background after initial boot
//    (public/app/main.js listens for `racex:showroom3d-ready`).
function loadShowroomDeferred() {
  const load = () => {
    import('./three/showroom3d.js').catch((err) => {
      console.error('[RACEX SHOWROOM LOAD ERROR]', err);
    });
  };
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(load, { timeout: 1200 });
  } else {
    window.setTimeout(load, 150);
  }
}

bootScripts()
  .then(loadShowroomDeferred)
  .catch((err) => {
    console.error('[ROYAL THREEJS BOOT ERROR]', err);
  });

// Was an inline oncontextmenu=""; the security policy allows no inline scripts.
document.addEventListener('contextmenu', (event) => {
  if (event.target instanceof Element && event.target.closest('[data-no-menu]')) event.preventDefault();
});
