// Zemin tabanı: pahlı ana güverte, alt omurga katmanı, plaza, kule, terminal,
// cam jet köprüleri, park edilmiş mekikler, iniş pedleri, dış platformlar ve kafes gök köprüleri.
import * as THREE from 'three';
import {
  Batch, bevel, box, cyl, sphere, torus, cone, plane, disc, instanced,
  addTruss, addPipe, addLouver, addRailing, addSign, mat4, placed
} from './geo.js';
import { MAT } from './materials.js';
import { mulberry32 } from './anim.js';

const TAU = Math.PI * 2;

function batchBuild(batch, parent, shadow = true) {
  return batch.build(parent, { shadow, receive: shadow, cast: shadow });
}

function windows(parent, warm, cool) {
  if (warm.length) parent.add(instanced(plane(1, 1), MAT.windowWarm, warm));
  if (cool.length) parent.add(instanced(plane(1, 1), MAT.windowCool, cool));
}

function lights(parent, list, mat = MAT.amber) {
  if (list.length) parent.add(instanced(new THREE.OctahedronGeometry(1, 0), mat, list));
}

function bolts(parent, list) {
  if (list.length) parent.add(instanced(cyl(1, 1, 1, 6), MAT.steel, list));
}

// Chamferli güverte levhası: (x, z) köşe noktalarından üst yüzü y = 0 olan prizma.
function chamferSlab(hx, hz, ch, thick, matTop, matSide) {
  const pts = [
    [hx - ch, -hz], [hx, -hz + ch], [hx, hz - ch], [hx - ch, hz],
    [-hx + ch, hz], [-hx, hz - ch], [-hx, -hz + ch], [-hx + ch, -hz]
  ];
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], -pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], -pts[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thick, bevelEnabled: true, bevelThickness: 2.4, bevelSize: 2.0, bevelSegments: 2
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -thick, 0);
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, matTop));
  // Yan zırh bandı (koyu hull): hafif dışa taşan çevre prizması (üst yüz kopyalanmaz).
  const scl = 1 + 1.6 / Math.max(hx, hz);
  const shape2 = new THREE.Shape();
  shape2.moveTo(pts[0][0] * scl, -pts[0][1] * scl);
  for (let i = 1; i < pts.length; i++) shape2.lineTo(pts[i][0] * scl, -pts[i][1] * scl);
  shape2.closePath();
  const side = new THREE.ExtrudeGeometry(shape2, {
    depth: thick * 0.62, bevelEnabled: false
  });
  side.rotateX(-Math.PI / 2);
  side.translate(0, -thick * 0.62 - 1.4, 0);
  g.add(new THREE.Mesh(side, matSide));
  return g;
}

