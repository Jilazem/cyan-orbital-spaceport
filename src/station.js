// Orbital ring station and the long spine module it docks with.
// Deterministic, batched geometry; RING and LONG_MODULE are shared with fx.js.
import * as THREE from 'three';
import {
  Batch, box, torus, sphere, rng, rr,
  addTruss, addTriTruss, addPipe, instanced, placed
} from './geo.js';

export const RING = {
  x: -120, y: 170, z: -1500, radius: 170,
  normal: new THREE.Vector3(0.20, 0.94, 0.28).normalize()
};

export const LONG_MODULE = { x: -370, y: 190, z: -1420 };

function windowStrip(b, mat, r, rad, y, len, a, th) {
  // Small emissive window band wrapped onto the outer rim of a habitat module.
  b.box(0.18, th, len, mat,
    [Math.cos(a) * r, y, Math.sin(a) * r], [0, -a, 0], 0);
}

export function buildStation(parent, T, MAT) {
  const rnd = rng(8801);
  const group = new THREE.Group();
  group.name = 'orbitalRingStation';
  parent.add(group);

  // ---------- Ring habitat ----------
  const ringGroup = new THREE.Group();
  ringGroup.name = 'habitatRing';
  ringGroup.position.set(RING.x, RING.y, RING.z);
  ringGroup.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0), RING.normal
  );
  group.add(ringGroup);

  const rb = new Batch();
  const glows = { cyan: [], white: [], warm: [] };

  // Main structural torus (in local XZ plane)
  rb.geo(torus(RING.radius, 17, 16, 112), MAT.armorGrey, [0, 0, 0], [Math.PI / 2, 0, 0]);
  rb.geo(torus(RING.radius + 21, 3.2, 8, 96), MAT.hull, [0, 0, 0], [Math.PI / 2, 0, 0]);
  rb.geo(torus(RING.radius - 17, 4.0, 8, 96), MAT.steelBright, [0, 0, 0], [Math.PI / 2, 0, 0]);
  rb.geo(torus(RING.radius, 23, 12, 64), MAT.darkSteel, [0, 0, 0], [Math.PI / 2, 0, 0]);

  // Habitat modules around the ring: 18 segments, three alternating hull styles.
  const moduleMats = [MAT.armor, MAT.armorBlue, MAT.armorGrey, MAT.hull, MAT.armorFine, MAT.greebleCool];
  const count = 18;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + 0.09;
    const ca = Math.cos(a), sa = Math.sin(a);
    const mMat = moduleMats[i % moduleMats.length];
    const rm = RING.radius + 1.0;
    // Main habitat capsule (radial depth along local X, tangent spread along local Z)
    rb.box(26, 22, 42, mMat, [ca * rm, 0, sa * rm], [0, -a, 0], 2.4);
    // Outer pressure cap
    rb.box(9, 13, 32, MAT.hull, [ca * (rm + 16), 0, sa * (rm + 16)], [0, -a, 0], 1.8);
    // Roof spine & service greebles
    rb.box(11, 3.4, 33, MAT.steel, [ca * rm, 12.7, sa * rm], [0, -a, 0], 0.8);
    for (let k = -1; k <= 1; k++) {
      const tang = k * 12.4;
      const tx = ca * rm - sa * tang;
      const tz = sa * rm + ca * tang;
      rb.box(5.4, 4.2, 8.2, MAT.greebleCool, [tx, 14.6, tz], [0, -a, 0], 0.6);
      rb.box(2.2, 1.2, 5.0, MAT.darkSteel, [tx, 15.4, tz], [0, -a, 0], 0.2);
    }
    // Windows on the outer face, two bands
    windowStrip(rb, i % 3 === 0 ? MAT.whiteWindow : MAT.cyanWindow,
      rm + 20.6, 0, 3.4, 30, a, 1.25);
    windowStrip(rb, i % 4 === 1 ? MAT.warmWindow : MAT.cyanWindow,
      rm + 20.6, 0, -3.4, 30, a, 1.25);
    // Cooling/service pack under each module
    rb.box(12, 6, 24, MAT.hullDeep, [ca * (rm - 19), -9, sa * (rm - 19)], [0, -a, 0], 1.1);

    // Every third module gets an exoskeleton docking cradle reaching outward
    if (i % 3 === 0) {
      const rc = RING.radius + 44;
      const cx = Math.cos(a + 0.09) * rc, cz = Math.sin(a + 0.09) * rc;
      const ca2 = Math.cos(a + 0.09), sa2 = Math.sin(a + 0.09);
      rb.box(15, 10, 24, MAT.armorBlue, [cx, 0, cz], [0, -(a + 0.09), 0], 1.6);
      rb.box(3.2, 3.0, 20, MAT.steelBright, [cx + ca2 * 9, 0, cz + sa2 * 9], [0, -(a + 0.09), 0], 0.4);
      rb.box(2.2, 7, 15, MAT.glassBlue, [cx, 6.2, cz], [0, -(a + 0.09), 0], 0.3);
      glows.cyan.push({
        p: [cx + ca2 * 10.5, 4.5, cz + sa2 * 10.5],
        r: [0, -(a + 0.09), 0],
        s: [0.35, 0.75, 9.5]
      });
      glows.warm.push({
        p: [cx - ca2 * 11.5, -3.8, cz - sa2 * 11.5],
        r: [0, -(a + 0.09), 0],
        s: [0.35, 0.55, 7.0]
      });
    }
  }

  // Spokes from hub to ring (triangular trusses + paired service pipes)
  const spokeAngles = [-0.52, 0.52, 1.57, 2.62, 3.66, 4.71, 5.76];
  for (const a of spokeAngles) {
    const ca = Math.cos(a), sa = Math.sin(a);
    const r0 = 36, r1 = RING.radius - 15;
    const A = [ca * r0, 0, sa * r0];
    const B = [ca * r1, 0, sa * r1];
    addTriTruss(rb, MAT.steel, A, B, 1.55, 10.5, 0.34, 0.17, MAT.steelBright);
    const off = [-sa * 2.4, ca * 2.4];
    addPipe(rb, MAT.steelBright,
      [A[0] + off[0], 1.1, A[2] + off[1]],
      [B[0] + off[0], 1.1, B[2] + off[1]], 0.36, 14, MAT.hull, 8);
    addPipe(rb, MAT.steel,
      [A[0] - off[0], -1.1, A[2] - off[1]],
      [B[0] - off[0], -1.1, B[2] - off[1]], 0.30, 16, MAT.hull, 8);
    // Utility clamps where the spoke meets the rim
    rb.box(8.2, 8.2, 8.2, MAT.greebleCool,
      [ca * (RING.radius - 3), 0, sa * (RING.radius - 3)], [0, -a, 0], 0.9);
    rb.box(2.0, 0.7, 6.0, MAT.cyanGlow,
      [ca * (RING.radius + 15), 7.2, sa * (RING.radius + 15)], [0, -a, 0], 0.1);
  }

  // Central hub
  rb.cyl(28, 35, 50, MAT.armor, [0, 1, 0], [0, 0, 0], 32, false);
  rb.cyl(31, 31, 7, MAT.darkSteel, [0, 27, 0], [0, 0, 0], 32, false);
  rb.cyl(23, 23, 9, MAT.armorBlue, [0, -25, 0], [0, 0, 0], 32, false);
  rb.geo(torus(36, 3.0, 10, 48), MAT.steelBright, [0, 4, 0], [Math.PI / 2, 0, 0]);
  rb.geo(torus(27, 4.0, 10, 48), MAT.hull, [0, 26, 0], [Math.PI / 2, 0, 0]);
  rb.geo(torus(20, 3.2, 10, 40), MAT.steel, [0, -30, 0], [Math.PI / 2, 0, 0]);
  // Hub upper command tower
  rb.box(16, 18, 16, MAT.armorFine, [0, 45, 0], [0, 0.3, 0], 2.2);
  rb.box(12, 8, 12, MAT.glassBlue, [0, 58, 0], [0, 0.3, 0], 1.2);
  rb.cyl(5.2, 9.8, 10, MAT.hull, [0, 65, 0], [0, 0, 0], 20, false);
  rb.cone(1.8, 23, MAT.steelBright, [0, 82, 0], [0, 0, 0], 12);
  rb.geo(torus(21, 2.2, 8, 40), MAT.cyanGlow, [0, 39, 0], [Math.PI / 2, 0, 0]);
  // Hub lower docking spire
  rb.cyl(9, 14, 22, MAT.hullDeep, [0, -40, 0], [0, 0, 0], 24, false);
  rb.cyl(5, 8, 16, MAT.darkSteel, [0, -58, 0], [0, 0, 0], 20, false);
  rb.geo(torus(11, 1.6, 8, 32), MAT.cyanGlow, [0, -50, 0], [Math.PI / 2, 0, 0]);
  rb.cone(2.5, 14, MAT.steel, [0, -73, 0], [Math.PI, 0, 0], 12);
  // Six rounded hub portholes around the equator
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 + 0.2;
    rb.box(7, 9, 7, MAT.armorBlue,
      [Math.cos(a) * 32, 3, Math.sin(a) * 32], [0, -a, 0], 1.4);
    rb.box(4.4, 0.35, 4.4, MAT.cyanWindow,
      [Math.cos(a) * 35.2, 3, Math.sin(a) * 35.2], [0, -a, 0], 0.15);
    rb.box(3.4, 0.30, 3.4, MAT.warmWindow,
      [Math.cos(a) * 35.2, 7.2, Math.sin(a) * 35.2], [0, -a, 0], 0.15);
  }

  // Broad equatorial radiator/antenna fins around hub (4 cardinal fins)
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const ca = Math.cos(a), sa = Math.sin(a);
    rb.box(36, 1.0, 22, MAT.navy,
      [ca * 49, 6, sa * 49], [0, -a, 0.05], 0.2);
    rb.box(36, 0.25, 1.4, MAT.cyanSoft,
      [ca * 49, 7.1, sa * 49], [0, -a, 0.05], 0);
    rb.box(36, 0.25, 1.4, MAT.cyanSoft,
      [ca * 49, 4.9, sa * 49], [0, -a, 0.05], 0);
    rb.box(4.4, 3.0, 4.4, MAT.greebleWarm,
      [ca * 34, 6, sa * 34], [0, -a, 0], 0.5);
  }

  // Small surface details: rim greeble blocks
  for (let i = 0; i < 36; i++) {
    const a = i / 36 * Math.PI * 2 + 0.04;
    const ca = Math.cos(a), sa = Math.sin(a);
    const useWarm = i % 5 === 0;
    rb.box(5.0, 3.6, 7.2, useWarm ? MAT.greebleWarm : MAT.greebleCool,
      [ca * (RING.radius + 17), 12.0, sa * (RING.radius + 17)], [0, -a, 0], 0.7);
    rb.box(5.0, 3.0, 6.0, MAT.greebleDeep,
      [ca * (RING.radius + 17), -12.4, sa * (RING.radius + 17)], [0, -a, 0], 0.7);
    if (i % 2 === 0) {
      rb.box(3.2, 0.5, 5.0, MAT.cyanWindow,
        [ca * (RING.radius + 22.0), 5.5, sa * (RING.radius + 22.0)], [0, -a, 0], 0.1);
    }
  }

  rb.build(ringGroup, { shadow: true, receive: true, cast: true, name: 'ringHull' });

  // Glow strips as instanced boxes (keeps draw calls tiny)
  const glowGeo = box(1, 1, 1);
  const cyanInst = instanced(glowGeo, MAT.cyanSoft, glows.cyan, {
    colors: null, name: 'ringCyanStrips'
  });
  if (cyanInst) { cyanInst.frustumCulled = false; ringGroup.add(cyanInst); }
  const warmInst = instanced(glowGeo, MAT.warmSoft, glows.warm, {
    colors: null, name: 'ringWarmStrips'
  });
  if (warmInst) { warmInst.frustumCulled = false; ringGroup.add(warmInst); }

  // Local ring lights (U-shaped rim illuminators)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pl = new THREE.PointLight(i % 2 ? 0x77d6ef : 0xffcf9a, 36, 90, 2);
    pl.position.set(Math.cos(a) * (RING.radius + 14), 18, Math.sin(a) * (RING.radius + 14));
    ringGroup.add(pl);
  }

  // ---------- Long spine module ----------
  const moduleGroup = new THREE.Group();
  moduleGroup.name = 'longModule';
  moduleGroup.position.set(LONG_MODULE.x, LONG_MODULE.y, LONG_MODULE.z);
  moduleGroup.rotation.set(0.10, 0.32, -0.18);
  group.add(moduleGroup);

  const mb = new Batch();
  const mGlow = [];

  // Core spine, local axis along +Z
  mb.cyl(8.5, 10.5, 206, MAT.hullDeep, [0, 0, 0], [Math.PI / 2, 0, 0], 28, false);
  mb.cyl(11, 13.5, 38, MAT.armor, [0, 0, -80], [Math.PI / 2, 0, 0], 26, true);
  mb.cyl(10.5, 12.5, 42, MAT.armorBlue, [0, 0, -18], [Math.PI / 2, 0, 0], 26, true);
  mb.cyl(12.5, 9.0, 38, MAT.armorGrey, [0, 0, 46], [Math.PI / 2, 0, 0], 26, true);
  mb.cyl(9.5, 7.5, 26, MAT.armorWarm, [0, 0, 88], [Math.PI / 2, 0, 0], 24, true);

  // Segmented collars and clamps along the spine
  for (let k = -5; k <= 5; k++) {
    const z = k * 18.5;
    mb.geo(torus(13.2, 1.7, 8, 40), k % 2 ? MAT.steelBright : MAT.hull,
      [0, 0, z], [0, 0, 0]);
    mb.box(17, 4.2, 6.8, k % 3 === 0 ? MAT.greebleCool : MAT.greebleDeep,
      [0, 0, z + 2.5], [0, 0, 0.2], 1.0);
    mb.box(6.0, 6.0, 9.0, MAT.greebleWarm, [0, 13.4, z], [0, 0.2, 0], 0.8);
  }

  // Twin outrigger trusses flanking the spine
  addTruss(mb, MAT.steel, [-17, 0, -98], [-17, 0, 98], 1.6, 15, 0.36, 0.18, MAT.steelBright);
  addTruss(mb, MAT.steel, [17, 0, -98], [17, 0, 98], 1.6, 15, 0.36, 0.18, MAT.steelBright);
  addTruss(mb, MAT.steel, [-17, 7, -56], [-17, 7, 62], 1.1, 13, 0.26, 0.13, MAT.hull);
  addTruss(mb, MAT.steel, [17, 7, -56], [17, 7, 62], 1.1, 13, 0.26, 0.13, MAT.hull);

  // Cross links between spine and outriggers
  for (let z = -84; z <= 84; z += 28) {
    mb.beam([-17, 0, z], [-10, 0, z + 3], 0.55, MAT.steelBright);
    mb.beam([17, 0, z], [10, 0, z + 3], 0.55, MAT.steelBright);
    mb.beam([-17, 7, z], [-11, 6, z + 2], 0.4, MAT.steel);
    mb.beam([17, 7, z], [11, 6, z + 2], 0.4, MAT.steel);
  }

  // Solar / radiator wings (large dark panels with bright edge rails)
  for (const side of [-1, 1]) {
    for (const zz of [-38, 16, 66]) {
      const len = zz > 50 ? 34 : 42;
      mb.box(48, 0.55, len, MAT.navy,
        [side * 43, 0, zz], [0, 0, side * 0.06], 0.2);
      mb.box(49, 0.20, 1.1, MAT.cyanSoft,
        [side * 43, 1.0, zz - len * 0.5 + 1.2], [0, 0, side * 0.06], 0);
      mb.box(49, 0.20, 1.1, MAT.cyanSoft,
        [side * 43, 1.0, zz + len * 0.5 - 1.2], [0, 0, side * 0.06], 0);
      mb.box(1.2, 1.6, 5.2, MAT.steelBright,
        [side * 19, 0, zz], [0, 0, side * 0.06], 0.2);
    }
  }
  // Vertical radiator plates near the middle
  for (const yy of [-25, 25]) {
    mb.box(34, 0.55, 44, MAT.navy, [0, yy, -12], [0.05, 0, 0], 0.2);
    mb.box(1.1, 0.35, 45, MAT.cyanSoft, [yy > 0 ? 17 : -17, yy, -12], [0.05, 0, 0], 0);
  }

  // Habitat pods ringed around the spine
  const podAngles = [0.4, 1.75, 2.9, 4.2, 5.4];
  for (const a of podAngles) {
    const ca = Math.cos(a), sa = Math.sin(a);
    for (const zz of [-52, 34]) {
      mb.cyl(6.4, 7.8, 17, MAT.armorFine,
        [ca * 18, sa * 18, zz], [0, 0, 0.3], 18, false);
      mb.sphere(6.0, MAT.armorBlue, [ca * 19.5, sa * 19.5, zz + 8.5], 1, 18, 12);
      mb.box(1.4, 0.4, 4.5, a < 2.5 ? MAT.cyanWindow : MAT.warmWindow,
        [ca * 24.6, sa * 24.6, zz], [0, 0, -a], 0.1);
      mb.geo(torus(7.0, 0.8, 8, 32), MAT.steel,
        [ca * 18, sa * 18, zz - 8], [-Math.PI / 2, 0, a]);
    }
  }

  // Docking hatches at both ends, with luminous rings
  mb.cyl(10, 13, 16, MAT.hull, [0, 0, -105], [Math.PI / 2, 0, 0], 24, false);
  mb.cone(4.2, 16, MAT.steelBright, [0, 0, -122], [Math.PI / 2, 0, 0], 16);
  mb.geo(torus(12.4, 0.7, 8, 40), MAT.cyanGlow, [0, 0, -112], [0, 0, 0]);
  mb.cyl(8, 12, 16, MAT.hull, [0, 0, 105], [Math.PI / 2, 0, 0], 24, false);
  mb.geo(torus(12.4, 0.7, 8, 40), MAT.whiteGlow, [0, 0, 114], [0, 0, 0]);
  mb.box(18, 8, 4, MAT.armorBlue, [0, 0, 118], [0, 0, 0.2], 1.2);
  mb.cone(3.0, 12, MAT.steel, [0, 0, 127], [Math.PI / 2, 0, 0], 12);

  // Dishes and antenna masts
  mb.dish(10, MAT.armorFine, [0, 20, 72], [0.2, 0, 0]);
  mb.dish(7, MAT.armorGrey, [12, -16, -32], [0, 0, 0.8]);
  mb.rod([-17, 7, 84], [-17, 13, 104], 0.35, MAT.steelBright);
  mb.rod([17, 7, 84], [17, 13, 104], 0.35, MAT.steelBright);
  mb.cone(2.4, 10, MAT.greebleWarm, [-17, 13, 104], [0, 0, 0], 12);
  mb.cone(2.4, 10, MAT.greebleWarm, [17, 13, 104], [0, 0, 0], 12);

  // Name / ident blocks on the hull
  mb.box(8.2, 5.4, 2.6, MAT.creamPanel, [0, 13.2, -12], [0.2, 0, 0], 0.6);
  mb.box(5.0, 1.4, 0.3, MAT.amberGlow, [0, 13.2, -10.6], [0.2, 0, 0], 0);

  mb.build(moduleGroup, { shadow: true, receive: true, cast: true, name: 'longModuleHull' });

  // Rows of small windows along the spine (instanced, cyan + warm emissive sets)
  const winGeo = box(1.3, 0.28, 2.2);
  const cyanWins = [], warmWins = [];
  for (let i = 0; i < 22; i++) {
    const z = -88 + i * 8.2;
    const warm = i % 5 === 3;
    for (const yy of [10.8, -10.8]) {
      const item = {
        p: [(i % 2 ? 3.5 : -3.5), yy, z],
        r: [yy > 0 ? 0.2 : -0.2, 0, 0],
        s: [1, 1, 1]
      };
      (warm ? warmWins : cyanWins).push(item);
    }
  }
  const cyanWinInst = instanced(winGeo, MAT.cyanWindow, cyanWins, {
    shadow: false, colors: null, name: 'longModuleCyanWindows'
  });
  if (cyanWinInst) { cyanWinInst.frustumCulled = false; moduleGroup.add(cyanWinInst); }
  const warmWinInst = instanced(winGeo, MAT.warmWindow, warmWins, {
    shadow: false, colors: null, name: 'longModuleWarmWindows'
  });
  if (warmWinInst) { warmWinInst.frustumCulled = false; moduleGroup.add(warmWinInst); }
  // Bright pacing lights along outriggers
  const paceGeo = box(1.0, 0.55, 3.2);
  const paceList = [];
  for (let i = 0; i < 9; i++) {
    const z = -80 + i * 20;
    for (const side of [-1, 1]) {
      paceList.push({ p: [side * 17.4, 0.3, z], r: [0, 0, 0], s: [1, 1, 1] });
    }
  }
  const paceInst = instanced(paceGeo, MAT.cyanGlow, paceList, {
    shadow: false, colors: null, name: 'modulePaceLights'
  });
  if (paceInst) { paceInst.frustumCulled = false; moduleGroup.add(paceInst); }

  // Module framing lights
  for (const zz of [-70, 0, 70]) {
    const pl = new THREE.PointLight(zz === 0 ? 0x6ad5ee : 0xffcf9a, 45, 90, 2);
    pl.position.set(0, zz === 0 ? 26 : 0, zz === 0 ? 0 : zz + 25);
    moduleGroup.add(pl);
  }

  // A few small tenders docked on the module's flank (simple deterministic pods)
  const tenderGeo = new Batch();
  tenderGeo.box(15, 6.4, 9.0, MAT.hull, [-29, 6, 4], [0, 0, 0.32], 2.2);
  tenderGeo.cone(3.0, 8.0, MAT.steelBright, [-37, 6.8, 1], [0, 0, Math.PI / 2], 12);
  tenderGeo.box(4.0, 2.2, 4.0, MAT.glassBlue, [-25, 9.5, 4], [0, 0, 0.12], 0.5);
  tenderGeo.box(3.4, 3.6, 5.0, MAT.armorWarm, [-25, 3.2, -5], [0, 0, 0.2], 0.8);
  tenderGeo.build(moduleGroup, { shadow: true, receive: true, cast: true, name: 'moduleTender' });

  return { group, ringGroup, moduleGroup, RING, LONG_MODULE };
}
