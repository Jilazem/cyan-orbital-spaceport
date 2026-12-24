// Chapter 3 interior: observation terrace after the control room. The deck climbs
// from 44.9 at z=-1016 to 48.2 at z=-1262 (camera eye 49.0 -> 53.5). White seats line
// both sides of the central lane (|x| < 5 stays clear), a glazed wall closes the left
// side, the right side is an open balustrade looking onto the port (towers, bridges,
// hangars). Circular ceiling rings and white-blue light strips carry the 2001 language.
import * as THREE from 'three';
import { Batch, rng, rr } from './geo.js';
import { placePeople } from './humans.js';

const Z_A = -1016;      // control-room exit / terrace threshold
const Z_B = -1262;      // open end of the terrace
const FLOOR_A = 44.9;
const FLOOR_B = 48.2;
const HALF_W = 8.0;
const CANOPY_H = 9.8;   // ceiling clearance above the deck

function floorY(z) {
  const u = Math.max(0, Math.min(1, (Z_A - z) / (Z_A - Z_B)));
  return FLOOR_A + (FLOOR_B - FLOOR_A) * u;
}
function ceilY(z) { return floorY(z) + CANOPY_H; }

// Slab whose upper face lies exactly on (zA,yA) -> (zB,yB).
function topSlab(b, zA, yA, zB, yB, width, thick, mat, bevelR = 0.06) {
  const dz = zB - zA, dy = yB - yA;
  const len = Math.hypot(dz, dy);
  const theta = Math.atan2(-dy, dz);
  const zMid = (zA + zB) * 0.5, yMid = (yA + yB) * 0.5;
  const cz = zMid - 0.5 * thick * Math.sin(theta);
  const cy = yMid - 0.5 * thick * Math.cos(theta);
  b.box(width, thick, len, mat, [0, cy, cz], [theta, 0, 0], bevelR);
  return { len, theta, zMid, yMid };
}

// White seat facing -z (backrest on the +z side).
function seat(b, MAT, x, floor, z, scale = 1) {
  const s = scale;
  b.box(0.92 * s, 0.12 * s, 0.92 * s, MAT.darkSteel, [x, floor + 0.06 * s, z], [0, 0, 0], 0.04 * s);
  b.cyl(0.12 * s, 0.16 * s, 0.42 * s, MAT.steel, [x, floor + 0.26 * s, z], [0, 0, 0], 10);
  b.box(1.02 * s, 0.14 * s, 1.02 * s, MAT.whiteSeat, [x, floor + 0.52 * s, z], [0, 0, 0], 0.06 * s);
  b.box(1.02 * s, 0.92 * s, 0.16 * s, MAT.whiteSeat, [x, floor + 0.98 * s, z + 0.42 * s], [-0.16, 0, 0], 0.05 * s);
  b.box(1.02 * s, 0.10 * s, 0.16 * s, MAT.whiteSoft, [x, floor + 1.46 * s, z + 0.52 * s], [-0.16, 0, 0], 0.04 * s);
  for (const sd of [-1, 1]) {
    b.box(0.10 * s, 0.10 * s, 0.86 * s, MAT.whiteSoft, [x + sd * 0.56 * s, floor + 0.78 * s, z], [0, 0, 0], 0.03 * s);
    b.box(0.10 * s, 0.26 * s, 0.10 * s, MAT.darkSteel, [x + sd * 0.56 * s, floor + 0.66 * s, z - 0.38 * s], [0, 0, 0], 0.02 * s);
  }
  // warm floor puck beneath the seat
  b.cyl(0.55 * s, 0.55 * s, 0.05 * s, MAT.warmGlow, [x, floor + 0.03 * s, z], [0, 0, 0], 16);
}