// ---- Ana güverte + alt omurga katmanı + plaza + pist + pedler ----
function buildDeck() {
  const root = new THREE.Group();
  root.name = 'mainDeck';
  const b = new Batch();
  const warm = [], cool = [], mk = [], boltList = [];

  // Güverte levhası (pahlı sekizgen) ve alt omurga zırh kabuğu.
  const slab = chamferSlab(280, 240, 46, 26, MAT.deck, MAT.hullDark);
  root.add(slab);
  // Alt servis gövdeleri: güverte altı geniş koyu zırh kaidesi + kenar neonu (havada kesilme etkisini kapatır).
  const subHull = chamferSlab(268, 228, 46, 16, MAT.hullDark, MAT.hullDark);
  subHull.position.y = -26;
  root.add(subHull);
  const lowerHull = chamferSlab(330, 290, 64, 8, MAT.hullDark, MAT.trussDark);
  lowerHull.position.y = -80;
  root.add(lowerHull);
  b.box(560, 1.0, 2.2, MAT.neonSoft, [0, -79.4, -290]);
  b.box(560, 1.0, 2.2, MAT.neonSoft, [0, -79.4, 290]);
  b.box(2.2, 1.0, 500, MAT.neonSoft, [-330, -79.4, 0]);
  b.box(2.2, 1.0, 500, MAT.neonSoft, [330, -79.4, 0]);

  // Güverte üst yüzeyi: pahlı döşeme blokları (görsel doku) + panel dikişleri.
  for (let i = 0; i < 12; i++) {
    const x = -240 + i * 44;
    b.box(40, 0.5, 440, MAT.ceramicDim, [x, 0.25, 0]);
  }
  b.box(520, 0.5, 30, MAT.ceramicDim, [0, 0.25, -200]);
  b.box(520, 0.5, 30, MAT.ceramicDim, [0, 0.25, 200]);

  // Kenar siyan neon şeritleri (dört yan + dört pah).
  const edgeY = 0.6;
  b.box(460, 1.2, 2.4, MAT.neon, [0, edgeY, -238]);
  b.box(460, 1.2, 2.4, MAT.neon, [0, edgeY, 238]);
  b.box(2.4, 1.2, 380, MAT.neon, [278, edgeY, 0]);
  b.box(2.4, 1.2, 380, MAT.neon, [-278, edgeY, 0]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.beam([sx * 234, edgeY, sz * 238], [sx * 278, edgeY, sz * 194], 1.6, MAT.neon);
  }

  // Güverte kenar korkulukları (kafes direkli).
  addRailing(root, MAT.steel, MAT.neonSoft, [-278, 0.6, -238], [278, 0.6, -238], 1.4, 7, 0.12);
  addRailing(root, MAT.steel, MAT.neonSoft, [-278, 0.6, 238], [278, 0.6, 238], 1.4, 7, 0.12);
  addRailing(root, MAT.steel, MAT.neonSoft, [278, 0.6, -194], [278, 0.6, 194], 1.4, 7, 0.12);
  addRailing(root, MAT.steel, MAT.neonSoft, [-278, 0.6, -194], [-278, 0.6, 194], 1.4, 7, 0.12);

  // ---- Alt omurga mühendislik katmanı: y = -26 .. -74 ----
  const keelY = -34;
  // Boyuna ana kirişler (iki hat) + enine bağ kafesleri.
  addTruss(b, MAT.truss, [-250, keelY, -150], [250, keelY, -150], 9, 22, 1.5, 0.8, MAT.trussDark);
  addTruss(b, MAT.truss, [-250, keelY, 150], [250, keelY, 150], 9, 22, 1.5, 0.8, MAT.trussDark);
  addTruss(b, MAT.truss, [-250, keelY, 0], [250, keelY, 0], 12, 22, 1.8, 0.9, MAT.trussDark);
  for (let i = 0; i < 11; i++) {
    const x = -240 + i * 48;
    addTruss(b, MAT.trussDark, [x, -26, -210], [x, keelY, -150], 7, 20, 1.2, 0.7, MAT.truss);
    addTruss(b, MAT.trussDark, [x, keelY, -150], [x, keelY, 150], 7, 24, 1.2, 0.7, MAT.truss);
    addTruss(b, MAT.trussDark, [x, keelY, 150], [x, -26, 210], 7, 20, 1.2, 0.7, MAT.truss);
  }
  // Omurga alt kabuk zırh şeritleri ve louvre panjurlar.
  for (let i = 0; i < 6; i++) {
    const x = -200 + i * 80;
    b.box(62, 4, 34, MAT.hullDark, [x, -68, 0]);
    addLouver(b, MAT.hullDark, MAT.steel, 40, 10, 6, 8, [x, -58, 0], [0, 0, 0], 0.6);
    addLouver(b, MAT.hullDark, MAT.steel, 40, 10, 6, 8, [x, -58, 0], [0, Math.PI, 0], 0.6);
    b.box(62, 1.6, 2.2, MAT.neonSoft, [x, -50, 24]);
    b.box(62, 1.6, 2.2, MAT.neonSoft, [x, -50, -24]);
  }
  // Omurga boru hatları.
  addPipe(b, MAT.steel, [-250, -52, -60], [250, -52, -60], 1.5, 12, MAT.hullDark);
  addPipe(b, MAT.hullDark, [-250, -58, 60], [250, -58, 60], 1.5, 12, MAT.steel);
  addPipe(b, MAT.amberDim, [-250, -44, 0], [250, -44, 0], 1.1, 14, MAT.hullDark);
  // Omurga alt sıcak bakım pencereleri.
  for (let i = 0; i < 16; i++) {
    const x = -225 + i * 30;
    (i % 3 === 0 ? warm : cool).push({ p: [x, -46, 26.2], r: [0, 0, 0], s: [10, 5, 1] });
    (i % 4 === 0 ? warm : cool).push({ p: [x, -46, -26.2], r: [0, Math.PI, 0], s: [10, 5, 1] });
  }
  // Omurga çıkıntılı destek ayakları.
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box(16, 26, 16, MAT.ceramicDim, [sx * 200, -50, sz * 120], [0, 0, 0], 3);
    mk.push({ p: [sx * 200, -72, sz * 120], r: [0, 0, 0], s: [4, 4, 4] });
  }

  // ---- Plaza: merkez çember (r = 62) ----
  const plaza = new THREE.Mesh(disc(62, 64), MAT.concrete);
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.set(0, 0.08, 0);
  plaza.receiveShadow = true;
  root.add(plaza);
  // Plaza çevre siyan halkası + iç halka.
  b.geo(torus(62, 0.9, 8, 64), MAT.neon, [0, 0.35, 0], [Math.PI / 2, 0, 0]);
  b.geo(torus(40, 0.6, 6, 48), MAT.neonSoft, [0, 0.3, 0], [Math.PI / 2, 0, 0]);
  // Radyal döşeme şeritleri (12 adet) + kehribar vurgu.
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU;
    b.box(20, 0.25, 5, MAT.ceramicDim, [Math.cos(a) * 30, 0.2, Math.sin(a) * 30], [0, -a, 0]);
    if (i % 4 === 0) {
      b.box(2.2, 0.35, 20, MAT.amberDim, [Math.cos(a) * 52, 0.3, Math.sin(a) * 52], [0, -a, 0]);
    }
  }
  // Plaza planterleri (düşük yeşil ada), banklar ve kiosk standları.
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU + 0.3;
    const px = Math.cos(a) * 50, pz = Math.sin(a) * 50;
    b.box(16, 2.2, 8, MAT.ceramicDim, [px, 1.1, pz], [0, -a, 0], 1.2);
    b.box(14, 0.5, 6, MAT.grass, [px, 2.4, pz], [0, -a, 0]);
    // Planter ağaçları: gövde + yeşil konik taç (ikişer).
    for (const o of [-3.2, 3.2]) {
      const tx = px + Math.cos(-a) * o, tz = pz + Math.sin(-a) * o;
      b.cyl(0.32, 0.32, 3.4, MAT.steel, [tx, 4.2, tz], [0, 0, 0], 6);
      b.cone(2.0, 3.8, MAT.grass, [tx, 7.6, tz], [0, 0, 0], 10);
    }
    b.box(8, 0.7, 3, MAT.steel, [Math.cos(a) * 40, 0.9, Math.sin(a) * 40], [0, -a, 0], 0.2);
    warm.push({ p: [Math.cos(a) * 58, 2.2, Math.sin(a) * 58], r: [0, -a + Math.PI / 2, 0], s: [6, 3, 1] });
  }
  // Plaza çevresinde yürüyüş şeritleri (açık kafes kanopiler).
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * TAU + Math.PI / 4;
    const cx = Math.cos(a) * 74, cz = Math.sin(a) * 74;
    b.box(20, 0.6, 10, MAT.ceramic, [cx, 4.6, cz], [0, -a, 0], 1.2);
    for (const s of [-1, 1]) {
      b.beam([cx + Math.cos(a + Math.PI / 2) * s * 8, 0.4, cz + Math.sin(a + Math.PI / 2) * s * 8],
             [cx + Math.cos(a + Math.PI / 2) * s * 8, 4.4, cz + Math.sin(a + Math.PI / 2) * s * 8], 0.7, MAT.steel);
    }
    b.box(18, 0.35, 2.6, MAT.amber, [cx, 4.9, cz], [0, -a, 0]);
    cool.push({ p: [cx, 4.2, cz + 0], r: [0, -a, 0], s: [8, 1.4, 1] });
  }

  // ---- Pist (taxiway): plaza kenarından terminal kapısına, z = 0 ekseni ----
  b.box(170, 0.35, 26, MAT.asphalt, [155, 0.2, 0]);
  // Pist kenar siyan şeritleri ve orta hat kehribar kesikleri.
  b.box(168, 0.3, 1.2, MAT.neon, [155, 0.42, 13]);
  b.box(168, 0.3, 1.2, MAT.neon, [155, 0.42, -13]);
  for (let i = 0; i < 14; i++) {
    b.box(5, 0.25, 1.6, MAT.amber, [78 + i * 12, 0.42, 0]);
  }
  // Pist yan işaret direkleri (mavi/kılavuz fenerler).
  for (let i = 0; i < 9; i++) {
    const x = 78 + i * 20;
    for (const sz of [-1, 1]) {
      b.beam([x, 0.4, sz * 15], [x, 3.2, sz * 15], 0.45, MAT.steel);
      mk.push({ p: [x, 3.4, sz * 15], r: [0, 0, 0], s: [1.6, 1.6, 1.6] });
    }
  }

  // ---- Güney kenar: iniş pedleri, bekleme kanopileri, yer ekibi bölgeleri ----
  const padX = [-150, -60, 60, 150];
  for (let i = 0; i < padX.length; i++) {
    const px = padX[i], pz = 178;
    // Ped levhası + H işareti + çevre ışıkları.
    b.box(54, 0.8, 46, MAT.concrete, [px, 0.5, pz], [0, 0, 0], 2);
    b.geo(torus(25, 0.7, 6, 40), MAT.neonSoft, [px, 1.0, pz], [Math.PI / 2, 0, 0]);
    b.box(30, 0.2, 2.4, MAT.amber, [px, 1.05, pz + 6]);
    b.box(30, 0.2, 2.4, MAT.amber, [px, 1.05, pz - 6]);
    b.box(2.4, 0.2, 14, MAT.amber, [px, 1.05, pz]);
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * TAU;
      mk.push({ p: [px + Math.cos(a) * 27, 1.4, pz + Math.sin(a) * 27], r: [0, 0, 0], s: [1.8, 1.8, 1.8] });
    }
  }
  // Bekleme kanopileri (iki adet geniş açık çatı) + sıcak ışık.
  for (const cx of [-110, 110]) {
    b.box(64, 1.4, 24, MAT.ceramic, [cx, 7.6, 216], [0, 0, 0], 2);
    b.box(62, 0.5, 22, MAT.ceramicWarm, [cx, 8.4, 216]);
    b.box(60, 0.4, 2.0, MAT.amber, [cx, 8.7, 228]);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b.beam([cx + sx * 28, 0.5, 216 + sz * 10], [cx + sx * 28, 7.4, 216 + sz * 10], 0.9, MAT.steel);
    }
    addLouver(b, MAT.hullDark, MAT.steel, 50, 12, 5, 8, [cx, 6.6, 216], [0, 0, 0], 0.5);
    for (let k = 0; k < 6; k++) {
      warm.push({ p: [cx - 24 + k * 9.6, 7.0, 216], r: [0, 0, 0], s: [6, 1.6, 1] });
    }
    mk.push({ p: [cx, 10.4, 216], r: [0, 0, 0], s: [2.2, 2.2, 2.2] });
  }
  // Yer ekibi çalışma bölgeleri: konteynerler, koniler, tezgahlar.
  const crewX = [-30, 30, 200];
  for (const cx of crewX) {
    const cz = 150;
    b.box(26, 1.2, 14, MAT.ceramicDim, [cx, 0.8, cz], [0, 0, 0], 1);
    // Kehribar/vermilion konteynerler.
    b.box(9, 5.2, 6, MAT.amber, [cx - 8, 3.0, cz], [0, 0.2, 0], 0.6);
    b.box(9, 5.2, 6, MAT.vermilion, [cx + 6, 3.0, cz + 2], [0, -0.1, 0], 0.6);
    b.box(6, 3.6, 5, MAT.ceramicWarm, [cx + 1, 2.2, cz - 6], [0, 0, 0], 0.5);
    // Trafik konileri.
    for (let k = 0; k < 6; k++) {
      b.cone(0.6, 1.8, MAT.vermilion, [cx - 15 + k * 6, 1.2, cz + 11], [0, 0, 0], 10);
    }
    // İş ışığı direği.
    b.beam([cx + 12, 0.6, cz - 7], [cx + 12, 5.2, cz - 7], 0.35, MAT.steel);
    mk.push({ p: [cx + 12, 5.4, cz - 7], r: [0, 0, 0], s: [1.5, 1.5, 1.5] });
  }

  // Güverte geneli cıvata dizileri.
  for (let i = 0; i < 26; i++) {
    boltList.push({ p: [-250 + i * 20, 0.2, 232], r: [0, 0, 0], s: [0.55, 0.55, 0.55] });
    boltList.push({ p: [-250 + i * 20, 0.2, -232], r: [0, 0, 0], s: [0.55, 0.55, 0.55] });
  }

  batchBuild(b, root);
  windows(root, warm, cool);
  lights(root, mk);
  bolts(root, boltList);
  return root;
}

