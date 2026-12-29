/**
 * RACEX — Multi-Zone 3D Seat Cover Material & UV-Seam Panel Classifier
 *
 * Inside `racex-cabin-3d.glb`, `NODE[157]` (`AO_Leather_Seats`, 34,207 verts)
 * is UV-unwrapped along every stitched leather seam (178 discrete UV-seam
 * connected components). Each component maps cleanly to one of 11 anatomical
 * seat zones across front driver, front passenger, and rear left/centre/right
 * seats.
 *
 * A lightweight `onBeforeCompile` PBR fragment shader renders:
 *   - Exact 11-zone multi-colour panel mapping + optional upper-yoke/chest splits
 *   - Material surface micro-texture (Nappa Leather / Alcantara / Woven Fabric)
 *   - Procedural quilting & stitching styles (OEM / Diamond / Horizontal /
 *     Vertical / Hexagonal / Premium Double Stitching) in live stitching colour
 *   - Optional raised contour piping along real stitched panel seams
 *
 * All changes update instantaneously via shader uniforms with zero recompilation
 * while preserving 100% of Three.js PBR normal mapping, roughness, shadows,
 * reflections, and hover emissive highlights.
 */

import * as THREE from "three";

export const SEAT_ZONE_NAMES = [
  "headrestFront",
  "headrestSide",
  "shoulderUpper",
  "shoulderCrown",
  "backrestCenter",
  "backrestWing",
  "backrestBolster",
  "cushionCenter",
  "cushionWing",
  "cushionBolster",
  "outerBack"
];

export const SPLIT_MODES = {
  none: 0,
  "nexon-chest": 1,
  "upper-yoke": 2,
  "venue-yoke": 3
};

/**
 * Classifies one UV-seam connected component of the cabin seat leather mesh
 * into one of the 11 anatomical zone indices (`0..10`).
 *
 * @param {Object} c Component statistics
 * @returns {number} Zone index `0..10`
 */
