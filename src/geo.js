// Yumuşak kenarlı sert yüzey üreteçleri: pahlı kutu, flanşlı boru, kafes kiriş, panjur, korkuluk,
// tabela, ayna, toplu (Batch) birleştirme ve InstancedMesh yardımcıları.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as BGU from 'three/addons/utils/BufferGeometryUtils.js';

const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

export function mat4(p = [0, 0, 0], r = [0, 0, 0], s = 1) {
  _e.set(r[0], r[1], r[2], 'XYZ');
  _q.setFromEuler(_e);
  const sv = Array.isArray(s) ? new THREE.Vector3(s[0], s[1], s[2]) : new THREE.Vector3(s, s, s);
  return new THREE.Matrix4().compose(new THREE.Vector3(p[0], p[1], p[2]), _q.clone(), sv);
}

export function placed(geom, p, r, s) {
  geom.applyMatrix4(mat4(p, r, s));
  return geom;
}

// ---- Temel geometri ----
export function bevel(w, h, d, r = 0.18, seg = 2) {
  return new RoundedBoxGeometry(w, h, d, seg, Math.min(r, Math.min(w, h, d) * 0.45));
}
export function box(w, h, d) { return new THREE.BoxGeometry(w, h, d); }
export function cyl(rt, rb, h, seg = 20, open = false) { return new THREE.CylinderGeometry(rt, rb, h, seg, 1, open); }
export function sphere(r, ws = 24, hs = 16) { return new THREE.SphereGeometry(r, ws, hs); }
export function torus(R, r, rs = 10, ts = 36) { return new THREE.TorusGeometry(R, r, rs, ts); }
export function cone(r, h, seg = 16) { return new THREE.ConeGeometry(r, h, seg); }
export function disc(r, seg = 32) { return new THREE.CircleGeometry(r, seg); }
export function plane(w, h, sw = 1, sh = 1) { return new THREE.PlaneGeometry(w, h, sw, sh); }

// İki nokta arasında Y eksenli kutu (kiriş/çubuk).
export function beamGeom(a, b, thick = 0.4, depth = null) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const d = B.clone().sub(A);
  const len = d.length();
  if (len < 1e-4) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
  const mid = A.clone().add(B).multiplyScalar(0.5);
  const g = new THREE.BoxGeometry(depth == null ? thick : depth, len, thick);
  g.applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)));
  return g;
}

// İki nokta arasında silindir (boru / kolon / kablo).
export function rodGeom(a, b, r = 0.3, seg = 10) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const d = B.clone().sub(A);
  const len = d.length();
  if (len < 1e-4) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
  const mid = A.clone().add(B).multiplyScalar(0.5);
  const g = new THREE.CylinderGeometry(r, r, len, seg, 1, false);
  g.applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)));
  return g;
}

// ---- Toplu birleştirme: malzeme başına tek Mesh ----
export class Batch {
  constructor() { this.map = new Map(); }
  add(geom, mat) {
    if (!geom) return this;
    const g = geom.index ? geom.toNonIndexed() : geom;
    let arr = this.map.get(mat);
    if (!arr) { arr = []; this.map.set(mat, arr); }
    arr.push(g);
    return this;
  }
  // pahlı ya da düz kutu
  box(w, h, d, mat, p = [0, 0, 0], r = [0, 0, 0], bevelR = 0) {
    const g = bevelR > 0 ? bevel(w, h, d, bevelR) : box(w, h, d);
    return this.add(placed(g, p, r, 1), mat);
  }
  cyl(rt, rb, h, mat, p = [0, 0, 0], r = [0, 0, 0], seg = 20) {
    return this.add(placed(cyl(rt, rb, h, seg), p, r, 1), mat);
  }
  sphere(r, mat, p = [0, 0, 0], s = 1, ws = 20, hs = 12) {
    return this.add(placed(sphere(r, ws, hs), p, [0, 0, 0], s), mat);
  }
  torus(R, r, mat, p = [0, 0, 0], rot = [0, 0, 0], seg = 10, ts = 36) {
    return this.add(placed(torus(R, r, seg, ts), p, rot, 1), mat);
  }
  cone(r, h, mat, p = [0, 0, 0], rot = [0, 0, 0], seg = 16) {
    return this.add(placed(cone(r, h, seg), p, rot, 1), mat);
  }
  geo(g, mat, p = [0, 0, 0], r = [0, 0, 0], s = 1) {
    return this.add(placed(g, p, r, s), mat);
  }
  beam(a, b, thick, mat, depth = null) {
    return this.add(beamGeom(a, b, thick, depth), mat);
  }
  rod(a, b, r, mat, seg = 10) {
    return this.add(rodGeom(a, b, r, seg), mat);
  }
  build(parent, { shadow = true, receive = true, cast = true } = {}) {
    const meshes = [];
    for (const [mat, list] of this.map) {
      if (!list.length) continue;
      const merged = BGU.mergeGeometries(list, false);
      if (!merged) continue;
      merged.computeBoundingSphere();
      const m = new THREE.Mesh(merged, mat);
      m.castShadow = cast && shadow;
      m.receiveShadow = receive && shadow;
      parent.add(m);
      meshes.push(m);
    }
    this.map.clear();
    return meshes;
  }
}

