// Single continuous 64 s camera move. Non-uniform Catmull-Rom / cubic Hermite interpolation
// through 38 hand-composed poses: high orbit reveal -> low apron approach -> road run ->
// ramp corridor -> hex tunnel -> control room (NH-12 / HORIZON wall) -> terrace -> wide port
// -> ring station + long module -> final orbiting panorama with the gas giant.
import * as THREE from 'three';
import { clamp } from './geo.js';

export const DURATION = 64;

// [t, posX, posY, posZ, targetX, targetY, targetZ, fovDeg]
export const RAW_KEYS = [
  [0.0,   400, 235, 385,   -40,  72, -260, 44],
  [1.6,   375, 275, 300,   -15,  86, -390, 45],
  [3.2,   250, 330, 300,    18,  96, -480, 48],
  [4.6,   165, 295, 235,    24,  80, -440, 47],
  [6.0,   112, 135, 140,     0,  30, -340, 45],
  [7.4,    58,  95,  15,     0,  20, -330, 42],
  [8.8,    22,  62, -82,     0,  12, -350, 39],
  [10.2,    7,  33, -150,    0,   8, -370, 37],
  [11.4,    2,  13, -180,    0,   6, -390, 36],
  [12.2,    0,   9, -198,    0,   6, -400, 36],
  [13.5,    0,   7.2,-250,   0,   6.4,-390, 36],
  [14.6,    0,   7.0,-278,   0,   7, -415, 37],
  [15.6,    0,   7.0,-312,   0,   8.4,-455, 38],
  [16.4,    0,   7.6,-328,   0,  11, -450, 39],
  [17.0,    0,  10.5,-352,   0,  17, -470, 40],
  [18.2,    0,  20.4,-410,   0,  25, -505, 40],
  [19.4,    0,  30.5,-470,   0,  35, -560, 40],
  [20.6,    0,  41.2,-530,   0,  46, -620, 40],
  [21.8,    0,  48.8,-575,   0,  51, -670, 42],
  [22.7,    0,  50.5,-598,   0,  51, -720, 42],
  [23.6,    0,  51.0,-623,   0,  51, -735, 42],
  [25.2,    0,  51.0,-666,   0,  51, -770, 42],
  [27.0,    0,  51.0,-735,   0,  51, -840, 42],
  [28.0,    0,  50.7,-790,   0,  49, -900, 42],
  [29.4,  0.6,49.4,-831,  -4,  45.6,-970, 44],
  [30.8,  1.0,48.9,-930,  -5.2,48.2,-1011, 44],
  [31.6,  0.4,48.9,-972,  -6.4,48.9,-1011, 42],
  [32.6, -1.2,48.9,-992,  -6.05,50.6,-1011.4, 44],
  [33.6, -2.2,49.0,-1002, -6.05,50.6,-1011.4, 52],
  [34.1, -1.0,49.0,-1016,  0,   48.8,-1100, 42],
  [35.3,   -1.5,49.5,-1075,  2,  47.0,-1100, 45],
  [36.5,   -3.0,50.0,-1112,  3,  47.0,-1140, 45],
  [37.6,   -2.5,50.4,-1146,  8,  46.5,-1180, 46],
  [38.7,    0.0,51.2,-1184,  7,  45.5,-1215, 46],
  [39.6,    2.0,52.0,-1224, -1,  44.5,-1285, 46],
  [40.2,    3.6,53.5,-1262,-15,  44.0,-1330, 44],
  [41.4,   26,  92, -1200,  20,  38, -960, 47],
  [42.8,   80, 151, -1060,  40,  25, -780, 50],
  [44.0,  150, 200, -840,   20,  30, -460, 50],
  [45.2,  215, 221, -640,  -10,  30, -240, 49],
  [46.2,  250, 228, -480,  -40,  35, -300, 48],
  [47.2,  242, 241, -360,  -60,  70, -660, 46],
  [48.8,  180, 276, -480, -125, 140, -940, 44],
  [50.3,   95, 302, -640, -235, 225,-1140, 42],
  [51.6,   10, 282, -760, -225, 205,-1280, 43],
  [52.8,  -58, 243, -722, -205, 175,-1270, 44],
  [54.0, -130, 214, -560, -110, 150,-1410, 46],
  [55.5, -188, 238, -400,   15, 150,-1510, 48],
  [57.0, -232, 288, -220,   55, 175,-1570, 50],
  [59.0, -244, 324,   20,   35, 150,-1420, 48],
  [61.0, -188, 302,  185,  -28, 105,-1170, 47],
  [62.5, -136, 272,  235,  -42,  88, -880, 46],
  [64.0,  -68, 238,  262,  -48,  82, -680, 44]
];

