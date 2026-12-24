// Dış bölgeler: kuzey (maglev, çift kuleli kemer köprü, istasyon salonları),
// doğu (araştırma kulesi, jeodezik kubbeler, teraslı konutlar, veri merkezi, radyo dizisi),
// batı (kuru havuz kemeri + kruvazör, hangarlar, tersane + portal vinçler),
// güney (roket fırlatma kompleksi, SkyNet elektromanyetik dizi),
// güneybatı (enerji kuleleri, füzyon santrali) ve çevre (demirleme şamandıraları, yüzen terminaller).
import * as THREE from 'three';
import {
  Batch, bevel, box, cyl, sphere, torus, cone, plane, disc, instanced,
  addTruss, addPipe, addLouver, addRailing, addSign, mat4, placed
} from './geo.js';
import { MAT } from './materials.js';
import { mulberry32 } from './anim.js';

const TAU = Math.PI * 2;

function build(b, parent, shadow = true) {
  return b.build(parent, { shadow, receive: shadow, cast: shadow });
}
function win(parent, warm, cool) {
  if (warm.length) parent.add(instanced(plane(1, 1), MAT.windowWarm, warm));
  if (cool.length) parent.add(instanced(plane(1, 1), MAT.windowCool, cool));
}
function lit(parent, list, mat = MAT.amber) {
  if (list.length) parent.add(instanced(new THREE.OctahedronGeometry(1, 0), mat, list));
}

// Jeodezik kubbe: ikosahedron kabuk + çerçeve kirişleri + sıcak iç ışık.
function geodesicDome(r, mat, frameMat, p, warmList) {
  const g = new THREE.Group();
  g.position.set(p[0], p[1], p[2]);
  const geo = new THREE.IcosahedronGeometry(r, 1).toNonIndexed();
  g.add(new THREE.Mesh(geo, mat));
  const pos = geo.attributes.position;
  const b = new Batch();
  const seen = new Set();
  const v = new THREE.Vector3(), w = new THREE.Vector3();
  for (let i = 0; i < pos.count; i += 3) {
    const idx = [i, i + 1, i + 2];
    for (let e = 0; e < 3; e++) {
      const a = idx[e], c = idx[(e + 1) % 3];
      v.fromBufferAttribute(pos, a); w.fromBufferAttribute(pos, c);
      const k = v.x.toFixed(1) + ',' + v.y.toFixed(1) + ',' + v.z.toFixed(1) + '|' + w.x.toFixed(1) + ',' + w.y.toFixed(1) + ',' + w.z.toFixed(1);
      if (seen.has(k)) continue;
      seen.add(k);
      b.beam([v.x, v.y, v.z], [w.x, w.y, w.z], 0.32, frameMat);
    }
  }
  // Zemin halkası + giriş kemeri.
  b.geo(torus(r * 0.98, 0.6, 6, 40), MAT.neonSoft, [0, 0, 0], [Math.PI / 2, 0, 0]);
  build(b, g, false);
  // İç sıcak ışık noktaları (küre iç yüzeyinde).
  for (let k = 0; k < 10; k++) {
    const a = k / 10 * TAU;
    warmList.push({ p: [p[0] + Math.cos(a) * r * 0.82, p[1] + 4, p[2] + Math.sin(a) * r * 0.82], r: [0, 0, 0], s: [3.2, 3.2, 3.2] });
  }
  return g;
}

// Konteyner yığını: instanced pahlı kutular (kehribar, vermilion, sarı, koyu).
function containerStack(parent, x, y, z, nx, ny, nz, seed) {
  const rnd = mulberry32(seed);
  const lists = [[], [], [], []];
  const mats = [MAT.amber, MAT.vermilion, MAT.yellow, MAT.trussDark];
  for (let iy = 0; iy < ny; iy++) for (let ix = 0; ix < nx; ix++) for (let iz = 0; iz < nz; iz++) {
    const c = Math.floor(rnd() * 4);
    lists[c].push({
      p: [x + (ix - (nx - 1) / 2) * 8.6, y + 2.3 + iy * 4.8, z + (iz - (nz - 1) / 2) * 3.8],
      r: [0, (rnd() - 0.5) * 0.08, 0],
      s: 1
    });
  }
  const geo = bevel(8, 4.4, 3.2, 0.32);
  for (let i = 0; i < 4; i++) {
    if (lists[i].length) parent.add(instanced(geo, mats[i], lists[i], { shadow: true, receive: true }));
  }
}