// ---- InstancedMesh yardımcıları ----
export function instanced(geom, mat, list, { shadow = false, receive = false } = {}) {
  const im = new THREE.InstancedMesh(geom, mat, list.length);
  const m = new THREE.Matrix4();
  for (let i = 0; i < list.length; i++) {
    const o = list[i];
    m.copy(mat4(o.p || [0, 0, 0], o.r || [0, 0, 0], o.s == null ? 1 : o.s));
    im.setMatrixAt(i, m);
  }
  im.instanceMatrix.needsUpdate = true;
  im.castShadow = shadow;
  im.receiveShadow = receive;
  im.computeBoundingSphere();
  return im;
}

// ---- Sert yüzey üreteçleri ----

// Flanşlı boru: gövde + aralıklı flanş halkaları + uç başlıkları.
export function addPipe(batch, mat, a, b, r = 0.3, flangeStep = 5, flangeMat = null) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const d = B.clone().sub(A);
  const len = d.length();
  if (len < 1e-4) return;
  const dirN = d.clone().normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, dirN);
  batch.add(rodGeom(a, b, r, 12), mat);
  const n = Math.max(1, Math.floor(len / flangeStep));
  for (let i = 0; i <= n; i++) {
    const p = A.clone().lerp(B, i / n);
    const g = new THREE.CylinderGeometry(r * 1.55, r * 1.55, r * 0.75, 12, 1, false);
    g.applyMatrix4(new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1)));
    batch.add(g, flangeMat || mat);
  }
}

// Kare kesitli açık kafes kiriş (4 kordon + bay diyagonal + dikme).
export function addTruss(batch, mat, a, b, half = 1.6, bayLen = 4.0, chord = 0.32, brace = 0.16, braceMat = null) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = B.clone().sub(A);
  const len = dir.length();
  if (len < 1e-4) return;
  const dy = dir.clone().normalize();
  const ref = Math.abs(dy.y) > 0.92 ? new THREE.Vector3(1, 0, 0) : UP;
  const dx = new THREE.Vector3().crossVectors(ref, dy).normalize();
  const dz = new THREE.Vector3().crossVectors(dy, dx).normalize();
  const corner = (u, v, t) => A.clone().addScaledVector(dx, u * half).addScaledVector(dz, v * half).addScaledVector(dy, t * len);
  const bm = braceMat || mat;
  // kordonlar
  for (const u of [-1, 1]) for (const v of [-1, 1]) {
    batch.beam(corner(u, v, 0).toArray(), corner(u, v, 1).toArray(), chord, mat);
  }
  const n = Math.max(1, Math.round(len / bayLen));
  const step = 1 / n;
  for (let i = 0; i <= n; i++) {
    const t = i * step;
    // dikmeler
    for (const v of [-1, 1]) batch.beam(corner(-1, v, t).toArray(), corner(1, v, t).toArray(), brace, bm);
    for (const u of [-1, 1]) batch.beam(corner(u, -1, t).toArray(), corner(u, 1, t).toArray(), brace, bm);
    if (i < n) {
      const t2 = (i + 1) * step;
      // dört yüzde çapraz
      for (const v of [-1, 1]) batch.beam(corner(-1, v, t).toArray(), corner(1, v, t2).toArray(), brace, bm);
      for (const u of [-1, 1]) batch.beam(corner(u, -1, t).toArray(), corner(u, 1, t2).toArray(), brace, bm);
    }
  }
}

