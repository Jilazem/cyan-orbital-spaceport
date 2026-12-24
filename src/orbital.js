// Uzak gökyüzü insan megayapıları: ağır kafes istasyon, döner halka habitat, dev radyo teleskobu,
// yörünge asansörü, açık kafes kuru havuz ana gemisi, eğik dev halka yıldız kapısı, güneş yelkenli sonda,
// astronomik uydu oluşumu ve üç seyir feneri kapısı. Hepsi tek ortak saat t ile animasyonlanır.
import * as THREE from 'three';
import {
  Batch, bevel, box, cyl, sphere, torus, cone, plane, instanced,
  addTruss, addPipe, addLouver, mat4, placed, beamGeom, rodGeom
} from './geo.js';
import { MAT } from './materials.js';
import { applyReveal } from './reveal.js';

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;

// Yansıtıcı yelken filmi: mevcut MAT.* dışında, reveal uygulanmış özel bir yüzey.
const SAIL_MAT = applyReveal(new THREE.MeshStandardMaterial({
  color: '#dfe9ec',
  metalness: 0.68,
  roughness: 0.14,
  envMapIntensity: 1.4,
  emissive: '#12323c',
  emissiveIntensity: 0.22,
  side: THREE.DoubleSide
}));

// Azimut kuzeyden (-Z) doğuya (+X) doğru, yükseklik ufuktan yukarı: metresel konum.
function place(r, azDeg, elDeg) {
  const az = azDeg * DEG;
  const el = elDeg * DEG;
  const h = r * Math.cos(el);
  return new THREE.Vector3(Math.sin(az) * h, r * Math.sin(el), -Math.cos(az) * h);
}

// Kök grup oluşturur. vertical=true ise yerel Y dünya düşeyi olarak kalır (asansör şaftı).
function makeRoot(name, p, vertical = false) {
  const g = new THREE.Group();
  g.name = name;
  g.position.copy(p);
  if (vertical) g.rotation.y = Math.atan2(-p.x, -p.z);
  else g.lookAt(0, 0, 0);
  return g;
}

// Bir tekerlek halkası düzleminde yerel radyal/tangansiyel ofseti dünya koordinatına çevirir.
function ringPoint(theta, radius, tangential = 0, z = 0) {
  const c = Math.cos(theta), s = Math.sin(theta);
  return [radius * c - tangential * s, radius * s + tangential * c, z];
}

function basisMatrix(pos, ax, ay, az) {
  const m = new THREE.Matrix4().makeBasis(ax, ay, az);
  m.setPosition(new THREE.Vector3(pos[0], pos[1], pos[2]));
  return m;
}

function hash1(n) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function buildBatch(batch, parent) {
  return batch.build(parent, { shadow: false, receive: false, cast: false });
}

// Düzlem pencereleri tek örneklemeli ağda birleştirir.
function addWindows(parent, warm, cool) {
  if (warm.length) parent.add(instanced(plane(1, 1), MAT.windowWarm, warm));
  if (cool.length) parent.add(instanced(plane(1, 1), MAT.windowCool, cool));
}

// Altıgen başlı cıvatalar.
function addBolts(parent, list, mat = MAT.steel) {
  if (list.length) parent.add(instanced(cyl(1, 1, 1, 4), mat, list));
}

// Küçük elmas biçimli işaret/feener ışıkları.
function addMarkerLights(parent, list, mat = MAT.amber) {
  if (list.length) parent.add(instanced(new THREE.OctahedronGeometry(1, 0), mat, list));
}

// addLouver birim ölçekte üretir; burada ölçeklenip aynı Batch'e katılır.
function mergeLouver(batch, frameMat, slatMat, w, h, d, count, p, r = [0, 0, 0], tilt = 0.55) {
  const holder = addLouver(new Batch(), frameMat, slatMat, 1, 1, 1, count, [0, 0, 0], [0, 0, 0], tilt);
  for (const m of holder.children) {
    m.geometry.applyMatrix4(mat4(p, r, [w, h, d]));
    batch.add(m.geometry, m.material);
  }
}

// Tek malzemeli küçük parçaları örnekleme için tek bir yerel geometriye dönüştürür.
function bakedGeometry(fill) {
  const b = new Batch();
  fill(b);
  const holder = new THREE.Group();
  const meshes = buildBatch(b, holder);
  return meshes.length ? meshes[0].geometry : new THREE.BufferGeometry();
}

// Hafif kavisli yelken paneli düzlemi: kenarlar hafifçe geriye (yerel -Z) bükülür.
function curvedPanel(w, h, seg, curl) {
  const g = plane(w, h, seg, seg);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const u = x / (w * 0.5), v = y / (h * 0.5);
    pos.setZ(i, -curl * 0.5 * (u * u + v * v));
  }
  pos.needsUpdate = true;
  g.computeVertexNormals();
  return g;
}