// ---- Kuzey: maglev hattı, çift kuleli kemer köprü, düşük istasyon salonları ----
function northSector() {
  const g = new THREE.Group();
  g.name = 'northSector';
  const b = new Batch();
  const warm = [], cool = [], mk = [], boltList = [];

  // Maglev kılavuz yolu (y = 24, z = -340), x -430..430.
  const gy = 24, gz = -340;
  b.box(860, 3.0, 10, MAT.ceramicDim, [0, gy, gz], [0, 0, 0], 1.0);
  b.box(860, 0.7, 1.4, MAT.neon, [0, gy + 1.8, gz + 5]);
  b.box(860, 0.7, 1.4, MAT.neon, [0, gy + 1.8, gz - 5]);
  b.box(860, 0.5, 1.0, MAT.amberDim, [0, gy - 1.8, gz]);
  // Kılavuz kirişi (manyetik ray).
  b.box(860, 1.0, 3.2, MAT.steel, [0, gy + 2.4, gz]);
  // Direkler her 40 m.
  for (let i = 0; i <= 21; i++) {
    const x = -420 + i * 40;
    for (const sz of [-1, 1]) {
      b.beam([x, 1.2, gz + sz * 4], [x, gy - 1.4, gz + sz * 4], 0.9, MAT.steel);
    }
    addTruss(b, MAT.trussDark, [x, gy - 1.6, gz - 4.5], [x, gy - 1.6, gz + 4.5], 1.6, 4.5, 0.3, 0.18, MAT.truss);
    mk.push({ p: [x, gy + 3.2, gz + 5.6], r: [0, 0, 0], s: [1.2, 1.2, 1.2] });
  }
  // Çift kuleli kemer köprü (z = -395): iki kule + kemer + tabliye + askı kabloları.
  const bz = -395;
  for (const sx of [-1, 1]) {
    const tx = sx * 58;
    // Kule kaidesi ve taperli pylon.
    b.box(16, 10, 16, MAT.ceramicDim, [tx, 6, bz], [0, 0, 0], 2);
    b.box(12, 46, 12, MAT.ceramic, [tx, 34, bz], [0, 0, 0], 2);
    b.box(8, 14, 8, MAT.ceramicDim, [tx, 64, bz], [0, 0, 0], 1.5);
    b.torus(6.4, 0.5, MAT.neonSoft, [tx, 46, bz], [Math.PI / 2, 0, 0], 6, 20);
    b.torus(5.0, 0.5, MAT.neon, [tx, 62, bz], [Math.PI / 2, 0, 0], 6, 20);
    b.box(3, 3, 3, MAT.vermilion, [tx, 71.4, bz]);
    mk.push({ p: [tx, 73.2, bz], r: [0, 0, 0], s: [2.2, 2.2, 2.2] });
    // Kule iç sıcak pencereler.
    for (let k = 0; k < 5; k++) {
      warm.push({ p: [tx - sx * 0.4, 20 + k * 8, bz + 6.2], r: [0, 0, 0], s: [5, 3.4, 1] });
      cool.push({ p: [tx - sx * 0.4, 20 + k * 8, bz - 6.2], r: [0, Math.PI, 0], s: [5, 3.4, 1] });
    }
    // Askı kabloları: kule tepesinden tabliyeye.
    for (let k = 1; k <= 4; k++) {
      const t = k / 5;
      b.beam([tx, 60, bz], [tx - sx * 60 * t, 12 + 16 * t * t, bz], 0.28, MAT.steel);
    }
  }
  // Kemer: 14 parçalı yay (kule tepeleri arasında, y ~ 70 + kavis).
  const archPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const x = -58 + t * 116;
    const y = 62 + 14 * Math.sin(Math.PI * t);
    archPts.push([x, y, bz]);
  }
  for (let i = 0; i < 14; i++) {
    b.beam(archPts[i], archPts[i + 1], 2.2, MAT.ceramic);
    b.beam([archPts[i][0], archPts[i][1] - 2.2, archPts[i][2]], [archPts[i + 1][0], archPts[i + 1][1] - 2.2, archPts[i + 1][2]], 0.8, MAT.truss);
    if (i % 2 === 0) {
      const tt = i / 14;
      b.beam([archPts[i][0], archPts[i][1] - 2.4, archPts[i][2]], [archPts[i][0] - 5, 16 + 4 * Math.sin(Math.PI * tt), bz], 0.26, MAT.steel);
      mk.push({ p: [archPts[i][0], archPts[i][1] + 1.6, archPts[i][2]], r: [0, 0, 0], s: [1.3, 1.3, 1.3] });
    }
  }
  // Köprü tabliyesi (y = 12) + korkuluk + siyan şerit.
  b.box(150, 1.6, 16, MAT.deck, [0, 12, bz], [0, 0, 0], 1.2);
  b.box(148, 0.6, 1.2, MAT.neon, [0, 13.2, bz + 8]);
  b.box(148, 0.6, 1.2, MAT.neon, [0, 13.2, bz - 8]);
  for (let k = 0; k < 8; k++) {
    warm.push({ p: [-56 + k * 16, 13.4, bz + 8.1], r: [0, 0, 0], s: [4, 0.9, 1] });
  }

  // İstasyon salonları (iki adet, düşük profilli) + büyük sıcak pencere kuşakları.
  for (const sx of [-1, 1]) {
    const hx = sx * 170, hz = -455;
    b.box(110, 18, 60, MAT.ceramicDim, [hx, 9, hz], [0, 0, 0], 3);
    b.box(116, 2.4, 64, MAT.ceramic, [hx, 19.2, hz], [0, 0, 0], 1.4);
    b.box(114, 0.8, 1.6, MAT.neon, [hx, 20.6, hz + 32]);
    b.box(114, 0.8, 1.6, MAT.neon, [hx, 20.6, hz - 32]);
    // Cam cephe + pencere kuşakları (ön yüz -Z? kamera tarafı +Z).
    for (let k = 0; k < 8; k++) {
      const x = hx - 45 + k * 13;
      warm.push({ p: [x, 10.5, hz + 30.2], r: [0, 0, 0], s: [11, 7.4, 1] });
      cool.push({ p: [x, 10.5, hz - 30.2], r: [0, Math.PI, 0], s: [11, 7.4, 1] });
    }
    // Salon tabelası ve louvre.
    addSign(g, MAT.signMaglev, 30, 8, [hx, 23.4, hz + 31], 0, 0);
    g.add(addLouver(b, MAT.hullDark, MAT.steel, 26, 10, 5, 8, [hx - 30, 16, hz + 30.4], [0, 0, 0], 0.5));
    g.add(addLouver(b, MAT.hullDark, MAT.steel, 26, 10, 5, 8, [hx + 30, 16, hz + 30.4], [0, 0, 0], 0.5));
    // Salon kafes ayakları + kehribar vurgu.
    for (const sxk of [-1, 1]) for (const szk of [-1, 1]) {
      b.beam([hx + sxk * 46, 2, hz + szk * 24], [hx + sxk * 46, -14, hz + szk * 24], 0.9, MAT.steel);
    }
    b.box(30, 2.2, 2.2, MAT.amber, [hx, 18.4, hz + 30.6]);
  }

  build(b, g);
  win(g, warm, cool);
  lit(g, mk);
  return g;
}