// ---- Kuzey-merkez kontrol kulesi (x = 0, z = -130) ----
function buildTower() {
  const root = new THREE.Group();
  root.name = 'controlTower';
  root.position.set(0, 0, -130);
  const b = new Batch();
  const warm = [], cool = [], mk = [], boltList = [];

  // Kaide bloğu.
  b.box(36, 12, 36, MAT.ceramicDim, [0, 6, 0], [0, 0, 0], 4);
  b.box(40, 2, 40, MAT.hullDark, [0, 1, 0]);
  b.box(26, 1.2, 26, MAT.neonSoft, [0, 12.4, 0]);
  addLouver(b, MAT.hullDark, MAT.steel, 20, 8, 5, 8, [0, 5, 18], [0, 0, 0], 0.5);
  // Taperli gövde: üç keson katmanı.
  b.cyl(7.6, 11.5, 30, MAT.ceramic, [0, 27, 0], [0, 0, 0], 8);
  b.cyl(6.2, 8.4, 34, MAT.ceramicDim, [0, 59, 0], [0, 0, 0], 8);
  b.cyl(7.0, 7.6, 16, MAT.hullDark, [0, 84, 0], [0, 0, 0], 8);
  // Gövde halkaları + dikey siyan şeritler.
  for (const y of [16, 30, 44, 58, 76, 90]) {
    b.torus(9.6, 0.7, MAT.neonSoft, [0, y, 0], [Math.PI / 2, 0, 0], 6, 24);
  }
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * TAU + Math.PI / 4;
    b.beam([Math.cos(a) * 8.6, 14, Math.sin(a) * 8.6], [Math.cos(a) * 7.2, 90, Math.sin(a) * 7.2], 0.5, MAT.neon);
  }
  // Servis kafes kolları.
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * TAU + 0.5;
    b.beam([Math.cos(a) * 12, 12, Math.sin(a) * 12], [Math.cos(a) * 8, 40, Math.sin(a) * 8], 0.8, MAT.steel);
  }
  // Cam kabin (y = 92..103) + sıcak iç ışık + çatı + anten direği.
  b.cyl(13, 13, 11, MAT.glassThin, [0, 97.5, 0], [0, 0, 0], 16);
  b.cyl(13.8, 13.8, 1.4, MAT.hullDark, [0, 91.4, 0], [0, 0, 0], 16);
  b.cyl(13.8, 13.8, 1.4, MAT.hullDark, [0, 103.6, 0], [0, 0, 0], 16);
  b.cyl(12.4, 12.4, 6.4, MAT.warmGlow, [0, 97.5, 0], [0, 0, 0], 16);
  b.cyl(9.5, 12.5, 5, MAT.ceramic, [0, 107, 0], [0, 0, 0], 16);
  b.torus(12.6, 0.8, MAT.neon, [0, 104.6, 0], [Math.PI / 2, 0, 0], 6, 28);
  // Kabin çevresinde pencere sıraları (iki kat) - cam kabuk içinde sıcak noktalar.
  for (let k = 0; k < 16; k++) {
    const a = k / 16 * TAU;
    warm.push({ p: [Math.cos(a) * 12.9, 96.4, Math.sin(a) * 12.9], r: [0, -a + Math.PI / 2, 0], s: [3.6, 2.2, 1] });
    if (k % 2 === 0) cool.push({ p: [Math.cos(a) * 12.9, 99.2, Math.sin(a) * 12.9], r: [0, -a + Math.PI / 2, 0], s: [3.2, 1.6, 1] });
  }
  // Anten direği + radar çanağı + uyarı fenerleri.
  b.beam([0, 109, 0], [0, 132, 0], 0.9, MAT.steel);
  b.box(10, 1.2, 10, MAT.ceramic, [0, 110.5, 0]);
  b.cone(4.2, 5.2, MAT.white, [0, 124, 0], [Math.PI / 2, 0, 0], 16);
  b.beam([0, 122, 0], [4.5, 124.5, 0], 0.35, MAT.steel);
  for (const sx of [-1, 1]) {
    b.beam([sx * 5.6, 108, 0], [sx * 5.6, 116, 0], 0.4, MAT.steel);
    mk.push({ p: [sx * 5.6, 116.4, 0], r: [0, 0, 0], s: [1.3, 1.3, 1.3] });
  }
  mk.push({ p: [0, 133, 0], r: [0, 0, 0], s: [2.4, 2.4, 2.4] });
  for (let k = 0; k < 4; k++) {
    boltList.push({ p: [Math.cos(k * 1.57) * 14, 12.2, Math.sin(k * 1.57) * 14], r: [0, 0, 0], s: [0.6, 0.6, 0.6] });
  }
  batchBuild(b, root);
  windows(root, warm, cool);
  lights(root, mk);
  bolts(root, boltList);
  return root;
}

