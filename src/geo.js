// Cyan Orbital Spaceport — geometry workshop.
// Deterministic seeded helpers, beveled hard-surface primitives, material batching,
// instancing, pipes, trusses, dishes, railings and small placement utilities.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as BGU from 'three/addons/utils/BufferGeometryUtils.js';

const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
const UP = new THREE.Vector3(0, 1, 0);
const TAUp = Math.PI * 2;

// Deterministic PRNG (no Math.random anywhere in the scene).
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hash1(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}
export function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7 + 74.7) * 43758.5453123;
  return s - Math.floor(s);
}
export function rr(a, b, r) { return a + (b - a) * r; }
export function pick(arr, r) { return arr[Math.floor(r * arr.length) % arr.length]; }
export function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function smoothstep(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export function mat4(p = [0, 0, 0], r = [0, 0, 0], s = 1) {
  _e.set(r[0], r[1], r[2], 'XYZ');
  _q.setFromEuler(_e);
  const sv = Array.isArray(s) ? new THREE.Vector3(s[0], s[1], s[2]) : new THREE.Vector3(s, s, s);
  return new THREE.Matrix4().compose(new THREE.Vector3(p[0], p[1], p[2]), _q.clone(), sv);
}
export function placed(geom, p, r = [0, 0, 0], s = 1) {
  geom.applyMatrix4(mat4(p, r, s));
  return geom;
}

// ---- Primitive library ----
export function bevel(w, h, d, r = 0.18, seg = 2) {
  return new RoundedBoxGeometry(w, h, d, seg, Math.max(0.001, Math.min(r, Math.min(w, h, d) * 0.45)));
}
export function box(w, h, d) { return new THREE.BoxGeometry(w, h, d); }
export function cyl(rt, rb, h, seg = 20, open = false) {
  return new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
}
export function sphere(r, ws = 24, hs = 16) { return new THREE.SphereGeometry(r, ws, hs); }
export function torus(R, r, rs = 10, ts = 40) { return new THREE.TorusGeometry(R, r, rs, ts); }
export function cone(r, h, seg = 18) { return new THREE.ConeGeometry(r, h, seg); }
export function disc(r, seg = 32) { return new THREE.CircleGeometry(r, seg); }
export function plane(w, h, sw = 1, sh = 1) { return new THREE.PlaneGeometry(w, h, sw, sh); }
export function capsule(r, len, seg = 8) {
  if (THREE.CapsuleGeometry) return new THREE.CapsuleGeometry(r, len, 4, seg);
  return new THREE.CylinderGeometry(r, r * 0.9, len, seg);
}
export function octa(r, detail = 0) { return new THREE.OctahedronGeometry(r, detail); }
export function dodeca(r) { return new THREE.DodecahedronGeometry(r, 0); }

// Parabolic dish profile made with lathe; rim sits at y≈0, feed points +Y.
const dishCache = new Map();
export function dishGeom(r) {
  const key = Math.round(r * 100);
  if (dishCache.has(key)) return dishCache.get(key).clone();
  const pts = [];
  const n = 12;
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    pts.push(new THREE.Vector2(r * k, r * (0.58 * k * k - 0.58)));
  }
  const g = new THREE.LatheGeometry(pts, 24);
  dishCache.set(key, g);
  return g.clone();
}

// Beam between two arbitrary points, rectangular section.
export function beamGeom(a, b, thick = 0.4, depth = null) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const d = B.clone().sub(A);
  const len = d.length();
  if (len < 1e-5) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
  const mid = A.clone().add(B).multiplyScalar(0.5);
  const g = new THREE.BoxGeometry(depth == null ? thick : depth, len, thick);
  g.applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)));
  return g;
}
// Cylinder rod between two arbitrary points.
export function rodGeom(a, b, r = 0.3, seg = 10) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const d = B.clone().sub(A);
  const len = d.length();
  if (len < 1e-5) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
  const mid = A.clone().add(B).multiplyScalar(0.5);
  const g = new THREE.CylinderGeometry(r, r, len, seg, 1, false);
  g.applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)));
  return g;
}

