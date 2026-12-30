import * as THREE from "three";

/**
 * JARVIS orb — a compact Three.js visualiser that reuses the existing `three`
 * dependency and the RaceX gold palette. It renders a displaced energy core,
 * a wireframe shell, orbit rings and particles that react to the assistant
 * state (idle / listening / processing / speaking / error) and voice level.
 *
 * If WebGL is unavailable the canvas falls back to a pure-CSS orb.
 */

const STATE_INDEX = {
  idle: 0,
  listening: 1,
  processing: 2,
  speaking: 3,
  error: 4,
};

const CORE_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uLevel;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vPulse;

  float wave(vec3 p, float t) {
    float a = sin(p.x * 3.1 + t * 1.7) * sin(p.y * 2.7 - t * 1.3) * sin(p.z * 3.3 + t * 1.1);
    float b = sin((p.x + p.y + p.z) * 5.5 + t * 2.3) * 0.35;
    return a + b;
  }

  void main() {
    float pulse = wave(position, uTime);
    float amp = mix(0.045, 0.17, uLevel);
    vec3 displaced = position + normal * (pulse * amp);

    vPulse = pulse;
    vNormal = normalize(normalMatrix * normal);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT = /* glsl */ `
  uniform float uLevel;
  uniform float uState;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vPulse;

  void main() {
    vec3 gold = vec3(0.988, 0.757, 0.192);   // #FBC131
    vec3 deep = vec3(0.424, 0.282, 0.035);   // #6C4809
    vec3 ember = vec3(0.800, 0.404, 0.118);
    vec3 red = vec3(0.969, 0.067, 0.071);    // #F71112
    vec3 white = vec3(0.996, 0.996, 0.996);

    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 2.2);
    float core = smoothstep(-0.4, 0.9, vPulse + uLevel * 0.6);

    vec3 base = mix(deep, ember, 0.55 + 0.45 * vPulse);
    vec3 color = mix(base, gold, core * (0.55 + uLevel * 0.45));
    color += gold * fresnel * 0.9;
    color += white * pow(core, 4.0) * 0.35;

    if (uState > 3.5) {
      color = mix(color, red, 0.62);
    } else if (uState > 2.5) {
      color = mix(color, white, 0.16 * uLevel);
    } else if (uState > 1.5) {
      color += gold * fresnel * 0.35;
    } else if (uState > 0.5) {
      color = mix(color, gold, 0.2);
    }

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

function createFallback() {
  return {
    setState() {},
    setLevel() {},
    resize() {},
    start() {},
    stop() {},
    dispose() {},
  };
}

export function createJarvisOrb(canvas) {
  if (!canvas) return createFallback();

  const reducedMotion = () =>
    document.body.classList.contains("reduced-motion") ||
    (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  } catch (error) {
    canvas.classList.add("jarvis-orb-fallback");
    return createFallback();
  }

  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 20);
  camera.position.set(0, 0, 3.55);

  const group = new THREE.Group();
  scene.add(group);

  const uniforms = {
    uTime: { value: 0 },
    uLevel: { value: 0 },
    uState: { value: 0 },
  };

  const coreGeometry = new THREE.IcosahedronGeometry(1, 4);
  const coreMaterial = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: CORE_VERTEX,
    fragmentShader: CORE_FRAGMENT,
  });
  const core = new THREE.Mesh(coreGeometry, coreMaterial);
  group.add(core);

  const wireGeometry = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.34, 1));
  const wireMaterial = new THREE.LineBasicMaterial({ color: 0xcc9c2d, transparent: true, opacity: 0.3 });
  const wire = new THREE.LineSegments(wireGeometry, wireMaterial);
  group.add(wire);

  const ringMaterialA = new THREE.MeshBasicMaterial({ color: 0xfbc131, transparent: true, opacity: 0.55 });
  const ringMaterialB = new THREE.MeshBasicMaterial({ color: 0xcc9c2d, transparent: true, opacity: 0.24 });
  const ringGeometryA = new THREE.TorusGeometry(1.62, 0.007, 8, 128);
  const ringGeometryB = new THREE.TorusGeometry(1.84, 0.005, 8, 128);
  const ringA = new THREE.Mesh(ringGeometryA, ringMaterialA);
  const ringB = new THREE.Mesh(ringGeometryB, ringMaterialB);
  ringA.rotation.x = 1.15;
  ringA.rotation.y = 0.2;
  ringB.rotation.x = -0.9;
  ringB.rotation.y = 0.55;
  group.add(ringA, ringB);

  const particleCount = 70;
  const particlePositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    const radius = 1.5 + Math.random() * 0.55;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    particlePositions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
  const particleMaterial = new THREE.PointsMaterial({
    color: 0xfbc131,
    size: 0.03,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  group.add(particles);

  let running = false;
  let shouldRun = false;
  let rafId = 0;
  let lastTime = 0;
  let elapsed = 0;
  let currentLevel = 0;
  let targetLevel = 0;
  let currentState = 0;

  function resize() {
    const width = canvas.clientWidth || canvas.parentElement?.clientWidth || 132;
    const height = canvas.clientHeight || canvas.parentElement?.clientHeight || 132;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function frame(now) {
    if (!running) return;
    rafId = requestAnimationFrame(frame);

    const dt = Math.min((now - lastTime) / 1000 || 0.016, 0.05);
    lastTime = now;

    const calm = reducedMotion();
    const speed = calm ? 0.25 : 1;
    elapsed += dt * speed;

    let level = targetLevel;
    if (currentState === STATE_INDEX.speaking && level < 0.08) {
      // Synthetic speech envelope when the UI does not feed analyser levels.
      level = 0.34 + 0.24 * Math.sin(elapsed * 7.3) + 0.12 * Math.sin(elapsed * 13.1 + 1.2);
    } else if (currentState === STATE_INDEX.listening && level < 0.08) {
      level = 0.18 + 0.1 * Math.sin(elapsed * 2.6);
    }
    level = THREE.MathUtils.clamp(level, 0, 1);
    currentLevel += (level - currentLevel) * Math.min(1, dt * 9);

    uniforms.uTime.value = elapsed;
    uniforms.uLevel.value = currentLevel;
    uniforms.uState.value = currentState;

    const spin =
      currentState === STATE_INDEX.processing
        ? 2.4
        : currentState === STATE_INDEX.speaking
          ? 1.2
          : currentState === STATE_INDEX.listening
            ? 0.85
            : 0.42;

    group.rotation.y += dt * spin * speed;
    group.rotation.x = Math.sin(elapsed * 0.35) * 0.16;
    wire.rotation.y -= dt * spin * 0.6 * speed;
    wire.rotation.z += dt * 0.18 * speed;
    ringA.rotation.z += dt * (currentState === STATE_INDEX.processing ? 1.7 : 0.55) * speed;
    ringB.rotation.z -= dt * (currentState === STATE_INDEX.processing ? 1.2 : 0.4) * speed;
    particles.rotation.y -= dt * 0.12 * speed;

    const breathe = 1 + Math.sin(elapsed * 1.7) * 0.015 + currentLevel * 0.05;
    core.scale.setScalar(breathe);

    renderer.render(scene, camera);
  }

  function start() {
    shouldRun = true;
    if (running) return;
    running = true;
    lastTime = performance.now();
    resize();
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    shouldRun = false;
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  const resizeObserver =
    typeof ResizeObserver === "function"
      ? new ResizeObserver(() => {
          if (running) resize();
        })
      : null;
  if (resizeObserver) resizeObserver.observe(canvas.parentElement || canvas);

  const onVisibility = () => {
    if (document.hidden) {
      if (running) {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else if (shouldRun && !running) {
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  function dispose() {
    stop();
    document.removeEventListener("visibilitychange", onVisibility);
    if (resizeObserver) resizeObserver.disconnect();
    coreGeometry.dispose();
    coreMaterial.dispose();
    wireGeometry.dispose();
    wireMaterial.dispose();
    ringGeometryA.dispose();
    ringGeometryB.dispose();
    ringMaterialA.dispose();
    ringMaterialB.dispose();
    particleGeometry.dispose();
    particleMaterial.dispose();
    renderer.dispose();
  }

  return {
    setState(stateName) {
      currentState = STATE_INDEX[stateName] ?? 0;
    },
    setLevel(value) {
      targetLevel = THREE.MathUtils.clamp(Number(value) || 0, 0, 1);
    },
    resize,
    start,
    stop,
    dispose,
  };
}
