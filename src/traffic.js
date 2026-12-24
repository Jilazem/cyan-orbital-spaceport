// Trafik ve canlı hareket: yörünge gemi hatları, maglev trenleri, zemin servis araçları, yaya akışı.
import * as THREE from 'three';
import { Batch, bevel, box, cyl, sphere, cone, plane, instanced, mat4 } from './geo.js';
import { MAT } from './materials.js';
import { mulberry32 } from './anim.js';

const TAU = Math.PI * 2;

function shipMesh(scale = 1, bodyMat = MAT.hull, accent = MAT.vermilion) {
  const g = new THREE.Group();
  const b = new Batch();
  b.box(44, 7.2, 9.4, bodyMat, [0, 0, 0], [0, 0, 0], 2.4);
  b.box(14, 5.0, 7.2, bodyMat, [-24, 0.2, 0], [0, 0, 0], 2.0);
  b.cone(3.8, 12, bodyMat, [-34, 0.2, 0], [0, 0, Math.PI / 2], 16);
  // Kanat / fin ve sıcak pencere dizisi.
  b.box(14, 7.6, 1.2, accent, [12, 4.4, 0], [0, 0, 0], 0.5);
  for (const sz of [-1, 1]) {
    b.box(20, 1.2, 5.4, MAT.ceramicDim, [4, -2.4, sz * 6.0], [sz * 0.25, 0, 0], 0.6);
    b.box(46, 0.6, 0.6, MAT.neon, [0, 1.6, sz * 4.8]);
  }
  for (let k = 0; k < 9; k++) {
    const x = -14 + k * 4.2;
    b.box(2.2, 1.4, 0.4, (k % 3 === 0) ? MAT.warmGlow : MAT.windowCool, [x, 0.8, 4.75], [0, 0, 0]);
    b.box(2.2, 1.4, 0.4, (k % 4 === 0) ? MAT.warmGlow : MAT.windowCool, [x, 0.8, -4.75], [0, 0, 0]);
  }
  for (const sz of [-1, 1]) {
    b.cyl(2.0, 2.6, 4.4, MAT.hullDark, [23, -1.4, sz * 2.4], [0, 0, Math.PI / 2], 12);
    b.geo(sphere(1.3, 10), MAT.amber, [25.4, -1.4, sz * 2.4]);
  }
  b.build(g, { shadow: false, receive: false, cast: false });
  g.scale.setScalar(scale);
  return g;
}

// Yörünge gemi hatları: [azimuth0, radius, yükseklik, hız, ölçek, gövde, vurgu, eğim]
function orbitalLanes() {
  const lanes = [];
  const specs = [
    [0.3, 1500, 520, 0.045, 1.5, MAT.hull, MAT.vermilion],
    [1.2, 2100, 760, -0.030, 1.8, MAT.ceramicDim, MAT.amber],
    [2.1, 1250, 380, 0.060, 1.3, MAT.hull, MAT.amber],
    [2.9, 2600, 900, -0.022, 2.0, MAT.hull, MAT.vermilion],
    [3.6, 1750, 620, 0.036, 1.6, MAT.ceramicDim, MAT.vermilion],
    [4.4, 2300, 480, -0.028, 1.7, MAT.hull, MAT.amber],
    [5.2, 1400, 840, 0.050, 1.4, MAT.hull, MAT.vermilion],
    [5.9, 2900, 1100, 0.020, 2.2, MAT.ceramicDim, MAT.amber],
    [1.9, 3200, 1300, 0.018, 2.4, MAT.hull, MAT.neonSoft],
    [4.9, 950, 240, -0.070, 1.1, MAT.hull, MAT.vermilion]
  ];
  for (let i = 0; i < specs.length; i++) {
    const s = specs[i];
    lanes.push({ a0: s[0], r: s[1], y: s[2], w: s[3], ship: shipMesh(s[4], s[5], s[6]) });
  }
  return lanes;
}