// ---- Material Batches ----
// One merged Mesh per material: low draw calls, clean shadows, zero per-frame garbage.
export class Batch {
  constructor() { this.map = new Map(); }
  add(geom, mat) {
    if (!geom) return this;
    const g = geom.index ? geom.toNonIndexed() : geom;
    // Some helpers (Lathe/Capsule) may carry extra attributes; keep only shared core attrs.
    for (const k of Object.keys(g.attributes)) {
      if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    }
    let arr = this.map.get(mat);
    if (!arr) { arr = []; this.map.set(mat, arr); }
    if (!mat) { const e = new Error('undef mat add'); window.__errs.push((e.stack || '').split('\n').slice(1, 5).join(' | ')); }
    arr.push(g);
    return this;
  }
  box(w, h, d, mat, p = [0, 0, 0], r = [0, 0, 0], bevelR = 0) {
    const g = bevelR > 0 ? bevel(w, h, d, bevelR) : box(w, h, d);
    return this.add(placed(g, p, r, 1), mat);
  }
  cyl(rt, rb, h, mat, p = [0, 0, 0], r = [0, 0, 0], seg = 20, open = false) {
    return this.add(placed(cyl(rt, rb, h, seg, open), p, r, 1), mat);
  }
  sphere(r, mat, p = [0, 0, 0], s = 1, ws = 22, hs = 14) {
    return this.add(placed(sphere(r, ws, hs), p, [0, 0, 0], s), mat);
  }
  torus(R, r, mat, p = [0, 0, 0], rot = [0, 0, 0], seg = 10, ts = 40) {
    return this.add(placed(torus(R, r, seg, ts), p, rot, 1), mat);
  }
  cone(r, h, mat, p = [0, 0, 0], rot = [0, 0, 0], seg = 16) {
    return this.add(placed(cone(r, h, seg), p, rot, 1), mat);
  }
  geo(g, mat, p = [0, 0, 0], r = [0, 0, 0], s = 1) {
    return this.add(placed(g.clone(), p, r, s), mat);
  }
  beam(a, b, thick, mat, depth = null) {
    return this.add(beamGeom(a, b, thick, depth), mat);
  }
  rod(a, b, r, mat, seg = 10) {
    return this.add(rodGeom(a, b, r, seg), mat);
  }
  dish(r, mat, p = [0, 0, 0], rot = [0, 0, 0]) {
    return this.add(placed(dishGeom(r), p, rot, 1), mat);
  }
  build(parent, { shadow = true, receive = true, cast = true, name = '' } = {}) {
    const meshes = [];
    for (const [mat, list] of this.map) {
      if (!list.length) continue;
      if (!mat) { const e = new Error('undef mat in batch ' + name); window.__errs.push(e.stack || String(e)); continue; }
      const merged = BGU.mergeGeometries(list, false);
      if (!merged) continue;
      merged.computeBoundingSphere();
      const m = new THREE.Mesh(merged, mat);
      if (name) m.name = name;
      m.castShadow = cast && shadow && !mat.transparent;
      m.receiveShadow = receive && shadow;
      parent.add(m);
      meshes.push(m);
    }
    this.map.clear();
    return meshes;
  }
}

// Instanced helper. Supports per-instance uniform color via colorFn or flat color.
export function instanced(geom, mat, list, { shadow = false, receive = false, colors = null, name = '' } = {}) {
  if (!list.length) return null;
  const im = new THREE.InstancedMesh(geom, mat, list.length);
  const m = new THREE.Matrix4();
  const c = new THREE.Color();
  for (let i = 0; i < list.length; i++) {
    const o = list[i];
    m.copy(mat4(o.p || [0, 0, 0], o.r || [0, 0, 0], o.s == null ? 1 : o.s));
    im.setMatrixAt(i, m);
    if (colors) {
      if (typeof colors === 'function') c.set(colors(o, i)); else c.set(colors);
      im.setColorAt(i, c);
    }
  }
  im.instanceMatrix.needsUpdate = true;
  if (im.instanceColor) im.instanceColor.needsUpdate = true;
  im.castShadow = shadow;
  im.receiveShadow = receive;
  im.computeBoundingSphere();
  if (name) im.name = name;
  return im;
}