export function classifySeatComponent(c) {
  const {
    cx,
    cy,
    cz,
    minX,
    maxX,
    minY,
    maxY,
    maxZ,
    avgNx,
    avgNy,
    avgNz,
    pctPosZ,
    pctNegY,
    pctAbsX
  } = c;
  const isFront = cz > -0.42;
  const widthX = maxX - minX;

  if (isFront) {
    const seatX = cx >= 0 ? 0.402 : -0.402;
    const dx = Math.abs(cx - seatX);

    // 1. Front Headrests (Y > 1.14)
    if (cy > 1.14) {
      if (cz > -0.305 && pctPosZ >= 0.35) return 0; // headrestFront
      return 1; // headrestSide
    }

    // 2. Front Backrest Back Shells & Headrest Collar (facing -Z, behind seat)
    if (maxZ < -0.12 && (avgNz < -0.10 || (cy > 0.90 && cz < -0.31))) {
      return 10; // outerBack
    }

    // 3. Front Upper Shoulder Arch & Crown (Y > 1.01)
    if (cy > 1.01) {
      if (widthX < 0.24 && dx < 0.08 && pctPosZ > 0.45) return 2; // shoulderUpper
      return 3; // shoulderCrown
    }

    // 4. Front Seat Cushion
    const isCushion = (maxY < 0.68 && maxZ > -0.10) || (cy < 0.56 && cz > -0.17);
    if (isCushion) {
      if (cz < -0.075 && cy < 0.54) return 10; // outerBack (under-backrest tuck)
      if (dx < 0.145) return 7; // cushionCenter
      if (dx < 0.20 && maxZ > 0.35 && Math.abs(avgNx) < 0.35) return 8; // cushionWing
      return 9; // cushionBolster
    }

    // 5. Front Backrest (middle section)
    if (dx < 0.115 && pctPosZ > 0.40) return 4; // backrestCenter
    if (dx >= 0.115 && dx < 0.18 && pctPosZ > 0.25 && avgNz > 0.25) return 5; // backrestWing
    return 6; // backrestBolster
  }

  // === REAR SEATS (cz <= -0.42) ===
  // 1. Rear Headrests
  if (cy > 1.18) {
    if (pctNegY > 0.50 || pctAbsX > 0.50) return 1; // headrestSide
    return 0; // headrestFront
  }

  // 2. Rear Upper Shoulder Crown
  if (cy > 1.10) {
    return 2; // shoulderUpper
  }

  // 3. Rear Seat Cushion
  if (maxY < 0.68) {
    const absX = Math.abs(cx);
    if (absX < 0.12 && cz > -0.90) return 7; // cushionCenter (rear centre)
    if (cz < -0.86) return 10; // outerBack / lower tuck
    if (widthX > 0.35 && minY < 0.50) return 9; // cushionBolster (rear front apron)
    const seatX = cx >= 0 ? 0.344 : -0.344;
    const dx = Math.abs(cx - seatX);
    if (dx < 0.13) return 7; // cushionCenter
    if (dx < 0.205 && avgNy > 0.25 && Math.abs(avgNx) < 0.22) return 8; // cushionWing
    return 9; // cushionBolster
  }

  // 4. Rear Backrest
  const absX = Math.abs(cx);
  if (absX < 0.125) return 4; // backrestCenter (rear centre)
  const seatX = cx >= 0 ? 0.344 : -0.344;
  const dx = Math.abs(cx - seatX);
  if (dx < 0.12 && pctPosZ > 0.45) return 4; // backrestCenter
  if (dx >= 0.12 && dx < 0.195 && pctPosZ > 0.32 && avgNz > 0.15 && Math.abs(avgNx) < 0.25) {
    return 5; // backrestWing
  }
  return 6; // backrestBolster
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Computes normalized `(tX, tY)` coordinates across each seat's backrest OR
 * `(tX, tZ)` coordinates across each seat's cushion so quilting & stitching
 * patterns map proportionally across both backrests and cushions on all 5 seats.
 *
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @param {number} [zoneIdx]
 * @returns {[number, number]}
 */
export function computeLocalSeatCoords(x, y, z, zoneIdx = 4) {
  const isFront = z > -0.42;
  const isCushion = zoneIdx === 7 || zoneIdx === 8 || zoneIdx === 9;

  if (isCushion) {
    if (isFront) {
      const seatX = x >= 0 ? 0.402 : -0.402;
      const tX = clamp((x - seatX) / 0.18, -1, 1);
      const tZ = clamp((z - -0.02) / (0.46 - -0.02), 0, 1);
      return [tX, tZ];
    }
    if (Math.abs(x) < 0.13) {
      const tX = clamp(x / 0.13, -1, 1);
      const tZ = clamp((z - -0.96) / (-0.48 - -0.96), 0, 1);
      return [tX, tZ];
    }
    const seatX = x >= 0 ? 0.344 : -0.344;
    const tX = clamp((x - seatX) / 0.19, -1, 1);
    const tZ = clamp((z - -0.96) / (-0.45 - -0.96), 0, 1);
    return [tX, tZ];
  }

  if (isFront) {
    const seatX = x >= 0 ? 0.402 : -0.402;
    const tX = clamp((x - seatX) / 0.18, -1, 1);
    const tY = clamp((y - 0.549) / (1.013 - 0.549), 0, 1);
    return [tX, tY];
  }
  if (Math.abs(x) < 0.13) {
    const tX = clamp(x / 0.13, -1, 1);
    const tY = clamp((y - 0.604) / (1.111 - 0.604), 0, 1);
    return [tX, tY];
  }
  const seatX = x >= 0 ? 0.344 : -0.344;
  const tX = clamp((x - seatX) / 0.19, -1, 1);
  const tY = clamp((y - 0.596) / (1.056 - 0.596), 0, 1);
  return [tX, tY];
}

/**
 * Computes approximate 3D Euclidean geodesic distance (in meters, capped at 0.05m)
 * from each vertex to the nearest UV-seam panel boundary edge.
 *
 * @param {number} numVerts
 * @param {ArrayLike<number>} positions Flat XYZ float array
 * @param {ArrayLike<number> | null} indices Triangle index array
 * @returns {Float32Array}
 */
export function computeSeamDistances(numVerts, positions, indices) {
  const distM = new Float32Array(numVerts);
  distM.fill(0.05);
  if (!indices || numVerts === 0) return distM;

  const edgeCount = new Map();
  const adj = Array.from({ length: numVerts }, () => []);
  const addEdge = (a, b) => {
    const k = a < b ? a * 65536 + b : b * 65536 + a;
    edgeCount.set(k, (edgeCount.get(k) || 0) + 1);
    adj[a].push(b);
    adj[b].push(a);
  };

  for (let f = 0; f + 2 < indices.length; f += 3) {
    const a = indices[f];
    const b = indices[f + 1];
    const c = indices[f + 2];
    addEdge(a, b);
    addEdge(b, c);
    addEdge(c, a);
  }

  edgeCount.forEach((cnt, k) => {
    if (cnt === 1) {
      const a = Math.floor(k / 65536);
      const b = k - a * 65536;
      distM[a] = 0.0;
      distM[b] = 0.0;
    }
  });

  // 4 relaxation passes propagate accurate metric distance inward from seams
  for (let pass = 0; pass < 4; pass++) {
    for (let v = 0; v < numVerts; v++) {
      const d0 = distM[v];
      if (d0 >= 0.045) continue;
      const x0 = positions[v * 3];
      const y0 = positions[v * 3 + 1];
      const z0 = positions[v * 3 + 2];
      const nbrs = adj[v];
      for (let i = 0; i < nbrs.length; i++) {
        const u = nbrs[i];
        const dx = positions[u * 3] - x0;
        const dy = positions[u * 3 + 1] - y0;
        const dz = positions[u * 3 + 2] - z0;
        const nd = d0 + Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (nd < distM[u]) distM[u] = nd;
      }
    }
  }

  return distM;
}

/**
 * Attaches the multi-zone GLSL shader hook onto a cloned seat `MeshStandardMaterial`.
 * Uses branch-safe explicit index selection so it compiles cleanly on WebGL 1 & 2.
 *
 * @param {THREE.MeshStandardMaterial} mat
 */
export function applySeatZoneShader(mat) {
  if (!mat || mat.userData.seatZoneUniforms) return;

  // Neutral white base color so uZoneColors drives the exact PBR diffuse albedo
  mat.color.setHex(0xffffff);

  const uniforms = {
    uZoneColors: {
      value: Array.from({ length: SEAT_ZONE_NAMES.length }, () => new THREE.Color("#191b20"))
    },
    uSplitMode: { value: 0 },
    uSplitY: { value: 0.72 },
    uSplitUpperCol: { value: new THREE.Color("#191b20") },
    uMaterialMode: { value: 0 },
    uStitchStyle: { value: 0 },
    uStitchColor: { value: new THREE.Color("#d8dce2") },
    uPipingMode: { value: 0 },
    uPipingColor: { value: new THREE.Color("#d4af37") }
  };

  mat.userData.seatZoneUniforms = uniforms;
  mat.customProgramCacheKey = () => "racex-seat-multizone-v2";

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uZoneColors = uniforms.uZoneColors;
    shader.uniforms.uSplitMode = uniforms.uSplitMode;
    shader.uniforms.uSplitY = uniforms.uSplitY;
    shader.uniforms.uSplitUpperCol = uniforms.uSplitUpperCol;
    shader.uniforms.uMaterialMode = uniforms.uMaterialMode;
    shader.uniforms.uStitchStyle = uniforms.uStitchStyle;
    shader.uniforms.uStitchColor = uniforms.uStitchColor;
    shader.uniforms.uPipingMode = uniforms.uPipingMode;
    shader.uniforms.uPipingColor = uniforms.uPipingColor;

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
attribute float aSeatZone;
attribute vec2 aSeatLocal;
attribute float aSeamDist;
varying float vSeatZone;
varying vec2 vSeatLocal;
varying float vSeamDist;`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
vSeatZone = aSeatZone;
vSeatLocal = aSeatLocal;
vSeamDist = aSeamDist;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform vec3 uZoneColors[11];
uniform int uSplitMode;
uniform float uSplitY;
uniform vec3 uSplitUpperCol;
uniform int uMaterialMode;
uniform int uStitchStyle;
uniform vec3 uStitchColor;
uniform int uPipingMode;
uniform vec3 uPipingColor;
varying float vSeatZone;
varying vec2 vSeatLocal;
varying float vSeamDist;

vec3 getRacexSeatZoneColor() {
  int idx = int(floor(vSeatZone + 0.5));
  vec3 col = uZoneColors[0];
  if (idx == 1) col = uZoneColors[1];
  else if (idx == 2) col = uZoneColors[2];
  else if (idx == 3) col = uZoneColors[3];
  else if (idx == 4) col = uZoneColors[4];
  else if (idx == 5) col = uZoneColors[5];
  else if (idx == 6) col = uZoneColors[6];
  else if (idx == 7) col = uZoneColors[7];
  else if (idx == 8) col = uZoneColors[8];
  else if (idx == 9) col = uZoneColors[9];
  else if (idx == 10) col = uZoneColors[10];

  if (uSplitMode == 1 && idx == 4) {
    float arch = 0.08 * (1.0 - clamp(vSeatLocal.x * vSeatLocal.x, 0.0, 1.0));
    float d = vSeatLocal.y - (uSplitY - arch);
    float mask = smoothstep(-0.012, 0.012, d);
    col = mix(col, uSplitUpperCol, mask);
    float seam = 1.0 - smoothstep(0.0, 0.014, abs(d));
    col *= (1.0 - seam * 0.18);
  } else if (uSplitMode == 2 && (idx == 4 || idx == 5)) {
    float d = vSeatLocal.y - uSplitY;
    float mask = smoothstep(-0.010, 0.010, d);
    col = mix(col, uSplitUpperCol, mask);
    float seam = 1.0 - smoothstep(0.0, 0.013, abs(d));
    col *= (1.0 - seam * 0.18);
  } else if (uSplitMode == 3 && (idx == 4 || idx == 5)) {
    float arch = 0.04 * (1.0 - clamp(vSeatLocal.x * vSeatLocal.x, 0.0, 1.0));
    float d = vSeatLocal.y - (uSplitY - arch);
    float mask = smoothstep(-0.010, 0.010, d);
    col = mix(col, uSplitUpperCol, mask);
    float seam = 1.0 - smoothstep(0.0, 0.013, abs(d));
    col *= (1.0 - seam * 0.18);
  }

  // Material surface micro-texture (Alcantara nap / Woven Fabric cross-weave)
  if (uMaterialMode == 1) {
    float nap = sin(vSeatLocal.x * 240.0) * cos(vSeatLocal.y * 280.0) * 0.5
              + sin((vSeatLocal.x + vSeatLocal.y) * 190.0) * 0.5;
    col *= (1.0 + nap * 0.035);
  } else if (uMaterialMode == 2) {
    float weave = sin(vSeatLocal.x * 160.0) * sin(vSeatLocal.y * 160.0);
    col *= (1.0 + weave * 0.05);
  }

  // Quilting & stitching styles
  if (uStitchStyle >= 1 && uStitchStyle <= 4 && (idx == 4 || idx == 7)) {
    float innerMask = smoothstep(0.005, 0.012, vSeamDist);
    vec2 q = vec2(vSeatLocal.x * 5.0, vSeatLocal.y * 7.5);
    if (uStitchStyle == 1) {
      // Diamond Stitching
      vec2 dg = vec2(q.x + q.y, q.x - q.y) * 0.5;
      vec2 d = abs(fract(dg) - 0.5);
      float distLine = min(d.x, d.y);
      float crease = 1.0 - smoothstep(0.0, 0.07, distLine);
      float puff = smoothstep(0.08, 0.36, distLine);
      float along = d.x < d.y ? dg.y : dg.x;
      float dash = smoothstep(0.28, 0.42, abs(fract(along * 8.0) - 0.5));
      float thread = (1.0 - smoothstep(0.010, 0.026, distLine)) * dash;
      col *= mix(1.0, 1.0 - crease * 0.16 + puff * 0.035, innerMask);
      col = mix(col, uStitchColor, thread * innerMask * 0.85);
    } else if (uStitchStyle == 2) {
      // Horizontal Stitching
      float hy = abs(fract(vSeatLocal.y * 6.5) - 0.5);
      float crease = 1.0 - smoothstep(0.0, 0.09, hy);
      float puff = smoothstep(0.10, 0.42, hy);
      float dash = smoothstep(0.28, 0.42, abs(fract(vSeatLocal.x * 26.0) - 0.5));
      float thread = (1.0 - smoothstep(0.010, 0.026, hy)) * dash;
      col *= mix(1.0, 1.0 - crease * 0.18 + puff * 0.035, innerMask);
      col = mix(col, uStitchColor, thread * innerMask * 0.85);
    } else if (uStitchStyle == 3) {
      // Vertical Stitching
      float hx = abs(fract(vSeatLocal.x * 4.5 + 0.5) - 0.5);
      float crease = 1.0 - smoothstep(0.0, 0.09, hx);
      float puff = smoothstep(0.10, 0.42, hx);
      float dash = smoothstep(0.28, 0.42, abs(fract(vSeatLocal.y * 34.0) - 0.5));
      float thread = (1.0 - smoothstep(0.010, 0.026, hx)) * dash;
      col *= mix(1.0, 1.0 - crease * 0.18 + puff * 0.035, innerMask);
      col = mix(col, uStitchColor, thread * innerMask * 0.85);
    } else {
      // Hexagonal Stitching
      vec2 hp = q * 0.85;
      vec2 r = vec2(1.0, 1.73205);
      vec2 h = r * 0.5;
      vec2 a = mod(hp, r) - h;
      vec2 b = mod(hp - h, r) - h;
      vec2 gv = dot(a, a) < dot(b, b) ? a : b;
      float hexD = 0.5 - max(dot(abs(gv), normalize(vec2(1.0, 1.73205))), abs(gv.x));
      float crease = 1.0 - smoothstep(0.0, 0.075, hexD);
      float puff = smoothstep(0.08, 0.32, hexD);
      float dash = smoothstep(0.26, 0.44, abs(fract((gv.x + gv.y) * 14.0) - 0.5));
      float thread = (1.0 - smoothstep(0.012, 0.028, hexD)) * dash;
      col *= mix(1.0, 1.0 - crease * 0.16 + puff * 0.035, innerMask);
      col = mix(col, uStitchColor, thread * innerMask * 0.82);
    }
  } else if (uStitchStyle == 5 && (idx == 0 || idx == 2 || idx == 4 || idx == 5 || idx == 7 || idx == 8)) {
    // Premium Double Stitching along stitched panel seams
    float d1 = abs(vSeamDist - 0.0042);
    float d2 = abs(vSeamDist - 0.0085);
    float dash = smoothstep(0.25, 0.42, abs(fract((vSeatLocal.x + vSeatLocal.y) * 28.0) - 0.5));
    float line1 = 1.0 - smoothstep(0.0005, 0.0014, d1);
    float line2 = 1.0 - smoothstep(0.0005, 0.0014, d2);
    col = mix(col, uStitchColor, max(line1, line2) * dash * 0.90);
  }

  // Raised piping & edge finish along contour seams
  if (uPipingMode == 1 && (idx == 0 || idx == 2 || idx == 4 || idx == 5 || idx == 6 || idx == 7 || idx == 8)) {
    float pipeMask = 1.0 - smoothstep(0.0022, 0.0044, vSeamDist);
    float pipeDist = (vSeamDist - 0.0016) / 0.0011;
    float pipeShade = 0.92 + 0.18 * exp(-(pipeDist * pipeDist));
    col = mix(col, uPipingColor * pipeShade, pipeMask * 0.92);
  }

  return col;
}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
diffuseColor.rgb *= getRacexSeatZoneColor();`
      );
  };

  mat.needsUpdate = true;
}