export const TRACK = RAW_KEYS.map(k => ({
  t: k[0],
  pos: new THREE.Vector3(k[1], k[2], k[3]),
  target: new THREE.Vector3(k[4], k[5], k[6]),
  fov: k[7]
}));

// Labels used by the compact HUD
export const CHAPTERS = [
  { t: 0, name: 'Orbit overview', tr: 'Yörünge bakışı' },
  { t: 6, name: 'Gas giant approach', tr: 'Gaz devi yaklaşması' },
  { t: 12, name: 'Apron run', tr: 'Apron koşusu' },
  { t: 17, name: 'Ramp corridor', tr: 'Köprü koridoru' },
  { t: 22, name: 'Hex tunnel', tr: 'Altıgen tünel' },
  { t: 28, name: 'Control room', tr: 'Kontrol salonu' },
  { t: 34, name: 'Terrace', tr: 'Teras' },
  { t: 40, name: 'Port panorama', tr: 'Liman panoraması' },
  { t: 47, name: 'Ring station', tr: 'Halka istasyon' },
  { t: 53, name: 'High orbit', tr: 'Yüksek yörünge' }
];

// Hermite tangent for non-uniform times
function tangent(pos, ts, i) {
  const a = Math.max(0, i - 1), b = Math.min(pos.length - 1, i + 1);
  const out = new THREE.Vector3();
  if (i === 0) {
    out.copy(pos[1]).sub(pos[0]).multiplyScalar(1 / Math.max(1e-4, ts[1] - ts[0]));
  } else if (i === pos.length - 1) {
    out.copy(pos[i]).sub(pos[i - 1]).multiplyScalar(1 / Math.max(1e-4, ts[i] - ts[i - 1]));
  } else {
    // weighted central difference scaled to segment duration
    const dtPrev = ts[i] - ts[i - 1];
    const dtNext = ts[i + 1] - ts[i];
    const vPrev = new THREE.Vector3().copy(pos[i]).sub(pos[i - 1]).multiplyScalar(1 / dtPrev);
    const vNext = new THREE.Vector3().copy(pos[i + 1]).sub(pos[i]).multiplyScalar(1 / dtNext);
    out.copy(vPrev).multiplyScalar(dtNext / (dtPrev + dtNext))
      .add(vNext.clone().multiplyScalar(dtPrev / (dtPrev + dtNext)));
  }
  return out;
}

function hermite(p0, m0, p1, m1, h, s) {
  const s2 = s * s, s3 = s2 * s;
  const h00 = 2 * s3 - 3 * s2 + 1;
  const h10 = s3 - 2 * s2 + s;
  const h01 = -2 * s3 + 3 * s2;
  const h11 = s3 - s2;
  const out = new THREE.Vector3();
  out.x = h00 * p0.x + h10 * h * m0.x + h01 * p1.x + h11 * h * m1.x;
  out.y = h00 * p0.y + h10 * h * m0.y + h01 * p1.y + h11 * h * m1.y;
  out.z = h00 * p0.z + h10 * h * m0.z + h01 * p1.z + h11 * h * m1.z;
  return out;
}

// Precompute tangents for pos, target and fov once
const cache = (() => {
  const ts = TRACK.map(k => k.t);
  const P = TRACK.map(k => k.pos);
  const G = TRACK.map(k => k.target);
  const F = TRACK.map(k => new THREE.Vector3(k.fov, 0, 0));
  const mp = P.map((_, i) => tangent(P, ts, i));
  const mg = G.map((_, i) => tangent(G, ts, i));
  const mf = F.map((_, i) => tangent(F, ts, i));
  return { ts, P, G, F, mp, mg, mf };
})();