// Flanged service pipe: rod + collars + end caps.
export function addPipe(batch, mat, a, b, r = 0.26, flangeStep = 5, flangeMat = null, seg = 10) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const d = B.clone().sub(A);
  const len = d.length();
  if (len < 0.05) return;
  const dirN = d.clone().normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, dirN);
  batch.add(rodGeom(a, b, r, seg), mat);
  const n = Math.max(1, Math.floor(len / flangeStep));
  for (let i = 0; i <= n; i++) {
    const p = A.clone().lerp(B, i / n);
    const g = new THREE.CylinderGeometry(r * 1.6, r * 1.6, r * 0.85, seg, 1, false);
    g.applyMatrix4(new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1)));
    batch.add(g, flangeMat || mat);
  }
  // end caps
  for (const [pt, sgn] of [[A, 1], [B, -1]]) {
    const capG = new THREE.SphereGeometry(r * 1.25, 8, 6);
    const v = dirN.clone().multiplyScalar(sgn * r * 0.5);
    capG.applyMatrix4(new THREE.Matrix4().makeTranslation(pt.x + v.x, pt.y + v.y, pt.z + v.z));
    batch.add(capG, flangeMat || mat);
  }
}

// Square open lattice truss: four chords, posts and diagonal braces.
export function addTruss(batch, mat, a, b, half = 1.6, bayLen = 4.0, chord = 0.32, brace = 0.16, braceMat = null) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = B.clone().sub(A);
  const len = dir.length();
  if (len < 0.1) return;
  const dy = dir.clone().normalize();
  const ref = Math.abs(dy.y) > 0.92 ? new THREE.Vector3(1, 0, 0) : UP;
  const dx = new THREE.Vector3().crossVectors(ref, dy).normalize();
  const dz = new THREE.Vector3().crossVectors(dy, dx).normalize();
  const corner = (u, v, t) => A.clone().addScaledVector(dx, u * half).addScaledVector(dz, v * half).addScaledVector(dy, t * len);
  const bm = braceMat || mat;
  for (const u of [-1, 1]) for (const v of [-1, 1]) {
    batch.beam(corner(u, v, 0).toArray(), corner(u, v, 1).toArray(), chord, mat);
  }
  const n = Math.max(1, Math.round(len / bayLen));
  const step = 1 / n;
  for (let i = 0; i <= n; i++) {
    const t = i * step;
    for (const v of [-1, 1]) batch.beam(corner(-1, v, t).toArray(), corner(1, v, t).toArray(), brace, bm);
    for (const u of [-1, 1]) batch.beam(corner(u, -1, t).toArray(), corner(u, 1, t).toArray(), brace, bm);
    if (i < n) {
      const t2 = (i + 1) * step;
      for (const v of [-1, 1]) batch.beam(corner(-1, v, t).toArray(), corner(1, v, t2).toArray(), brace, bm);
      for (const u of [-1, 1]) batch.beam(corner(u, -1, t).toArray(), corner(u, 1, t2).toArray(), brace, bm);
    }
  }
}

// Triangular truss along an arbitrary segment (used for station spokes and masts).
export function addTriTruss(batch, mat, a, b, radius = 0.9, bayLen = 3.5, chord = 0.22, brace = 0.12, braceMat = null) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = B.clone().sub(A);
  const len = dir.length();
  if (len < 0.2) return;
  const dy = dir.clone().normalize();
  const ref = Math.abs(dy.y) > 0.92 ? new THREE.Vector3(1, 0, 0) : UP;
  const dx = new THREE.Vector3().crossVectors(ref, dy).normalize();
  const dz = new THREE.Vector3().crossVectors(dy, dx).normalize();
  const ring = (i, t) => {
    const a0 = (i / 3) * TAUp + Math.PI / 6;
    return A.clone().addScaledVector(dy, t * len)
      .addScaledVector(dx, Math.cos(a0) * radius)
      .addScaledVector(dz, Math.sin(a0) * radius);
  };
  for (let i = 0; i < 3; i++) {
    batch.beam(ring(i, 0).toArray(), ring(i, 1).toArray(), chord, mat);
  }
  const n = Math.max(1, Math.round(len / bayLen));
  for (let k = 0; k <= n; k++) {
    const t = k / n;
    for (let i = 0; i < 3; i++) batch.beam(ring(i, t).toArray(), ring((i + 1) % 3, t).toArray(), brace, braceMat || mat);
    if (k < n) {
      const t2 = (k + 1) / n;
      for (let i = 0; i < 3; i++) batch.beam(ring(i, t).toArray(), ring((i + 1) % 3, t2).toArray(), brace, braceMat || mat);
    }
  }
}