// ---- İki katlı terminal: x 140..240, z -86..86, cam perde, konsorsiyum, kafe ----
function buildTerminal() {
  const root = new THREE.Group();
  root.name = 'terminal';
  const b = new Batch();
  const warm = [], cool = [], mk = [], boltList = [];

  const cx = 190, X0 = 140, X1 = 240, hw = 86;

  // Zemin döşemesi (pist ile birleşik) ve tavan levhaları.
  b.box(100, 1.4, 172, MAT.concrete, [cx, 0.7, 0]);
  b.box(100, 2.2, 172, MAT.ceramicDim, [cx, 21.2, 0]);
  b.box(100, 2.4, 172, MAT.ceramicDim, [cx, 40.2, 0]);
  b.box(104, 1.6, 176, MAT.hullDark, [cx, 41.6, 0]);
  b.box(96, 2.0, 168, MAT.ceramic, [cx, 22.3, 0]);
  // Çatı üstü: neon kenar + havalandırma louvreleri + antenler.
  b.box(96, 0.9, 1.6, MAT.neon, [cx, 43.0, hw - 2]);
  b.box(96, 0.9, 1.6, MAT.neon, [cx, 43.0, -hw + 2]);
  b.box(1.6, 0.9, 160, MAT.neon, [cx + 46, 43.0, 0]);
  for (let i = 0; i < 5; i++) {
    const x = 150 + i * 20;
    addLouver(b, MAT.hullDark, MAT.steel, 12, 5, 4, 7, [x, 42.8, 0], [0, 0, 0], 0.55);
    b.box(10, 1.4, 10, MAT.ceramicWarm, [x, 43.6, 30]);
  }

  // ---- Dış kabuk: iki kat pahlı zırh, batı/doğu duvarlarında kapı boşluğu (z ±14) ----
  // Batı duvarı (x = 140): iki yarım (z -86..-14 ve 14..86), y 0..22 ve 22..40.
  for (const sz of [-1, 1]) {
    const zc = sz * 50, zd = 36;
    b.box(3, 20.6, zd * 2, MAT.ceramic, [X0 + 1.5, 10.9, zc], [0, 0, 0], 1.2);
    b.box(3, 17.6, zd * 2, MAT.ceramicDim, [X0 + 1.5, 31.2, zc], [0, 0, 0], 1.2);
    // Sıcak afişler (tabelalar).
    addSign(root, MAT.signTerminal, 26, 9, [X0 - 0.6, 30, zc], -Math.PI / 2, 0);
    addSign(root, MAT.signTerminal, 20, 6, [X0 - 0.6, 15, zc], -Math.PI / 2, 0);
    // Batı cephe pencere dizisi.
    for (let k = 0; k < 6; k++) {
      const z = zc - 26 + k * 10.4;
      cool.push({ p: [X0 - 0.3, 12, z], r: [0, -Math.PI / 2, 0], s: [7.4, 5.4, 1] });
      warm.push({ p: [X0 - 0.3, 31.5, z], r: [0, -Math.PI / 2, 0], s: [7.4, 4.6, 1] });
    }
  }
  // Doğu duvarı (x = 240) aynı düzen.
  for (const sz of [-1, 1]) {
    const zc = sz * 50, zd = 36;
    b.box(3, 20.6, zd * 2, MAT.ceramic, [X1 - 1.5, 10.9, zc], [0, 0, 0], 1.2);
    b.box(3, 17.6, zd * 2, MAT.ceramicDim, [X1 - 1.5, 31.2, zc], [0, 0, 0], 1.2);
    addSign(root, MAT.signTerminal, 22, 7, [X1 + 0.6, 31, zc], Math.PI / 2, 0);
    for (let k = 0; k < 6; k++) {
      const z = zc - 26 + k * 10.4;
      cool.push({ p: [X1 + 0.3, 12, z], r: [0, Math.PI / 2, 0], s: [7.4, 5.4, 1] });
      warm.push({ p: [X1 + 0.3, 31.5, z], r: [0, Math.PI / 2, 0], s: [7.4, 4.6, 1] });
    }
  }
  // Kapı çerçeveleri (batı ve doğu kapı boşluğu z ±14, y 0..12): pahlı kemer + neon.
  for (const gx of [X0, X1]) {
    for (const sz of [-1, 1]) {
      b.box(4, 12, 3, MAT.ceramicWarm, [gx, 6, sz * 14], [0, 0, 0], 1);
      b.box(4, 0.8, 3, MAT.neon, [gx, 12.4, sz * 14]);
    }
    b.box(4, 3, 30, MAT.ceramicDim, [gx, 13.6, 0], [0, 0, 0], 1);
    b.box(4, 0.7, 28, MAT.neon, [gx, 15.4, 0]);
  }

  // ---- Cam perde duvarları (kuzey/güney z = ±86): iki kat cam + mullionlar ----
  for (const sz of [-1, 1]) {
    const z = sz * hw;
    // Cam levhaları (instanced): 1. kat 9 sütun × 2 sıra, 2. kat 9 sütun.
    for (let k = 0; k < 10; k++) {
      const x = X0 + 6 + k * 9.6;
      cool.push({ p: [x, 8.2, z + sz * 0.4], r: [0, sz > 0 ? 0 : Math.PI, 0], s: [9.0, 11.6, 1] });
      warm.push({ p: [x, 31.0, z + sz * 0.4], r: [0, sz > 0 ? 0 : Math.PI, 0], s: [9.0, 12.4, 1] });
    }
    // Dikey mullionlar ve kat ayırıcı kirişler.
    for (let k = 0; k <= 10; k++) {
      const x = X0 + k * 10;
      b.beam([x, 1.2, z], [x, 40.4, z], 0.7, MAT.steel);
    }
    b.box(100, 1.4, 1.6, MAT.hullDark, [cx, 21.0, z]);
    b.box(100, 1.2, 1.4, MAT.neon, [cx, 40.6, z]);
    b.box(100, 1.0, 1.4, MAT.neonSoft, [cx, 1.4, z]);
  }
  // Köşe pahları (dört köşe zırh pylonu).
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box(6, 40, 6, MAT.ceramic, [cx + sx * 47, 20, sz * 84], [0, 0, 0], 1.6);
    b.box(6.8, 1.2, 6.8, MAT.hullDark, [cx + sx * 47, 40.6, sz * 84]);
  }

  // ---- İç konsorsiyum: check-in adaları, holografik uçuş ekranları, kafe ----
  // Check-in adaları (6 adet) + ekran + sıcak ışık.
  const islands = [[162, -34], [162, -8], [162, 18], [186, -34], [186, -8], [186, 18]];
  for (let i = 0; i < islands.length; i++) {
    const [ix, iz] = islands[i];
    b.box(12, 2.4, 6, MAT.ceramicDim, [ix, 2.2, iz], [0, 0, 0], 1.2);
    b.box(11, 0.5, 5, MAT.amber, [ix, 3.5, iz]);
    b.box(2.6, 4.4, 0.4, MAT.holo, [ix - 4, 4.8, iz], [0, 0, 0]);
    b.box(2.6, 4.4, 0.4, MAT.holo, [ix + 4, 4.8, iz], [0, 0, 0]);
    warm.push({ p: [ix, 3.7, iz + 3.2], r: [0, 0, 0], s: [6, 1.2, 1] });
    cool.push({ p: [ix, 3.7, iz - 3.2], r: [0, Math.PI, 0], s: [6, 1.2, 1] });
  }
  // Asma holografik uçuş tabelaları (büyük, parlak).
  for (const [hx, hy, hz, ry, ox, oz] of [[205, 13.5, 24, -Math.PI / 2, 0.8, 0], [205, 13.5, -24, -Math.PI / 2, 0.8, 0], [170, 13.0, 44, 0, 0, -0.8], [170, 13.0, -44, Math.PI, 0, 0.8]]) {
    b.box(14, 8, 0.4, MAT.holo, [hx, hy, hz], [0, ry, 0]);
    b.box(15, 9, 0.8, MAT.hullDark, [hx + ox, hy, hz + oz], [0, ry, 0]);
    b.beam([hx, hy + 4.6, hz], [hx, 20.2, hz], 0.35, MAT.steel);
  }
  // Kafe salonu (doğu-güney köşe): tezgah, masalar, sandalyeler, sıcak ışık, tenteli köşe.
  b.box(18, 1.3, 8, MAT.ceramicWarm, [216, 1.4, -56], [0, 0, 0], 1.2);
  b.box(17, 0.5, 7, MAT.amber, [216, 2.1, -56]);
  b.box(18, 3.0, 8, MAT.warmSoft, [216, 4.4, -56]);
  for (let i = 0; i < 5; i++) {
    const tx = 207 + (i % 3) * 7, tz = -70 - Math.floor(i / 3) * 7;
    b.cyl(2.2, 2.2, 0.5, MAT.ceramicWarm, [tx, 2.1, tz], [0, 0, 0], 16);
    b.cyl(0.5, 0.5, 1.8, MAT.steel, [tx, 1.2, tz], [0, 0, 0], 8);
    b.box(1.8, 1.2, 1.8, MAT.amberDim, [tx + 2.4, 1.6, tz], [0, 0.4, 0], 0.3);
    b.box(1.8, 1.2, 1.8, MAT.amberDim, [tx - 2.4, 1.6, tz], [0, -0.4, 0], 0.3);
  }
  // Kafe tenteli köşe (kehribar branda).
  b.box(20, 0.6, 12, MAT.amber, [214, 6.4, -62], [0, 0, 0], 1);
  for (const sx of [-1, 1]) {
    b.beam([214 + sx * 9, 1.4, -68], [214 + sx * 9, 6.2, -68], 0.5, MAT.steel);
  }
  // Konsorsiyum tavan sıcak ışık şeritleri.
  for (let i = 0; i < 8; i++) {
    b.box(2.4, 0.6, 56, MAT.warmSoft, [152 + i * 12, 19.4, 0]);
  }
  for (let i = 0; i < 10; i++) {
    cool.push({ p: [150 + i * 9, 19.0, 62], r: [0, Math.PI, 0], s: [6, 1.2, 1] });
    cool.push({ p: [150 + i * 9, 19.0, -62], r: [0, 0, 0], s: [6, 1.2, 1] });
  }
  // Konsorsiyum zemin siyan kılavuz şeritleri.
  b.box(92, 0.3, 1.0, MAT.neonSoft, [cx, 1.45, 14]);
  b.box(92, 0.3, 1.0, MAT.neonSoft, [cx, 1.45, -14]);
  for (let i = 0; i < 10; i++) {
    boltList.push({ p: [146 + i * 9.6, 40.9, 84], r: [0, 0, 0], s: [0.6, 0.6, 0.6] });
  }
  // İkinci kat terası: korkuluk + sıcak balkon şeritleri.
  addRailing(root, MAT.steel, MAT.neonSoft, [150, 42.6, 84], [230, 42.6, 84], 1.2, 8, 0.12);
  for (let i = 0; i < 6; i++) {
    warm.push({ p: [158 + i * 13, 30.5, 86.5], r: [0, 0, 0], s: [8, 6, 1] });
  }

  batchBuild(b, root);
  windows(root, warm, cool);
  lights(root, mk);
  bolts(root, boltList);
  return root;
}