function locate(ts, t) {
  t = clamp(t, ts[0], ts[ts.length - 1]);
  let lo = 0, hi = ts.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (ts[mid] <= t) lo = mid; else hi = mid;
  }
  return lo;
}

export function sampleCamera(t) {
  const { ts, P, G, F, mp, mg, mf } = cache;
  t = clamp(t, 0, DURATION);
  const i = locate(ts, t);
  const j = Math.min(ts.length - 1, i + 1);
  const h = ts[j] - ts[i] || 1e-5;
  const s = clamp((t - ts[i]) / h, 0, 1);
  const pos = hermite(P[i], mp[i], P[j], mp[j], h, s);
  const target = hermite(G[i], mg[i], G[j], mg[j], h, s);
  const fov = hermite(F[i], mf[i], F[j], mf[j], h, s).x;
  // Preview next target for banking
  const eps = 0.15;
  const t1 = Math.min(DURATION, t + eps), t0 = Math.max(0, t - eps);
  const i1 = locate(ts, t1), j1 = Math.min(ts.length - 1, i1 + 1);
  const h1 = ts[j1] - ts[i1] || 1e-5, s1 = clamp((t1 - ts[i1]) / h1, 0, 1);
  const g1 = hermite(G[i1], mg[i1], G[j1], mg[j1], h1, s1);
  const i0 = locate(ts, t0), j0 = Math.min(ts.length - 1, i0 + 1);
  const h0 = ts[j0] - ts[i0] || 1e-5, s0 = clamp((t0 - ts[i0]) / h0, 0, 1);
  const g0 = hermite(G[i0], mg[i0], G[j0], mg[j0], h0, s0);
  return { pos, target, fov, targetDelta: g1.clone().sub(g0) };
}

export function chapterAt(t) {
  let c = CHAPTERS[0];
  for (const ch of CHAPTERS) if (t >= ch.t) c = ch;
  return c;
}

export function buildCamera(camera) {
  camera.near = 0.35;
  camera.far = 16000;
  camera.fov = 44;
  camera.updateProjectionMatrix();
  const state = { bank: 0, shakePhase: 0 };

  function apply(t, aspect) {
    const s = sampleCamera(t);
    camera.position.copy(s.pos);
    // Subtle organic float so the move never feels rail-mounted, strongest in exterior wides.
    const ext = t < 17 ? 0.08 : t < 28 ? 0.025 : t < 40 ? 0.02 : 0.07;
    camera.position.x += Math.sin(t * 0.37) * ext;
    camera.position.y += Math.sin(t * 0.29 + 1.7) * ext * 0.6;
    camera.up.set(0, 1, 0);
    camera.lookAt(s.target);
    // bank into horizontal turns (skipped in tight interiors)
    let bank = 0;
    if (t >= 40) {
      const dx = s.target.x - s.pos.x, dz = s.target.z - s.pos.z;
      const yaw = Math.atan2(dx, -dz);
      state.shakePhase = yaw;
      bank = clamp(-Math.sin(yaw) * 0.035, -0.09, 0.09);
    }
    if (t > 40 && t < 46) bank = clamp(-0.09 * Math.sin((t - 40) * 0.45), -0.09, 0.09);
    state.bank += (bank - state.bank) * 0.07;
    camera.rotateZ(state.bank);
    const targetFov = s.fov;
    if (Math.abs(camera.fov - targetFov) > 0.001) {
      camera.fov += (targetFov - camera.fov) * 0.25;
      if (Math.abs(camera.fov - targetFov) < 0.002) camera.fov = targetFov;
    }
    if (aspect && camera.aspect !== aspect) {
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    } else {
      camera.updateProjectionMatrix();
    }
    return s;
  }
  function snap(t, aspect) {
    const s = sampleCamera(t);
    camera.position.copy(s.pos);
    camera.up.set(0, 1, 0);
    camera.lookAt(s.target);
    camera.fov = s.fov;
    state.bank = 0;
    if (aspect) camera.aspect = aspect;
    camera.updateProjectionMatrix();
    return s;
  }
  return { apply, snap, sample: sampleCamera, chapterAt, state, duration: DURATION };
}