// ---- Doğu: araştırma kulesi + teras, jeodezik kubbeler, teraslı konutlar, veri merkezi, radyo dizisi ----
function eastSector() {
  const g = new THREE.Group();
  g.name = 'eastSector';
  const b = new Batch();
  const warm = [], cool = [], mk = [], boltList = [];

  // 1) Süper yüksek araştırma kulesi (500, -40).
  const sx = 500, sz = -40;
  b.box(56, 24, 56, MAT.ceramicDim, [sx, 12, sz], [0, 0, 0], 4);
  b.box(64, 3, 64, MAT.hullDark, [sx, 1.5, sz]);
  b.box(48, 1.2, 48, MAT.neonSoft, [sx, 24.8, sz]);
  g.add(addLouver(b, MAT.hullDark, MAT.steel, 30, 12, 6, 10, [sx, 10, sz + 28.4], [0, 0, 0], 0.55));
  // Taperli gövde (y 24..190).
  b.cyl(9.5, 19, 90, MAT.ceramic, [sx, 69, sz], [0, 0, 0], 24);
  b.cyl(7.0, 10.5, 76, MAT.ceramicDim, [sx, 152, sz], [0, 0, 0], 24);
  b.cyl(9.0, 9.5, 14, MAT.hullDark, [sx, 197, sz], [0, 0, 0], 24);
  // İkinci kat terası (y = 100): halka levha + korkuluk + sıcak balkonlar.
  b.cyl(36, 38, 3.0, MAT.deck, [sx, 100, sz], [0, 0, 0], 32);
  b.torus(36, 1.0, MAT.neon, [sx, 102.4, sz], [Math.PI / 2, 0, 0], 6, 44);
  for (let k = 0; k < 16; k++) {
    const a = k / 16 * TAU;
    b.beam([sx + Math.cos(a) * 36, 102, sz + Math.sin(a) * 36], [sx + Math.cos(a) * 36, 104.4, sz + Math.sin(a) * 36], 0.35, MAT.steel);
    if (k % 2 === 0) warm.push({ p: [sx + Math.cos(a) * 34, 103.0, sz + Math.sin(a) * 34], r: [0, -a + Math.PI / 2, 0], s: [6, 2.2, 1] });
  }
  // Teras üstü sıcak tenteli kafe köşesi + kehribar branda.
  b.box(20, 0.7, 12, MAT.amber, [sx + 22, 106.4, sz + 6], [0, 0.5, 0], 0.8);
  for (const ox of [-8, 8]) b.beam([sx + 22 + ox, 101.6, sz + 6], [sx + 22 + ox, 106, sz + 6], 0.4, MAT.steel);
  // Gövde pencere dizileri ve neon kuşakları.
  for (let r = 0; r < 14; r++) {
    const y = 34 + r * 11;
    const rad = 19 - (y - 24) / 90 * 9.5 + 0.4;
    for (let k = 0; k < 10; k++) {
      const a = k / 10 * TAU + r * 0.31;
      const e = { p: [sx + Math.cos(a) * rad, y, sz + Math.sin(a) * rad], r: [0, -a + Math.PI / 2, 0], s: [4.4, 2.6, 1] };
      if ((k + r) % 3 === 0) warm.push(e); else cool.push(e);
    }
    if (r % 3 === 0) b.torus(rad + 0.3, 0.5, MAT.neonSoft, [sx, y + 4.6, sz], [Math.PI / 2, 0, 0], 6, 36);
  }
  // Tepe anten dizisi + siyan halkalar + fener.
  for (let k = 0; k < 3; k++) {
    const y = 210 + k * 12;
    b.torus(7 - k * 1.4, 0.55, MAT.neon, [sx, y, sz], [Math.PI / 2, 0, 0], 6, 28);
  }
  b.beam([sx, 204, sz], [sx, 244, sz], 1.1, MAT.steel);
  b.box(10, 2.4, 10, MAT.ceramic, [sx, 207, sz]);
  for (let k = 0; k < 4; k++) {
    const a = k / 4 * TAU;
    b.beam([sx, 205, sz], [sx + Math.cos(a) * 10, 214, sz + Math.sin(a) * 10], 0.35, MAT.steel);
    mk.push({ p: [sx + Math.cos(a) * 10, 214.6, sz + Math.sin(a) * 10], r: [0, 0, 0], s: [1.4, 1.4, 1.4] });
  }
  mk.push({ p: [sx, 246, sz], r: [0, 0, 0], s: [2.6, 2.6, 2.6] });

  // 2) Jeodezik bilim kubbeleri.
  g.add(geodesicDome(26, MAT.glassThin, MAT.truss, [452, 2, 92], warm));
  g.add(geodesicDome(18, MAT.glassThin, MAT.truss, [520, 2, 120], warm));
  // Kubbe kaideleri.
  b.cyl(30, 30, 4, MAT.ceramicDim, [452, 0, 92], [0, 0, 0], 32);
  b.cyl(21, 21, 4, MAT.ceramicDim, [520, 0, 120], [0, 0, 0], 32);

  // 3) Teraslı konut kuleleri (sıcak balkonlar, çatı bahçeleri).
  const towers = [[590, -110, 78], [615, -40, 64], [560, -155, 70]];
  for (let t = 0; t < towers.length; t++) {
    const [tx, tz, th] = towers[t];
    const tiers = 4;
    for (let i = 0; i < tiers; i++) {
      const w = 34 - i * 5.5;
      const y0 = (th / tiers) * i;
      const h = th / tiers;
      b.box(w, h - 1.2, w * 0.85, i % 2 ? MAT.ceramicDim : MAT.ceramic, [tx, y0 + h / 2, tz], [0, 0, 0], 2);
      // Balkon levhaları (kehribar) + sıcak pencere dizileri.
      b.box(w + 4, 1.0, w * 0.85 + 4, MAT.amber, [tx, y0 + h - 0.6, tz], [0, 0, 0], 0.8);
      for (let k = 0; k < 6; k++) {
        const ox = tx - w / 2 + 3 + k * ((w - 6) / 5);
        warm.push({ p: [ox, y0 + h * 0.55, tz + w * 0.425 + 0.3], r: [0, 0, 0], s: [3.8, 2.4, 1] });
        cool.push({ p: [ox, y0 + h * 0.55, tz - w * 0.425 - 0.3], r: [0, Math.PI, 0], s: [3.8, 2.4, 1] });
      }
      // Balkon korkulukları.
      for (const sxk of [-1, 1]) {
        b.beam([tx + sxk * (w / 2 + 2), y0 + h + 0.8, tz - w * 0.425 - 2], [tx + sxk * (w / 2 + 2), y0 + h + 0.8, tz + w * 0.425 + 2], 0.3, MAT.steel);
      }
    }
    // Çatı bahçesi: yeşil ada + ağaçlar + siyan şerit.
    b.box(18, 0.6, 16, MAT.grass, [tx, th + 0.4, tz]);
    for (const ox of [-5, 5]) {
      b.cyl(0.35, 0.35, 3.2, MAT.steel, [tx + ox, th + 2.2, tz], [0, 0, 0], 6);
      b.cone(1.8, 3.4, MAT.grass, [tx + ox, th + 4.6, tz], [0, 0, 0], 10);
    }
    b.box(16, 0.6, 0.6, MAT.neonSoft, [tx, th + 1.0, tz + 8]);
    mk.push({ p: [tx, th + 5.6, tz], r: [0, 0, 0], s: [1.6, 1.6, 1.6] });
  }

  // 4) Veri merkezi (620, 60): alçak blok, louvre sıraları, siyan şeritler, soğutma boruları.
  const dx = 620, dz = 60;
  b.box(92, 22, 52, MAT.ceramicDim, [dx, 11, dz], [0, 0, 0], 3);
  b.box(98, 2.6, 58, MAT.ceramic, [dx, 22.6, dz], [0, 0, 0], 1.2);
  b.box(94, 0.8, 1.4, MAT.neon, [dx, 24.2, dz + 29]);
  b.box(94, 0.8, 1.4, MAT.neon, [dx, 24.2, dz - 29]);
  for (let k = 0; k < 5; k++) {
    const x = dx - 36 + k * 18;
    g.add(addLouver(b, MAT.hullDark, MAT.steel, 12, 8, 5, 7, [x, 14, dz + 26.4], [0, 0, 0], 0.55));
    b.box(9, 3.2, 9, MAT.hullDark, [x, 24.6, dz], [0, 0, 0], 0.8);
    b.box(7, 0.5, 0.5, MAT.neon, [x, 26.4, dz]);
    cool.push({ p: [x, 16.4, dz + 26.4], r: [0, 0, 0], s: [8, 2.0, 1] });
  }
  addPipe(b, MAT.hullDark, [dx - 44, 8, dz + 26.6], [dx + 44, 8, dz + 26.6], 1.4, 9, MAT.steel);
  addPipe(b, MAT.steel, [dx - 44, 4, dz + 26.6], [dx + 44, 4, dz + 26.6], 1.1, 9, MAT.hullDark);
  b.box(20, 1.0, 2.0, MAT.amber, [dx - 28, 6.4, dz + 26.8]);

  // 5) Radyo gözlem dizisi (470, 140): 5 çanak + pedestal + kontrol kulübesi.
  const dishPos = [[455, 130], [478, 122], [470, 150], [500, 140], [450, 160]];
  for (let i = 0; i < dishPos.length; i++) {
    const px = dishPos[i][0], pz = dishPos[i][1];
    b.cyl(5.4, 6.6, 9, MAT.ceramicDim, [px, 4.5, pz], [0, 0, 0], 20);
    b.box(8, 3.2, 8, MAT.hullDark, [px, 10.2, pz], [0, 0, 0], 1);
    // Çanak (küre kapağı) hafif eğik.
    const tiltX = 0.55 + i * 0.06, tiltY = -0.4 + i * 0.22;
    const dish = new THREE.Mesh(new THREE.SphereGeometry(9, 20, 10, 0, TAU, 0, Math.PI * 0.42), MAT.white);
    dish.rotation.set(Math.PI - tiltX, tiltY, 0);
    dish.position.set(px, 12.4, pz);
    g.add(dish);
    // Odak direği + tripod.
    for (let k = 0; k < 3; k++) {
      const a = k / 3 * TAU;
      b.beam([px + Math.cos(a) * 5.2, 13.6, pz + Math.sin(a) * 5.2], [px + Math.cos(a) * 0.9, 22.4, pz + Math.sin(a) * 0.9], 0.28, MAT.steel);
    }
    mk.push({ p: [px, 22.8, pz], r: [0, 0, 0], s: [0.9, 0.9, 0.9] });
  }
  b.box(24, 8, 16, MAT.ceramic, [482, 4, 164], [0, 0, 0], 1.6);
  warm.push({ p: [482, 4.6, 172.2], r: [0, 0, 0], s: [14, 2.6, 1] });
  b.box(25, 0.6, 0.6, MAT.neon, [482, 8.3, 172.2]);

  build(b, g);
  win(g, warm, cool);
  lit(g, mk);
  return g;
}

