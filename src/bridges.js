// Ramp approach viaduct, exterior ascent deck, portal arches and process stacks.
// The ramp camera line runs z=-352 (y=10) to z=-598 (y=50.5); the deck sits below it.
import * as THREE from 'three';
import {
  Batch, lerp, clamp, box, addRailingCurve, addTruss, addPipe, instanced
} from './geo.js';

export const RAMP = {
  z0: -352, z1: -598, eye0: 10, eye1: 50.5, drop: 1.0
};

export function rampEyeY(z) {
  const f = clamp((RAMP.z0 - z) / (RAMP.z0 - RAMP.z1), 0, 1);
  return lerp(RAMP.eye0, RAMP.eye1, f);
}
export function rampFloorY(z) {
  return rampEyeY(z) - RAMP.drop;
}

export function kurBridges(parent, T, MAT) {
  const group = new THREE.Group();
  group.name = 'rampBridges';
  parent.add(group);
  const b = new Batch();
  const glows = [];

  const segCount = 12;
  const segLen = (RAMP.z0 - RAMP.z1) / segCount;

  // ---------- Ramp deck slabs + side girders ----------
  const railPtsL = [], railPtsR = [];
  for (let i = 0; i < segCount; i++) {
    const za = RAMP.z0 - i * segLen;
    const zb = za - segLen;
    const midZ = (za + zb) * 0.5;
    const yA = rampFloorY(za), yB = rampFloorY(zb);
    const dy = yB - yA;
    const dz = zb - za; // negative
    const theta = Math.atan2(-dy, dz);
    const lenLocal = segLen / Math.max(0.2, Math.abs(Math.cos(theta)));
    const topY = rampFloorY(midZ);
    const cy = topY - 0.6 * Math.cos(theta);
    const cz = midZ - 0.6 * Math.sin(theta) + 0.098;

    // Walking surface slab (top follows camera route minus eye height)
    b.box(16.6, 1.2, lenLocal, MAT.deck, [0, cy, cz], [theta, 0, 0], 0.08);
    // concrete underside shadow band
    b.box(15.2, 0.55, lenLocal * 0.99, MAT.concrete, [0, cy - 0.55, cz], [theta, 0, 0], 0.04);
    // Edge girders
    for (const sx of [-8.45, 8.45]) {
      b.box(0.9, 1.7, lenLocal, MAT.armorGrey,
        [sx, cy + 0.28, cz], [theta, 0, 0], 0.22);
      b.box(0.12, 0.28, lenLocal * 0.96, MAT.cyanSoft,
        [sx - Math.sign(sx) * 0.48, cy + 0.92, cz], [theta, 0, 0], 0);
      b.box(0.14, 0.32, lenLocal * 0.96, MAT.hazard,
        [sx - Math.sign(sx) * 0.46, cy - 0.25, cz], [theta, 0, 0], 0);
    }
    // Maglev guide strips embedded in the deck
    for (const gx of [-3.4, 3.4]) {
      b.box(0.65, 0.24, lenLocal * 0.98, MAT.steelBright,
        [gx, topY + 0.02, midZ], [theta, 0, 0], 0.03);
      b.box(0.12, 0.10, lenLocal * 0.94, MAT.cyanGlow,
        [gx + Math.sign(gx) * 0.42, topY + 0.04, midZ], [theta, 0, 0], 0);
    }
    // Centre tram rail and chevron markers
    b.box(0.42, 0.16, lenLocal * 0.98, MAT.darkSteel,
      [0, topY + 0.005, midZ], [theta, 0, 0], 0.02);
    for (let k = -4; k <= 4; k++) {
      const zz = midZ + k * (segLen / 10);
      glows.push({
        p: [0.0, rampFloorY(zz) + 0.06, zz],
        r: [-Math.atan(40.5 / 246), 0, 0],
        s: [2.0, 0.05, 0.42]
      });
    }
    // Expansion joint ribs every segment
    b.box(17.4, 0.5, 0.7, MAT.steel, [0, cy - 0.55, cz], [theta, 0, 0], 0.08);

    railPtsL.push([-7.85, rampFloorY(za) + 0.12, za]);
    railPtsR.push([7.85, rampFloorY(za) + 0.12, za]);
  }
  railPtsL.push([-7.85, rampFloorY(RAMP.z1) + 0.12, RAMP.z1]);
  railPtsR.push([7.85, rampFloorY(RAMP.z1) + 0.12, RAMP.z1]);

  // Handrails along both sides of the ramp
  addRailingCurve(b, MAT.steelBright, MAT.steel, railPtsL, 1.18, 2.4, 0.065, 0.085);
  addRailingCurve(b, MAT.steelBright, MAT.steel, railPtsR, 1.18, 2.4, 0.065, 0.085);

  // ---------- Twin piers + portal frames ----------
  const frames = [-382, -432, -482, -532, -582];
  for (const z of frames) {
    const fy = rampFloorY(z);
    const baseH = Math.max(2.0, fy - 1.8);
    // twin columns
    for (const sx of [-11.4, 11.4]) {
      b.box(2.8, baseH, 2.7, MAT.armorGrey, [sx, baseH * 0.5, z], [0, 0, 0], 0.55);
      b.box(3.4, 2.6, 3.2, MAT.armorBlue, [sx, baseH - 1.2, z], [0, 0, 0], 0.4);
      b.box(2.2, baseH * 0.6, 2.1, MAT.hullDeep, [sx, baseH * 0.3, z], [0, 0, 0], 0.35);
      b.box(0.22, baseH * 0.58, 0.8, MAT.cyanSoft,
        [sx + Math.sign(sx) * 1.5, baseH * 0.42, z], [0, 0, 0], 0);
      b.box(0.16, 0.7, 0.7, MAT.warmSoft,
        [sx + Math.sign(sx) * 1.5, baseH * 0.7, z], [0, 0, 0], 0);
    }
    // underdeck cross cap and diagonal struts
    b.box(26.4, 1.5, 3.0, MAT.steel, [0, fy - 1.55, z], [0, 0, 0], 0.3);
    for (const sx of [-11.4, 11.4]) {
      b.beam([sx, baseH * 0.74, z], [sx * 0.42, fy - 1.4, z], 1.0, MAT.steel);
      b.beam([sx, baseH * 0.42, z], [sx * 0.78, fy - 1.4, z], 0.55, MAT.steelBright);
    }
    // Portal arch legs above the deck, outside the handrail line
    const legTop = fy + 10.6;
    for (const sx of [-11.4, 11.4]) {
      b.box(2.5, 10.6, 2.3, MAT.armor, [sx, fy + 5.3, z], [0, 0, 0], 0.5);
      b.box(3.4, 1.5, 3.0, MAT.steel, [sx, fy + 0.2, z], [0, 0, 0], 0.35);
      b.box(1.4, 2.4, 1.8, MAT.glassBlue, [sx, fy + 6.7, z], [0, 0, 0], 0.3);
      b.box(0.16, 5.4, 0.8, MAT.cyanSoft,
        [sx - Math.sign(sx) * 1.32, fy + 4.9, z], [0, 0, 0], 0);
    }
    // a gently cambered cross beam (three braces) with underside above camera
    b.beam([-11.4, fy + 8.3, z], [-4.5, fy + 9.6, z], 1.4, MAT.steel);
    b.beam([-4.5, fy + 9.6, z], [4.5, fy + 9.6, z], 1.4, MAT.steel);
    b.beam([4.5, fy + 9.6, z], [11.4, fy + 8.3, z], 1.4, MAT.steel);
    b.box(23.0, 0.6, 1.0, MAT.cyanGlow, [0, fy + 8.35, z], [0, 0, 0], 0);
    b.box(2.6, 1.1, 1.6, MAT.warmGlow, [0, fy + 10.0, z], [0, 0, 0], 0.1);
    // suspended lane lamps
    for (const sx of [-5.6, 5.6]) {
      b.cyl(0.5, 0.8, 2.2, MAT.darkSteel, [sx, fy + 7.2, z], [0, 0, 0], 12, false);
      b.box(1.2, 0.55, 1.6, MAT.whiteGlow, [sx, fy + 6.0, z], [0, 0, 0], 0.1);
      glows.push({ p: [sx, fy + 5.6, z + 0.3], r: [0, 0, 0], s: [1.8, 0.14, 2.2] });
    }
    // gutter drainage pipes from deck edge down the pier
    for (const sx of [-11.4, 11.4]) {
      addPipe(b, MAT.hull,
        [sx - Math.sign(sx) * 1.1, fy - 0.6, z + 0.8],
        [sx, 1.2, z + 0.8], 0.34, 6, MAT.steel, 8);
    }
  }

  // ---------- Approach portal at z=-250 (open centre for the camera lane) ----------
  {
    const az = -250;
    for (const sx of [-17.5, 17.5]) {
      b.box(3.6, 31, 3.6, MAT.armorGrey, [sx, 15.5, az], [0, 0.1, 0], 0.8);
      b.box(4.8, 4.6, 4.8, MAT.armorBlue, [sx, 33.8, az], [0, 0.1, 0], 0.7);
      b.box(3.2, 2.1, 3.2, MAT.glassBlue, [sx, 36.8, az], [0, 0.1, 0], 0.4);
      b.geo(new THREE.TorusGeometry(2.6, 0.32, 8, 28), MAT.cyanGlow,
        [sx, 27.5, az], [Math.PI / 2, 0, 0]);
      for (let j = 0; j < 5; j++) {
        b.box(0.22, 1.0, 1.2, MAT.cyanSoft,
          [sx - Math.sign(sx) * 1.84, 6 + j * 5.2, az + 0.4], [0, 0, 0], 0);
        b.box(0.22, 1.0, 1.2, MAT.cyanSoft,
          [sx - Math.sign(sx) * 1.84, 6 + j * 5.2, az - 0.4], [0, 0, 0], 0);
      }
      addPipe(b, MAT.hull, [sx, 2.2, az], [sx, 28.0, az + 1.9], 0.5, 7, MAT.steel, 8);
    }
    // twin high trusses spanning the lane, well above camera height (~7 m)
    addTruss(b, MAT.steel, [-17.5, 30.5, az], [17.5, 30.5, az], 1.9, 5.2, 0.34, 0.17, MAT.steelBright);
    addTruss(b, MAT.steel, [-17.5, 34.2, az], [17.5, 34.2, az], 1.0, 5.2, 0.22, 0.11, MAT.hull);
    // suspended signal pods at mid-span, underside ~24 m
    for (const sx of [-7.0, 7.0]) {
      b.cyl(0.7, 1.3, 6.0, MAT.darkSteel, [sx, 27.6, az], [0, 0, 0], 14, false);
      b.box(2.8, 2.4, 3.0, MAT.armorBlue, [sx, 24.0, az], [0, 0, 0], 0.6);
      b.box(2.0, 0.9, 0.28, MAT.amberGlow, [sx, 23.4, az + 1.6], [0, 0, 0], 0.05);
    }
    // hazard chevrons and edge lamps on the apron below
    for (const sx of [-13.5, 13.5]) {
      b.geo(new THREE.TorusGeometry(5.4, 0.38, 8, 32), MAT.cyanGlow,
        [sx, 0.35, az], [Math.PI / 2, 0, 0]);
      b.box(4.2, 0.5, 9.2, MAT.hazard, [sx, 0.25, az], [0, 0, 0], 0.1);
    }
  }

  // ---------- Central process vent at (-64, 56, -432) ----------
  {
    const vx = -64, vz = -432, topY = 56;
    b.box(18, 6.2, 18, MAT.darkSteel, [vx, 3.1, vz], [0, 0.18, 0], 1.2);
    b.box(13, 7.0, 13, MAT.greebleCool, [vx, 9.0, vz], [0, 0.18, 0], 1.0);
    b.box(8.4, 4.2, 8.4, MAT.hull, [vx, 13.8, vz], [0, 0.18, 0], 0.8);
    const flueBot = 15.8, lipBot = 54.4;
    b.cyl(4.2, 5.4, lipBot - flueBot, MAT.hullDeep,
      [vx, (lipBot + flueBot) * 0.5, vz], [0, 0, 0], 24, false);
    b.cyl(6.4, 4.8, 1.2, MAT.steelBright, [vx, lipBot - 0.6, vz], [0, 0, 0], 24, false);
    b.cyl(7.2, 6.4, 1.6, MAT.steelBright, [vx, topY - 0.8, vz], [0, 0, 0], 24, false);
    b.geo(new THREE.TorusGeometry(6.9, 0.5, 8, 32), MAT.amberGlow,
      [vx, topY - 1.7, vz], [Math.PI / 2, 0, 0]);
    b.geo(new THREE.CircleGeometry(6.2, 32), MAT.emissiveBlack,
      [vx, topY - 0.02, vz], [-Math.PI / 2, 0, 0]);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + Math.PI / 4;
      addPipe(b, MAT.steel,
        [vx + Math.cos(a) * 5.8, 17.5 + k * 1.2, vz + Math.sin(a) * 5.8],
        [vx + Math.cos(a) * 12.6, 4.2, vz + Math.sin(a) * 12.6],
        0.5, 7, MAT.hull, 8);
      b.box(1.2, 7.5, 1.0, MAT.greebleWarm,
        [vx + Math.cos(a) * 6.4, 26 + k * 6, vz + Math.sin(a) * 6.4], [0, -a, 0], 0.22);
    }
    for (let yy = 23; yy < 52; yy += 9.5) {
      b.geo(new THREE.TorusGeometry(5.0, 0.4, 8, 28), MAT.steel,
        [vx, yy, vz], [Math.PI / 2, 0, 0]);
    }
    b.box(1.2, 6.0, 0.3, MAT.amberGlow, [vx, 48.4, vz + 4.3], [0, 0, 0], 0.05);
    const vl = new THREE.PointLight(0xffb573, 42, 70, 2);
    vl.position.set(vx, 54, vz);
    group.add(vl);
  }

  // ---------- Elevated service viaduct links above the apron ----------
  // These sit high above the low approach path and flank the apron skyline.
  const viaducts = [
    { x0: -190, x1: -32, z: -240, y: 38 },
    { x0: 32, x1: 190, z: -240, y: 38 },
    { x0: -260, x1: -60, z: -30, y: 44 }
  ];
  for (const v of viaducts) {
    addTruss(b, MAT.steel, [v.x0, v.y, v.z], [v.x1, v.y, v.z], 1.5, 11, 0.3, 0.15, MAT.steelBright);
    b.box(Math.abs(v.x1 - v.x0), 1.4, 5.0, MAT.armorGrey,
      [(v.x0 + v.x1) * 0.5, v.y + 2.2, v.z], [0, 0, 0], 0.35);
    b.box(Math.abs(v.x1 - v.x0) * 0.92, 0.3, 1.0, MAT.cyanSoft,
      [(v.x0 + v.x1) * 0.5, v.y + 3.05, v.z], [0, 0, 0], 0);
    for (const xx of [v.x0, v.x1]) {
      const colH = v.y - 0.8;
      b.box(2.6, colH, 2.6, MAT.armorGrey,
        [xx, colH * 0.5, v.z], [0, 0.1, 0], 0.6);
      b.box(3.8, 3.0, 3.8, MAT.armorBlue, [xx, colH - 1.5, v.z], [0, 0.1, 0], 0.5);
      b.box(1.4, 2.2, 1.4, MAT.glassBlue, [xx, v.y + 5.4, v.z], [0, 0.1, 0], 0.3);
    }
  }

  // Build merged geometry
  b.build(group, { shadow: true, receive: true, cast: true, name: 'rampStructure' });

  // Chevron lane glows (instanced)
  const glowGeo = box(1, 1, 1);
  const im = instanced(glowGeo, MAT.cyanGlow, glows, {
    shadow: false, name: 'rampChevronGlows'
  });
  if (im) { im.frustumCulled = false; group.add(im); }

  return { group, RAMP, rampEyeY, rampFloorY };
}