// ---- Cam jet köprüleri + park edilmiş mekikler (x = 240..340) ----
function buildJetBridges() {
  const root = new THREE.Group();
  root.name = 'jetBridges';
  const b = new Batch();
  const warm = [], cool = [], mk = [], boltList = [];
  const bridgeZ = [0, -30, 30];

  for (let i = 0; i < bridgeZ.length; i++) {
    const z = bridgeZ[i];
    const x0 = 240, x1 = 276, xc = 258, len = 36;
    // Köprü zemini ve cam kabuk.
    b.box(len, 0.5, 12, MAT.concrete, [xc, 1.5, z]);
    b.box(len, 0.3, 1.2, MAT.neon, [xc, 1.85, z + 6.2]);
    b.box(len, 0.3, 1.2, MAT.neon, [xc, 1.85, z - 6.2]);
    // Cam yan paneller (iki yan) ve kavisli cam çatı.
    cool.push({ p: [xc, 5.6, z + 6.1], r: [0, 0, 0], s: [len, 7.6, 1] });
    cool.push({ p: [xc, 5.6, z - 6.1], r: [0, Math.PI, 0], s: [len, 7.6, 1] });
    const roof = plane(len, 12, 1, 1);
    roof.applyMatrix4(mat4([xc, 9.5, z], [-Math.PI / 2, 0, 0], 1));
    b.add(roof, MAT.glassThin);
    // Kafes kaburgalar (her 6 m).
    for (let k = 0; k <= 6; k++) {
      const x = x0 + k * 6;
      for (const sz of [-1, 1]) {
        b.beam([x, 1.6, z + sz * 6], [x, 8.2, z + sz * 6], 0.45, MAT.steel);
        b.beam([x, 8.2, z + sz * 6], [x, 9.6, z], 0.4, MAT.steel);
      }
      b.beam([x, 9.6, z], [x, 9.6, z], 0.0, MAT.steel);
    }
    // Boyuna üst kirişler ve sıcak tavan ışık şeridi.
    for (const sz of [-1, 1]) {
      b.beam([x0, 8.2, z + sz * 6], [x1, 8.2, z + sz * 6], 0.5, MAT.steel);
    }
    b.box(len, 0.5, 1.0, MAT.warmSoft, [xc, 9.1, z]);
    // İç kılavuz sıcak pencere noktaları.
    for (let k = 0; k < 6; k++) {
      warm.push({ p: [x0 + 3 + k * 5, 2.4, z + 5.4], r: [0, 0, 0], s: [1.6, 1.0, 1] });
    }

    // ---- Mekik (park edilmiş, burun batıya dönük) ----
    const sx = 322, sy = 4.6;
    b.box(44, 8.6, 10.6, MAT.ceramic, [sx, sy, z], [0, 0, 0], 2.6);
    b.box(12, 6.2, 8.6, MAT.ceramic, [sx - 27, sy - 0.2, z], [0, 0, 0], 2.0);
    b.cone(4.6, 10, MAT.ceramic, [sx - 37, sy - 0.2, z], [0, 0, Math.PI / 2], 16);
    // Burun ısı kalkanı + kokpit camı.
    b.box(2.4, 5.6, 7.4, MAT.hullDark, [sx - 34.6, sy, z]);
    cool.push({ p: [sx - 23, sy + 1.4, z + 4.0], r: [0, 0, 0.12], s: [8, 3.2, 1] });
    cool.push({ p: [sx - 23, sy + 1.4, z - 4.0], r: [0, Math.PI, -0.12], s: [8, 3.2, 1] });
    // Kanatlar + kuyruk kanatları (vermilion / kehribar).
    for (const sz of [-1, 1]) {
      b.box(26, 1.4, 7.6, MAT.ceramicDim, [sx + 2, sy - 2.4, z + sz * 8.2], [sz * 0.22, 0, 0], 0.8);
      b.box(18, 1.0, 5.2, MAT.vermilion, [sx + 10, sy - 3.6, z + sz * 13.0], [sz * 0.30, 0, 0], 0.5);
      b.box(12, 10.4, 1.6, MAT.vermilion, [sx + 16, sy + 5.2, z + sz * 4.0], [sz * 0.16, 0, 0], 0.6);
      b.box(4, 1.2, 1.6, MAT.amber, [sx + 20, sy + 9.4, z + sz * 4.6], [sz * 0.16, 0, 0]);
    }
    // Motor lüleleri + sıcak egzoz feneri.
    for (const sz of [-1, 1]) {
      b.cyl(2.4, 3.0, 5.0, MAT.hullDark, [sx + 24, sy - 1.4, z + sz * 2.6], [0, 0, Math.PI / 2], 14);
      mk.push({ p: [sx + 27.4, sy - 1.4, z + sz * 2.6], r: [0, 0, 0], s: [1.6, 1.6, 1.6] });
    }
    // Gövde siyan şeridi + gövde pencereleri + kapı.
    b.box(40, 0.8, 0.8, MAT.neon, [sx, sy + 1.6, z + 5.4]);
    b.box(40, 0.8, 0.8, MAT.neon, [sx, sy + 1.6, z - 5.4]);
    for (let k = 0; k < 10; k++) {
      const x = sx - 17 + k * 3.8;
      (k % 3 === 0 ? warm : cool).push({ p: [x, sy + 0.6, z + 5.34], r: [0, 0, 0], s: [2.6, 1.8, 1] });
      (k % 4 === 0 ? warm : cool).push({ p: [x, sy + 0.6, z - 5.34], r: [0, Math.PI, 0], s: [2.6, 1.8, 1] });
    }
    // Kenetleme yaka (jet köprüsü doğu ucu ile mekik burnu arasında).
    b.box(4.0, 3.8, 4.2, MAT.ceramicWarm, [278, 4.3, z]);
    b.box(4.2, 0.5, 4.4, MAT.neon, [278, 6.4, z]);
    // İniş takımı ayakları + ped bağlantı kelepçeleri.
    for (const sxk of [-1, 1]) for (const szk of [-1, 1]) {
      b.beam([sx + sxk * 12, sy - 4.2, z + szk * 3.2], [sx + sxk * 12, 1.2, z + szk * 3.8], 0.55, MAT.steel);
      b.cyl(1.0, 1.0, 1.2, MAT.hullDark, [sx + sxk * 12, 1.2, z + szk * 3.8], [0, 0, 0], 12);
    }
    // Mekik üstünde amber uyarı şeridi.
    b.box(34, 0.5, 0.5, MAT.amber, [sx, sy + 3.6, z]);
    boltList.push({ p: [sx - 22, sy + 3.6, z], r: [0, 0, 0], s: [0.5, 0.5, 0.5] });
  }

  batchBuild(b, root);
  windows(root, warm, cool);
  lights(root, mk);
  bolts(root, boltList);
  return root;
}