// ---- Batı: kuru havuz kemeri + kruvazör, bakım hangarları, tersane (portal vinçler, gövde parçaları) ----
function westSector() {
  const g = new THREE.Group();
  g.name = 'westSector';
  const b = new Batch();
  const warm = [], cool = [], mk = [], boltList = [];
  const trolleys = [];

  // 1) Dev kuru havuz kemeri (-480, 0): iki pylon (z ±62), yay kafes, kruvazör altında.
  const ax = -480;
  for (const sz of [-1, 1]) {
    const tz = sz * 62;
    b.box(26, 16, 18, MAT.ceramicDim, [ax, 8, tz], [0, 0, 0], 3);
    b.box(20, 84, 14, MAT.ceramic, [ax, 58, tz], [0, 0, 0], 3);
    b.box(24, 5, 18, MAT.hullDark, [ax, 100, tz]);
    b.torus(10.5, 0.7, MAT.neonSoft, [ax, 40, tz], [Math.PI / 2, 0, 0], 6, 24);
    b.torus(10.5, 0.7, MAT.neon, [ax, 78, tz], [Math.PI / 2, 0, 0], 6, 24);
    for (let k = 0; k < 6; k++) {
      warm.push({ p: [ax + 10.2, 30 + k * 11, tz], r: [0, Math.PI / 2, 0], s: [5.4, 3.0, 1] });
      cool.push({ p: [ax - 10.2, 30 + k * 11, tz], r: [0, -Math.PI / 2, 0], s: [5.4, 3.0, 1] });
    }
    mk.push({ p: [ax, 104.4, tz], r: [0, 0, 0], s: [2.4, 2.4, 2.4] });
  }
  // Kemer kafesi: 18 parça (z -62..62, y ~ 96 + kavis 10).
  const ap = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    ap.push([ax, 92 + 12 * Math.sin(Math.PI * t), -62 + t * 124]);
  }
  for (let i = 0; i < 18; i++) {
    b.beam(ap[i], ap[i + 1], 3.0, MAT.ceramic);
    b.beam([ap[i][0], ap[i][1] - 3.4, ap[i][2]], [ap[i + 1][0], ap[i + 1][1] - 3.4, ap[i + 1][2]], 1.1, MAT.truss);
    if (i % 3 === 1) {
      b.beam([ap[i][0], ap[i][1] - 3.6, ap[i][2]], [ap[i][0], 40 + 6 * Math.sin(Math.PI * (i / 18)), ap[i][2]], 0.3, MAT.steel);
    }
  }
  b.box(1.6, 0.8, 120, MAT.neon, [ax + 1.2, 94, 0]);

  // Kruvazör (kuru havuzda, x ekseni boyunca 170 m) y = 26.
  const cy = 26;
  b.box(170, 34, 46, MAT.hull, [ax, cy, 0], [0, 0, 0], 6);
  b.box(50, 24, 34, MAT.hull, [ax - 98, cy, 0], [0, 0, 0], 5);
  b.cone(10, 22, MAT.hull, [ax - 130, cy, 0], [0, 0, Math.PI / 2], 16);
  b.box(44, 14, 30, MAT.ceramic, [ax + 40, cy + 22, 0], [0, 0, 0], 3);
  b.box(30, 10, 22, MAT.ceramicDim, [ax + 60, cy + 30, 0], [0, 0, 0], 2);
  for (let k = 0; k < 3; k++) {
    b.cyl(3.2, 4.2, 12, MAT.hullDark, [ax + 88, cy + 2 - k * 6, k * 12 - 12], [0, 0, Math.PI / 2], 14);
    mk.push({ p: [ax + 95, cy + 2 - k * 6, k * 12 - 12], r: [0, 0, 0], s: [2.0, 2.0, 2.0] });
  }
  // Kruvazör pencere dizileri + siyan şerit + amber vurgu.
  for (let i = 0; i < 24; i++) {
    const x = ax - 66 + i * 6.6;
    (i % 3 === 0 ? warm : cool).push({ p: [x, cy + 6, 23.4], r: [0, 0, 0], s: [4.4, 2.6, 1] });
    (i % 4 === 0 ? warm : cool).push({ p: [x, cy + 6, -23.4], r: [0, Math.PI, 0], s: [4.4, 2.6, 1] });
  }
  b.box(150, 1.0, 1.0, MAT.neon, [ax, cy + 15, 23.4]);
  b.box(150, 1.0, 1.0, MAT.neon, [ax, cy + 15, -23.4]);
  b.box(50, 1.4, 1.4, MAT.amber, [ax, cy - 12, 23.4]);
  // Kruvazör alt kızak kelepçeleri + servis kolları.
  for (const sxk of [-1, 1]) for (const szk of [-1, 1]) {
    b.box(12, 6, 8, MAT.ceramicDim, [ax + sxk * 40, 3, szk * 14], [0, 0, 0], 1.2);
  }
  addPipe(b, MAT.hullDark, [ax - 60, 16, 26], [ax + 60, 16, 26], 1.2, 12, MAT.steel);
  addPipe(b, MAT.steel, [ax - 60, 12, -26], [ax + 60, 12, -26], 1.2, 12, MAT.hullDark);

  // 2) Bakım hangarları (iki adet, -570, 95 ve 145): kavisli kabuk, açık kapı sıcak ışık.
  for (const hz of [95, 145]) {
    const hx = -570;
    // Kavisli çatı: yarım silindir kabuk (y ekseni X'e çevrilmiş).
    const roof = new THREE.CylinderGeometry(26, 26, 54, 24, 1, false, 0, Math.PI);
    const m = new THREE.Mesh(roof, MAT.ceramic);
    m.rotation.set(0, 0, Math.PI / 2);
    m.position.set(hx, 12, hz);
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
    // Yan duvarlar + açık kapı (ön yüz +Z, koyu kafes + sıcak iç ışık).
    b.box(54, 12, 3, MAT.hullDark, [hx, 6, hz + 24], [0, 0, 0], 1.2);
    for (const sxk of [-1, 1]) b.box(3, 12, 40, MAT.ceramicDim, [hx + sxk * 26, 6, hz], [0, 0, 0], 1.2);
    warm.push({ p: [hx, 7, hz + 26.6], r: [0, 0, 0], s: [44, 9, 1] });
    b.box(48, 1.2, 1.2, MAT.neon, [hx, 12.6, hz + 27]);
    b.box(40, 0.9, 1.2, MAT.amber, [hx, 14.6, hz + 26.4]);
    mk.push({ p: [hx, 19.6, hz + 24], r: [0, 0, 0], s: [1.6, 1.6, 1.6] });
    g.add(addLouver(b, MAT.hullDark, MAT.steel, 16, 6, 4, 6, [hx + 16, 9, hz + 25.4], [0, 0, 0], 0.5));
  }

  // 3) Tersane (-430, 110): iki portal vinç (trolley'ler t ile hareket eder), gövde parçaları, iskele.
  for (let c = 0; c < 2; c++) {
    const cx = -430 + c * 44, cz = 110 + c * 22;
    const span = 58, h = 54;
    // Dört ayak + üst ana kiriş (kafes).
    for (const sxk of [-1, 1]) {
      b.beam([cx + sxk * span / 2, 2, cz], [cx + sxk * span / 2, h, cz], 1.8, MAT.steel);
      b.beam([cx + sxk * span / 2, 2, cz + 10], [cx + sxk * span / 2, h, cz + 10], 1.2, MAT.steel);
      b.beam([cx + sxk * span / 2, 2, cz], [cx + sxk * span / 2, 14, cz + 10], 0.9, MAT.trussDark);
    }
    addTruss(b, MAT.truss, [cx - span / 2, h, cz + 5], [cx + span / 2, h, cz + 5], 3.0, 9.5, 0.5, 0.28, MAT.trussDark);
    b.box(span + 8, 2.2, 3.0, MAT.amber, [cx, h + 3.4, cz + 5]);
    b.box(span, 0.8, 0.8, MAT.neon, [cx, h - 1.4, cz + 5]);
    // Vinç trolley + kanca bloğu (animasyonlu).
    const tr = new THREE.Group();
    const tb = new Batch();
    tb.box(8, 5, 8, MAT.ceramicWarm, [0, 0, 0], [0, 0, 0], 1);
    tb.box(9, 1.0, 9, MAT.neon, [0, 2.6, 0]);
    tb.box(10, 3, 10, MAT.hullDark, [0, -4, 0], [0, 0, 0], 1);
    tb.beam([0, -5, 0], [0, -22, 0], 0.35, MAT.steel);
    tb.box(3.4, 3.0, 3.4, MAT.vermilion, [0, -23.6, 0], [0, 0, 0], 0.6);
    build(tb, tr);
    tr.position.set(cx, h + 5.2, cz + 5);
    g.add(tr);
    trolleys.push({ g: tr, cx, base: h + 5.2, cz: cz + 5, amp: span * 0.34, speed: 0.28 + c * 0.09, phase: c * 1.9 });
  }
  // İnşa halindeki gövde parçaları (silindir keson) + iskele kafesleri.
  for (let i = 0; i < 3; i++) {
    const hx = -450 + i * 26, hz = 138 - i * 8;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 30, 20, 1, false, 0, Math.PI * 1.6), MAT.hull);
    seg.rotation.set(Math.PI / 2, 0, 0.4 + i * 0.3);
    seg.position.set(hx, 12, hz);
    seg.castShadow = true; seg.receiveShadow = true;
    g.add(seg);
    // Kaburgalar.
    for (let k = 0; k < 4; k++) {
      b.torus(11.4, 0.6, MAT.truss, [hx, 12, hz - 12 + k * 8], [Math.PI / 2, 0, 0], 6, 24);
    }
    // İskele kafesi.
    for (const sxk of [-1, 1]) {
      addTruss(b, MAT.trussDark, [hx + sxk * 14, 0, hz - 14], [hx + sxk * 14, 22, hz - 14], 2.4, 5.5, 0.35, 0.2, MAT.truss);
    }
    addTruss(b, MAT.truss, [hx - 14, 22, hz - 14], [hx + 14, 22, hz - 14], 2.0, 5.5, 0.32, 0.18, MAT.trussDark);
    warm.push({ p: [hx, 15, hz + 12.6], r: [0, 0, 0], s: [6, 2.4, 1] });
    mk.push({ p: [hx + 14, 23.2, hz - 14], r: [0, 0, 0], s: [1.4, 1.4, 1.4] });
  }
  // Tersane konteyner yığını.
  containerStack(g, -392, 1.4, 148, 4, 3, 2, 77);

  build(b, g);
  win(g, warm, cool);
  lit(g, mk);
  return { group: g, trolleys };
}