// ---- 1) Ağır kafes uzay istasyonu: az 22, el 27, r 10500 ----
function buildStation() {
  const root = makeRoot('orbitalStation', place(10500, 22, 27));
  const b = new Batch();
  const warm = [], cool = [], bolts = [], cells = [];
  const halfLen = 650;

  // Omurga: dört kordonlu açık kafes, omuz boruları ve siyan şeritler.
  addTruss(b, MAT.trussDark, [-halfLen, 0, 0], [halfLen, 0, 0], 18, 40, 2.4, 1.1, MAT.truss);
  addPipe(b, MAT.steel, [-620, 22, 26], [620, 22, 26], 2.2, 70, MAT.hullDark);
  addPipe(b, MAT.hullDark, [-600, -22, -26], [600, -22, -26], 1.8, 80, MAT.steel);
  b.box(1180, 2.4, 2.4, MAT.neonSoft, [0, 24, 30]);
  b.box(1180, 2.4, 2.4, MAT.neon, [0, -24, 30]);

  // Beş habitat modülü: pahlı zırh, panel dikişleri, yoğun pencere dizileri, panjur ve cıvatalar.
  const modules = [
    { x: -530, w: 190, h: 100, d: 120, mat: MAT.ceramicDim },
    { x: -270, w: 220, h: 120, d: 136, mat: MAT.ceramic },
    { x: 0, w: 270, h: 140, d: 150, mat: MAT.ceramic },
    { x: 270, w: 220, h: 120, d: 136, mat: MAT.ceramicWarm },
    { x: 530, w: 190, h: 100, d: 120, mat: MAT.ceramicDim }
  ];

  modules.forEach((m, mi) => {
    const { x, w, h, d, mat } = m;
    const fz = d / 2;
    b.box(w, h, d, mat, [x, 0, 0], [0, 0, 0], 8);
    // Üst/alt panel dikiş kuşakları.
    b.box(w * 0.94, 7, 8, MAT.hullDark, [x, h / 2 - 6, fz + 2]);
    b.box(w * 0.94, 7, 8, MAT.hullDark, [x, -h / 2 + 6, fz + 2]);
    // Yan zırh levhaları.
    b.box(w * 0.16, h * 0.66, 7, MAT.ceramicDim, [x - w * 0.37, 0, fz + 2.5]);
    b.box(w * 0.16, h * 0.66, 7, mi % 2 ? MAT.ceramicWarm : MAT.ceramic, [x + w * 0.37, 0, fz + 2.5]);
    // İç modülün üstünde komuta kulesi.
    if (mi === 2) {
      b.box(92, 64, 88, MAT.hullDark, [x, h / 2 + 32, 0], [0, 0, 0], 7);
      b.box(70, 8, 8, MAT.neonSoft, [x, h / 2 + 44, 44]);
      b.box(70, 8, 8, MAT.neonSoft, [x, h / 2 + 20, 44]);
      for (let k = 0; k < 5; k++) {
        const e = {
          p: [x - 24 + k * 12, h / 2 + 35, 44.7],
          r: [0, 0, 0],
          s: [7, 9, 1]
        };
        if (k === 1 || k === 4) cool.push(e); else warm.push(e);
      }
    }
    // Sınırlı amber/vermilion uyarı şeridi.
    b.box(w * 0.2, 4, 4, mi === 2 ? MAT.amber : MAT.vermilion, [x + w * 0.32, h / 2 - 15, fz + 4.2]);
    // Sol levhada havalandırma panjuru.
    mergeLouver(b, MAT.hullDark, MAT.steel, w * 0.13, h * 0.32, 6, 7, [x - w * 0.37, -h * 0.13, fz + 6.4], [0, 0, 0], 0.55);

    // Yoğun mikro pencere ızgarası (sıcak çoğunluk, soğuk serpiştirme).
    const fieldW = w * 0.50, fieldH = h * 0.60;
    const cols = Math.max(6, Math.floor(fieldW / 6.4));
    const rows = Math.max(3, Math.floor(fieldH / 8.8));
    const dx = fieldW / cols, dy = fieldH / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const px = x - fieldW / 2 + (i + 0.5) * dx;
        const py = -fieldH / 2 + (j + 0.5) * dy;
        const e = {
          p: [px, py, fz + 0.9],
          r: [0, 0, 0],
          s: [dx * 0.56, dy * 0.48, 1]
        };
        if (hash1(mi * 97 + i * 13 + j * 29 + 7) < 0.16) cool.push(e); else warm.push(e);
      }
    }
    // Panel kuşaklarındaki cıvatalar.
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      bolts.push({
        p: [x + sx * w * 0.36, sy * (h / 2 - 6), fz + 6.5],
        r: [Math.PI / 2, 0, 0],
        s: [1.5, 1.4, 1.4]
      });
    }
  });

  // Dört liman kolu (kenet halkası, klavuz tırnakları, amber boyun).
  const dockX = [-420, -140, 140, 420];
  for (const x of dockX) {
    const ay = -8;
    b.box(32, 28, 124, MAT.hullDark, [x, ay, 80], [0, 0, 0], 3);
    b.box(40, 8, 10, MAT.amber, [x, ay, 133]);
    b.torus(24, 6, MAT.ceramicDim, [x, ay, 144], [0, 0, 0], 8, 22);
    b.torus(28, 2.4, MAT.neon, [x, ay, 146], [0, 0, 0], 6, 24);
    for (let k = 0; k < 3; k++) {
      const th = k / 3 * TAU + 0.35;
      b.box(9, 8, 28, MAT.steel, [x + 26 * Math.cos(th), ay + 26 * Math.sin(th), 153], [0, 0, th]);
    }
  }

  // İki anten direği: kafes destek, çanak ve besleme çubuğu.
  for (const sx of [-1, 1]) {
    const mx = sx * 615;
    b.box(30, 24, 30, MAT.hullDark, [mx, 22, 0], [0, 0, 0], 2);
    b.rod([mx, 30, 0], [mx, 270, 0], 4.5, MAT.steel, 10);
    b.beam([mx - 24, 24, 0], [mx, 110, 0], 2.5, MAT.hullDark);
    b.beam([mx + 24, 24, 0], [mx, 110, 0], 2.5, MAT.hullDark);
    b.beam([mx, 24, 24], [mx, 110, 0], 2.5, MAT.hullDark);
    b.beam([mx, 24, -24], [mx, 110, 0], 2.5, MAT.hullDark);
    b.sphere(24, MAT.ceramic, [mx, 282, 0], [1, 1, 0.35], 16, 8);
    b.torus(16, 3, MAT.neonSoft, [mx, 282, 8], [0, 0, 0], 6, 20);
    b.rod([mx, 282, 10], [mx, 330, 10], 2, MAT.steel, 8);
    b.box(7, 12, 7, MAT.amber, [mx, 332, 10]);
  }

  // Dört dev güneş kanadı (iki direk x iki taraf): kafes kiriş, hücre ızgarası, damar çıtaları.
  const wingSpan = 420, wingW = 160;
  for (const wx of [-420, 420]) {
    for (const sy of [-1, 1]) {
      const cy = sy * (80 + wingSpan / 2);
      // Arka taşıyıcı levha ve çerçeve.
      b.box(wingW + 10, wingSpan + 10, 4, MAT.hullDark, [wx, cy, 0]);
      b.box(wingW + 14, 8, 9, MAT.hullDark, [wx, sy * 500, 2]);
      b.box(wingW + 14, 8, 9, MAT.hullDark, [wx, sy * 80, 2]);
      b.box(8, wingSpan + 8, 9, MAT.hullDark, [wx - wingW / 2 - 4, cy, 2]);
      b.box(8, wingSpan + 8, 9, MAT.hullDark, [wx + wingW / 2 + 4, cy, 2]);
      // Hücre aralarındaki ön damar çıtaları.
      for (let k = 0; k < 5; k++) {
        b.box(2.4, wingSpan - 6, 3.2, MAT.trussDark, [wx - 52 + k * 26, cy, 4.6]);
      }
      for (let k = 0; k < 13; k++) {
        b.box(wingW - 4, 2.4, 3.2, MAT.trussDark, [wx, sy * (110 + k * 30), 4.6]);
      }
      // Arka kafes direği ve kök montaj bloğu.
      addTruss(b, MAT.trussDark, [wx, sy * 50, -12], [wx, sy * 505, -12], 5, 60, 0.85, 0.45, MAT.truss);
      b.box(56, 44, 112, MAT.hullDark, [wx, sy * 52, -4], [0, 0, 0], 4);
      b.box(20, 12, 10, MAT.amber, [wx, sy * 32, 32]);
      // 6 x 14 güneş hücresi ızgarası (örneklemeli düzlemler).
      for (let j = 0; j < 14; j++) {
        for (let i = 0; i < 6; i++) {
          cells.push({
            p: [wx + (i - 2.5) * 26, sy * (290 + (j - 6.5) * 30), 3.2],
            r: [0, 0, 0],
            s: [24, 27, 1]
          });
        }
      }
      // Kanat kirişlerindeki cıvatalar.
      for (const sx of [-1, 1]) for (const sy2 of [-1, 1]) {
        bolts.push({
          p: [wx + sx * (wingW / 2 + 2), sy * (290 + sy2 * 220), 6.8],
          r: [Math.PI / 2, 0, 0],
          s: [1.4, 1.4, 1.4]
        });
      }
    }
  }

  buildBatch(b, root);
  addWindows(root, warm, cool);
  addBolts(root, bolts);
  if (cells.length) root.add(instanced(plane(1, 1), MAT.solar, cells));
  return root;
}