// Maglev treni: 6 vagonluk grup (kılavuz yolu z = -340, ray y = 25.4).
function maglevTrain(dir, colorA, colorB) {
  const g = new THREE.Group();
  const b = new Batch();
  for (let i = 0; i < 6; i++) {
    const x = i * 24;
    const m = i === 0 ? colorA : colorB;
    b.box(22, 3.6, 6.8, m, [x, 1.8, 0], [0, 0, 0], 1.6);
    b.box(20, 0.6, 0.9, MAT.neon, [x, 3.2, 3.5]);
    b.box(20, 0.6, 0.9, MAT.neon, [x, 3.2, -3.5]);
    b.box(3.4, 3.6, 6.8, MAT.hullDark, [x + 11.8, 1.8, 0], [0, 0, 0], 1.2);
    for (let k = 0; k < 5; k++) {
      const wx = x - 8 + k * 4;
      b.box(2.6, 1.6, 0.4, (k % 2 === 0) ? MAT.warmGlow : MAT.windowCool, [wx, 1.9, 3.45]);
      b.box(2.6, 1.6, 0.4, (k % 2 === 0) ? MAT.warmGlow : MAT.windowCool, [wx, 1.9, -3.45]);
    }
    if (i === 0) {
      b.cone(3.4, 8, colorA, [-10, 1.8, 0], [0, 0, Math.PI / 2], 16);
      b.box(2.2, 2.4, 5.6, MAT.windowCool, [-7, 2.6, 0]);
    }
    b.box(4.2, 0.8, 5.0, MAT.hullDark, [x, 0.5, 0], [0, 0, 0], 0.6);
  }
  b.build(g, { shadow: true, receive: true, cast: true });
  if (dir < 0) g.rotation.y = Math.PI;
  return g;
}

// Servis aracı: küçük pahlı gövde + kabin + tekerlekler + kehribar/vermilion vurgu.
function serviceVehicle(color, scale = 1) {
  const g = new THREE.Group();
  const b = new Batch();
  b.box(8.4, 2.4, 4.2, color, [0, 1.4, 0], [0, 0, 0], 0.8);
  b.box(3.2, 2.0, 3.8, MAT.ceramic, [-1.4, 2.9, 0], [0, 0, 0], 0.7);
  b.box(2.4, 1.4, 0.3, MAT.windowCool, [-1.4, 3.0, 1.95], [0, 0, 0]);
  b.box(2.4, 1.4, 0.3, MAT.windowCool, [-1.4, 3.0, -1.95], [0, Math.PI, 0]);
  b.box(6.0, 0.5, 0.5, MAT.neon, [0, 2.7, 2.15]);
  b.box(6.0, 0.5, 0.5, MAT.neon, [0, 2.7, -2.15]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.cyl(0.95, 0.95, 0.7, MAT.hullDark, [sx * 2.8, 0.95, sz * 1.9], [Math.PI / 2, 0, 0], 10);
  }
  b.build(g, { shadow: true, receive: true, cast: true });
  g.scale.setScalar(scale);
  return g;
}