// ---- Güney: roket fırlatma kompleksi + SkyNet elektromanyetik dizi ----
function southSector() {
  const g = new THREE.Group();
  g.name = 'southSector';
  const b = new Batch();
  const warm = [], cool = [], mk = [], boltList = [];
  const skynet = { rings: [], spire: null };

  // 1) Fırlatma rampası (70, 500) + roket + umbilikal kule.
  const rx = 70, rz = 500;
  b.box(70, 4, 70, MAT.concrete, [rx, 2, rz], [0, 0, 0], 2);
  b.box(26, 2.4, 26, MAT.hullDark, [rx, 4.6, rz], [0, 0, 0], 1);
  // Alev kanalı + kılavuz kuleleri.
  b.box(10, 1.0, 60, MAT.hullDark, [rx, 0.6, rz]);
  b.box(60, 0.6, 1.4, MAT.neon, [rx, 4.4, rz + 34]);
  b.box(60, 0.6, 1.4, MAT.neon, [rx, 4.4, rz - 34]);
  for (const sxk of [-1, 1]) for (const szk of [-1, 1]) {
    mk.push({ p: [rx + sxk * 33, 5.0, rz + szk * 33], r: [0, 0, 0], s: [1.8, 1.8, 1.8] });
  }
  // Roket gövdesi (y 6..118).
  const rb = 4.8;
  b.cyl(rb, rb, 88, MAT.ceramic, [rx, 50, rz], [0, 0, 0], 24);
  b.cyl(rb * 0.72, rb, 20, MAT.ceramicDim, [rx, 104, rz], [0, 0, 0], 24);
  b.cone(rb * 0.72, 14, MAT.ceramic, [rx, 121, rz], [0, 0, 0], 24);
  // İki yardımcı booster.
  for (const sxk of [-1, 1]) {
    const bx = rx + sxk * 8.2;
    b.cyl(3.0, 3.0, 74, MAT.ceramicDim, [bx, 44, rz], [0, 0, 0], 20);
    b.cone(3.0, 12, MAT.ceramic, [bx, 87, rz], [0, 0, 0], 20);
    b.box(4.4, 6.0, 1.4, MAT.vermilion, [bx + sxk * 2.8, 12, rz], [0, 0, 0], 0.5);
    b.box(3.6, 5.0, 1.2, MAT.amber, [bx + sxk * 2.4, 74, rz], [0, 0, 0], 0.4);
    // Booster bağlantı kayışları.
    for (const y of [24, 48, 70]) {
      b.beam([bx - sxk * 3, y, rz], [rx - sxk * rb * 0.6, y, rz], 0.6, MAT.steel);
    }
  }
  // Roket şeritleri, pencere halkası, kehribar/vermilion bantlar.
  b.box(2.2, 60, 0.6, MAT.neon, [rx + rb, 48, rz]);
  b.box(2.2, 60, 0.6, MAT.neon, [rx - rb, 48, rz]);
  b.box(1.0, 6, 1.0, MAT.vermilion, [rx, 96, rz + rb]);
  b.box(1.0, 4, 1.0, MAT.amber, [rx, 34, rz + rb]);
  for (let k = 0; k < 4; k++) {
    const a = k / 4 * TAU + 0.4;
    warm.push({ p: [rx + Math.cos(a) * (rb + 0.4), 100, rz + Math.sin(a) * (rb + 0.4)], r: [0, -a + Math.PI / 2, 0], s: [2.2, 1.6, 1] });
    cool.push({ p: [rx + Math.cos(a) * (rb + 0.4), 90, rz + Math.sin(a) * (rb + 0.4)], r: [0, -a + Math.PI / 2, 0], s: [2.0, 1.4, 1] });
  }
  // Roket alt motor lülesi + tutucu kelepçeler.
  b.cyl(3.4, 5.2, 6, MAT.hullDark, [rx, 4.6, rz], [0, 0, 0], 20);
  for (const sxk of [-1, 1]) for (const szk of [-1, 1]) {
    b.beam([rx + sxk * 7, 6, rz + szk * 7], [rx + sxk * 5.4, 26, rz + szk * 5.4], 0.5, MAT.steel);
  }

  // Umbilikal kule (açık kafes, 40, 500): 4 ayak + katlar + 3 salıncak kol.
  const ux = 40, uz = 500, uh = 124;
  for (const sxk of [-1, 1]) for (const szk of [-1, 1]) {
    addTruss(b, MAT.trussDark, [ux + sxk * 6, 4, uz + szk * 6], [ux + sxk * 6, uh, uz + szk * 6], 2.4, 8, 0.4, 0.22, MAT.truss);
  }
  for (let k = 0; k < 8; k++) {
    const y = 14 + k * 14;
    addTruss(b, MAT.truss, [ux - 6, y, uz - 6], [ux + 6, y, uz - 6], 1.4, 4, 0.25, 0.14, MAT.trussDark);
    addTruss(b, MAT.truss, [ux - 6, y, uz + 6], [ux + 6, y, uz + 6], 1.4, 4, 0.25, 0.14, MAT.trussDark);
    addTruss(b, MAT.trussDark, [ux - 6, y, uz - 6], [ux - 6, y, uz + 6], 1.4, 4, 0.25, 0.14, MAT.truss);
    b.box(14, 1.2, 14, MAT.deck, [ux, y + 0.8, uz]);
    if (k % 2 === 0) mk.push({ p: [ux + 7.4, y + 2.0, uz], r: [0, 0, 0], s: [1.2, 1.2, 1.2] });
  }
  b.box(14, 3.0, 14, MAT.ceramic, [ux, uh + 2, uz], [0, 0, 0], 1);
  b.beam([ux, uh + 3, uz], [ux, uh + 26, uz], 0.7, MAT.steel);
  mk.push({ p: [ux, uh + 27, uz], r: [0, 0, 0], s: [2.2, 2.2, 2.2] });
  b.torus(8.0, 0.6, MAT.neon, [ux, 70, uz], [Math.PI / 2, 0, 0], 6, 24);
  // Salıncak kollar (roket gövdesine uzanır, t ile hafif açılıp kapanır).
  const arms = [];
  for (let k = 0; k < 3; k++) {
    const ay = 46 + k * 30;
    const arm = new THREE.Group();
    const ab = new Batch();
    ab.box(24, 1.8, 3.0, MAT.ceramicDim, [12, 0, 0], [0, 0, 0], 0.6);
    ab.box(22, 0.7, 0.7, MAT.neon, [12, 1.4, 0]);
    ab.box(6, 3.4, 4.2, MAT.amber, [22, 0.4, 0], [0, 0, 0], 0.6);
    ab.beam([0, 0, 0], [24, 0, 0], 0.9, MAT.truss);
    build(ab, arm);
    arm.position.set(ux + 6, ay, uz);
    g.add(arm);
    arms.push({ g: arm, base: 0.02 + k * 0.03, phase: k * 2.1 });
  }
  addPipe(b, MAT.hullDark, [ux + 6, 20, uz + 4], [ux + 6, 110, uz + 4], 0.9, 9, MAT.steel);

  // 2) SkyNet elektromanyetik dizi (-120, 500): eş merkezli halkalar + çapraz kablo ağı + düğümler + merkez sütun.
  const nx = -120, nz = 500;
  const radii = [42, 68, 94, 120, 146];
  for (let r = 0; r < radii.length; r++) {
    const R = radii[r];
    const ringY = 9 + r * 1.6;
    // Halka taşıyıcı pylonlar (5 adet).
    for (let k = 0; k < 5; k++) {
      const a = k / 5 * TAU + r * 0.4;
      b.beam([nx + Math.cos(a) * R, 0.8, nz + Math.sin(a) * R], [nx + Math.cos(a) * R, ringY, nz + Math.sin(a) * R], 1.0, MAT.steel);
      b.box(4.2, 2.0, 4.2, MAT.ceramicDim, [nx + Math.cos(a) * R, 0.8, nz + Math.sin(a) * R], [0, 0, 0], 0.6);
    }
    // Dönen halka grubu.
    const sg = new THREE.Group();
    sg.position.set(nx, ringY, nz);
    const sb = new Batch();
    sb.geo(torus(R, 2.6, 8, 96), MAT.steel, [0, 0, 0], [Math.PI / 2, 0, 0]);
    sb.geo(torus(R, 1.2, 6, 96), MAT.neonSoft, [0, 0.2, 0], [Math.PI / 2, 0, 0]);
    if (r % 2 === 0) sb.geo(torus(R - 1.4, 0.9, 6, 96), MAT.neon, [0, -0.6, 0], [Math.PI / 2, 0, 0]);
    build(sb, sg);
    // Halka üstü parlayan düğümler (instanced, halka ile döner).
    const nodes = [];
    for (let k = 0; k < 24; k++) {
      const a = k / 24 * TAU;
      nodes.push({ p: [Math.cos(a) * R, 0.8, Math.sin(a) * R], r: [0, 0, 0], s: [1.8, 1.8, 1.8] });
    }
    sg.add(instanced(new THREE.OctahedronGeometry(1, 0), r % 2 === 0 ? MAT.amber : MAT.neon, nodes));
    // Halka üstü küçük bobin kutuları.
    for (let k = 0; k < 12; k++) {
      const a = k / 12 * TAU + 0.26;
      const cb = new Batch();
      cb.box(3.4, 1.8, 2.4, MAT.ceramicWarm, [Math.cos(a) * R, 1.8, Math.sin(a) * R], [0, -a, 0], 0.4);
      build(cb, sg);
    }
    g.add(sg);
    skynet.rings.push({ g: sg, dir: r % 2 === 0 ? 1 : -1, speed: 0.10 + r * 0.022, R, y: ringY });
  }
  // Çapraz kablo ağı: halkalar arasında çapraz kirişler (tek grup, yavaş ters döner).
  const mesh = new THREE.Group();
  mesh.position.set(nx, 14, nz);
  const mb = new Batch();
  for (let r = 0; r < radii.length - 1; r++) {
    const R0 = radii[r], R1 = radii[r + 1];
    for (let k = 0; k < 18; k++) {
      const a0 = k / 18 * TAU + r * 0.2;
      const a1 = ((k + (r % 2 === 0 ? 5 : -5)) % 18 + 18) % 18 / 18 * TAU + r * 0.2;
      mb.beam([Math.cos(a0) * R0, (9 + r * 1.6) - 14, Math.sin(a0) * R0],
              [Math.cos(a1) * R1, (9 + (r + 1) * 1.6) - 14, Math.sin(a1) * R1], 0.55, MAT.steel);
    }
  }
  build(mb, mesh);
  g.add(mesh);
  skynet.mesh = mesh;

  // Merkez sütun (y 0..74) + halka yuvaları + siyan bobinler.
  b.cyl(5.2, 9.0, 40, MAT.ceramicDim, [nx, 22, nz], [0, 0, 0], 20);
  b.cyl(3.2, 4.6, 34, MAT.ceramic, [nx, 57, nz], [0, 0, 0], 20);
  b.cone(3.2, 8, MAT.ceramic, [nx, 78, nz], [0, 0, 0], 20);
  b.box(18, 3.2, 18, MAT.hullDark, [nx, 2.4, nz], [0, 0, 0], 1);
  for (let k = 0; k < 5; k++) {
    b.torus(7.0 - k * 0.6, 0.6, MAT.neon, [nx, 22 + k * 10, nz], [Math.PI / 2, 0, 0], 6, 28);
  }
  for (let k = 0; k < 3; k++) {
    const a = k / 3 * TAU;
    b.beam([nx, 34, nz], [nx + Math.cos(a) * 12, 48, nz + Math.sin(a) * 12], 0.5, MAT.steel);
    mk.push({ p: [nx + Math.cos(a) * 12, 48.6, nz + Math.sin(a) * 12], r: [0, 0, 0], s: [1.4, 1.4, 1.4] });
  }
  mk.push({ p: [nx, 83, nz], r: [0, 0, 0], s: [2.6, 2.6, 2.6] });
  for (let k = 0; k < 8; k++) {
    const a = k / 8 * TAU;
    warm.push({ p: [nx + Math.cos(a) * 8.4, 14, nz + Math.sin(a) * 8.4], r: [0, -a + Math.PI / 2, 0], s: [3.0, 2.0, 1] });
  }
  skynet.spire = { x: nx, y: 84, z: nz };

  build(b, g);
  win(g, warm, cool);
  lit(g, mk);
  return { group: g, skynet, arms, update(t) {
    for (let i = 0; i < skynet.rings.length; i++) {
      const r = skynet.rings[i];
      r.g.rotation.y = t * r.speed * r.dir;
    }
    skynet.mesh.rotation.y = -t * 0.055;
    for (let i = 0; i < arms.length; i++) {
      arms[i].g.rotation.y = arms[i].base + 0.06 * Math.sin(t * 0.35 + arms[i].phase);
    }
  } };
}

