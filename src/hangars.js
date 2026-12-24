// East service hangars: twin ribbed bays with louver doors, readable facet signs,
// rooftop exhaust stacks locked to the fx steam sources, and lit gantries.
import * as THREE from 'three';
import {
  Batch, box, sphere, torus, disc, instanced,
  louver, addTruss, addPipe, rng, rr
} from './geo.js';

export function kurHangars(parent, T, MAT) {
  const group = new THREE.Group();
  group.name = 'hangars';
  parent.add(group);
  const b = new Batch();
  const cyanWin = [], warmWin = [], lampsCyan = [], lampsWarm = [];
  const signs = [];
  const rnd = rng(5279);

  function addSign(mat, w, h, x, y, z) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.name = 'hangarSign';
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
    signs.push(mesh);
    return mesh;
  }

  function addFacadeWindows(x0, x1, ys, z, sideSign) {
    for (let iy = 0; iy < ys.length; iy++) {
      for (let x = x0; x <= x1; x += 3.6) {
        const item = { p: [x, ys[iy], z], r: [0, 0, 0], s: [1.5, 0.75, 0.16] };
        if (rnd() < 0.24) warmWin.push(item); else cyanWin.push(item);
      }
    }
  }

  function addSideWindows(x, z0, z1, ys, dir) {
    for (let iy = 0; iy < ys.length; iy++) {
      for (let z = z0; z <= z1; z += 4.2) {
        const item = { p: [x + dir * 0.1, ys[iy], z], r: [0, Math.PI / 2, 0], s: [1.35, 0.7, 0.16] };
        if (rnd() < 0.22) warmWin.push(item); else cyanWin.push(item);
      }
    }
  }

  function ventStack(cx, cz, baseY, topY, r, matBand) {
    const h = topY - baseY;
    // throat body (open at the top so the plume can leave the stack)
    b.cyl(r, r * 1.16, h - 0.45, MAT.greebleDeep, [cx, baseY + (h - 0.45) * 0.5, cz], [0, 0, 0], 22, true);
    b.cyl(r * 1.2, r * 1.3, 0.55, MAT.steel, [cx, baseY + 0.28, cz], [0, 0, 0], 22, false);
    // dark throat floor just inside the lip
    b.geo(disc(r * 0.92, 22), MAT.emissiveBlack,
      [cx, topY - 0.5, cz], [-Math.PI / 2, 0, 0]);
    // lip collar sitting flush at locked top height
    b.torus(r * 1.02, 0.14, MAT.steelBright,
      [cx, topY - 0.14, cz], [Math.PI / 2, 0, 0], 8, 30);
    b.torus(r * 1.08, 0.3, matBand,
      [cx, topY - 0.48, cz], [Math.PI / 2, 0, 0], 8, 30);
    // cooling ribs / flanges
    for (const fy of [baseY + h * 0.34, baseY + h * 0.66]) {
      b.torus(r * 1.18, 0.26, MAT.steel,
        [cx, fy, cz], [Math.PI / 2, 0, 0], 8, 28);
    }
    // exhaust side louver banks
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI * 0.5 + Math.PI * 0.25;
      const px = cx + Math.cos(a) * r * 1.35;
      const pz = cz + Math.sin(a) * r * 1.35;
      b.box(2.4, 2.8, 1.0, MAT.armorGrey, [px, baseY + h * 0.28, pz], [0, -a + Math.PI * 0.5, 0], 0.2);
      louver(b, MAT.steelBright, MAT.armorBlue, 2.0, 2.3, 0.5, 5,
        [px + Math.cos(a) * 0.35, baseY + h * 0.28, pz + Math.sin(a) * 0.35],
        [0, Math.PI * 0.5 - a, 0], 0.65);
    }
    // feed duct from platform
    addPipe(b, MAT.hull, [cx + r * 1.15, baseY + 0.9, cz], [cx + r * 2.7, baseY - 1.4, cz + r * 0.6],
      0.52, 6, MAT.steel, 10);
  }

  function buildHangar(cfg) {
    const {
      cx, cz, w, d, wallH, upperH, topY, stackR, bandMat,
      doorW, doorH, doorY, doorLeaves, signY, signW, signH,
      openDoor, tone
    } = cfg;
    const frontZ = cz + d * 0.5;
    const backZ = cz - d * 0.5;
    const wallMat = tone === 0 ? MAT.armorGrey : MAT.armorBlue;
    const roofMat = tone === 0 ? MAT.armorBlue : MAT.armorGrey;
    const trimMat = tone === 0 ? MAT.steel : MAT.greebleCool;

    // Foundation skirt (keeps floor plane at ~0)
    b.box(w + 3.2, 1.0, d + 3.2, MAT.concrete, [cx, 0.35, cz], [0, 0, 0], 0.2);
    b.box(w + 1.8, 1.8, d + 1.8, MAT.darkSteel, [cx, 1.2, cz], [0, 0, 0], 0.35);

    // Main ribbed shell
    b.box(w, wallH, d, wallMat, [cx, 1.0 + wallH * 0.5, cz], [0, 0, 0], 0.7);
    // Base armour belt
    b.box(w + 1.0, 2.2, d + 1.0, MAT.armorGrey, [cx, 1.9, cz], [0, 0, 0], 0.3);

    // Vertical pilasters on all four faces
    const nx = Math.max(4, Math.round(w / 8.4));
    for (let i = 0; i <= nx; i++) {
      const px = cx - w * 0.5 + (i / nx) * w;
      for (const fz of [frontZ, backZ]) {
        b.box(1.35, wallH + 0.6, 1.1, trimMat,
          [px, 1.0 + wallH * 0.5, fz + (fz === frontZ ? 0.45 : -0.45)], [0, 0, 0], 0.25);
        b.box(0.34, wallH * 0.72, 0.34, MAT.cyanSoft,
          [px + 0.55, 1.0 + wallH * 0.48, fz + (fz === frontZ ? 1.06 : -1.06)], [0, 0, 0], 0);
      }
    }
    const nz = Math.max(4, Math.round(d / 9.2));
    for (let i = 0; i <= nz; i++) {
      const pz = cz - d * 0.5 + (i / nz) * d;
      for (const fx of [cx - w * 0.5, cx + w * 0.5]) {
        const dir = fx < cx ? -1 : 1;
        b.box(1.0, wallH + 1.2, 1.35, trimMat,
          [fx + dir * 0.45, 1.0 + wallH * 0.5, pz], [0, 0, 0], 0.25);
        // diagonal wall brace
        b.beam([fx + dir * 0.95, 2.2, pz - 3.0], [fx + dir * 0.95, 2.2 + wallH * 0.75, pz + 3.0], 0.32, MAT.steelBright);
      }
    }
    // Horizontal belt bands around the walls
    for (const by of [1.0 + wallH * 0.38, 1.0 + wallH * 0.78]) {
      b.box(w + 0.8, 0.7, d + 0.8, trimMat, [cx, by, cz], [0, 0, 0], 0.16);
    }

    // Front door surround pillars and header
    for (const sx of [-1, 1]) {
      b.box(1.9, doorH + 2.2, 2.0, trimMat,
        [cx + sx * (doorW * 0.5 + 1.4), doorY, frontZ + 0.7], [0, 0, 0], 0.32);
      b.box(0.45, doorH + 1.2, 0.45, MAT.hazard,
        [cx + sx * (doorW * 0.5 + 0.55), doorY, frontZ + 1.55], [0, 0, 0], 0.05);
    }
    const headerY = doorY + doorH * 0.5 + 1.0;
    b.box(doorW + 5.2, 1.5, 2.2, MAT.steel, [cx, headerY, frontZ + 0.65], [0, 0, 0], 0.3);
    b.box(doorW + 2.0, 0.45, 0.5, MAT.cyanGlow, [cx, headerY + 0.72, frontZ + 1.35], [0, 0, 0], 0);
    // Sill / threshold hazard plate
    b.box(doorW + 1.6, 0.42, 2.4, MAT.hazard, [cx, 0.45, frontZ + 0.65], [0, 0, 0], 0.12);

    // Front leaves (louvered sliding doors)
    if (doorLeaves === 2) {
      const leafW = doorW * 0.5 - 1.2;
      const gap = 2.4;
      for (const sx of [-1, 1]) {
        const lx = cx + sx * (leafW * 0.5 + gap * 0.5);
        // door leaf backing panel
        b.box(leafW, doorH, 0.65, MAT.armorBlue,
          [lx, doorY, frontZ + 0.35], [0, 0, 0], 0.2);
        // louver slats on the leaf
        louver(b, MAT.steelBright, sx < 0 ? MAT.armorGrey : MAT.armorFine,
          leafW - 0.4, doorH - 0.6, 0.55, Math.max(6, Math.round(doorH * 0.72)),
          [lx, doorY, frontZ + 0.78], [0, 0, 0], 0.72);
        // leaf edge cyan lock and hazard strip
        b.box(0.34, doorH * 0.9, 0.34, MAT.cyanGlow,
          [lx + sx * (leafW * 0.5 - 0.4), doorY, frontZ + 1.05], [0, 0, 0], 0);
        b.box(0.7, doorH * 0.86, 0.3, MAT.hazard,
          [lx - sx * (leafW * 0.5 - 0.7), doorY, frontZ + 0.78], [0, 0, 0], 0);
        // rail track above leaf
        b.box(leafW + 1.0, 0.32, 0.42, MAT.steel,
          [lx, doorY + doorH * 0.5 + 0.2, frontZ + 1.1], [0, 0, 0], 0.08);
        lampsCyan.push({ p: [lx - sx * (leafW * 0.5 - 1.0), doorY + doorH * 0.5 + 0.5, frontZ + 1.0], r: [0, 0, 0], s: [0.9, 0.4, 0.6] });
      }
      // warm glow spilling from the open central seam
      b.box(gap + 1.0, doorH * 0.9, 0.3, MAT.greebleDeep,
        [cx, doorY, frontZ + 0.05], [0, 0, 0], 0);
      for (let k = 0; k < 6; k++) {
        lampsWarm.push({
          p: [cx + (k < 3 ? -0.65 : 0.65), 2.2 + k * 1.9, frontZ + 0.45],
          r: [0, 0, 0], s: [0.55, 0.45, 0.4]
        });
      }
      // interior work-light spill behind the seam
      b.box(1.5, doorH * 0.74, 1.6, MAT.armorWarm,
        [cx, doorY, frontZ - 1.5], [0, 0, 0], 0.2);
    } else {
      // single enormous shutter door
      b.box(doorW, doorH, 0.7, MAT.armorBlue,
        [cx, doorY, frontZ + 0.35], [0, 0, 0], 0.2);
      louver(b, MAT.steelBright, MAT.armorGrey,
        doorW - 0.5, doorH - 0.6, 0.55, Math.max(7, Math.round(doorH * 0.8)),
        [cx, doorY, frontZ + 0.78], [0, 0, 0], 0.55);
      // hazard chevron hoops across the door
      for (const hx of [-doorW * 0.28, doorW * 0.28]) {
        b.box(1.0, doorH * 0.8, 0.3, MAT.hazard,
          [cx + hx, doorY, frontZ + 0.82], [0, 0, 0], 0);
      }
      b.box(doorW * 0.24, 0.5, 0.35, MAT.cyanGlow,
        [cx, doorY + doorH * 0.5 - 1.2, frontZ + 1.05], [0, 0, 0], 0);
      // shutter counterweight drums on header
      for (const sx of [-1, 1]) {
        b.cyl(1.0, 1.0, 2.6, MAT.steel,
          [cx + sx * (doorW * 0.5 - 0.2), headerY + 0.9, frontZ + 1.1],
          [0, 0, Math.PI / 2], 16, false);
      }
    }

    // Front readable facet sign on its own backing plate
    b.box(signW + 1.6, signH + 1.1, 0.36, MAT.darkSteel,
      [cx, signY, frontZ + 0.42], [0, 0, 0], 0.14);
    b.box(signW + 0.2, 0.26, 0.24, MAT.cyanGlow,
      [cx, signY + signH * 0.5 + 0.48, frontZ + 0.5], [0, 0, 0], 0);
    addSign(MAT.signHangar, signW, signH, cx, signY, frontZ + 0.68);

    // Upper monitor roof + curved barrel rib strips
    const slabY = 1.0 + wallH + 0.65;
    b.box(w + 2.4, 1.25, d + 2.4, roofMat, [cx, slabY, cz], [0, 0, 0], 0.45);
    // barrel roof strips across x, running full depth
    const strips = 9;
    for (let i = 0; i < strips; i++) {
      const fx = (i + 0.5) / strips - 0.5;
      const xs = cx + fx * (w + 1.0);
      const lift = (1 - (fx * 2) ** 2) * upperH * 0.55;
      const rot = -fx * 0.72;
      b.box((w + 1.0) / strips + 0.12, 1.0, d + 1.8, trimMat,
        [xs, slabY + 0.7 + lift * 0.5 + upperH * 0.15, cz], [0, 0, rot], 0.2);
      b.box(0.22, 0.2, d + 1.6, MAT.steelBright,
        [xs, slabY + 1.25 + lift * 0.55 + upperH * 0.15, cz], [0, 0, rot], 0);
    }
    // central monitor ridge deck (leaves exact stack centre free)
    const upTop = 1.0 + wallH + upperH + 1.15;
    const ridgeW = w * 0.36, ridgeD = d * 0.46;
    b.box(ridgeW, upperH * 0.6, ridgeD, roofMat, [cx, upTop - upperH * 0.3, cz], [0, 0, 0], 0.42);
    // ridge side chamfers/buttresses at four corners
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b.beam([cx + sx * ridgeW * 0.5, slabY + 0.9, cz + sz * ridgeD * 0.5],
        [cx + sx * ridgeW * 0.44, upTop - 0.2, cz + sz * ridgeD * 0.42], 0.55, MAT.steel);
      b.box(2.4, 1.4, 2.4, MAT.armorGrey,
        [cx + sx * (ridgeW * 0.5 + 1.4), slabY + 0.9, cz + sz * (ridgeD * 0.5 + 1.0)], [0, 0, 0], 0.25);
    }
    // rooftop service truss rails fore and aft
    addTruss(b, MAT.steel, [cx - w * 0.42, slabY + 1.6, frontZ - 4.2], [cx + w * 0.42, slabY + 1.6, frontZ - 4.2], 0.85, 5.2, 0.2, 0.1, MAT.steelBright);
    addTruss(b, MAT.steel, [cx - w * 0.42, slabY + 1.6, backZ + 4.2], [cx + w * 0.42, slabY + 1.6, backZ + 4.2], 0.85, 5.2, 0.2, 0.1, MAT.steelBright);

    // Crown platform + locked exhaust stack
    const platformH = Math.max(0.5, upTop - (1.0 + wallH + upperH * 0.72));
    b.box(14.0, platformH, 14.0, MAT.armorGrey, [cx, upTop - platformH * 0.5, cz], [0, 0, 0], 0.55);
    b.box(15.6, 0.5, 15.6, MAT.steel, [cx, upTop + 0.1, cz], [0, 0, 0], 0.2);
    // crown guy ribs
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI * 0.5 + Math.PI * 0.25;
      b.box(1.2, platformH + 0.8, 1.2, MAT.steelBright,
        [cx + Math.cos(a) * 8.6, upTop - platformH * 0.5, cz + Math.sin(a) * 8.6], [0, 0, 0], 0.25);
    }
    ventStack(cx, cz, upTop + 0.35, topY, stackR, bandMat);

    // Roof access ladders and service catwalk on the east side
    for (const sz of [-1, 1]) {
      const catZ = cz + sz * d * 0.32;
      b.box(3.2, 0.34, d * 0.26, MAT.steel,
        [cx + w * 0.5 + 2.2, 1.0 + wallH * 0.58, catZ], [0, 0, 0], 0.1);
      addRailingLocal(cx + w * 0.5 + 3.6, 1.0 + wallH * 0.58 + 0.2, catZ - d * 0.12, catZ + d * 0.12);
      addPipe(b, MAT.steel, [cx + w * 0.5 + 2.2, 1.0 + wallH * 0.58, catZ],
        [cx + w * 0.5 + 0.4, 1.0 + wallH * 0.58 + 2.4, catZ], 0.34, 5, MAT.hull, 8);
    }

    // Front corner light masts
    for (const sx of [-1, 1]) {
      const mx = cx + sx * (w * 0.5 + 2.6);
      const mz = frontZ + 3.6;
      b.box(0.75, 19, 0.75, MAT.steel, [mx, 9.5, mz], [0, 0, 0], 0.16);
      b.box(2.0, 0.6, 2.0, MAT.armorGrey, [mx, 0.3, mz], [0, 0, 0], 0.14);
      b.box(2.4, 0.55, 2.4, MAT.steelBright, [mx, 19.1, mz], [0, 0, 0], 0.12);
      lampsWarm.push({ p: [mx, 19.55, mz], r: [0, 0, 0], s: [1.05, 0.55, 1.05] });
      addTruss(b, MAT.steel, [mx, 17.0, mz], [cx + sx * (w * 0.5 - 4.0), 1.0 + wallH * 0.7, frontZ + 0.8], 0.75, 4.0, 0.2, 0.1, MAT.steelBright);
    }

    // Side wall windows and front strip windows outside the door leaves
    addFacadeWindows(cx - w * 0.5 + 3.0, cx - doorW * 0.5 - 2.0, [5.2, 9.0, 12.8, 16.0].filter(v => v < 1.0 + wallH - 1.4), frontZ + 0.32, -1);
    addFacadeWindows(cx + doorW * 0.5 + 2.0, cx + w * 0.5 - 3.0, [5.2, 9.0, 12.8, 16.0].filter(v => v < 1.0 + wallH - 1.4), frontZ + 0.32, 1);
    addSideWindows(cx - w * 0.5 - 0.15, cz - d * 0.5 + 6.0, cz + d * 0.5 - 6.0, [5.2, 9.2, 13.0].filter(v => v < 1.0 + wallH - 1.2), -1);
    addSideWindows(cx + w * 0.5 + 0.15, cz - d * 0.5 + 6.0, cz + d * 0.5 - 6.0, [5.2, 9.2, 13.0].filter(v => v < 1.0 + wallH - 1.2), 1);

    // Roof edge beacon lamps
    for (const sx of [-w * 0.34, -w * 0.12, w * 0.12, w * 0.34]) {
      for (const sz of [-d * 0.34, d * 0.34]) {
        lampsCyan.push({
          p: [cx + sx, slabY + 1.2, cz + sz],
          r: [0, 0, 0], s: [0.85, 0.42, 0.85]
        });
      }
    }
    // Small side annex / compressor block at the back corner
    const ax = cx + w * 0.28, az = backZ - 4.2;
    b.box(13.5, 7.0, 10.0, MAT.greebleCool, [ax, 3.7, az], [0, 0, 0], 0.38);
    b.box(14.6, 0.7, 11.0, MAT.steel, [ax, 7.35, az], [0, 0, 0], 0.18);
    for (let k = 0; k < 3; k++) {
      b.cyl(1.1, 1.25, 4.2, MAT.armorGrey,
        [ax - 4 + k * 4, 9.4, az + 1.2], [0, 0, 0], 14, false);
      b.torus(1.2, 0.2, MAT.cyanSoft,
        [ax - 4 + k * 4, 11.4, az + 1.2], [Math.PI / 2, 0, 0], 8, 20);
    }
    addPipe(b, MAT.hull, [ax, 7.0, az + 2.2], [cx + ridgeW * 0.3, 1.0 + wallH + 1.8, cz - ridgeD * 0.4], 0.5, 6, MAT.steel, 10);
    lampsCyan.push({ p: [ax, 7.9, az + 5.4], r: [0, 0, 0], s: [0.8, 0.35, 0.7] });
  }

  // Handrail helper local to hangar catwalks (straight segment, merged)
  function addRailingLocal(x, y, z0, z1) {
    const len = Math.abs(z1 - z0);
    const posts = Math.max(2, Math.round(len / 2.4) + 1);
    const midZ = (z0 + z1) * 0.5;
    for (let i = 0; i < posts; i++) {
      const z = z0 + (i / (posts - 1)) * (z1 - z0);
      b.box(0.09, 1.15, 0.09, MAT.steelBright, [x, y + 0.55, z], [0, 0, 0], 0);
    }
    for (const ry of [0.42, 1.12]) {
      b.box(0.1, 0.1, len, MAT.steelBright, [x, y + ry, midZ], [0, 0, 0], 0);
    }
  }

  // Hangar A: x~214, z~-190, roof stack top exactly y=31 (fx steam source)
  buildHangar({
    cx: 214, cz: -190, w: 64, d: 68, wallH: 17.8, upperH: 4.2, topY: 31,
    stackR: 4.1, bandMat: MAT.warmSoft,
    doorW: 35.0, doorH: 13.2, doorY: 7.6, doorLeaves: 2,
    signY: 17.3, signW: 15.2, signH: 2.8, openDoor: true, tone: 0
  });

  // Hangar B: x~288, z~-214, roof stack top exactly y=24 (fx steam source)
  buildHangar({
    cx: 288, cz: -214, w: 52, d: 56, wallH: 13.6, upperH: 3.0, topY: 24,
    stackR: 3.2, bandMat: MAT.cyanSoft,
    doorW: 30.0, doorH: 8.8, doorY: 5.2, doorLeaves: 1,
    signY: 12.95, signW: 13.4, signH: 2.3, openDoor: false, tone: 1
  });

  // ---------- Inter-hangar elevated service gantry + fuel lines ----------
  addTruss(b, MAT.steel, [246, 14.6, -155.3], [262, 13.2, -185.3], 1.0, 4.2, 0.22, 0.11, MAT.steelBright);
  addPipe(b, MAT.hull, [244, 13.8, -155.2], [261, 12.6, -185.2], 0.36, 6, MAT.cyanSoft, 10);
  addPipe(b, MAT.steel, [248, 4.0, -153.0], [262.0, 4.6, -183.0], 0.32, 7, MAT.steelBright, 8);
  // Gantry support masts in front of the gap (clear of the hangar staff zone)
  for (const [gx, gz, gy] of [[248, -150.5, 10.2], [258, -168.0, 12.0]]) {
    b.box(1.0, gy * 2, 1.0, MAT.steel, [gx, gy, gz], [0, 0, 0], 0.2);
    b.box(2.4, 0.5, 2.4, MAT.armorGrey, [gx, 0.28, gz], [0, 0, 0], 0.12);
    lampsCyan.push({ p: [gx, gy * 2 + 0.3, gz], r: [0, 0, 0], s: [0.9, 0.4, 0.9] });
  }
  // Freight apron hardstand between the bays and the apron lanes
  b.box(8.2, 0.14, 58, MAT.hazard, [253, 0.08, -96], [0, 0, 0], 0);
  for (let k = 0; k < 5; k++) {
    cyanWin.push({ p: [253, 0.2, -122 + k * 13], r: [Math.PI / 2, 0, 0], s: [1.8, 0.5, 0.12] });
  }

  // ---------- Build merged geometry ----------
  b.build(group, { shadow: true, receive: true, cast: true, name: 'hangarHull' });

  const geoBox = box(1, 1, 1);
  const imC = instanced(geoBox, MAT.cyanGlow, lampsCyan, { shadow: false, name: 'hangarCyanLamps' });
  if (imC) { imC.frustumCulled = false; group.add(imC); }
  const imW = instanced(geoBox, MAT.warmGlow, lampsWarm, { shadow: false, name: 'hangarWarmLamps' });
  if (imW) { imW.frustumCulled = false; group.add(imW); }
  const imWC = instanced(geoBox, MAT.cyanWindow, cyanWin, { shadow: false, name: 'hangarCyanWindows' });
  if (imWC) { imWC.frustumCulled = false; group.add(imWC); }
  const imWW = instanced(geoBox, MAT.warmWindow, warmWin, { shadow: false, name: 'hangarWarmWindows' });
  if (imWW) { imWW.frustumCulled = false; group.add(imWW); }

  // Interior/work light accents
  const lA = new THREE.PointLight(0xffd7a0, 44, 46, 2);
  lA.position.set(214, 8.0, -152.5);
  group.add(lA);
  const lB = new THREE.PointLight(0x6ee1f3, 30, 34, 2);
  lB.position.set(288, 10.4, -183.0);
  group.add(lB);

  return { group, doors: signs, stacks: [[214, 31, -190], [288, 24, -214]] };
}