// ---- Dış platform levhaları ve kafes gök köprüleri ----
function buildPlatforms() {
  const root = new THREE.Group();
  root.name = 'outlyingPlatforms';
  const b = new Batch();
  const mk = [], warm = [], cool = [], boltList = [];

  // [cx, cz, hx, hz, chamfer]
  const plats = [
    [0, -400, 260, 90, 24],
    [500, 0, 150, 170, 24],
    [-500, 0, 150, 170, 24],
    [0, 470, 260, 110, 24],
    [-400, 320, 150, 120, 24]
  ];
  for (let i = 0; i < plats.length; i++) {
    const [cx, cz, hx, hz, ch] = plats[i];
    const g = chamferSlab(hx, hz, ch, 16, MAT.deck, MAT.hullDark);
    g.position.set(cx, 0, cz);
    root.add(g);
    // Platform altı kafes omurga + neon kenar.
    addTruss(b, MAT.truss, [cx - hx + 20, -22, cz], [cx + hx - 20, -22, cz], 7, 26, 1.2, 0.7, MAT.trussDark);
    addTruss(b, MAT.trussDark, [cx, -14, cz - hz + 14], [cx, -22, cz], 6, 24, 1.0, 0.6, MAT.truss);
    addTruss(b, MAT.trussDark, [cx, -22, cz], [cx, -14, cz + hz - 14], 6, 24, 1.0, 0.6, MAT.truss);
    b.box(hx * 2 - 40, 0.9, 2.0, MAT.neon, [cx, 0.5, cz - hz + 2]);
    b.box(hx * 2 - 40, 0.9, 2.0, MAT.neon, [cx, 0.5, cz + hz - 2]);
    b.box(2.0, 0.9, hz * 2 - 30, MAT.neon, [cx + hx - 2, 0.5, cz]);
    b.box(2.0, 0.9, hz * 2 - 30, MAT.neon, [cx - hx + 2, 0.5, cz]);
    // Platform üstü panel dikişleri.
    for (let k = 0; k < 6; k++) {
      const x = cx - hx + 40 + k * ((hx * 2 - 80) / 5);
      b.box(2.0, 0.3, hz * 2 - 30, MAT.ceramicDim, [x, 0.15, cz]);
    }
    // Platform uç fenerleri.
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      mk.push({ p: [cx + sx * (hx - 8), 1.4, cz + sz * (hz - 8)], r: [0, 0, 0], s: [2.0, 2.0, 2.0] });
      boltList.push({ p: [cx + sx * (hx - 4), 0.2, cz + sz * (hz - 4)], r: [0, 0, 0], s: [0.6, 0.6, 0.6] });
    }
  }

  // Gök köprüleri: [x0, z0, x1, z1, width]
  const bridges = [
    [0, -238, 0, -310, 18],
    [278, -60, 350, -60, 18],
    [-278, 50, -350, 50, 18],
    [0, 238, 0, 360, 20],
    [-218, 196, -286, 238, 16]
  ];
  for (let i = 0; i < bridges.length; i++) {
    const [x0, z0, x1, z1, w] = bridges[i];
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const ang = Math.atan2(dx, dz); // kiriş ekseni z yönünde döndürülür
    const rotY = -Math.atan2(dx, dz) + Math.PI / 2;
    // Köprü tabliyesi (hafif eğimli y = 2).
    b.box(w, 1.6, len, MAT.deck, [mx, 2.2, mz], [0, rotY, 0], 1.2);
    // Yan kafes kirişler (iki yan) y = 1.4 .. 5.6.
    const ux = dx / len, uz = dz / len; // boyuna birim
    const px = -uz, pz = ux;           // enine birim
    for (const s of [-1, 1]) {
      const ox = mx + px * s * (w / 2 + 0.6), oz = mz + pz * s * (w / 2 + 0.6);
      addTruss(b, MAT.truss, [ox - ux * len / 2, 3.6, oz - uz * len / 2], [ox + ux * len / 2, 3.6, oz + uz * len / 2],
        2.8, 8, 0.45, 0.25, MAT.trussDark);
      // Siyan şerit + amber vurgu.
      b.beam([ox - ux * len / 2, 6.3, oz - uz * len / 2], [ox + ux * len / 2, 6.3, oz + uz * len / 2], 0.35, MAT.neon);
      if (i % 2 === 0) {
        b.beam([ox - ux * len / 2, 5.8, oz - uz * len / 2], [ox + ux * len / 2, 5.8, oz + uz * len / 2], 0.3, MAT.amberDim);
      }
    }
    // Destek ayakları (uçlarda ve ortada).
    for (const k of [-0.5, 0, 0.5]) {
      const fx = mx + ux * len * k, fz = mz + uz * len * k;
      for (const s of [-1, 1]) {
        b.beam([fx + px * s * (w / 2 - 1.2), 1.6, fz + pz * s * (w / 2 - 1.2)],
               [fx + px * s * (w / 2 - 1.2), -18, fz + pz * s * (w / 2 - 1.2)], 0.7, MAT.steel);
      }
    }
    // Tabliye kılavuz şeritleri.
    b.beam([x0, 3.1, z0], [x1, 3.1, z1], 0.3, MAT.neonSoft);
  }

  batchBuild(b, root);
  windows(root, warm, cool);
  lights(root, mk);
  bolts(root, boltList);
  return root;
}

export function kurZemin(sahne) {
  const group = new THREE.Group();
  group.name = 'groundBase';
  sahne.add(group);
  const deck = buildDeck();
  const tower = buildTower();
  const terminal = buildTerminal();
  const bridges = buildJetBridges();
  const plats = buildPlatforms();
  group.add(deck, tower, terminal, bridges, plats);

  // Konsorsiyum ve terminal içi sıcak ışıklar (az sayıda nokta ışık).
  const lightsList = [
    [150, 12, 0, 0xffd2a0, 260, 55],
    [215, 12, 0, 0xffc38a, 240, 50],
    [270, 5, 0, 0xffcf96, 120, 34],
    [0, 8, -130, 0x9fe8ff, 140, 38],
    [0, 2, 0, 0x8fe4ff, 160, 60]
  ];
  for (let i = 0; i < lightsList.length; i++) {
    const [x, y, z, col, inten, dist] = lightsList[i];
    const pl = new THREE.PointLight(col, inten, dist, 2);
    pl.position.set(x, y, z);
    group.add(pl);
  }
  return { group, update() {} };
}