export function kurTerrace(parent, T, MAT) {
  const group = new THREE.Group();
  group.name = 'terrace';
  parent.add(group);

  const b = new Batch();
  const rnd = rng(5219);

  // ---------------------------------------------------------------- deck slab
  const slab = topSlab(b, Z_A, FLOOR_A, Z_B, FLOOR_B, HALF_W * 2 + 0.6, 0.9, MAT.deck, 0.08);
  const under = topSlab(b, Z_A, FLOOR_A - 0.9, Z_B, FLOOR_B - 0.9, HALF_W * 2 - 1.2, 0.55, MAT.hullDeep, 0.1);

  // central lane guide strips (kept outside the camera lane)
  for (const x of [-2.6, 2.6]) {
    const len = slab.len;
    const yMid = (FLOOR_A + FLOOR_B) * 0.5 + 0.02;
    b.box(0.26, 0.05, len, MAT.cyanGlow, [x, yMid, (Z_A + Z_B) * 0.5], [slab.theta, 0, 0], 0);
  }
  // yellow edge dashes at both deck shoulders
  for (const x of [-5.6, 5.6]) {
    b.box(0.34, 0.06, slab.len, MAT.yellowPaint, [x, (FLOOR_A + FLOOR_B) * 0.5 + 0.03, (Z_A + Z_B) * 0.5], [slab.theta, 0, 0], 0);
  }

  // ---------------------------------------------------------------- left glazed wall
  const wallLen = slab.len;
  const wallTheta = slab.theta;
  // continuous glass band, 6.4 m tall, split into bays between white armor posts
  const glassH = 6.4;
  const glassMid = (FLOOR_A + FLOOR_B) * 0.5 + glassH * 0.5;
  b.box(0.24, glassH, wallLen - 1.2, MAT.glassBlue, [-HALF_W - 0.2, glassMid, (Z_A + Z_B) * 0.5], [wallTheta, 0, 0], 0);
  b.box(0.34, 0.42, wallLen, MAT.armorFine, [-HALF_W - 0.2, (FLOOR_A + FLOOR_B) * 0.5 + 0.21, (Z_A + Z_B) * 0.5], [wallTheta, 0, 0], 0.05);
  b.box(0.34, 0.38, wallLen, MAT.armorFine, [-HALF_W - 0.2, (FLOOR_A + FLOOR_B) * 0.5 + glassH - 0.19, (Z_A + Z_B) * 0.5], [wallTheta, 0, 0], 0.05);
  // posts every 8 m with small warm sconces at mid height
  for (let z = Z_A - 2; z >= Z_B + 1; z -= 8) {
    const fy = floorY(z);
    b.box(0.42, glassH + 0.9, 0.42, MAT.armorGrey, [-HALF_W - 0.15, fy + (glassH + 0.9) * 0.5, z], [0, 0, 0], 0.06);
    b.box(0.10, 0.55, 0.55, MAT.warmGlow, [-HALF_W + 0.12, fy + 3.0, z + 2.0], [0, 0, 0], 0);
    b.box(0.62, 0.34, 0.62, MAT.armorBlue, [-HALF_W - 0.15, fy + glassH + 0.95, z], [0, 0, 0], 0.08);
  }

  // ---------------------------------------------------------------- right open balustrade
  const railH = 1.28;
  const railMid = (FLOOR_A + FLOOR_B) * 0.5 + railH * 0.5;
  b.box(0.16, railH, wallLen, MAT.glassBlue, [HALF_W + 0.05, railMid, (Z_A + Z_B) * 0.5], [wallTheta, 0, 0], 0);
  b.box(0.36, 0.18, wallLen, MAT.whiteSoft, [HALF_W + 0.05, railMid + railH * 0.5 - 0.09, (Z_A + Z_B) * 0.5], [wallTheta, 0, 0], 0.04);
  b.box(0.28, 0.26, wallLen, MAT.armorFine, [HALF_W + 0.05, railMid - railH * 0.5 + 0.13, (Z_A + Z_B) * 0.5], [wallTheta, 0, 0], 0.04);
  // balustrade posts every 6 m with cyan edge pips
  for (let z = Z_A - 3; z >= Z_B + 1; z -= 6) {
    const fy = floorY(z);
    b.box(0.22, railH + 0.2, 0.22, MAT.whiteSoft, [HALF_W + 0.05, fy + (railH + 0.2) * 0.5, z], [0, 0, 0], 0.05);
    b.sphere(0.10, MAT.cyanGlow, [HALF_W + 0.05, fy + railH + 0.28, z], 1, 8, 6);
  }

  // ---------------------------------------------------------------- canopy & ribs (z -1016..-1262)
  const ceilA = ceilY(Z_A), ceilB = ceilY(Z_B);
  const canopyLen = slab.len;
  const canopyMidY = (ceilA + ceilB) * 0.5;
  b.box(HALF_W * 2 + 1.4, 0.55, canopyLen, MAT.armorGrey, [0, canopyMidY + 0.28, (Z_A + Z_B) * 0.5], [slab.theta, 0, 0], 0.08);
  b.box(HALF_W * 2 - 2.4, 0.24, canopyLen, MAT.whitePanel, [0, canopyMidY - 0.12, (Z_A + Z_B) * 0.5], [slab.theta, 0, 0], 0.04);

  // portal ribs: columns both sides + lintel across the ceiling
  for (let z = Z_A; z >= Z_B; z -= 12) {
    const fy = floorY(z), cy = ceilY(z);
    const h = cy - fy;
    b.box(0.52, h, 0.52, MAT.armorFine, [-HALF_W - 0.4, fy + h * 0.5, z], [0, 0, 0], 0.08);
    b.box(0.52, h, 0.52, MAT.armorFine, [HALF_W + 0.4, fy + h * 0.5, z], [0, 0, 0], 0.08);
    b.box(HALF_W * 2 + 1.4, 0.5, 0.55, MAT.armorFine, [0, cy - 0.3, z], [0, 0, 0], 0.08);
    // diagonal corner struts
    b.beam([-HALF_W + 0.4, cy - 1.1, z], [-HALF_W - 0.35, cy - 2.6, z], 0.24, MAT.armorBlue);
    b.beam([HALF_W - 0.4, cy - 1.1, z], [HALF_W + 0.35, cy - 2.6, z], 0.24, MAT.armorBlue);
    b.box(0.9, 0.14, 0.9, MAT.cyanGlow, [0, cy - 0.62, z], [0, 0, 0], 0);
  }

  // longitudinal ceiling light strips (two white, one cyan) following the slope
  const stripY = (ceilA + ceilB) * 0.5 - 0.55;
  for (const [x, mat, w] of [[-3.6, MAT.whiteGlow, 0.34], [3.6, MAT.whiteGlow, 0.34], [0, MAT.cyanGlow, 0.22]]) {
    b.box(w, 0.08, canopyLen - 2, mat, [x, stripY, (Z_A + Z_B) * 0.5], [slab.theta, 0, 0], 0);
  }

  // circular ceiling rings over the central lane (camera passes inside them)
  for (const z of [-1108, -1164, -1220]) {
    const cy = ceilY(z);
    b.torus(6.2, 0.30, MAT.whiteGlow, [0, cy - 0.95, z], [Math.PI / 2, 0, 0], 10, 56);
    b.torus(6.2, 0.11, MAT.cyanGlow, [0, cy - 0.95, z], [Math.PI / 2, 0, 0], 8, 56);
    b.torus(3.1, 0.16, MAT.warmSoft, [0, cy - 0.85, z], [Math.PI / 2, 0, 0], 8, 40);
    // three radial hangers from the ring to the canopy
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + 0.26;
      const rx = Math.cos(a) * 6.2, rz = Math.sin(a) * 6.2;
      b.rod([rx, cy - 0.95, z + rz], [rx * 0.72, cy + 0.05, z + rz * 0.72], 0.055, MAT.steel, 6);
    }
  }

  // ---------------------------------------------------------------- seats along both sides
  const rows = [];
  for (let z = Z_A - 74; z >= Z_B + 8; z -= 5.4) {
    const fy = floorY(z);
    for (const side of [-1, 1]) {
      const x = side * 6.25;
      seat(b, MAT, x, fy, z, 1.0);
      rows.push({ x, y: fy, z, side });
    }
  }

  // low planter-like dividers between lane and seating strips
  for (const side of [-1, 1]) {
    const x = side * 5.05;
    const len = slab.len - 12;
    const yMid = (FLOOR_A + FLOOR_B) * 0.5 + 0.32;
    b.box(0.42, 0.64, len, MAT.armorFine, [x, yMid, (Z_A + Z_B) * 0.5], [slab.theta, 0, 0], 0.08);
    b.box(0.16, 0.06, len, MAT.warmGlow, [x, yMid + 0.35, (Z_A + Z_B) * 0.5], [slab.theta, 0, 0], 0);
  }

  // ---------------------------------------------------------------- entry portal (from control room) & end rail
  // threshold frame at z=-1016
  b.box(0.7, CANOPY_H + 0.6, 0.7, MAT.armorFine, [-HALF_W - 0.4, FLOOR_A + (CANOPY_H + 0.6) * 0.5, Z_A], [0, 0, 0], 0.1);
  b.box(0.7, CANOPY_H + 0.6, 0.7, MAT.armorFine, [HALF_W + 0.4, FLOOR_A + (CANOPY_H + 0.6) * 0.5, Z_A], [0, 0, 0], 0.1);
  b.box(HALF_W * 2 + 2.2, 0.7, 0.7, MAT.armorFine, [0, FLOOR_A + CANOPY_H + 0.25, Z_A], [0, 0, 0], 0.1);
  b.box(0.6, 0.12, 0.6, MAT.whiteGlow, [0, FLOOR_A + CANOPY_H - 0.25, Z_A], [0, 0, 0], 0);

  // low end balustrade across the open end at z=-1263 (camera looks over it)
  const endH = 1.15;
  b.box(HALF_W * 2 + 0.6, 0.14, 0.32, MAT.whiteSoft, [0, FLOOR_B + endH, Z_B - 1.2], [0, 0, 0], 0.04);
  b.box(HALF_W * 2 + 0.6, endH - 0.2, 0.12, MAT.glassBlue, [0, FLOOR_B + (endH - 0.2) * 0.5, Z_B - 1.2], [0, 0, 0], 0);
  for (let x = -HALF_W; x <= HALF_W; x += 2.6) {
    b.box(0.18, endH + 0.1, 0.18, MAT.whiteSoft, [x, FLOOR_B + (endH + 0.1) * 0.5, Z_B - 1.2], [0, 0, 0], 0.04);
  }
  // outer apron lip beyond the end rail (open view drop)
  b.box(HALF_W * 2 + 1.2, 0.3, 2.4, MAT.armorGrey, [0, FLOOR_B - 0.15, Z_B - 2.4], [0, 0, 0], 0.06);

  // ---------------------------------------------------------------- terrace people
  const specs = [];
  const seed = 4207;
  // a few seated guests (sit pose, facing -z)
  const sitSlots = [
    [-6.25, -1112.6, 1], [-6.25, -1129.0, 2], [6.25, -1118.0, 3],
    [-6.25, -1161.8, 4], [6.25, -1151.0, 5], [6.25, -1183.0, 6], [-6.25, -1216.6, 7],
    [6.25, -1166.4, 13], [-6.25, -1174.0, 14], [6.25, -1196.0, 15], [-6.25, -1190.2, 16],
    [6.25, -1208.0, 17], [-6.25, -1200.6, 18], [6.25, -1224.0, 19], [-6.25, -1232.4, 20],
    [6.25, -1240.0, 21], [-6.25, -1119.6, 22], [6.25, -1132.4, 23], [-6.25, -1148.0, 24]
  ];
  for (const [x, z, idx] of sitSlots) {
    specs.push({
      p: [x, floorY(z) + 0.52, z - 0.06], rot: Math.PI, pose: 'sit',
      scale: 1.02, warm: true, seed: seed + idx * 17, index: idx
    });
  }
  // standing figures near the open rail and lane edge (clear of |x|<5 camera lane)
  const standSlots = [
    [4.85, -1104, 0.15, 8], [-4.85, -1142, Math.PI - 0.1, 9],
    [7.2, -1192, -0.35, 10], [-7.15, -1236, 0.1, 11],
    [4.85, -1248, Math.PI + 0.2, 12]
  ];
  for (const [x, z, rot, idx] of standSlots) {
    specs.push({
      p: [x, floorY(z) + 0.05, z], rot, pose: 'stand',
      scale: 0.95, warm: idx % 4 === 0, seed: seed + idx * 13, index: idx
    });
  }
  const people = placePeople(group, MAT, specs, { name: 'terracePeople', seed });

  const meshes = b.build(group, { shadow: true, receive: true, cast: true, name: 'terraceShell' });

  // ---------------------------------------------------------------- vista beyond the open rail
  const vb = new Batch();
  const vistaTowers = [
    [40, -1245, 64, 9],
    [78, -1290, 78, 11],
    [112, -1225, 66, 9],
    [55, -1350, 68, 8]
  ];
  for (const [tx, tz, th, tr] of vistaTowers) {
    vb.box(tr * 2, th, tr * 2, MAT.armorGrey, [tx, th * 0.5, tz], [0, 0, 0], 0.12);
    vb.box(tr * 1.72, th * 0.5, tr * 1.72, MAT.whitePanel, [tx, th * 0.75, tz], [0, 0, 0], 0.1);
    vb.box(tr * 1.8, 3.0, tr * 1.8, MAT.cyanGlow, [tx, th - 9, tz], [0, 0, 0], 0);
    vb.box(tr * 1.25, 4.6, tr * 1.25, MAT.warmGlow, [tx, th * 0.64, tz], [0, 0, 0], 0);
    vb.box(tr * 1.62, 2.8, tr * 1.62, MAT.whiteSoft, [tx, th + 1.2, tz], [0, 0, 0], 0.06);
    vb.box(1.8, th * 0.14, 1.8, MAT.armorFine, [tx, th + 2.4, tz], [0, 0, 0], 0.04);
    vb.cyl(1.2, 1.6, 2.4, MAT.cyanStrong, [tx, th + 3.8, tz], [0, 0, 0], 12);
    // vertical cyan corner light strips on the camera-facing side
    vb.box(0.7, th * 0.44, 0.7, MAT.cyanGlow, [tx - tr * 0.9, th * 0.72, tz + tr], [0, 0, 0], 0);
    vb.box(0.7, th * 0.44, 0.7, MAT.cyanGlow, [tx + tr * 0.9, th * 0.72, tz + tr], [0, 0, 0], 0);
  }
  // elevated link bridges between towers
  vb.box(40, 4.2, 5.2, MAT.armorBlue, [59, 58, -1268], [0, 0, 0], 0.1);
  vb.box(40, 3.8, 5.0, MAT.armorGrey, [95, 60, -1258], [0, 0, 0], 0.1);
  vb.box(40, 0.8, 1.6, MAT.cyanGlow, [59, 60.5, -1268], [0, 0, 0], 0);
  vb.box(40, 0.8, 1.6, MAT.cyanGlow, [95, 62.4, -1258], [0, 0, 0], 0);
  // truss hangers under the first bridge
  for (const bx of [44, 52, 60, 68, 76]) vb.beam([bx, 55.6, -1268], [bx + 2.4, 53.2, -1268], 0.35, MAT.steel);
  vb.box(34, 1.7, 0.5, MAT.warmGlow, [59, 57.4, -1265.0], [0, 0, 0], 0);
  // elevated apron dock with hangar shed, clear above the terrace deck
  vb.box(44, 1.4, 36, MAT.deck, [64, 40, -1232], [0, 0, 0], 0.1);
  vb.box(44, 0.5, 1.2, MAT.cyanGlow, [64, 40.9, -1214.4], [0, 0, 0], 0);
  vb.box(44, 0.5, 1.2, MAT.warmGlow, [64, 40.9, -1249.6], [0, 0, 0], 0);
  vb.box(26, 14, 24, MAT.armorGrey, [64, 47.8, -1232], [0, 0, 0], 0.1);
  vb.box(28, 3, 26, MAT.whitePanel, [64, 56.3, -1232], [0, 0, 0], 0.08);
  vb.box(26.5, 1.6, 6, MAT.warmGlow, [64, 49.4, -1219.6], [0, 0, 0], 0);
  // hangar bay mouth facing the terrace: dark frame with warm lit interior
  vb.box(22.5, 9.6, 0.8, MAT.darkSteel, [64, 49.4, -1219.7], [0, 0, 0], 0.04);
  vb.box(20.0, 7.4, 0.5, MAT.warmGlow, [64, 49.2, -1219.15], [0, 0, 0], 0);
  vb.box(20.0, 0.5, 0.5, MAT.cyanGlow, [64, 53.2, -1219.15], [0, 0, 0], 0);
  for (let dx = -8; dx <= 8; dx += 4) vb.box(0.4, 7.0, 0.5, MAT.armorBlue, [64 + dx, 49.2, -1218.9], [0, 0, 0], 0.02);
  vb.cyl(1.4, 2.0, 40, MAT.steel, [44, 19.8, -1232], [0, 0, 0], 10);
  vb.cyl(1.4, 2.0, 40, MAT.steel, [84, 19.8, -1232], [0, 0, 0], 10);
  // ramp road with lit edges beyond the terrace end
  vb.box(10, 0.6, 200, MAT.hullDeep, [12, 5, -1340], [0, 0, 0], 0.1);
  vb.box(0.6, 0.4, 200, MAT.cyanGlow, [6.8, 5.5, -1340], [0, 0, 0], 0);
  vb.box(0.6, 0.4, 200, MAT.warmGlow, [17.2, 5.5, -1340], [0, 0, 0], 0);
  vb.build(group, { shadow: true, receive: true, cast: true, name: 'terraceVista' });

  return { group, meshes, people, floorY, ceilY, rows, range: { zA: Z_A, zB: Z_B } };
}
