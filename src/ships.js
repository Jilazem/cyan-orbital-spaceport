// Craft on the apron and at the hangar thresholds: twelve small skiffs on the landing
// pads plus two heavy haulers docked at the service hangars. Everything is merged into
// per-material meshes (Batch) — low draw calls, deterministic placement, no overlap with
// apron crates/tanks or the hangar door frames.
import * as THREE from 'three';
import { Batch, rng, rr } from './geo.js';

// Apron pad centres from apron.js (surface y ~0.15).
const PADS = [
  [-150, -60, 'cyan'], [150, -60, 'amber'],
  [-150, 200, 'amber'], [150, 200, 'cyan'],
  [-70, 300, 'cyan'], [70, 300, 'amber']
];

// Hangar threshold centres (front of bay A and bay B; apron surface y = 0).
const HANGAR_FRONT = [
  [214, -130, 0.06], [288, -161, -0.08]
];

export function kurShips(parent, T, MAT) {
  const group = new THREE.Group();
  group.name = 'ships';
  parent.add(group);

  const b = new Batch();
  const rnd = rng(9137);

  // Local -> world point for a craft at (x,y,z) with yaw (radians about Y).
  // Local +z is the nose direction after yaw = 0 pointing to +z.
  function localizer(x, y, z, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return (dx, dy, dz) => [x + dx * c + dz * s, y + dy, z - dx * s + dz * c];
  }

  // ---------------------------------------------------------------- skiff
  function skiff(x, y, z, yaw, warm, sc = 1) {
    const P = localizer(x, y, z, yaw);
    const glow = warm ? MAT.amberGlow : MAT.cyanGlow;
    // fuselage and dorsal spine
    b.box(3.6 * sc, 1.05 * sc, 6.6 * sc, MAT.hull, P(0, 0.95 * sc, 0), [0, yaw, 0], 0.24 * sc);
    b.box(2.4 * sc, 0.72 * sc, 2.4 * sc, MAT.armorFine, P(0, 1.55 * sc, -1.3 * sc), [0, yaw, 0], 0.16 * sc);
    b.box(1.6 * sc, 0.58 * sc, 1.5 * sc, MAT.cyanWindow, P(0, 1.78 * sc, 0.75 * sc), [0, yaw, 0], 0.12 * sc);
    // cockpit canopy frame
    b.box(1.9 * sc, 0.16 * sc, 1.8 * sc, MAT.armorBlue, P(0, 2.08 * sc, 0.75 * sc), [0, yaw, 0], 0.05 * sc);
    // wings with winglets
    for (const sd of [-1, 1]) {
      b.box(2.5 * sc, 0.14 * sc, 1.9 * sc, MAT.armorGrey, P(sd * 2.35 * sc, 0.92 * sc, -0.55 * sc), [0, yaw, sd * -0.16], 0.04 * sc);
      b.box(0.8 * sc, 0.46 * sc, 1.3 * sc, MAT.hullDeep, P(sd * 3.15 * sc, 0.8 * sc, 0.25 * sc), [0, yaw, 0], 0.08 * sc);
      b.box(0.1 * sc, 0.7 * sc, 0.8 * sc, MAT.armorBlue, P(sd * 3.35 * sc, 1.15 * sc, 0.35 * sc), [0, yaw, sd * 0.3], 0.02 * sc);
    }
    // twin engine nacelles + thruster discs
    for (const sd of [-1, 1]) {
      b.cyl(0.42 * sc, 0.5 * sc, 1.7 * sc, MAT.darkSteel, P(sd * 1.12 * sc, 0.84 * sc, 2.7 * sc), [Math.PI / 2, yaw, 0], 12);
      b.geo(new THREE.CircleGeometry(0.38 * sc, 14), glow, P(sd * 1.12 * sc, 0.84 * sc, 3.56 * sc), [Math.PI / 2, yaw, 0]);
      b.cyl(0.5 * sc, 0.42 * sc, 0.35 * sc, MAT.steel, P(sd * 1.12 * sc, 0.84 * sc, 3.55 * sc), [Math.PI / 2, yaw, 0], 12);
    }
    // tail fin
    b.box(0.16 * sc, 1.3 * sc, 1.05 * sc, MAT.armorBlue, P(0, 1.7 * sc, 2.25 * sc), [0.22, yaw, 0], 0.04 * sc);
    // landing struts and foot pads
    for (const [sx, sz] of [[-1.6, 1.4], [1.6, 1.4], [-1.4, -1.6], [1.4, -1.6]]) {
      b.rod(P(sx * sc, 0.04 * sc, sz * sc), P(sx * sc, 0.62 * sc, sz * sc), 0.085 * sc, MAT.steel, 8);
      b.cyl(0.34 * sc, 0.42 * sc, 0.12 * sc, MAT.armorGrey, P(sx * sc, 0.08 * sc, sz * sc), [0, 0, 0], 12);
    }
    // nav beacon and belly light
    b.sphere(0.16 * sc, glow, P(0, 2.18 * sc, 0.2 * sc), 1, 10, 8);
    b.box(0.5 * sc, 0.1 * sc, 2.4 * sc, glow, P(0, 0.32 * sc, 0), [0, yaw, 0], 0);
  }

  // ---------------------------------------------------------------- hauler
  function hauler(x, y, z, yaw, sc = 1) {
    const P = localizer(x, y, z, yaw);
    // main spine and cargo frame
    b.box(7.4 * sc, 1.5 * sc, 22 * sc, MAT.hullDeep, P(0, 2.6 * sc, 0), [0, yaw, 0], 0.4 * sc);
    b.box(9.2 * sc, 0.7 * sc, 20 * sc, MAT.hull, P(0, 3.6 * sc, -0.5 * sc), [0, yaw, 0], 0.24 * sc);
    // bridge pod at nose
    b.box(5.4 * sc, 3.0 * sc, 5.6 * sc, MAT.armorWarm, P(0, 4.2 * sc, -11.6 * sc), [0, yaw, 0], 0.5 * sc);
    b.box(4.2 * sc, 1.2 * sc, 1.6 * sc, MAT.cyanWindow, P(0, 5.1 * sc, -14.1 * sc), [0, yaw, 0], 0.16 * sc);
    // cargo modules strapped on the spine
    for (let i = 0; i < 4; i++) {
      const cz = -5.5 + i * 5.2;
      b.box(6.2 * sc, 3.4 * sc, 4.4 * sc, MAT.armorFine, P(0, 5.6 * sc, cz), [0, yaw, 0], 0.3 * sc);
      b.box(6.4 * sc, 0.22 * sc, 0.5 * sc, MAT.steel, P(0, 7.35 * sc, cz + 1.9 * sc), [0, yaw, 0], 0.04 * sc);
    }
    // side struts / gantry arms
    for (const sd of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const cz = -6 + i * 6;
        b.box(0.34 * sc, 0.34 * sc, 6 * sc, MAT.steel, P(sd * 3.9 * sc, 3.1 * sc, cz), [0, yaw, 0], 0.06 * sc);
        b.cyl(0.42 * sc, 0.42 * sc, 1.3 * sc, MAT.darkSteel, P(sd * 3.9 * sc, 2.4 * sc, cz - 2.6 * sc), [0, 0, 0], 10);
      }
      // engine pods aft
      b.cyl(0.9 * sc, 1.15 * sc, 3.4 * sc, MAT.darkSteel, P(sd * 2.5 * sc, 2.3 * sc, 10.4 * sc), [Math.PI / 2, yaw, 0], 14);
      b.geo(new THREE.CircleGeometry(0.9 * sc, 16), MAT.amberGlow, P(sd * 2.5 * sc, 2.3 * sc, 12.14 * sc), [Math.PI / 2, yaw, 0]);
    }
    // landing gear
    for (const [sx, sz] of [[-3.6, -7.5], [3.6, -7.5], [-3.8, 6.5], [3.8, 6.5], [-3.2, 10.5], [3.2, 10.5]]) {
      b.rod(P(sx * sc, 0.05 * sc, sz * sc), P(sx * sc, 1.7 * sc, sz * sc), 0.19 * sc, MAT.steel, 10);
      b.cyl(0.7 * sc, 0.85 * sc, 0.2 * sc, MAT.armorGrey, P(sx * sc, 0.1 * sc, sz * sc), [0, 0, 0], 14);
    }
    // mast and beacon
    b.rod(P(0, 7.4 * sc, 8.6 * sc), P(0, 10.8 * sc, 8.6 * sc), 0.11 * sc, MAT.steel, 8);
    b.sphere(0.3 * sc, MAT.warmGlow, P(0, 11.0 * sc, 8.6 * sc), 1, 10, 8);
  }

  // ---------------------------------------------------------------- placement
  // One skiff centred on each landing pad (clear of the pad rim torus, pr >= 12),
  // yawed toward the apron lane with a small deterministic offset.
  for (let i = 0; i < PADS.length; i++) {
    const [px, pz, warm] = PADS[i];
    const yaw = (i % 2 === 0 ? 0.12 : Math.PI - 0.1) + rr(-0.28, 0.28, rnd());
    skiff(px + rr(-1.6, 1.6, rnd()), 0.18, pz + rr(-1.4, 1.4, rnd()), yaw, warm === 'amber', 1.0);
  }

  // Six apron skiffs parked along the open apron shoulders between pads and hangars.
  const apronSlots = [
    [-96, 62, 0.3, false], [96, 62, Math.PI - 0.25, true],
    [-62, 236, 0.2, true], [62, 236, Math.PI + 0.1, false],
    [-206, 128, 1.35, true], [206, 128, -1.42, false]
  ];
  for (const [x, z, yaw, warm] of apronSlots) {
    skiff(x, 0.18, z, yaw, warm, 0.92);
  }

  // Two heavy haulers docked at the hangar thresholds (front of bay A / bay B).
  hauler(HANGAR_FRONT[0][0], 0.18, HANGAR_FRONT[0][1], HANGAR_FRONT[0][2], 1.0);
  hauler(HANGAR_FRONT[1][0], 0.18, HANGAR_FRONT[1][1], HANGAR_FRONT[1][2], 0.9);

  const meshes = b.build(group, { shadow: true, receive: true, cast: true, name: 'shipFleet' });
  return { group, meshes, pads: PADS, hangarFront: HANGAR_FRONT };
}