/**
 * Computes `aSeatZone`, `aSeatLocal`, and `aSeamDist` buffer attributes on a
 * seat leather mesh and attaches the multi-zone PBR shader to its cloned material.
 *
 * @param {THREE.Mesh} mesh
 */
export function prepareSeatZoneMesh(mesh) {
  if (!mesh || !mesh.geometry) return;
  const geom = mesh.geometry;
  const posAttr = geom.getAttribute("position");
  const normAttr = geom.getAttribute("normal");
  if (!posAttr) return;

  const numVerts = posAttr.count;
  const zones = new Float32Array(numVerts);
  const locals = new Float32Array(numVerts * 2);

  // Small trim strip behind the rear centre headrest (NODE[158])
  if (mesh.name.includes("pasted__Seat_Soft_Leather") || numVerts < 100) {
    zones.fill(3.0); // shoulderCrown
    const seamDist = new Float32Array(numVerts);
    seamDist.fill(0.05);
    for (let v = 0; v < numVerts; v++) {
      locals[v * 2] = 0.0;
      locals[v * 2 + 1] = 1.0;
    }
    geom.setAttribute("aSeatZone", new THREE.BufferAttribute(zones, 1));
    geom.setAttribute("aSeatLocal", new THREE.BufferAttribute(locals, 2));
    geom.setAttribute("aSeamDist", new THREE.BufferAttribute(seamDist, 1));
    applySeatZoneShader(mesh.material);
    return;
  }

  // Union-Find over shared triangle indices to isolate UV-seam stitched panels
  const parent = new Int32Array(numVerts);
  for (let v = 0; v < numVerts; v++) parent[v] = v;
  const find = (a) => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]];
      a = parent[a];
    }
    return a;
  };
  const unite = (a, b) => {
    a = find(a);
    b = find(b);
    if (a !== b) parent[a] = b;
  };

  const index = geom.getIndex();
  if (index) {
    const arr = index.array;
    for (let f = 0; f + 2 < arr.length; f += 3) {
      unite(arr[f], arr[f + 1]);
      unite(arr[f + 1], arr[f + 2]);
    }
  } else {
    for (let f = 0; f + 2 < numVerts; f += 3) {
      unite(f, f + 1);
      unite(f + 1, f + 2);
    }
  }

  const comps = new Map();
  const positionsFlat = new Float32Array(numVerts * 3);
  for (let v = 0; v < numVerts; v++) {
    const r = find(v);
    let c = comps.get(r);
    if (!c) {
      c = {
        count: 0,
        minX: Infinity,
        maxX: -Infinity,
        minY: Infinity,
        maxY: -Infinity,
        minZ: Infinity,
        maxZ: -Infinity,
        sx: 0,
        sy: 0,
        sz: 0,
        snx: 0,
        sny: 0,
        snz: 0,
        pz: 0,
        nz: 0,
        py: 0,
        ny: 0,
        ax: 0
      };
      comps.set(r, c);
    }
    const x = posAttr.getX(v);
    const y = posAttr.getY(v);
    const z = posAttr.getZ(v);
    const nx = normAttr ? normAttr.getX(v) : 0;
    const ny = normAttr ? normAttr.getY(v) : 0;
    const nz = normAttr ? normAttr.getZ(v) : 1;

    positionsFlat[v * 3] = x;
    positionsFlat[v * 3 + 1] = y;
    positionsFlat[v * 3 + 2] = z;

    c.count++;
    c.sx += x;
    c.sy += y;
    c.sz += z;
    c.snx += nx;
    c.sny += ny;
    c.snz += nz;
    if (x < c.minX) c.minX = x;
    if (x > c.maxX) c.maxX = x;
    if (y < c.minY) c.minY = y;
    if (y > c.maxY) c.maxY = y;
    if (z < c.minZ) c.minZ = z;
    if (z > c.maxZ) c.maxZ = z;
    if (nz > 0.35) c.pz++;
    if (nz < -0.35) c.nz++;
    if (ny > 0.35) c.py++;
    if (ny < -0.35) c.ny++;
    if (Math.abs(nx) > 0.45) c.ax++;
  }

  const rootToZone = new Map();
  comps.forEach((c, root) => {
    const stats = {
      count: c.count,
      minX: c.minX,
      maxX: c.maxX,
      minY: c.minY,
      maxY: c.maxY,
      minZ: c.minZ,
      maxZ: c.maxZ,
      cx: c.sx / c.count,
      cy: c.sy / c.count,
      cz: c.sz / c.count,
      avgNx: c.snx / c.count,
      avgNy: c.sny / c.count,
      avgNz: c.snz / c.count,
      pctPosZ: c.pz / c.count,
      pctNegZ: c.nz / c.count,
      pctPosY: c.py / c.count,
      pctNegY: c.ny / c.count,
      pctAbsX: c.ax / c.count
    };
    rootToZone.set(root, classifySeatComponent(stats));
  });

  for (let v = 0; v < numVerts; v++) {
    const r = find(v);
    const zoneIdx = rootToZone.get(r);
    zones[v] = zoneIdx;
    const x = positionsFlat[v * 3];
    const y = positionsFlat[v * 3 + 1];
    const z = positionsFlat[v * 3 + 2];
    const [tX, tY] = computeLocalSeatCoords(x, y, z, zoneIdx);
    locals[v * 2] = tX;
    locals[v * 2 + 1] = tY;
  }

  const seamDist = computeSeamDistances(numVerts, positionsFlat, index ? index.array : null);

  geom.setAttribute("aSeatZone", new THREE.BufferAttribute(zones, 1));
  geom.setAttribute("aSeatLocal", new THREE.BufferAttribute(locals, 2));
  geom.setAttribute("aSeamDist", new THREE.BufferAttribute(seamDist, 1));
  applySeatZoneShader(mesh.material);
}