// Louver/vent grille built as batched frame + slats at an arbitrary placement.
export function louver(b, frameMat, slatMat, w, h, d, count, p, r = [0, 0, 0], tilt = 0.5) {
  const m = mat4(p, r, [1, 1, 1]);
  const tmp = new Batch();
  tmp.box(w, 0.12, d, frameMat, [0, h / 2, 0]);
  tmp.box(w, 0.12, d, frameMat, [0, -h / 2, 0]);
  tmp.box(0.12, h, d, frameMat, [-w / 2, 0, 0]);
  tmp.box(0.12, h, d, frameMat, [w / 2, 0, 0]);
  for (let i = 0; i < count; i++) {
    const y = -h / 2 + (i + 0.5) * (h / count);
    tmp.box(w - 0.2, 0.06, d * 0.8, slatMat, [0, y, 0], [tilt, 0, 0]);
  }
  b.buildTmp(tmp, m);
}
// Merge one temporary Batch into a destination Batch under an arbitrary matrix.
// Kept explicit to avoid per-louver scene groups.
Batch.prototype.buildTmp = function (tmp, matrix) {
  for (const [mat, list] of tmp.map) {
    for (const g of list) {
      g.applyMatrix4(matrix);
      this.add(g, mat);
    }
  }
  tmp.map.clear();
};

// Handrail along a segment: posts + two thin rails, merged into the batch.
export function addRailing(batch, matPost, matRail, a, b, height = 1.1, spacing = 2.4, postR = 0.055, railW = 0.07) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const len = A.distanceTo(B);
  if (len < 0.2) return;
  const n = Math.max(2, Math.round(len / spacing) + 1);
  for (let i = 0; i < n; i++) {
    const p = A.clone().lerp(B, i / (n - 1));
    batch.add(rodGeom([p.x, p.y, p.z], [p.x, p.y + height, p.z], postR, 6), matPost);
  }
  for (const k of [0.52, 1.0]) {
    batch.beam([A.x, A.y + height * k, A.z], [B.x, B.y + height * k, B.z], railW, matRail);
  }
}
export function addRailingCurve(batch, matPost, matRail, pts, height = 1.1, spacing = 2.4) {
  for (let i = 0; i < pts.length - 1; i++) addRailing(batch, matPost, matRail, pts[i], pts[i + 1], height, spacing);
}

// Ring of lamps / small spheres using instancing.
export function ringPoints(cx, cy, cz, radius, count, phase = 0, y = 0) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const a = phase + (i / count) * TAUp;
    out.push([cx + Math.cos(a) * radius, y, cz + Math.sin(a) * radius]);
  }
  return out;
}

// Convert local tower coordinates into world using a spec {x,z,rot}.
export function localXZ(spec, lx, lz) {
  const c = Math.cos(spec.rot || 0), s = Math.sin(spec.rot || 0);
  return [spec.x + lx * c + lz * s, spec.z - lx * s + lz * c];
}
export function localPoint(spec, lx, ly, lz) {
  const p = localXZ(spec, lx, lz);
  return [p[0], ly, p[1]];
}

export function vec3(x, y, z) { return new THREE.Vector3(x, y, z); }
export function polarXZ(radius, a) { return [Math.cos(a) * radius, Math.sin(a) * radius]; }