// ---- 2) Dev beyaz parçalı parabolik radyo teleskobu: az 5, el 34, r 11000 ----
function buildTelescope() {
  const root = makeRoot('orbitalTelescope', place(11000, 5, 34));
  const scan = new THREE.Group();
  scan.name = 'telescopeScan';
  root.add(scan);
  const b = new Batch();
  const warm = [], cool = [], bolts = [], markers = [];
  const R = 520, depth = 130;

  // Parabolik yüzey: z(r) = depth * ((r/R)^2 - 1), tepe z = -depth, kenar z = 0.
  const bounds = [12, 90, 170, 250, 330, 405, 470, 520];
  const segCounts = [6, 12, 18, 24, 30, 36, 42];
  for (let k = 0; k < 7; k++) {
    const r0 = bounds[k], r1 = bounds[k + 1];
    const rm = (r0 + r1) / 2;
    const nseg = segCounts[k];
    for (let j = 0; j < nseg; j++) {
      const th = (j + 0.5) / nseg * TAU;
      const ux = Math.cos(th), uy = Math.sin(th);
      const zr = depth * (rm * rm / (R * R) - 1);
      const slope = 2 * depth * rm / (R * R);
      const inv = 1 / Math.sqrt(1 + slope * slope);
      const tr = new THREE.Vector3(ux * inv, uy * inv, slope * inv);
      const tt = new THREE.Vector3(-uy, ux, 0);
      const nn = new THREE.Vector3(-slope * ux * inv, -slope * uy * inv, inv);
      const dr = (r1 - r0) * 0.985;
      const arc = rm * (TAU / nseg) * 0.95;
      const g = box(dr, arc, 5);
      g.applyMatrix4(basisMatrix([ux * rm, uy * rm, zr], tr, tt, nn));
      b.add(g, k % 2 === 0 ? MAT.white : MAT.ceramic);
    }
  }

  // 12 radyal kaburga: yüzey normali boyunca hafif yükseltilmiş kirişler.
  for (let k = 0; k < 12; k++) {
    const th = k / 12 * TAU + Math.PI / 12;
    const ux = Math.cos(th), uy = Math.sin(th);
    const pts = bounds.map((rr) => {
      const zr = depth * (rr * rr / (R * R) - 1);
      const slope = 2 * depth * rr / (R * R);
      const inv = 1 / Math.sqrt(1 + slope * slope);
      const off = 6.2;
      return [ux * rr - slope * ux * inv * off, uy * rr - slope * uy * inv * off, zr + inv * off];
    });
    for (let i = 0; i < pts.length - 1; i++) {
      b.beam(pts[i], pts[i + 1], 5.2, k % 2 === 0 ? MAT.hullDark : MAT.ceramicDim);
    }
  }

  // Eş merkezli dikiş halkaları.
  const seamSegs = [40, 48, 56, 64, 72, 80, 88];
  for (let i = 0; i < bounds.length - 1; i++) {
    const rr = bounds[i + 1];
    const zr = depth * (rr * rr / (R * R) - 1) + 5.2;
    b.torus(rr, 3.4, i % 2 === 0 ? MAT.hullDark : MAT.ceramicDim, [0, 0, zr], [0, 0, 0], 5, seamSegs[i]);
  }

  // Kenar zırh halkası: 24 pahlı blok, destek halkası, siyan neon çember, cıvatalar, amber işaretler.
  const rimN = 24, Rrim = 526;
  for (let i = 0; i < rimN; i++) {
    const th = i / rimN * TAU;
    const mat = i % 6 === 0 ? MAT.ceramicWarm : (i % 2 === 0 ? MAT.ceramic : MAT.ceramicDim);
    b.box(30, 127, 40, mat, [Rrim * Math.cos(th), Rrim * Math.sin(th), 0], [0, 0, th], 4);
    for (const sx of [-1, 1]) {
      bolts.push({
        p: ringPoint(th, Rrim, sx * 42, 20.5),
        r: [Math.PI / 2, 0, 0],
        s: [1.6, 1.5, 1.5]
      });
    }
    if (i % 4 === 0) {
      b.box(14, 34, 5, MAT.amber, ringPoint(th, Rrim, 0, 22.4), [0, 0, th]);
    }
  }
  b.torus(Rrim, 5, MAT.hullDark, [0, 0, -16], [0, 0, 0], 6, 64);
  b.torus(550, 2.6, MAT.neon, [0, 0, 6], [0, 0, 0], 5, 72);
  for (let i = 0; i < 8; i++) {
    const th = i / 8 * TAU + Math.PI / 8;
    markers.push({
      p: ringPoint(th, 556, 0, 15),
      r: [0, 0, th],
      s: [4.4, 4.4, 4.4]
    });
  }

  // Arka merkez göbek ve çanak arkası kafes payandaları.
  b.cyl(76, 88, 150, MAT.hullDark, [0, 0, -200], [Math.PI / 2, 0, 0], 28);
  b.cyl(64, 74, 90, MAT.ceramic, [0, 0, -255], [Math.PI / 2, 0, 0], 24);
  b.torus(88, 8, MAT.ceramicDim, [0, 0, -128], [0, 0, 0], 8, 40);
  b.torus(90, 6, MAT.hullDark, [0, 0, -185], [0, 0, 0], 8, 40);
  b.torus(85, 3, MAT.amber, [0, 0, -160], [0, 0, 0], 6, 40);
  b.torus(78, 4, MAT.neonSoft, [0, 0, -292], [0, 0, 0], 6, 40);
  for (let k = 0; k < 8; k++) {
    const th = k / 8 * TAU + Math.PI / 8;
    const c = Math.cos(th), s = Math.sin(th);
    const a = [c * 55, s * 55, -270];
    const e = [c * 470, s * 470, -38];
    addTruss(b, MAT.trussDark, a, e, 8, 55, 1.2, 0.6, MAT.truss);
  }
  for (let k = 0; k < 8; k++) {
    const th0 = k / 8 * TAU + Math.PI / 8;
    const th1 = (k + 1) / 8 * TAU + Math.PI / 8;
    b.beam([Math.cos(th0) * 470, Math.sin(th0) * 470, -38],
      [Math.cos(th1) * 470, Math.sin(th1) * 470, -38], 6, MAT.hullDark);
    b.beam([Math.cos(th0) * 270, Math.sin(th0) * 270, -158],
      [Math.cos(th1) * 270, Math.sin(th1) * 270, -158], 4, MAT.hullDark);
  }

  // Üç ayaklı besleme kulesi ve odak besleme düzeneği (odak ~ z +390).
  const feedAngles = [Math.PI / 2, Math.PI / 2 + TAU / 3, Math.PI / 2 + 2 * TAU / 3];
  for (const th of feedAngles) {
    const c = Math.cos(th), s = Math.sin(th);
    addTruss(b, MAT.truss, [c * 430, s * 430, 6], [c * 22, s * 22, 360], 6, 70, 1.1, 0.55, MAT.steel);
  }
  b.torus(24, 5, MAT.hullDark, [0, 0, 360], [0, 0, 0], 8, 24);
  b.torus(25, 2, MAT.neonSoft, [0, 0, 362], [0, 0, 0], 6, 24);
  b.box(46, 46, 74, MAT.ceramicWarm, [0, 0, 398], [0, 0, 0], 8);
  b.box(50, 6, 78, MAT.hullDark, [0, 20, 398]);
  b.box(50, 6, 78, MAT.hullDark, [0, -20, 398]);
  b.cyl(14, 42, 64, MAT.hullDark, [0, 0, 330], [Math.PI / 2, 0, 0], 20);
  b.torus(40, 3.4, MAT.neon, [0, 0, 298], [0, 0, 0], 6, 32);
  b.torus(38, 5, MAT.amber, [0, 0, 436], [0, 0, 0], 8, 32);
  b.torus(30, 2.6, MAT.neonSoft, [0, 0, 438], [0, 0, 0], 6, 24);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) {
    const e = {
      p: [(i - 1) * 12, (j - 0.5) * 16, 435.6],
      r: [0, 0, 0],
      s: [7, 7, 1]
    };
    if (i === 1 && j === 1) cool.push(e); else warm.push(e);
  }

  buildBatch(b, scan);
  addWindows(scan, warm, cool);
  addBolts(scan, bolts);
  addMarkerLights(scan, markers);

  // Yavaş tarama/tilt hareketi.
  return {
    root,
    update(t) {
      scan.rotation.x = 0.035 * Math.sin(t * 0.07 + 0.3);
      scan.rotation.y = 0.052 * Math.sin(t * 0.045 + 1.2);
      scan.rotation.z = 0.018 * Math.sin(t * 0.03 + 0.5);
    }
  };
}