// Panjur / louver: çerçeve + eğik kanatçıklar.
export function addLouver(batch, frameMat, slatMat, w, h, d, count = 10, p = [0, 0, 0], r = [0, 0, 0], tilt = 0.5) {
  const g = new THREE.Group();
  const b = new Batch();
  // çerçeve: 4 kenar
  b.box(w, 0.16, d, frameMat, [0, h / 2, 0]);
  b.box(w, 0.16, d, frameMat, [0, -h / 2, 0]);
  b.box(0.16, h, d, frameMat, [-w / 2, 0, 0]);
  b.box(0.16, h, d, frameMat, [w / 2, 0, 0]);
  for (let i = 0; i < count; i++) {
    const y = -h / 2 + (i + 0.5) * (h / count);
    b.box(w - 0.3, 0.07, d * 0.75, slatMat, [0, y, 0], [tilt, 0, 0]);
  }
  // tek geçici grup içinde birleştirip verilen konuma taşı
  const holder = new THREE.Object3D();
  b.build(holder, { shadow: false });
  holder.children.forEach((m) => {
    m.geometry.applyMatrix4(mat4(p, r, 1));
    g.add(m);
  });
  return g;
}

// Korkuluk: InstancedMesh dikmeler + kiriş(ler). A→B hattı boyunca.
export function addRailing(parent, matPost, matRail, a, bb, height = 1.1, spacing = 2.2, postR = 0.06) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...bb);
  const len = A.distanceTo(B);
  const n = Math.max(2, Math.round(len / spacing) + 1);
  const list = [];
  for (let i = 0; i < n; i++) {
    const p = A.clone().lerp(B, i / (n - 1));
    list.push({ p: [p.x, p.y + height / 2, p.z] });
  }
  const posts = instanced(new THREE.CylinderGeometry(postR, postR, height, 6), matPost, list, { shadow: false });
  parent.add(posts);
  const b = new Batch();
  for (const k of [0.5, 1.0]) {
    b.beam([A.x, A.y + height * k, A.z], [B.x, B.y + height * k, B.z], 0.07, matRail);
  }
  b.build(parent, { shadow: false });
}

// Düz tabela: konum, yön ve ölçekle yerleştirilmiş düzlem.
export function addSign(parent, matSign, w, h, p, ry = 0, rx = 0) {
  const m = new THREE.Mesh(plane(w, h), matSign);
  m.position.set(p[0], p[1], p[2]);
  m.rotation.set(rx, ry, 0);
  parent.add(m);
  return m;
}

// ---- Küçük yardımcılar ----
export function vec3(x, y, z) { return new THREE.Vector3(x, y, z); }
export function polar(r, ang, y = 0) { return [Math.cos(ang) * r, y, Math.sin(ang) * r]; }

// Pahlı ana kütle + çevresinde panel dikişi kuşağı (görsel zenginlik için).
export function armoredBlock(batch, matArmor, matTrim, w, h, d, p, r = [0, 0, 0], bevelR = 0.3) {
  batch.box(w, h, d, matArmor, p, r, bevelR);
  // alt/üst trim kuşakları
  batch.box(w + 0.2, 0.22, d + 0.2, matTrim, [p[0], p[1] + h / 2 - 0.2, p[2]], r);
  batch.box(w + 0.2, 0.22, d + 0.2, matTrim, [p[0], p[1] - h / 2 + 0.2, p[2]], r);
}

// Silindirik gövde + halka flanşlar (reaktör, tank, kule vb.).
export function tank(batch, mat, matTrim, r, h, p, seg = 24, rings = 3) {
  batch.cyl(r, r, h, mat, p, [0, 0, 0], seg);
  for (let i = 0; i <= rings; i++) {
    const y = p[1] - h / 2 + (i / rings) * h;
    batch.torus(r * 1.02, r * 0.06 + 0.05, matTrim, [p[0], y, p[2]], [Math.PI / 2, 0, 0], 8, seg);
  }
}