export function kurTrafik(sahne) {
  const group = new THREE.Group();
  group.name = 'traffic';
  sahne.add(group);

  // ---- Yörünge gemi hatları ----
  const lanes = orbitalLanes();
  for (let i = 0; i < lanes.length; i++) group.add(lanes[i].ship);

  // ---- Maglev trenleri (iki yön) ----
  const trainA = maglevTrain(1, MAT.ceramicWarm, MAT.ceramic);
  const trainB = maglevTrain(-1, MAT.vermilion, MAT.ceramicDim);
  const gy = 25.6, gz = -340;
  group.add(trainA, trainB);

  // ---- Zemin servis araçları (ring ve apron döngüleri) ----
  const vehSpecs = [
    { kind: 'ring', r: 82, speed: 0.11, phase: 0.4, col: MAT.amber, sc: 1.0 },
    { kind: 'ring', r: 92, speed: -0.08, phase: 2.2, col: MAT.vermilion, sc: 1.1 },
    { kind: 'ring', r: 78, speed: 0.14, phase: 4.0, col: MAT.ceramicWarm, sc: 0.95 },
    { kind: 'ring', r: 88, speed: -0.10, phase: 1.1, col: MAT.yellow, sc: 1.05 },
    { kind: 'ring', r: 70, speed: 0.09, phase: 5.3, col: MAT.amber, sc: 1.0 },
    { kind: 'south', speed: 0.07, phase: 0.0, col: MAT.vermilion, sc: 1.2 },
    { kind: 'south', speed: -0.06, phase: 1.7, col: MAT.amber, sc: 1.1 },
    { kind: 'apron', speed: 0.05, phase: 0.6, col: MAT.yellow, sc: 1.0 },
    { kind: 'apron', speed: -0.045, phase: 3.0, col: MAT.amber, sc: 1.15 }
  ];
  const vehicles = [];
  for (let i = 0; i < vehSpecs.length; i++) {
    const v = serviceVehicle(vehSpecs[i].col, vehSpecs[i].sc);
    group.add(v);
    vehicles.push({ g: v, spec: vehSpecs[i] });
  }

  // ---- Yaya akışı (instanced gövde + baş, 48 kişi) ----
  const rnd = mulberry32(2026);
  const ped = [];
  for (let i = 0; i < 48; i++) {
    const mode = i % 4; // 0 plaza çemberi, 1 konsorsiyum, 2 gök köprüsü, 3 pedler
    let p;
    if (mode === 0) {
      p = { mode, r: 14 + rnd() * 46, w: (0.05 + rnd() * 0.07) * (rnd() > 0.5 ? 1 : -1), ph: rnd() * TAU, y: 0.1 };
    } else if (mode === 1) {
      p = { mode, x0: 146 + rnd() * 86, z0: -66 + rnd() * 132, dx: (rnd() - 0.5) * 8, dz: (rnd() - 0.5) * 10, w: 0.045 + rnd() * 0.05, ph: rnd() * TAU, y: 1.45 };
    } else if (mode === 2) {
      const br = [[0, -238, 0, -310], [278, -60, 350, -60], [-278, 50, -350, 50], [0, 238, 0, 360], [-218, 196, -286, 238]][i % 5];
      p = { mode, x0: br[0], z0: br[1], x1: br[2], z1: br[3], u0: rnd(), w: 0.05 + rnd() * 0.05, y: 3.0, side: (rnd() - 0.5) * 8 };
    } else {
      p = { mode, cx: [-110, 110, -30, 30][(i >> 2) % 4], cz: [216, 216, 150, 150][(i >> 2) % 4], rx: 18 + rnd() * 8, rz: 7 + rnd() * 4, w: 0.07 + rnd() * 0.06, ph: rnd() * TAU, y: 0.9 };
    }
    ped.push(p);
  }
  // Konsorsiyum yolcu şeritleri (orta hatlarda yoğun yaya akışı).
  for (let i = 0; i < 18; i++) {
    ped.push({ mode: 1, x0: 148 + rnd() * 84, z0: (i % 2 === 0 ? 1 : -1) * (7 + rnd() * 10), dx: (rnd() - 0.5) * 6, dz: (rnd() - 0.5) * 6, w: 0.05 + rnd() * 0.05, ph: rnd() * TAU, y: 1.45 });
  }
  const bodyGeo = new THREE.CylinderGeometry(0.32, 0.42, 1.25, 8);
  const headGeo = new THREE.SphereGeometry(0.24, 10, 8);
  const bodyInst = new THREE.InstancedMesh(bodyGeo, MAT.ceramicDim, ped.length);
  const headInst = new THREE.InstancedMesh(headGeo, MAT.ceramicWarm, ped.length);
  bodyInst.castShadow = true;
  const cloth = [0xf2f6f8, 0xd98a3c, 0xcf4a2c, 0x5e8a90, 0xe8c25a, 0x9fb4bd, 0xb7c8cf];
  const cTmp = new THREE.Color();
  for (let i = 0; i < ped.length; i++) {
    bodyInst.setColorAt(i, cTmp.setHex(cloth[i % cloth.length]));
    headInst.setColorAt(i, cTmp.setHex(0xead2b8));
  }
  bodyInst.instanceColor.needsUpdate = true;
  headInst.instanceColor.needsUpdate = true;
  group.add(bodyInst, headInst);
  const dummy = new THREE.Object3D();

  function pedPos(p, t) {
    if (p.mode === 0) {
      const a = p.ph + t * p.w;
      return [Math.cos(a) * p.r, p.y + 0.66, Math.sin(a) * p.r, -a + (p.w > 0 ? 0 : Math.PI)];
    }
    if (p.mode === 1) {
      const th = t * p.w + p.ph, ph = t * p.w * 0.7 + p.ph * 1.3;
      const u = Math.sin(th), v = Math.cos(ph);
      const fx = -p.dx * Math.cos(th), fz = -p.dz * 0.7 * Math.sin(ph);
      return [p.x0 + p.dx * u, p.y + 0.66, p.z0 + p.dz * v, Math.atan2(fx, fz)];
    }
    if (p.mode === 2) {
      const u = ((p.u0 + t * p.w) % 1 + 1) % 1;
      const dx = p.x1 - p.x0, dz = p.z1 - p.z0;
      const len = Math.hypot(dx, dz);
      const px = -dz / len, pz = dx / len;
      return [p.x0 + dx * u + px * p.side, p.y + 0.66, p.z0 + dz * u + pz * p.side, Math.atan2(dx, dz)];
    }
    const a = p.ph + t * p.w;
    const fx = -Math.sin(a) * p.rx, fz = Math.cos(a) * p.rz;
    return [p.cx + Math.cos(a) * p.rx, p.y + 0.66, p.cz + Math.sin(a) * p.rz, Math.atan2(fx, fz)];
  }

  function update(t) {
    // Yörünge gemileri: dairesel hat, teğet yönlü.
    for (let i = 0; i < lanes.length; i++) {
      const L = lanes[i];
      const a = L.a0 + t * L.w;
      L.ship.position.set(Math.cos(a) * L.r, L.y + 60 * Math.sin(a * 2 + L.a0), Math.sin(a) * L.r);
      L.ship.rotation.set(0.06 * Math.sin(a * 3), -a + (L.w > 0 ? Math.PI / 2 : -Math.PI / 2), 0.05);
    }
    // Maglev trenleri (x -430..430 sarmalı).
    const span = 860;
    const xa = ((t * 26) % span) - 430;
    const xb = span - ((t * 24 + 300) % span) - 430;
    trainA.position.set(xa, gy, gz);
    trainB.position.set(xb, gy, gz);
    // Zemin araçları.
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i], s = v.spec;
      let x, z, ry;
      if (s.kind === 'ring') {
        const a = s.phase + t * s.speed;
        x = Math.cos(a) * s.r; z = Math.sin(a) * s.r;
        ry = -a + (s.speed > 0 ? 0 : Math.PI);
      } else if (s.kind === 'south') {
        // Güney ped şeridi boyunca dikdörtgen döngü (x -190..190, z 152..208).
        const u = ((s.phase + t * s.speed) % 1 + 1) % 1;
        const seg = u * 4;
        const x0 = -190, x1 = 190, z0 = 152, z1 = 208;
        if (seg < 1) { x = x0 + (x1 - x0) * seg; z = z0; ry = Math.PI / 2; }
        else if (seg < 2) { x = x1; z = z0 + (z1 - z0) * (seg - 1); ry = 0; }
        else if (seg < 3) { x = x1 - (x1 - x0) * (seg - 2); z = z1; ry = -Math.PI / 2; }
        else { x = x0; z = z1 - (z1 - z0) * (seg - 3); ry = Math.PI; }
      } else {
        // Terminal apron döngüsü (x 128..312, z -74..74).
        const u = ((s.phase + t * s.speed) % 1 + 1) % 1;
        const seg = u * 4;
        const x0 = 128, x1 = 312, z0 = -74, z1 = 74;
        if (seg < 1) { x = x0 + (x1 - x0) * seg; z = z0; ry = Math.PI / 2; }
        else if (seg < 2) { x = x1; z = z0 + (z1 - z0) * (seg - 1); ry = 0; }
        else if (seg < 3) { x = x1 - (x1 - x0) * (seg - 2); z = z1; ry = -Math.PI / 2; }
        else { x = x0; z = z1 - (z1 - z0) * (seg - 3); ry = Math.PI; }
      }
      v.g.position.set(x, 0.35, z);
      v.g.rotation.y = ry;
    }
    // Yayalar.
    for (let i = 0; i < ped.length; i++) {
      const [x, y, z, ry] = pedPos(ped[i], t);
      const bob = Math.abs(Math.sin(t * 5.5 + ped[i].ph)) * 0.06;
      dummy.position.set(x, y + bob, z);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.setScalar(0.98 + (i % 3) * 0.1);
      dummy.updateMatrix();
      bodyInst.setMatrixAt(i, dummy.matrix);
      dummy.position.y += 0.86;
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      headInst.setMatrixAt(i, dummy.matrix);
    }
    bodyInst.instanceMatrix.needsUpdate = true;
    headInst.instanceMatrix.needsUpdate = true;
  }

  update(0);
  return { group, update };
}