// ---- 3) Yavaş dönen halka habitat istasyonu: az -38, el 24, r 12000 ----
function buildRingHabitat() {
  const root = makeRoot('orbitalRingHabitat', place(12000, -38, 24));
  const spin = new THREE.Group();
  spin.name = 'habitatSpin';
  root.add(spin);
  const b = new Batch();
  const warm = [], cool = [], bolts = [], markers = [];
  const R = 650, tube = 52;

  // Ana halka: üç katmanlı zırh kuşağı + koyu kafes arka halka.
  b.torus(R, tube, MAT.ceramic, [0, 0, 0], [0, 0, 0], 14, 96);
  b.torus(R, tube + 4, MAT.ceramicDim, [0, 0, 8], [0, 0, 0], 12, 96);
  b.torus(R, tube * 0.86, MAT.trussDark, [0, 0, -40], [0, 0, 0], 10, 96);
  // Siyan neon şeritleri halkanın ön yüzünde.
  b.torus(R, 5.5, MAT.neon, [0, 0, tube * 0.62 + 6], [0, 0, 0], 8, 120);
  b.torus(R - tube * 0.55, 3.0, MAT.neonSoft, [0, 0, tube * 0.62 + 4], [0, 0, 0], 6, 120);

  // 6 kafes kol: merkez göbekten halkaya.
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU;
    addTruss(b, MAT.truss,
      [Math.cos(a) * 120, Math.sin(a) * 120, 0],
      [Math.cos(a) * (R - tube + 6), Math.sin(a) * (R - tube + 6), 0],
      15, 52, 2.0, 0.95, MAT.trussDark);
    // Kol üzerinde sıcak servis kapsülü.
    b.box(44, 30, 34, MAT.ceramicWarm, [Math.cos(a) * 380, Math.sin(a) * 380, 24], [0, 0, a], 4);
    warm.push({ p: [Math.cos(a) * 380, Math.sin(a) * 380, 41.6], r: [0, 0, 0], s: [16, 8, 1] });
  }

  // Merkez göbek: silindirik zırh gövde + komuta bloğu + dört güneş kanadı.
  b.cyl(115, 115, 130, MAT.ceramic, [0, 0, 0], [Math.PI / 2, 0, 0], 32);
  b.torus(118, 7, MAT.hullDark, [0, 0, 68], [0, 0, 0], 8, 40);
  b.torus(118, 7, MAT.hullDark, [0, 0, -68], [0, 0, 0], 8, 40);
  b.box(210, 210, 160, MAT.ceramicDim, [0, 0, 0], [0, 0, 0], 10);
  b.box(230, 8, 8, MAT.neon, [0, 100, 84]);
  b.box(230, 8, 8, MAT.neon, [0, -100, 84]);
  b.box(120, 6, 6, MAT.amber, [0, 0, 84]);
  for (const sy of [-1, 1]) {
    b.box(190, 70, 5, MAT.solar, [0, sy * 205, 0]);
    b.box(190, 3, 8, MAT.steel, [0, sy * 205, 3]);
    b.box(190, 3, 8, MAT.steel, [0, sy * 205, -3]);
    b.beam([0, sy * 150, 0], [0, sy * 170, 0], 6, MAT.steel);
  }

  // Halka dış yüzünde pencere dizileri: 96 açı × 3 radyal sıra.
  for (let i = 0; i < 96; i++) {
    const a = i / 96 * TAU;
    for (let r = -1; r <= 1; r++) {
      const rad = R + r * 20;
      const e = {
        p: [Math.cos(a) * rad, Math.sin(a) * rad, tube * 0.62 + 8.5],
        r: [0, 0, 0],
        s: [9, 5.5, 1]
      };
      if ((i + r + 3) % 3 === 0) warm.push(e); else cool.push(e);
    }
  }

  // Dört dış yanaşma kolu + amber uyarı fenerleri.
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * TAU + Math.PI / 4;
    const r0 = R + tube + 4, r1 = R + tube + 78;
    b.beam([Math.cos(a) * r0, Math.sin(a) * r0, 0], [Math.cos(a) * r1, Math.sin(a) * r1, 0], 9, MAT.steel);
    b.box(38, 26, 30, MAT.ceramic, [Math.cos(a) * r1, Math.sin(a) * r1, 0], [0, 0, a], 4);
    markers.push({ p: [Math.cos(a) * (r1 + 22), Math.sin(a) * (r1 + 22), 0], r: [0, 0, a], s: [10, 10, 10] });
  }

  // Cıvata dizisi: halka çevresinde 48 nokta.
  for (let i = 0; i < 48; i++) {
    const a = i / 48 * TAU;
    bolts.push({ p: [Math.cos(a) * (R + tube + 1), Math.sin(a) * (R + tube + 1), 10], r: [Math.PI / 2, 0, 0], s: [1.2, 1.2, 1.2] });
  }

  buildBatch(b, spin);
  addWindows(spin, warm, cool);
  addBolts(spin, bolts);
  addMarkerLights(spin, markers);

  return {
    root,
    update(t) {
      spin.rotation.z = t * 0.045;
    }
  };
}