// ---- Güneybatı: enerji araştırma kuleleri + füzyon santrali (soğutma kuleleri) ----
function swSector() {
  const g = new THREE.Group();
  g.name = 'swSector';
  const b = new Batch();
  const warm = [], cool = [], mk = [];
  const fans = [];

  // Enerji kuleleri (-420, 280): dört kule, yükseklik 66/88/102/58.
  const et = [[-430, 262, 88], [-400, 290, 102], [-442, 300, 66], [-380, 268, 58]];
  for (let i = 0; i < et.length; i++) {
    const [tx, tz, th] = et[i];
    b.box(16, 12, 16, MAT.ceramicDim, [tx, 6, tz], [0, 0, 0], 2.4);
    b.cyl(5.0, 8.6, th - 24, MAT.ceramic, [tx, 12 + (th - 24) / 2, tz], [0, 0, 0], 20);
    b.cyl(6.6, 5.0, 12, MAT.ceramicDim, [tx, th - 6, tz], [0, 0, 0], 20);
    b.cone(5.0, 10, MAT.ceramic, [tx, th + 4, tz], [0, 0, 0], 20);
    // Siyan bobin halkaları + kehribar kaplin.
    for (let k = 0; k < 4; k++) {
      b.torus(6.6, 0.7, MAT.neon, [tx, 24 + k * ((th - 40) / 3), tz], [Math.PI / 2, 0, 0], 6, 28);
    }
    b.torus(7.2, 1.0, MAT.amber, [tx, 16, tz], [Math.PI / 2, 0, 0], 6, 28);
    // Pencere dizileri.
    for (let r = 0; r < 5; r++) {
      const y = 20 + r * 9;
      for (let k = 0; k < 6; k++) {
        const a = k / 6 * TAU + r * 0.4;
        const rad = 8.6 - (y - 12) / (th - 24) * 3.6 + 0.3;
        (k % 3 === 0 ? warm : cool).push({ p: [tx + Math.cos(a) * rad, y, tz + Math.sin(a) * rad], r: [0, -a + Math.PI / 2, 0], s: [3.0, 1.8, 1] });
      }
    }
    // Tepe anteni.
    b.beam([tx, th + 8, tz], [tx, th + 22, tz], 0.6, MAT.steel);
    mk.push({ p: [tx, th + 23, tz], r: [0, 0, 0], s: [2.0, 2.0, 2.0] });
  }

  // Füzyon santrali (-470, 380): tokamak torus binası + merkez sütun + 3 soğutma kulesi.
  const fx = -470, fz = 380;
  b.box(50, 4, 50, MAT.concrete, [fx, 2, fz], [0, 0, 0], 2);
  // Tokamak: yatay torus (dönme x = PI/2), R = 28, r = 11, y = 17.
  b.geo(torus(28, 11, 20, 48), MAT.ceramic, [fx, 17, fz], [Math.PI / 2, 0, 0]);
  b.geo(torus(28, 12.4, 16, 48), MAT.hullDark, [fx, 14, fz], [Math.PI / 2, 0, 0]);
  b.geo(torus(19, 2.2, 8, 40), MAT.neon, [fx, 17, fz], [Math.PI / 2, 0, 0]);
  b.cyl(7.6, 7.6, 30, MAT.ceramicDim, [fx, 15, fz], [0, 0, 0], 24);
  b.torus(7.8, 0.8, MAT.neonSoft, [fx, 30, fz], [Math.PI / 2, 0, 0], 6, 24);
  // Torus çevresinde sıcak pencere noktaları.
  for (let k = 0; k < 20; k++) {
    const a = k / 20 * TAU;
    const px = fx + Math.cos(a) * 28, pz = fz + Math.sin(a) * 28;
    warm.push({ p: [px, 22, pz], r: [0, 0, 0], s: [2.8, 1.6, 1] });
    if (k % 3 === 0) mk.push({ p: [px, 28.8, pz], r: [0, 0, 0], s: [1.2, 1.2, 1.2] });
  }
  // Kehribar/vermilion boru hatları.
  addPipe(b, MAT.amberDim, [fx - 30, 12, fz + 6], [fx + 30, 12, fz + 6], 1.4, 10, MAT.hullDark);
  addPipe(b, MAT.hullDark, [fx, 12, fz - 30], [fx, 12, fz + 30], 1.2, 10, MAT.steel);

  // Soğutma kuleleri (3 adet): taperli kabuk + louvre + fan (animasyonlu) + buhar fx'te.
  const cts = [[-438, 414, 56], [-414, 408, 62], [-486, 412, 50]];
  for (let i = 0; i < cts.length; i++) {
    const [cx, cz, ch] = cts[i];
    b.cyl(11, 19, ch, MAT.ceramicDim, [cx, ch / 2, cz], [0, 0, 0], 28);
    b.torus(19.4, 1.0, MAT.hullDark, [cx, 1.2, cz], [Math.PI / 2, 0, 0], 6, 36);
    b.torus(11.2, 0.8, MAT.neonSoft, [cx, ch + 0.6, cz], [Math.PI / 2, 0, 0], 6, 36);
    b.torus(15.0, 0.6, MAT.amber, [cx, ch * 0.55, cz], [Math.PI / 2, 0, 0], 6, 36);
    g.add(addLouver(b, MAT.hullDark, MAT.steel, 12, 6, 4, 6, [cx + 12, ch * 0.35, cz], [0, 0, 0], 0.5));
    g.add(addLouver(b, MAT.hullDark, MAT.steel, 12, 6, 4, 6, [cx - 12, ch * 0.35, cz], [0, Math.PI, 0], 0.5));
    // Fan: 4 kanat (döner).
    const fan = new THREE.Group();
    fan.position.set(cx, ch + 1.4, cz);
    const fb = new Batch();
    fb.cyl(1.6, 1.6, 2.4, MAT.steel, [0, 0, 0], [0, 0, 0], 12);
    for (let k = 0; k < 4; k++) {
      const a = k / 4 * TAU;
      fb.box(9.4, 0.4, 2.2, MAT.truss, [Math.cos(a) * 5.4, 0, Math.sin(a) * 5.4], [0.35, -a, 0], 0.3);
    }
    build(fb, fan);
    g.add(fan);
    fans.push({ g: fan, speed: 0.9 + i * 0.25 });
    // Sıcak iç ışık noktaları.
    for (let k = 0; k < 4; k++) {
      const a = k / 4 * TAU;
      warm.push({ p: [cx + Math.cos(a) * 17, 6, cz + Math.sin(a) * 17], r: [0, 0, 0], s: [3.0, 2.0, 1] });
    }
  }

  build(b, g);
  win(g, warm, cool);
  lit(g, mk);
  return { group: g, update(t) {
    for (let i = 0; i < fans.length; i++) fans[i].g.rotation.y = t * fans[i].speed;
  } };
}