/**
 * Updates a seat leather material's multi-zone colors, surface material mode,
 * stitching style/colour, piping finish, and roughness instantaneously via
 * uniforms (zero shader recompilation).
 *
 * @param {THREE.MeshStandardMaterial} mat
 * @param {Object | null} zonesConfig
 * @param {string} fallbackHex
 * @param {number} roughness
 * @param {{ materialMode?: number, stitchStyle?: number, stitchHex?: string, pipingEnabled?: boolean, pipingHex?: string }} [finishOpts]
 */
export function updateSeatZoneMaterial(mat, zonesConfig, fallbackHex, roughness, finishOpts) {
  if (!mat) return;
  mat.roughness = roughness;
  mat.metalness = 0.0;
  mat.envMapIntensity = 0.55;

  const uniforms = mat.userData && mat.userData.seatZoneUniforms;
  if (!uniforms) {
    mat.color.set(fallbackHex || "#191b20");
    mat.needsUpdate = true;
    return;
  }

  const fb = fallbackHex || "#191b20";
  const z = zonesConfig || {};
  SEAT_ZONE_NAMES.forEach((name, idx) => {
    uniforms.uZoneColors.value[idx].set(z[name] || fb);
  });
  uniforms.uSplitMode.value = typeof z.splitMode === "number" ? z.splitMode : 0;
  uniforms.uSplitY.value = typeof z.splitY === "number" ? z.splitY : 0.72;
  uniforms.uSplitUpperCol.value.set(z.splitUpperHex || fb);

  if (finishOpts) {
    uniforms.uMaterialMode.value = typeof finishOpts.materialMode === "number" ? finishOpts.materialMode : 0;
    uniforms.uStitchStyle.value = typeof finishOpts.stitchStyle === "number" ? finishOpts.stitchStyle : 0;
    uniforms.uStitchColor.value.set(finishOpts.stitchHex || fb);
    uniforms.uPipingMode.value = finishOpts.pipingEnabled ? 1 : 0;
    uniforms.uPipingColor.value.set(finishOpts.pipingHex || finishOpts.stitchHex || fb);
  }
}