// ---- 4) Yörünge asansörü + karşı ağırlık istasyonu + tether + kabinler: az 62, el 18, r 9000 ----
function buildElevator() {
  const p = place(9000, 62, 18);
  const root = makeRoot('orbitalElevator', p, true);
  const b = new Batch();
  const warm = [], cool = [], bolts = [], markers = [];
  const topY = 6200;

  // Kaide platformu (dünya yatayı).
  b.box(520, 46, 520, MAT.ceramicDim, [0, 0, 0], [0, 0, 0], 10);
  b.box(560, 12, 560, MAT.hullDark, [0, -24, 0]);
  b.box(430, 7, 430, MAT.deck, [0, 25, 0]);
  b.box(470, 3, 3, MAT.neon, [0, 24, 262]);
  b.box(470, 3, 3, MAT.neon, [0, 24, -262]);
  b.box(3, 3, 470, MAT.neon, [262, 24, 0]);
  b.box(3, 3, 470, MAT.neon, [-262, 24, 0]);
  // Kaide altı açık kafes ayakları.
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addTruss(b, MAT.truss, [sx * 230, -280, sz * 230], [sx * 230, 20, sz * 230], 10, 42, 1.5, 0.8, MAT.trussDark);
    b.box(60, 40, 60, MAT.ceramic, [sx * 230, -300, sz * 230], [0, 0, 0], 5);
  }
  // Kaide panjurları ve amber şeritler.
  mergeLouver(b, MAT.hullDark, MAT.steel, 70, 34, 12, 8, [-180, 8, 262], [0, 0, 0], 0.5);
  mergeLouver(b, MAT.hullDark, MAT.steel, 70, 34, 12, 8, [180, 8, 262], [0, 0, 0], 0.5);
  b.box(120, 6, 4, MAT.amber, [-110, 22, 263]);
  b.box(120, 6, 4, MAT.vermilion, [110, 22, 263]);
  // Kaide pencereleri.
  for (let k = 0; k < 9; k++) {
    const e = { p: [-160 + k * 40, 10, 263.2], r: [0, 0, 0], s: [22, 10, 1] };
    if (k % 3 === 0) warm.push(e); else cool.push(e);
  }

  // Tether: dikey çelik kablo (derin uzaya uzanır) + kılavuz halkaları.
  b.cyl(5.5, 5.5, topY, MAT.steel, [0, topY / 2, 0], [0, 0, 0], 12);
  b.cyl(2.4, 2.4, topY + 1800, MAT.hullDark, [0, topY / 2 + 900, 0], [0, 0, 0], 8);
  const guide = [];
  for (let i = 1; i < 44; i++) {
    guide.push({ p: [0, i * 145, 0], r: [Math.PI / 2, 0, 0], s: 1 });
  }
  root.add(instanced(torus(13, 1.5, 6, 16), MAT.neonDim, guide));

  // Karşı ağırlık istasyonu.
  const cy = topY + 240;
  b.box(840, 420, 660, MAT.ceramic, [0, cy, 0], [0, 0, 0], 14);
  b.box(880, 56, 700, MAT.hullDark, [0, cy - 186, 0]);
  b.box(880, 56, 700, MAT.hullDark, [0, cy + 186, 0]);
  b.box(700, 8, 8, MAT.neon, [0, cy + 110, 336]);
  b.box(700, 8, 8, MAT.neon, [0, cy - 110, 336]);
  b.box(180, 10, 10, MAT.amber, [0, cy, 336]);
  addTruss(b, MAT.truss, [-420, cy - 150, 330], [420, cy - 150, 330], 14, 60, 2.0, 1.0, MAT.trussDark);
  addTruss(b, MAT.truss, [-420, cy + 150, 330], [420, cy + 150, 330], 14, 60, 2.0, 1.0, MAT.trussDark);
  for (const sx of [-1, 1]) {
    b.box(120, 260, 5, MAT.solar, [sx * 520, cy, 0], [0, 0, 0]);
    b.beam([sx * 420, cy, 0], [sx * 470, cy, 0], 12, MAT.steel);
  }
  for (let r = 0; r < 3; r++) {
    for (let k = 0; k < 16; k++) {
      const e = { p: [-260 + k * 34, cy - 90 + r * 90, 331.2], r: [0, 0, 0], s: [22, 12, 1] };
      if ((k + r) % 4 === 0) warm.push(e); else cool.push(e);
    }
  }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    markers.push({ p: [sx * 430, cy + sy * 210, 330], r: [0, 0, 0], s: [18, 18, 18] });
  }

  buildBatch(b, root);
  addWindows(root, warm, cool);
  addBolts(root, bolts);
  addMarkerLights(root, markers);

  // 5 asansör kabini tether üzerinde yukarı/aşağı kayar.
  const cars = [];
  for (let i = 0; i < 5; i++) {
    const car = new THREE.Group();
    car.name = 'climber' + i;
    const cb = new Batch();
    cb.box(66, 60, 66, MAT.ceramic, [0, 0, 0], [0, 0, 0], 5);
    cb.box(72, 8, 72, MAT.amber, [0, 22, 0]);
    cb.box(42, 3.5, 3.5, MAT.neon, [0, 12, 34]);
    cb.box(42, 3.5, 3.5, MAT.neon, [0, -12, 34]);
    cb.box(14, 12, 22, MAT.trussDark, [-40, 0, 0]);
    cb.box(14, 12, 22, MAT.trussDark, [40, 0, 0]);
    buildBatch(cb, car);
    const cw = [], cc = [];
    cw.push({ p: [-15, 2, 34.4], r: [0, 0, 0], s: [12, 8, 1] });
    cc.push({ p: [15, 2, 34.4], r: [0, 0, 0], s: [12, 8, 1] });
    addWindows(car, cw, cc);
    root.add(car);
    cars.push(car);
  }

  return {
    root,
    update(t) {
      for (let i = 0; i < cars.length; i++) {
        const speed = i % 2 === 0 ? 0.012 : -0.009;
        const phase = i * 0.213;
        const u = ((t * speed + phase) % 1 + 1) % 1;
        cars[i].position.set(0, 160 + u * (topY - 320), 0);
      }
    }
  };
}