// ---- Çevre: demirleme şamandıraları, yüzen kargo terminalleri, konteyner bağlantı noktaları ----
function perimeter() {
  const g = new THREE.Group();
  g.name = 'perimeter';
  const b = new Batch();
  const warm = [], cool = [], mk = [];

  // Demirleme şamandıraları (6 adet, y = -34, yarıçap ~ 720).
  const buoys = [[720, -30, 200], [-720, -30, 240], [640, -30, 460], [-620, -30, 470], [0, -30, 760], [-760, -30, -180]];
  for (let i = 0; i < buoys.length; i++) {
    const [bx, by, bz] = buoys[i];
    b.cyl(8, 8, 16, MAT.ceramicDim, [bx, by, bz], [0, 0, 0], 20);
    b.torus(9.6, 1.0, MAT.hullDark, [bx, by - 6, bz], [Math.PI / 2, 0, 0], 6, 28);
    b.torus(8.4, 0.6, MAT.neonSoft, [bx, by + 4, bz], [Math.PI / 2, 0, 0], 6, 28);
    b.box(22, 1.4, 4.4, MAT.amber, [bx, by + 9, bz], [0, i * 0.7, 0], 0.5);
    b.beam([bx, by + 8, bz], [bx, by + 22, bz], 0.6, MAT.steel);
    mk.push({ p: [bx, by + 23, bz], r: [0, 0, 0], s: [2.4, 2.4, 2.4] });
    // Demirleme kolu (gemi bağlantı çerçevesi).
    b.beam([bx + 10, by + 2, bz], [bx + 34, by + 2, bz], 1.6, MAT.steel);
    b.box(10, 4, 6, MAT.ceramicWarm, [bx + 38, by + 2, bz], [0, 0, 0], 1);
    warm.push({ p: [bx, by + 1, bz + 8.3], r: [0, 0, 0], s: [5, 2.6, 1] });
    cool.push({ p: [bx, by + 1, bz - 8.3], r: [0, Math.PI, 0], s: [5, 2.6, 1] });
  }

  // Yüzen kargo terminalleri (2 adet) + vinç kafesi + konteyner yığınları.
  const terminals = [[-700, -42, 330, 110, 90], [660, -42, -350, 120, 80]];
  for (let i = 0; i < terminals.length; i++) {
    const [tx, ty, tz, hw, hd] = terminals[i];
    b.box(hw, 10, hd, MAT.ceramicDim, [tx, ty, tz], [0, 0, 0], 2.4);
    b.box(hw + 8, 2.2, hd + 8, MAT.hullDark, [tx, ty - 6, tz], [0, 0, 0], 1.4);
    b.box(hw - 16, 0.9, 1.6, MAT.neon, [tx, ty + 5.6, tz + hd / 2 - 2]);
    b.box(hw - 16, 0.9, 1.6, MAT.neon, [tx, ty + 5.6, tz - hd / 2 + 2]);
    b.box(1.6, 0.9, hd - 14, MAT.neon, [tx + hw / 2 - 2, ty + 5.6, tz]);
    b.box(1.6, 0.9, hd - 14, MAT.neon, [tx - hw / 2 + 2, ty + 5.6, tz]);
    // Portal vinç kafesi (y = ty + 30).
    for (const sxk of [-1, 1]) {
      b.beam([tx + sxk * 34, ty + 5, tz + 22], [tx + sxk * 34, ty + 30, tz + 22], 1.4, MAT.steel);
      b.beam([tx + sxk * 34, ty + 5, tz - 22], [tx + sxk * 34, ty + 30, tz - 22], 1.4, MAT.steel);
    }
    addTruss(b, MAT.truss, [tx - 34, ty + 30, tz], [tx + 34, ty + 30, tz], 2.0, 9, 0.4, 0.22, MAT.trussDark);
    b.box(36, 2.4, 3.0, MAT.amber, [tx, ty + 33.6, tz]);
    b.box(5.0, 3.0, 5.0, MAT.ceramicWarm, [tx - 6, ty + 29.6, tz], [0, 0, 0], 0.8);
    mk.push({ p: [tx, ty + 35, tz], r: [0, 0, 0], s: [1.8, 1.8, 1.8] });
    // Konteyner yığınları.
    containerStack(g, tx - 16, ty + 5.4, tz, 5, 3, 3, 31 + i * 7);
    containerStack(g, tx + 24, ty + 5.4, tz, 3, 2, 2, 57 + i * 5);
    // Terminal bakım pencereleri.
    for (let k = 0; k < 8; k++) {
      (k % 3 === 0 ? warm : cool).push({ p: [tx - 42 + k * 12, ty + 1.4, tz + hd / 2 + 0.3], r: [0, 0, 0], s: [6, 2.2, 1] });
    }
  }

  // Konteyner bağlantı noktaları (iki adet yüzen ada).
  const yards = [[540, -40, 440], [-610, -40, -430]];
  for (let i = 0; i < yards.length; i++) {
    const [yx, yy, yz] = yards[i];
    b.box(88, 7, 66, MAT.ceramicDim, [yx, yy, yz], [0, 0, 0], 2.2);
    b.box(92, 1.8, 70, MAT.hullDark, [yx, yy - 4.4, yz], [0, 0, 0], 1.2);
    b.box(80, 0.8, 1.4, MAT.neonSoft, [yx, yy + 3.9, yz + 33]);
    containerStack(g, yx - 24, yy + 3.6, yz, 6, 4, 3, 91 + i * 13);
    containerStack(g, yx + 22, yy + 3.6, yz, 3, 2, 2, 113 + i * 9);
    for (const sxk of [-1, 1]) {
      b.beam([yx + sxk * 38, yy - 4, yz], [yx + sxk * 38, yy + 18, yz], 0.9, MAT.steel);
      mk.push({ p: [yx + sxk * 38, yy + 18.6, yz], r: [0, 0, 0], s: [1.6, 1.6, 1.6] });
    }
    for (let k = 0; k < 6; k++) {
      warm.push({ p: [yx - 35 + k * 14, yy + 1.6, yz + 33.2], r: [0, 0, 0], s: [5, 1.8, 1] });
    }
  }

  build(b, g);
  win(g, warm, cool);
  lit(g, mk);
  return g;
}

export function kurSektorler(sahne) {
  const group = new THREE.Group();
  group.name = 'sectors';
  sahne.add(group);
  const updaters = [];

  const north = northSector();
  const east = eastSector();
  const west = westSector();
  const south = southSector();
  const sw = swSector();
  const per = perimeter();
  group.add(north, east, west.group, south.group, sw.group, per);

  // Batı tersanesi portal vinç trolley'leri.
  updaters.push((t) => {
    for (let i = 0; i < west.trolleys.length; i++) {
      const tr = west.trolleys[i];
      tr.g.position.x = tr.cx + Math.sin(t * tr.speed + tr.phase) * tr.amp;
    }
  });
  updaters.push(south.update);
  updaters.push(sw.update);

  return {
    group,
    skynet: south.skynet,
    update(t) {
      for (let i = 0; i < updaters.length; i++) updaters[i](t);
    }
  };
}