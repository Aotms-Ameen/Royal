/**
 * Crisp 3D Quaternion Sphere InfiniteMenu (zero WebGL2 atlas/moiré artifacts).
 * Renders native hardware-accelerated <img> tiles with exact Fibonacci-sphere
 * layout, drag inertia, pull-back zoom, autoplay, keyboard nav, grayscale/dim
 * focus, and smooth snap-to-center physics.
 */

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const normalize = (v) => {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
};
const quatMultiply = (a, b) => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
];
const quatAxisAngle = (axis, angle) => {
  const s = Math.sin(angle / 2);
  return [axis[0] * s, axis[1] * s, axis[2] * s, Math.cos(angle / 2)];
};
const quatNormalize = (q) => {
  const len = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / len, q[1] / len, q[2] / len, q[3] / len];
};
const rotate = (q, v) => {
  const t = cross(q, v).map((x) => x * 2);
  const u = cross(q, t);
  return [v[0] + q[3] * t[0] + u[0], v[1] + q[3] * t[1] + u[1], v[2] + q[3] * t[2] + u[2]];
};

const FRONT = [0, 0, 1];

const fibonacciSphere = (count) => {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    return [Math.cos(golden * i) * ring, y, Math.sin(golden * i) * ring];
  });
};

const resolveSrc = (raw) => {
  const s = String(raw || '').trim();
  if (!s) return '';
  return /^(https?:|data:|\/)/i.test(s) ? s : `/${s}`;
};