// ---- 5) Açık kafes kuru havuz ana gemisi + karnında firkateyn: az -110, el 20, r 13000 ----
function buildDrydock() {
  const root = makeRoot('orbitalDrydock', place(13000, -110, 20));
  const b = new Batch();
  const warm = [], cool = [], bolts = [], markers = [];
  const L = 2200;

  // Ana omurga rayları (üst, alt ve yan) açık kafes.
  addTruss(b, MAT.truss, [-L / 2, 190, 0], [L / 2, 190, 0], 26, 62, 2.6, 1.25, MAT.trussDark);
  addTruss(b, MAT.trussDark, [-L / 2, -230, 0], [L / 2, -230, 0], 20, 62, 2.2, 1.0, MAT.truss);
  addTruss(b, MAT.truss, [-L / 2, 0, 260], [L / 2, 0, 260], 16, 62, 2.0, 1.0, MAT.trussDark);
  addTruss(b, MAT.truss, [-L / 2, 0, -260], [L / 2, 0, -260], 16, 62, 2.0, 1.0, MAT.trussDark);

  // 7 kıskaç çerçevesi: dikey ayaklar + üst bağ + gövdeye inen kollar.
  for (let i = 0; i < 7; i++) {
    const x = -L / 2 + 120 + i * ((L - 240) / 6);
    addTruss(b, MAT.truss, [x, -420, 260], [x, 190, 260], 12, 56, 1.8, 0.9, MAT.trussDark);
    addTruss(b, MAT.truss, [x, -420, -260], [x, 190, -260], 12, 56, 1.8, 0.9, MAT.trussDark);
    addTruss(b, MAT.trussDark, [x, 190, -260], [x, 190, 260], 12, 56, 1.8, 0.9, MAT.truss);
    b.beam([x, -420, 260], [x, -330, 96], 3.2, MAT.steel);
    b.beam([x, -420, -260], [x, -330, -96], 3.2, MAT.steel);
    b.box(20, 6, 520, MAT.amberDim, [x, 204, 0]);
    b.box(4, 4, 430, MAT.neonSoft, [x, 236, 0]);
    b.box(34, 26, 34, MAT.ceramic, [x, 200, 0], [0, 0, 0], 4);
    markers.push({ p: [x, 268, 0], r: [0, 0, 0], s: [14, 14, 14] });
  }

  // Servis köprüleri ve boru hatları.
  addPipe(b, MAT.steel, [-L / 2 + 80, 120, 262], [L / 2 - 80, 120, 262], 3.4, 95, MAT.hullDark);
  addPipe(b, MAT.hullDark, [-L / 2 + 80, -140, -262], [L / 2 - 80, -140, -262], 3.0, 95, MAT.steel);
  addPipe(b, MAT.hullDark, [-L / 2 + 80, 60, -262], [L / 2 - 80, 60, -262], 2.4, 110, MAT.steel);

  // Üst omurgada 5 bakım modülü (pahlı zırh + pencere dizileri).
  for (let m = 0; m < 5; m++) {
    const x = -800 + m * 400;
    b.box(250, 96, 150, MAT.ceramicDim, [x, 246, 0], [0, 0, 0], 9);
    b.box(270, 8, 8, MAT.neonSoft, [x, 300, 76]);
    b.box(130, 6, 6, m % 2 ? MAT.amber : MAT.vermilion, [x, 288, 76]);
    mergeLouver(b, MAT.hullDark, MAT.steel, 84, 36, 12, 8, [x - 70, 246, 76], [0, 0, 0], 0.5);
    mergeLouver(b, MAT.hullDark, MAT.steel, 84, 36, 12, 8, [x + 70, 246, 76], [0, 0, 0], 0.5);
    for (let k = 0; k < 9; k++) {
      const e = { p: [x - 80 + k * 20, 268, 75.6], r: [0, 0, 0], s: [10, 8, 1] };
      if ((k + m) % 3 === 0) warm.push(e); else cool.push(e);
    }
  }

  // Karnındaki firkateyn: uzun zırhlı gövde, pruva, köprü, kuyruk kanatları, motorlar.
  const fy = -330;
  b.box(900, 120, 150, MAT.hull, [0, fy, 0], [0, 0, 0], 12);
  b.box(250, 74, 112, MAT.hull, [565, fy, 0], [0, 0, 0], 9);
  b.box(130, 42, 74, MAT.hullDark, [710, fy, 0], [0, 0, 0], 7);
  b.box(150, 62, 72, MAT.ceramic, [190, fy + 86, 0], [0, 0, 0], 7);
  b.box(120, 8, 8, MAT.neon, [190, fy + 108, 38]);
  b.box(60, 5, 5, MAT.amber, [190, fy + 96, 38]);
  for (const sz of [-1, 1]) {
    b.box(170, 14, 84, MAT.vermilion, [-320, fy + 34, sz * 112], [sz * 0.36, 0, 0]);
    b.box(80, 30, 10, MAT.yellow, [-340, fy + 70, sz * 118], [sz * 0.3, 0, 0]);
  }
  b.box(160, 96, 12, MAT.vermilion, [-320, fy + 30, 0], [0, 0, 0]);
  // Gövde pencere sıraları.
  for (let i = 0; i < 26; i++) {
    const x = -380 + i * 30;
    for (const sz of [-1, 1]) {
      const e = { p: [x, fy + 12, sz * 76.2], r: [0, sz > 0 ? 0 : Math.PI, 0], s: [12, 5, 1] };
      if (i % 3 === 0) warm.push(e); else cool.push(e);
    }
  }
  b.box(820, 4.5, 4.5, MAT.neon, [0, fy + 42, 76]);
  b.box(820, 4.5, 4.5, MAT.neon, [0, fy + 42, -76]);
  // Üç motor lülesi + sıcak egzoz noktaları.
  for (const k of [-1, 0, 1]) {
    b.cyl(30, 40, 66, MAT.hullDark, [-505, fy + k * 36, k * 44], [0, 0, Math.PI / 2], 18);
    b.torus(34, 5, MAT.steel, [-505, fy + k * 36, k * 44], [0, Math.PI / 2, 0], 8, 20);
    markers.push({ p: [-540, fy + k * 36, k * 44], r: [0, 0, Math.PI / 2], s: [16, 16, 16] });
  }
  // Ana gemi omurga cıvataları.
  for (let i = 0; i < 22; i++) {
    bolts.push({ p: [-L / 2 + 100 + i * 95, 216, 28], r: [Math.PI / 2, 0, 0], s: [2.2, 2.2, 2.2] });
  }

  buildBatch(b, root);
  addWindows(root, warm, cool);
  addBolts(root, bolts);
  addMarkerLights(root, markers);

  return {
    root,
    update(t) {
      root.rotation.z = 0.006 * Math.sin(t * 0.055);
    }
  };
}

// ---- 6) Eğik dev halka yıldız kapısı: az 205, el 22, r 12500 ----
function buildStargate() {
  const root = makeRoot('orbitalStargate', place(12500, 205, 22));
  const tilt = new THREE.Group();
  tilt.name = 'stargateTilt';
  tilt.rotation.set(0.62, 0.18, 0.34);
  root.add(tilt);
  const spin = new THREE.Group();
  spin.name = 'stargateSpin';
  tilt.add(spin);
  const b = new Batch();
  const warm = [], cool = [], bolts = [], markers = [];
  const R = 900;

  // Ana halka: üç katman zırh + arka kafes + dış kuşak.
  b.torus(R, 62, MAT.ceramic, [0, 0, 0], [0, 0, 0], 14, 120);
  b.torus(R, 78, MAT.trussDark, [0, 0, -28], [0, 0, 0], 12, 120);
  b.torus(R + 74, 16, MAT.hullDark, [0, 0, 0], [0, 0, 0], 8, 120);
  // Siyan enerji kılavuz halkası (iki katman).
  b.torus(R - 70, 9, MAT.neon, [0, 0, 14], [0, 0, 0], 8, 150);
  b.torus(R - 96, 4.2, MAT.neonSoft, [0, 0, 30], [0, 0, 0], 6, 150);
  b.torus(R + 18, 4.0, MAT.neonSoft, [0, 0, 62], [0, 0, 0], 6, 130);

  // İç kafes halkası + 18 radyal kiriş.
  b.torus(R - 150, 9, MAT.truss, [0, 0, 0], [0, 0, 0], 8, 96);
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * TAU;
    b.beam([Math.cos(a) * (R - 150), Math.sin(a) * (R - 150), 0],
           [Math.cos(a) * (R - 30), Math.sin(a) * (R - 30), 0], 6.5, MAT.truss);
  }

  // 14 sıcak tonlu düğüm kapsülü (kehribar / vermilion / sarı / sıcak seramik).
  const podMats = [MAT.amber, MAT.vermilion, MAT.yellow, MAT.ceramicWarm];
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * TAU + 0.11;
    const px = Math.cos(a) * (R + 46), py = Math.sin(a) * (R + 46);
    b.box(150, 118, 170, podMats[i % 4], [px, py, 0], [0, 0, a], 8);
    b.box(96, 34, 64, MAT.hullDark, [px * 1.03, py * 1.03, 0], [0, 0, a]);
    b.box(80, 8, 8, MAT.neonSoft, [px, py + 30, 88], [0, 0, a]);
    (i % 2 === 0 ? warm : cool).push({ p: [px, py, 86.5], r: [0, 0, 0], s: [62, 30, 1] });
    markers.push({ p: [Math.cos(a) * (R + 140), Math.sin(a) * (R + 140), 0], r: [0, 0, a], s: [16, 16, 16] });
  }
  // Halka çevresinde 56 cıvata.
  for (let i = 0; i < 56; i++) {
    const a = i / 56 * TAU;
    bolts.push({ p: [Math.cos(a) * (R + 88), Math.sin(a) * (R + 88), 6], r: [Math.PI / 2, 0, 0], s: [2.0, 2.0, 2.0] });
  }

  buildBatch(b, spin);
  addWindows(spin, warm, cool);
  addBolts(spin, bolts);
  addMarkerLights(spin, markers);

  return {
    root,
    update(t) {
      spin.rotation.z = t * 0.06;
    }
  };
}

// ---- 7) Güneş yelkenli sonda: az 100, el 38, r 7500 ----
function buildSail() {
  const p = place(7500, 100, 38);
  const root = makeRoot('orbitalSolarSail', p);
  const drift = new THREE.Group();
  drift.name = 'sailDrift';
  root.add(drift);
  const b = new Batch();
  const warm = [], cool = [], markers = [];
  const S = 170, curl = 34;

  // Dört kavisli yelken çeyreği (hafif çanak kavis).
  for (const qx of [-1, 1]) for (const qy of [-1, 1]) {
    const g = curvedPanel(S, S, 10, curl);
    g.applyMatrix4(mat4([qx * (S / 2 + 5), qy * (S / 2 + 5), 0], [0, 0, 0], 1));
    b.add(g, SAIL_MAT);
  }
  // Çapraz bomlar ve siyan kenar şeritleri.
  for (const s of [-1, 1]) {
    b.rod([0, 0, 5], [s * (S + 32), 0, 5], 3.2, MAT.trussDark, 10);
    b.rod([0, 0, 5], [0, s * (S + 32), 5], 3.2, MAT.trussDark, 10);
    b.box(S * 2 + 14, 3.2, 3.2, MAT.neonSoft, [0, s * (S + 6), 9]);
    b.box(3.2, S * 2 + 14, 3.2, MAT.neonSoft, [s * (S + 6), 0, 9]);
  }
  // Merkez gövde, lüle ve küçük çanak.
  b.box(72, 46, 62, MAT.ceramic, [0, 0, -42], [0, 0, 0], 6);
  b.box(78, 8, 8, MAT.amber, [0, 0, -72]);
  b.box(40, 4, 4, MAT.neon, [0, 14, -11]);
  b.cone(42, 32, MAT.white, [0, 0, -96], [Math.PI / 2, 0, 0], 20);
  warm.push({ p: [-18, 0, -10.6], r: [0, Math.PI, 0], s: [14, 8, 1] });
  cool.push({ p: [18, 0, -10.6], r: [0, Math.PI, 0], s: [14, 8, 1] });
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    markers.push({ p: [sx * (S + 32), sy * (S + 32), 6], r: [0, 0, 0], s: [9, 9, 9] });
  }

  buildBatch(b, drift);
  addWindows(drift, warm, cool);
  addMarkerLights(drift, markers);

  return {
    root,
    update(t) {
      drift.rotation.z = 0.05 * Math.sin(t * 0.05);
      drift.rotation.x = 0.06 * Math.sin(t * 0.04 + 0.7);
      root.position.y = p.y + 32 * Math.sin(t * 0.02);
    }
  };
}