export function mountInfiniteMenu(container, items = [], opts = {}) {
  if (!container || !items.length) return () => {};

  const s = {
    // Cap visible DOM sphere tiles at 64 (or items.length) for silky 60fps & zero overlap
    count: clamp(Math.min(items.length, Math.round(opts.count ?? 64)), 12, 64),
    tileSize: clamp(opts.tileSize ?? 0.63, 0.35, 1.0),
    roundness: clamp(opts.roundness ?? 0.2, 0, 1),
    pullBack: clamp(opts.pullBack ?? 1, 0, 2),
    inertia: clamp(opts.inertia ?? 0.6, 0, 1),
    autoplay: Math.max(0, opts.autoplay ?? 3),
    grayscale: opts.grayscale !== false,
    dim: clamp(opts.dim ?? 0.5, 0, 1),
    intro: opts.intro !== false,
    accentColor: opts.accentColor || '#fbc131',
  };

  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = 'infinite-menu';
  root.tabIndex = 0;
  root.setAttribute('role', 'group');
  root.setAttribute('aria-roledescription', 'carousel');
  root.setAttribute('aria-label', 'All products 3D showcase');
  root.style.setProperty('--infinite-menu-text', '#ffffff');
  root.style.setProperty('--infinite-menu-accent', s.accentColor);
  root.style.setProperty('--infinite-menu-on-accent', '#120f17');
  root.style.setProperty('--infinite-menu-shadow', '0 2px 18px rgba(0, 0, 0, 0.72)');

  const stage = document.createElement('div');
  stage.className = 'infinite-menu__stage';
  stage.style.cssText =
    'position:absolute;inset:0;overflow:hidden;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;';
  root.appendChild(stage);

  const info = document.createElement('div');
  info.className = 'infinite-menu__info';
  info.setAttribute('data-moving', 'true');
  info.setAttribute('data-layout', 'side');
  info.style.zIndex = '400';

  const titleEl = document.createElement('h2');
  titleEl.className = 'infinite-menu__title';
  const descEl = document.createElement('p');
  descEl.className = 'infinite-menu__description';
  const actionEl = document.createElement('a');
  actionEl.className = 'infinite-menu__action';
  actionEl.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  info.append(titleEl, descEl, actionEl);
  root.appendChild(info);
  container.appendChild(root);

  const points = fibonacciSphere(s.count);
  const tileNodes = points.map((pt, i) => {
    const item = items[i % items.length];
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'infinite-menu__tile';
    el.setAttribute('aria-label', item.title || 'View product');
    el.style.cssText =
      'position:absolute;left:50%;top:50%;padding:0;border:1px solid rgba(255,255,255,0.12);' +
      'background:#0d0d10;overflow:hidden;cursor:pointer;will-change:transform,opacity;' +
      `border-radius:${Math.round(s.roundness * 50)}%;transform-origin:center center;` +
      'box-shadow:0 18px 42px -12px rgba(0,0,0,0.82);backface-visibility:hidden;';

    const img = document.createElement('img');
    img.src = resolveSrc(item.image);
    img.alt = item.title || '';
    img.draggable = false;
    img.decoding = 'async';
    img.style.cssText =
      'display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;user-select:none;';
    // Switch extreme widescreen/tall images (e.g. 3:1 window film rolls) to contain so zero blurry crop
    img.addEventListener('load', () => {
      const ar = img.naturalWidth / Math.max(1, img.naturalHeight);
      if (ar > 1.75 || ar < 0.57) {
        img.style.objectFit = 'contain';
        img.style.padding = '8%';
      }
    });
    el.appendChild(img);
    stage.appendChild(el);
    return { el, img, pt, item, idx: i % items.length };
  });

  const reduce = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const drag = { active: false, id: -1, x: 0, y: 0, dx: 0, dy: 0, moved: 0, start: 0 };
  const state = {
    width: Math.max(1, root.clientWidth),
    height: Math.max(1, root.clientHeight),
    orientation: quatNormalize([0.06, -0.25, 0, 1]),
    axis: [0, 1, 0],
    speed: s.intro && !reduce ? 2.4 : 0,
    target: 0,
    front: 0,
    shown: -1,
    moving: true,
    hovered: false,
    focused: false,
    idle: 0,
    pull: 0,
    layout: 'side',
  };

  let raf = 0;
  let timer = 0;
  let last = 0;
  let visible = true;
  let alive = true;

  const updateOverlay = (itemIdx) => {
    const item = items[itemIdx % items.length];
    if (!item) return;
    titleEl.textContent = item.title || '';
    descEl.textContent = item.description || '';
    actionEl.href = item.link || '#/shop';
    actionEl.setAttribute('aria-label', item.title ? `Open ${item.title}` : 'Open product');
    root.setAttribute('aria-label', item.title || 'All products 3D showcase');
  };

  const nearest = () => {
    let best = 0;
    let bestZ = -2;
    for (let i = 0; i < tileNodes.length; i++) {
      const z = rotate(state.orientation, tileNodes[i].pt)[2];
      if (z > bestZ) {
        bestZ = z;
        best = i;
      }
    }
    return best;
  };

  const neighbor = (from, dir) => {
    const origin = rotate(state.orientation, tileNodes[from].pt);
    let best = (from + 1) % tileNodes.length;
    let bestScore = Infinity;
    for (let i = 0; i < tileNodes.length; i++) {
      if (i === from) continue;
      const c = rotate(state.orientation, tileNodes[i].pt);
      if (c[2] < -0.1) continue;
      const dx = c[0] - origin[0];
      const dy = c[1] - origin[1];
      const len = Math.hypot(dx, dy);
      if (len < 0.0001) continue;
      const align = (dx * dir[0] + dy * dir[1]) / len;
      if (align < 0.45) continue;
      const score = len * (2.2 - align);
      if (score < bestScore) {
        bestScore = score;
        best = i;
      }
    }
    return best;
  };

  const goTo = (index) => {
    if (index < 0 || index >= tileNodes.length) return;
    state.target = index;
    state.speed = 0;
    state.idle = 0;
    wake();
  };

  const activate = (index) => {
    const node = tileNodes[index];
    if (node && node.item && node.item.link) {
      window.location.hash = node.item.link.replace(/^#?/, '#');
    }
  };

  const renderTiles = () => {
    const minSide = Math.min(state.width, state.height);
    const activeTilePx = clamp(Math.round(minSide * 0.56), 190, 340);
    const sphereR = minSide * 0.46 * (1 - state.pull * 0.14 * s.pullBack);
    const radiusHalf = Math.round(activeTilePx * 0.5);
    root.style.setProperty('--infinite-menu-tile', `${radiusHalf}px`);

    const mode = state.width / 2 - radiusHalf < 130 ? 'stacked' : 'side';
    if (mode !== state.layout) {
      state.layout = mode;
      info.setAttribute('data-layout', mode);
    }

    const shiftY = mode === 'stacked' ? -44 : 0;

    for (let i = 0; i < tileNodes.length; i++) {
      const node = tileNodes[i];
      const p = rotate(state.orientation, node.pt);
      const z = p[2];

      if (z < -0.15) {
        node.el.style.opacity = '0';
        node.el.style.pointerEvents = 'none';
        node.el.style.visibility = 'hidden';
        continue;
      }

      const focus = clamp((z - 0.88) / 0.12, 0, 1);
      const smoothFocus = focus * focus * (3 - 2 * focus);
      const baseScale = 0.28 + 0.72 * Math.max(0, z);
      const finalSize = Math.round(
        activeTilePx * (baseScale * 0.52 + smoothFocus * 0.48)
      );
      const persp = 1 / (1 - z * 0.22);
      const tx = p[0] * sphereR * persp;
      const ty = -p[1] * sphereR * persp + shiftY;
      const alpha = clamp((z + 0.08) / 0.45, 0, 1) * (1 - s.dim * 0.45 * (1 - smoothFocus));

      node.el.style.visibility = 'visible';
      node.el.style.width = `${finalSize}px`;
      node.el.style.height = `${finalSize}px`;
      node.el.style.transform = `translate3d(${(tx - finalSize * 0.5).toFixed(1)}px, ${(ty - finalSize * 0.5).toFixed(1)}px, 0)`;
      node.el.style.zIndex = String(Math.round((z + 1) * 150));
      node.el.style.opacity = alpha.toFixed(3);
      node.el.style.pointerEvents = z > 0.2 ? 'auto' : 'none';
      node.el.style.borderColor =
        smoothFocus > 0.65 ? 'rgba(251, 193, 49, 0.75)' : 'rgba(255, 255, 255, 0.10)';
      node.el.style.filter =
        smoothFocus > 0.85
          ? 'none'
          : `grayscale(${(s.grayscale ? (1 - smoothFocus) * 0.95 : 0).toFixed(2)}) brightness(${(
              1 -
              s.dim * 0.55 * (1 - smoothFocus)
            ).toFixed(2)})`;
    }
  };

  const frame = (now) => {
    raf = 0;
    if (!alive || !visible) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    const minSide = Math.min(state.width, state.height);

    if (drag.active) {
      if (drag.dx || drag.dy) {
        const len = Math.hypot(drag.dx, drag.dy);
        const angle = (len / minSide) * 2.4;
        const axis = normalize([drag.dy, drag.dx, 0]);
        state.orientation = quatNormalize(quatMultiply(quatAxisAngle(axis, angle), state.orientation));
        const blend = 1 - Math.exp(-dt * 28);
        state.axis = normalize(state.axis.map((val, i) => val + (axis[i] - val) * blend));
        state.speed += (angle / dt - state.speed) * blend;
        drag.dx = 0;
        drag.dy = 0;
      } else {
        state.speed *= Math.exp(-dt * 12);
      }
    } else {
      if (state.speed > 0.002) {
        state.orientation = quatNormalize(quatMultiply(quatAxisAngle(state.axis, state.speed * dt), state.orientation));
        state.speed *= Math.exp(-dt * (6 - 4.8 * s.inertia));
      } else {
        state.speed = 0;
      }
      const goal = state.target >= 0 ? state.target : nearest();
      const cur = rotate(state.orientation, tileNodes[goal].pt);
      const ang = Math.acos(clamp(dot(cur, FRONT), -1, 1));
      const pullAmt = clamp(1 - state.speed / 1.4, 0, 1);
      if (ang > 0.001 && pullAmt > 0) {
        const axis = cross(cur, FRONT);
        const step = ang * (1 - Math.exp(-dt * (state.target >= 0 ? 7 : 8.5))) * pullAmt;
        if (Math.hypot(axis[0], axis[1], axis[2]) > 1e-6) {
          state.orientation = quatNormalize(quatMultiply(quatAxisAngle(normalize(axis), step), state.orientation));
        }
      } else if (state.target >= 0 && state.speed === 0) {
        state.target = -1;
      }
      state.front = goal;
    }

    const settledAng = Math.acos(clamp(rotate(state.orientation, tileNodes[state.front].pt)[2], -1, 1));
    const moving = drag.active || state.speed > 0.06 || settledAng > 0.015;
    if (moving !== state.moving) {
      state.moving = moving;
      info.setAttribute('data-moving', String(moving));
    }
    if (!moving && tileNodes[state.front].idx !== state.shown) {
      state.shown = tileNodes[state.front].idx;
      updateOverlay(state.shown);
    }

    const wantPull = drag.active ? 1 : clamp(state.speed / 2.2, 0, 1);
    state.pull += (wantPull - state.pull) * (1 - Math.exp(-dt * 8));

    if (s.autoplay > 0 && !moving && !state.hovered && !state.focused && !reduce) {
      state.idle += dt;
      if (state.idle >= s.autoplay) {
        state.idle = 0;
        goTo(neighbor(state.front, [1, 0]));
      }
    } else {
      state.idle = 0;
    }

    renderTiles();

    const busy = moving || Math.abs(wantPull - state.pull) > 0.005;
    if (busy) raf = requestAnimationFrame(frame);
    else {
      last = 0;
      if (s.autoplay > 0 && !state.hovered && !state.focused && !reduce) {
        clearTimeout(timer);
        timer = window.setTimeout(wake, Math.max(16, (s.autoplay - state.idle) * 1000));
      }
    }
  };

  const wake = () => {
    clearTimeout(timer);
    if (raf || !alive || !visible) return;
    raf = requestAnimationFrame(frame);
  };

  // Click individual tiles: if active, open product; otherwise rotate smoothly to front
  tileNodes.forEach((node, i) => {
    node.el.addEventListener('click', (e) => {
      if (drag.moved > 6) {
        e.preventDefault();
        return;
      }
      if (i === state.front && !state.moving) activate(i);
      else goTo(i);
    });
  });

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.active = true;
    drag.id = e.pointerId;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.dx = 0;
    drag.dy = 0;
    drag.moved = 0;
    drag.start = performance.now();
    state.target = -1;
    stage.style.cursor = 'grabbing';
    wake();
  };
  const onPointerMove = (e) => {
    if (!drag.active || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.dx += dx;
    drag.dy += dy;
    drag.moved += Math.hypot(dx, dy);
    wake();
  };
  const onPointerUp = (e) => {
    if (!drag.active || e.pointerId !== drag.id) return;
    drag.active = false;
    stage.style.cursor = 'grab';
    wake();
  };
  const onKeyDown = (e) => {
    const dirs = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    if (dirs[e.key]) {
      e.preventDefault();
      goTo(neighbor(state.target >= 0 ? state.target : state.front, dirs[e.key]));
    } else if (e.key === 'Enter' && e.target === root) {
      e.preventDefault();
      activate(state.front);
    }
  };
  const onEnter = () => { state.hovered = true; };
  const onLeave = () => { state.hovered = false; wake(); };
  const onFocusIn = () => { state.focused = true; };
  const onFocusOut = (e) => {
    if (root.contains(e.relatedTarget)) return;
    state.focused = false;
    wake();
  };

  const resize = () => {
    state.width = Math.max(1, root.clientWidth);
    state.height = Math.max(1, root.clientHeight);
    renderTiles();
    wake();
  };

  stage.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  root.addEventListener('keydown', onKeyDown);
  root.addEventListener('pointerenter', onEnter);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('focusin', onFocusIn);
  root.addEventListener('focusout', onFocusOut);

  const ro = new ResizeObserver(resize);
  ro.observe(root);
  const io = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    if (visible) {
      last = 0;
      wake();
    }
  });
  io.observe(root);

  updateOverlay(0);
  resize();

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    stage.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    root.removeEventListener('keydown', onKeyDown);
    root.removeEventListener('pointerenter', onEnter);
    root.removeEventListener('pointerleave', onLeave);
    root.removeEventListener('focusin', onFocusIn);
    root.removeEventListener('focusout', onFocusOut);
    ro.disconnect();
    io.disconnect();
  };
}