// ---- 8) Astronomik uydu oluşumu: az -10, el 42, r 9000 ----
function buildSatellites() {
  const root = makeRoot('orbitalSatellites', place(9000, -10, 42));
  const sats = [], base = [];
  for (let i = 0; i < 10; i++) {
    const gx = (hash1(i + 1) - 0.5) * 920;
    const gy = (hash1(i + 11) - 0.5) * 380;
    const gz = (hash1(i + 21) - 0.5) * 430;
    const sat = new THREE.Group();
    sat.name = 'satellite' + i;
    const b = new Batch();
    const warm = [], cool = [];
    b.box(64, 44, 86, MAT.ceramic, [0, 0, 0], [0, 0, 0], 5);
    b.box(22, 22, 22, MAT.hullDark, [0, 34, 0], [0, 0, 0], 3);
    b.cone(26, 34, MAT.white, [0, 52, 0], [0, 0, 0], 16);
    // İki güneş kanadı + kaburgalar.
    for (const sx of [-1, 1]) {
      const wing = plane(110, 58);
      wing.applyMatrix4(mat4([sx * 86, 0, 0], [0, 0, 0], 1));
      b.add(wing, MAT.solar);
      b.box(112, 2.4, 3.4, MAT.steel, [sx * 86, 0, 3]);
      b.box(112, 2.4, 3.4, MAT.steel, [sx * 86, 0, -3]);
      b.beam([sx * 34, 0, 0], [sx * 40, 0, 0], 6, MAT.steel);
    }
    b.box(40, 3.2, 3.2, MAT.neon, [0, 8, 44]);
    b.box(66, 6, 6, MAT.amber, [0, -18, 43]);
    warm.push({ p: [-14, 4, 44.3], r: [0, 0, 0], s: [10, 8, 1] });
    cool.push({ p: [14, 4, 44.3], r: [0, 0, 0], s: [10, 8, 1] });
    buildBatch(b, sat);
    addWindows(sat, warm, cool);
    sat.position.set(gx, gy, gz);
    sat.rotation.set(hash1(i + 31) * 0.8, hash1(i + 41) * TAU, hash1(i + 51) * 0.6);
    root.add(sat);
    sats.push(sat);
    base.push([gx, gy, gz]);
  }
  return {
    root,
    update(t) {
      for (let i = 0; i < sats.length; i++) {
        const b0 = base[i];
        sats[i].position.set(
          b0[0] + 14 * Math.sin(t * 0.05 + i),
          b0[1] + 10 * Math.cos(t * 0.045 + i * 1.7),
          b0[2] + 9 * Math.sin(t * 0.06 + i * 2.3));
        sats[i].rotation.z = hash1(i + 61) * 0.5 + 0.05 * Math.sin(t * 0.08 + i);
      }
    }
  };
}

// ---- 9) Seyir feneri kapıları (3 adet) ----
function buildBeaconGate(az, el, r, idx) {
  const root = makeRoot('beaconGate' + idx, place(r, az, el));
  const spin = new THREE.Group();
  root.add(spin);
  const b = new Batch();
  const warm = [], cool = [], markers = [];
  const R = 60;
  b.torus(R, 8, MAT.trussDark, [0, 0, 0], [0, 0, 0], 10, 48);
  b.torus(R + 8, 3.6, MAT.neon, [0, 0, 4], [0, 0, 0], 8, 60);
  b.torus(R - 10, 2.2, MAT.neonSoft, [0, 0, -3], [0, 0, 0], 6, 50);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU;
    b.box(20, 16, 24, i % 2 ? MAT.amber : MAT.vermilion,
      [Math.cos(a) * (R + 18), Math.sin(a) * (R + 18), 0], [0, 0, a], 3);
  }
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * TAU;
    addTruss(b, MAT.truss,
      [Math.cos(a) * (R + 4), Math.sin(a) * (R + 4), 0],
      [Math.cos(a) * (R + 70), Math.sin(a) * (R + 70), -60],
      5, 30, 1.0, 0.5, MAT.trussDark);
  }
  for (const sx of [-1, 1]) b.box(46, 30, 3, MAT.solar, [sx * 96, 0, -40]);
  warm.push({ p: [0, 0, 4.5], r: [0, 0, 0], s: [18, 8, 1] });
  cool.push({ p: [-18, 0, 4.5], r: [0, 0, 0], s: [12, 6, 1] });
  markers.push({ p: [0, 0, -72], r: [0, 0, 0], s: [10, 10, 10] });
  buildBatch(b, spin);
  addWindows(spin, warm, cool);
  addMarkerLights(spin, markers);
  return {
    root,
    update(t) {
      spin.rotation.z = t * 0.12 + idx * 1.7;
      spin.scale.setScalar(1 + 0.045 * Math.sin(t * 0.7 + idx * 2.1));
    }
  };
}

// ---- Birleştirme ----
export function kurOrbital(sahne) {
  const group = new THREE.Group();
  group.name = 'orbitalMegastructures';
  sahne.add(group);
  const updaters = [];
  const add = (o) => {
    const root = o && o.root ? o.root : o;
    group.add(root);
    if (o && o.update) updaters.push(o.update);
    return o;
  };
  add(buildStation());
  add(buildTelescope());
  add(buildRingHabitat());
  add(buildElevator());
  add(buildDrydock());
  add(buildStargate());
  add(buildSail());
  add(buildSatellites());
  add(buildBeaconGate(45, 15, 8000, 0));
  add(buildBeaconGate(140, 18, 8500, 1));
  add(buildBeaconGate(-110, 16, 8500, 2));
  return {
    group,
    update(t) {
      for (let i = 0; i < updaters.length; i++) updaters[i](t);
    }
  };
}
