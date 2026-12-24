// Skyline towers, gateway spires, beacon crowns and industrial smoke stacks.
// Crown tops deliberately land on the beacon/hearth coordinates used by fx.js.
import * as THREE from 'three';
import {
  Batch, rng, instanced, box,
  addTruss, addPipe
} from './geo.js';

// Beacon / halo crown tops (x, y, z, baseY, style).
const CROWN_TOPS = [
  [-352, 206, -74, 0, 'smoke'],
  [-336, 190, -128, 0, 'twin'],
  [-300, 186, -76, 0, 'spire'],
  [330, 222, -70, 0, 'smoke'],
  [366, 178, -186, 0, 'twin'],
  [302, 200, -120, 0, 'spire'],
  [212, 154, -210, 31, 'hangar'],
  [-208, 150, -196, 0, 'spire'],
  [-160, 190, -196, 0, 'halo'],
  [160, 206, -196, 0, 'halo'],
  [36, 154, -182, 0, 'gate'],
  [-36, 148, -182, 0, 'gate'],
  [-104, 62, -470, 0, 'pylon'],
  [104, 66, -470, 0, 'pylon'],
  [180, 56, 118, 0, 'port'],
  [-180, 48, 118, 0, 'port'],
  [420, 120, -310, 0, 'far'],
  [-420, 110, -310, 0, 'far'],
  [0, 72, 372, 0, 'port'],
  [0, 72, -102, 0, 'gateCenter']
];

// Factory smoke stack tops (x, yTop, z).
const STACK_TOPS = [
  [-352, 154, -74],
  [-314, 118, -118],
  [330, 170, -70],
  [372, 126, -186]
];

const WARM_ACCENT = new Set([2, 5, 9, 12, 14, 17]);

export function kurTowers(parent, T, MAT) {
  const rnd = rng(4411);
  const group = new THREE.Group();
  group.name = 'skylineTowers';
  parent.add(group);
  const b = new Batch();
  const lightWins = [], warmWins = [], whiteWins = [];
  const lamps = [];

  function addWindowBox(x, y, z, sx, sy, sz, kind) {
    const list = kind === 'w' ? warmWins : kind === 'x' ? whiteWins : lightWins;
    list.push({ p: [x, y, z], s: [sx, sy, sz], r: [0, 0, 0] });
  }

  function tierWindows(x, y, z, w, d, h, warmRatio, wincount = 2) {
    const dx = w * 0.5 + 0.08, dz = d * 0.5 + 0.08;
    for (let k = 0; k < wincount; k++) {
      const fy = (k + 0.5) / wincount - 0.5;
      const oy = fy * h * 0.68;
      const along = (k % 2 ? 0.22 : -0.22) * Math.min(w, d);
      const kind = rnd() < warmRatio ? 'w' : (rnd() < 0.15 ? 'x' : 'c');
      const ww = Math.max(0.9, Math.min(2.8, w * 0.14));
      const wh = Math.max(0.55, Math.min(1.3, h * 0.035));
      // front (+z) and back (-z)
      addWindowBox(x + along, y + oy, z + dz, ww, wh, 0.16, kind);
      addWindowBox(x - along, y + oy, z - dz, ww, wh, 0.16, kind);
      // sides (+x / -x)
      addWindowBox(x + dx, y + oy, z + along, 0.16, wh, ww, kind);
      addWindowBox(x - dx, y + oy, z - along, 0.16, wh, ww, kind);
    }
  }

  function crown(bx, by, topY, width, warm, style) {
    // Service gallery + lantern crown + antenna reaching exactly topY.
    const crownY = topY - 8;
    b.box(width * 1.45, 2.2, width * 1.45, MAT.steel,
      [bx, crownY, by], [0, 0.2, 0], 0.7);
    b.box(width * 1.12, 2.4, width * 1.12, MAT.armorBlue,
      [bx, crownY + 2.2, by], [0, 0.2, 0], 0.7);
    b.geo(new THREE.TorusGeometry(width * 0.92, 0.32, 8, 36), MAT.cyanGlow,
      [bx, crownY + 3.6, by], [Math.PI / 2, 0, 0]);
    b.geo(new THREE.TorusGeometry(width * 0.55, 0.22, 8, 28), warm ? MAT.amberGlow : MAT.whiteGlow,
      [bx, crownY + 4.5, by], [Math.PI / 2, 0, 0]);
    // platform rail posts
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.35;
      b.box(1.4, 2.2, 1.4, MAT.greebleCool,
        [bx + Math.cos(a) * width * 0.7, crownY + 1.4, by + Math.sin(a) * width * 0.7],
        [0, -a, 0], 0.3);
      b.box(0.5, 0.7, 0.7, warm ? MAT.amberGlow : MAT.cyanSoft,
        [bx + Math.cos(a) * width * 0.8, crownY + 3.4, by + Math.sin(a) * width * 0.8],
        [0, -a, 0], 0);
    }
    // Tapered mast from crown to beacon position
    const mastBot = crownY + 4.5;
    const mastH = Math.max(2.5, topY - mastBot - 1.3);
    b.cyl(Math.max(0.9, width * 0.10), Math.max(1.8, width * 0.22), mastH, MAT.steel,
      [bx, mastBot + mastH * 0.5, by], [0, 0, 0], 14, false);
    b.cyl(Math.max(0.4, width * 0.05), Math.max(0.55, width * 0.08), 1.0, MAT.darkSteel,
      [bx, mastBot + mastH + 0.3, by], [0, 0, 0], 10, false);
    // Cross arms near mast crown
    b.box(width * 0.8, 0.34, 0.34, MAT.steelBright, [bx, mastBot + mastH * 0.72, by], [0, 0.3, 0], 0);
    b.box(0.34, 0.34, width * 0.8, MAT.steelBright, [bx, mastBot + mastH * 0.60, by], [0, 0.3, 0], 0);
    // Beacon lamp shell exactly at top
    lamps.push({ p: [bx, topY, by], r: [0, 0, 0], s: [1, 1, 1] });
    if (style === 'halo') {
      b.geo(new THREE.TorusGeometry(5.4, 0.45, 8, 32), MAT.cyanGlow,
        [bx, topY - 2.0, by], [Math.PI / 2, 0, 0]);
    }
  }

  function spireTower(spec) {
    const [x, topY, z, baseY, style] = spec;
    const tall = topY - baseY;
    const width = style === 'far' ? 24 : style === 'gateCenter' ? 14 :
      style === 'hangar' ? 14 : style === 'port' ? 20 : tall > 150 ? 17 : 14;
    const warm = WARM_ACCENT.has(Math.round(x + z)) || style === 'port' || style === 'hangar';
    const matBody = tall > 170 ? MAT.armor : (tall > 100 ? MAT.armorGrey : MAT.hull);
    const matAlt = (style === 'far' || style === 'port') ? MAT.armorBlue : MAT.hullDeep;

    // Footing and plinth
    b.box(width * 1.55, 5.0, width * 1.55, MAT.darkSteel,
      [x, baseY + 2.5, z], [0, 0.12, 0], 1.0);
    b.box(width * 1.24, 6.0, width * 1.24, MAT.armorGrey,
      [x, baseY + 8.0, z], [0, 0.12, 0], 1.4);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.42;
      const px = x + Math.cos(a) * width * 1.15;
      const pz = z + Math.sin(a) * width * 1.15;
      b.box(4.4, 9.5, 4.4, MAT.greebleCool, [px, baseY + 5.0, pz], [0, -a, 0], 0.8);
      b.box(2.2, 2.0, 2.2, MAT.steelBright, [px, baseY + 10.6, pz], [0, -a, 0], 0.4);
      b.beam([px, baseY + 10.2, pz], [x + Math.cos(a) * width * 0.45, baseY + 18, z + Math.sin(a) * width * 0.45], 0.9, MAT.steel);
    }

    // Ground-level service pod / intake
    b.box(width * 1.85, 4.6, width * 0.95, MAT.hull,
      [x + width * 0.55, baseY + 2.5, z], [0, 0.12, 0], 1.1);
    b.box(width * 0.55, 2.8, 4.6, MAT.greebleWarm,
      [x, baseY + 3.2, z - width * 0.9], [0, 0.12, 0], 0.7);

    // Tiered shaft — three rectangular sections + shoulders
    const y0 = baseY + 11;
    const yTop = topY - 12;
    const H = Math.max(10, yTop - y0);
    const tiers = [
      [0.42, width, matBody],
      [0.30, width * 0.78, matAlt],
      [0.28, width * 0.54, MAT.armorFine]
    ];
    let curY = y0;
    for (let i = 0; i < tiers.length; i++) {
      const [frac, w, mat] = tiers[i];
      const h = H * frac;
      b.box(w, h, w, mat, [x, curY + h * 0.5, z], [0, 0.12, 0], Math.min(2.6, w * 0.16));
      // collar ring at the foot of this tier
      b.geo(new THREE.TorusGeometry(w * 0.68, 0.55, 8, 36), MAT.steelBright,
        [x, curY + 0.8, z], [Math.PI / 2, 0.12, 0]);
      // emissive belt band
      b.box(w * 1.03, 0.55, w * 1.03, i === 1 ? MAT.cyanSoft : MAT.whiteSoft,
        [x, curY + h * 0.18, z], [0, 0.12, 0], 0.1);
      // vertical structural ribs on each face
      for (let s = 0; s < 4; s++) {
        const a = s * Math.PI / 2;
        const rx = x + Math.sin(a + 0.12) * (w * 0.5 + 0.45);
        const rz = z + Math.cos(a + 0.12) * (w * 0.5 + 0.45);
        b.box(s % 2 === 0 ? 1.1 : 0.8, h * 0.94, s % 2 === 0 ? 0.9 : 1.2, MAT.greebleDeep,
          [rx + Math.cos(a) * 0.1, curY + h * 0.5, rz + Math.sin(a) * 0.1], [0, 0.12, 0], 0.2);
      }
      tierWindows(x, curY + h * 0.5, z, w, w, h, warm ? 0.35 : 0.12, tall > 120 ? 3 : 2);

      // service balcony between tiers
      if (i < tiers.length - 1) {
        const nextW = tiers[i + 1][1];
        const balW = Math.max(w, nextW) * 0.86;
        b.box(balW, 1.2, balW, MAT.darkSteel, [x, curY + h + 0.6, z], [0, 0.12, 0], 0.4);
        for (let p = 0; p < 3; p++) {
          const a = p * Math.PI * 2 / 3 + i;
          b.box(1.1, 1.2, 1.1, MAT.greebleWarm,
            [x + Math.cos(a) * balW * 0.42, curY + h + 1.4, z + Math.sin(a) * balW * 0.42],
            [0, -a, 0], 0.25);
        }
      }
      curY += h;
    }

    // Shoulder to crown
    b.box(width * 0.68, 4.2, width * 0.68, MAT.steel,
      [x, curY + 2.4, z], [0, 0.12, 0], 1.0);
    // upper observation pod
    b.box(width * 0.62, 7.0, width * 0.56, MAT.armorBlue,
      [x, curY + 8.2, z], [0, 0.12, 0], 1.2);
    b.box(width * 0.48, 2.2, width * 0.48, MAT.glassBlue,
      [x, curY + 13.0, z], [0, 0.12, 0], 0.8);
    tierWindows(x, curY + 10.0, z, width * 0.56, width * 0.56, 5.5, warm ? 0.5 : 0.2, 2);

    crown(x, z, topY, width * 0.62, warm, style);

    // Diagonal braces and external service duct reaching mid tower
    if (style !== 'hangar') {
      addPipe(b, MAT.steel,
        [x + width * 0.6, baseY + 2, z + width * 0.35],
        [x + width * 0.2, baseY + 34, z + width * 0.12], 0.55, 9, MAT.hull, 8);
      addTruss(b, MAT.steel, [x + width * 0.85, baseY + 3, z - width * 0.8],
        [x + width * 0.15, baseY + 31, z - width * 0.3], 0.9, 6.5, 0.22, 0.11, MAT.steelBright);
    }
  }

  function smokeStack(x, topY, z, withSpire) {
    // Dedicated flared industrial stack; top opening exactly at (x, topY, z).
    const baseW = 12.5;
    b.box(baseW * 1.8, 4.2, baseW * 1.8, MAT.darkSteel, [x, 2.1, z], [0, 0.25, 0], 0.9);
    b.box(baseW * 1.3, 9.0, baseW * 1.3, MAT.hull, [x, 8.2, z], [0, 0.25, 0], 1.4);
    // main cylindrical flue, tapering slightly
    const bodyH = topY - 12;
    b.cyl(4.6, 6.6, bodyH, MAT.hullDeep, [x, 12 + bodyH * 0.5, z], [0, 0, 0], 20, false);
    // heat bands / collars
    for (let i = 0; i < 6; i++) {
      const yy = 14 + i * (bodyH - 8) / 5;
      b.geo(new THREE.TorusGeometry(5.6, 0.42, 8, 28), i % 2 ? MAT.steel : MAT.steelBright,
        [x, yy, z], [Math.PI / 2, 0, 0]);
      if (i === 2 || i === 4) {
        b.geo(new THREE.TorusGeometry(5.7, 0.30, 8, 28), MAT.amberGlow,
          [x, yy + 1.6, z], [Math.PI / 2, 0, 0]);
      }
    }
    // service ladders / side ribs
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + 0.3;
      b.box(1.0, bodyH * 0.88, 0.8, MAT.steel,
        [x + Math.cos(a) * 6.0, 12 + bodyH * 0.44, z + Math.sin(a) * 6.0],
        [0, -a, 0], 0.2);
    }
    // flared lip: cone opens upward at topY
    b.cyl(7.4, 5.0, 2.2, MAT.steelBright, [x, topY - 2.9, z], [0, 0, 0], 22, false);
    b.cone(7.6, 2.6, MAT.steelBright, [x, topY - 0.9, z], [Math.PI, 0, 0], 22);
    b.geo(new THREE.TorusGeometry(5.9, 0.55, 8, 30), MAT.amberGlow,
      [x, topY - 3.8, z], [Math.PI / 2, 0, 0]);
    b.geo(new THREE.TorusGeometry(7.5, 0.36, 8, 30), MAT.darkSteel,
      [x, topY - 1.1, z], [Math.PI / 2, 0, 0]);
    // crown vent stays open; mounting arms for an upper spire
    if (withSpire) {
      // slender lattice neck rising from the flared rim to the beacon crown
      const neckBot = topY;
      const spireBot = topY + 12;
      const spireTop = withSpire; // beacon top Y
      // three slim outrigger masts around the flue
      for (let k = 0; k < 3; k++) {
        const a = k * Math.PI * 2 / 3 + 0.2;
        const ox = Math.cos(a) * 5.4, oz = Math.sin(a) * 5.4;
        addPipe(b, MAT.steelBright,
          [x + ox, neckBot - 6, z + oz], [x + ox * 0.55, spireBot, z + oz * 0.55],
          0.42, 10, MAT.steel, 8);
      }
      b.geo(new THREE.TorusGeometry(4.6, 0.7, 10, 30), MAT.steelBright,
        [x, spireBot - 0.5, z], [Math.PI / 2, 0, 0]);
      b.cyl(1.1, 2.6, spireTop - spireBot - 10, MAT.steel,
        [x, spireBot + (spireTop - spireBot - 10) * 0.5, z], [0, 0, 0], 16, false);
      crown(x, z, spireTop, 8.2, true, 'smoke');
    }
  }

  // Build every tower
  for (const spec of CROWN_TOPS) {
    // Smoke-stack beacon towers are built by smokeStack(); the central gateway
    // has its own bespoke structure below.
    if (spec[4] === 'smoke' || spec[4] === 'gateCenter') continue;
    spireTower(spec);
  }

  // The central gateway at z=-102: twin pylons, cross beam and beacon spire.
  // Keeps the approach lane clear at x≈0..17, y≈50..54.
  {
    const gz = -102;
    for (const sx of [-31, 31]) {
      b.box(8.2, 55, 8.2, MAT.armorGrey, [sx, 27.5, gz], [0, 0.08, 0], 1.8);
      b.box(6.2, 8, 6.2, MAT.armorBlue, [sx, 59, gz], [0, 0.08, 0], 1.2);
      b.box(5.0, 2.2, 5.0, MAT.glassBlue, [sx, 64.2, gz], [0, 0.08, 0], 0.7);
      b.geo(new THREE.TorusGeometry(4.0, 0.35, 8, 28), MAT.cyanGlow,
        [sx, 50, gz], [Math.PI / 2, 0, 0]);
      for (let j = 0; j < 6; j++) {
        addWindowBox(sx + 2.0, 8 + j * 7.5, gz + 4.2, 1.7, 1.1, 0.16, j % 3 === 0 ? 'w' : 'c');
        addWindowBox(sx - 2.0, 8 + j * 7.5, gz - 4.2, 1.7, 1.1, 0.16, j % 3 === 0 ? 'w' : 'c');
      }
      // braces back to apron pylons
      addPipe(b, MAT.steelBright, [sx, 40, gz], [sx * 1.55, 5, gz + 16], 0.62, 9, MAT.hull, 8);
      addTruss(b, MAT.steel, [sx, 50, gz], [sx * 1.2, 60, gz - 12], 0.8, 6, 0.24, 0.12, MAT.steelBright);
    }
    // beam spanning the two pylons, underside above the camera line
    b.box(67, 4.2, 6.8, MAT.steel, [0, 61.8, gz], [0, 0, 0], 1.2);
    b.box(42, 1.2, 5.0, MAT.cyanSoft, [0, 59.3, gz], [0, 0, 0], 0.3);
    // slim central pylon from ground up to the beam (lane stays clear)
    b.box(4.6, 56, 4.6, MAT.armor, [0, 28, gz], [0, 0, 0], 1.0);
    b.box(7.2, 5.2, 7.2, MAT.armorBlue, [0, 60.8, gz], [0, 0, 0], 1.3);
    b.box(5.4, 2.2, 5.4, MAT.glass, [0, 65.0, gz], [0, 0, 0], 0.6);
    b.geo(new THREE.TorusGeometry(4.6, 0.4, 8, 28), MAT.cyanGlow,
      [0, 67.6, gz], [Math.PI / 2, 0, 0]);
    b.cyl(0.9, 1.8, 3.4, MAT.steelBright, [0, 69.6, gz], [0, 0, 0], 12, false);
    lamps.push({ p: [0, 72, gz], r: [0, 0, 0], s: [1.2, 1.2, 1.2] });
    // side emitters on the beam
    for (const sx of [-18, 18]) {
      b.box(4.2, 2.4, 3.0, MAT.greebleWarm, [sx, 64.2, gz], [0, 0, 0], 0.5);
      b.box(2.6, 1.1, 1.4, MAT.warmGlow, [sx, 63.4, gz + 1.7], [0, 0, 0], 0.1);
    }
    addWindowBox(-18, 56, gz + 3.5, 4.2, 1.3, 0.18, 'c');
    addWindowBox(18, 56, gz + 3.5, 4.2, 1.3, 0.18, 'c');
  }

  // Industrial smoke stacks (two of them feed the beacon towers at same x,z)
  smokeStack(-314, 118, -118, 0);
  smokeStack(372, 126, -186, 0);
  // these two share their x,z with a beacon tower. Their flues end at the
  // smoke-source heights and continue as upper spires to the beacon crowns.
  smokeStack(-352, 154, -74, 206);
  smokeStack(330, 170, -70, 222);

  // Extra skyline accents: thin relay masts and low service chimneys (not beacon tops)
  const masts = [
    [-240, 88, 20], [250, 74, 40], [-90, 68, 230], [95, 82, 250],
    [380, 62, -235], [-380, 70, -245], [0, 96, 180]
  ];
  for (const [mx, mh, mz] of masts) {
    b.cyl(0.7, 1.5, mh, MAT.steel, [mx, mh * 0.5, mz], [0, 0, 0], 12, false);
    b.box(5.0, 1.2, 5.0, MAT.armorGrey, [mx, 1.0, mz], [0, 0.2, 0], 0.5);
    for (let k = 0; k < 4; k++) {
      b.box(6.5, 0.35, 0.35, MAT.steelBright,
        [mx, 12 + k * (mh - 16) / 4, mz], [0, k * 0.5, 0], 0);
    }
    b.box(1.3, 1.6, 1.3, MAT.cyanGlow, [mx, mh - 1.6, mz], [0, 0, 0], 0.2);
    b.rod([mx, mh], [mx, mh + 4.5], 0.25, MAT.steelBright);
  }

  // Build merged hull geometry
  b.build(group, { shadow: true, receive: true, cast: true, name: 'towerHulls' });

  // Window instancing
  const winGeo = box(1, 1, 1);
  const mkInst = (mat, list, nm) => {
    if (!list.length) return;
    const im = instanced(winGeo, mat, list, { shadow: false, name: nm });
    if (im) { im.frustumCulled = false; group.add(im); }
  };
  mkInst(MAT.cyanWindow, lightWins, 'towerCyanWindows');
  mkInst(MAT.warmWindow, warmWins, 'towerWarmWindows');
  mkInst(MAT.whiteWindow, whiteWins, 'towerWhiteWindows');

  // Beacon crown lamps
  const lampGeo = new THREE.SphereGeometry(1.45, 14, 10);
  const lampInst = instanced(lampGeo, MAT.cyanGlow, lamps, {
    shadow: false, name: 'beaconCrownLamps'
  });
  if (lampInst) { lampInst.frustumCulled = false; group.add(lampInst); }

  // Local accent lighting on the main gateway / east hub / west hub
  const lights = [
    [0, 70, -102, 0x59d8ef, 120, 135, 2],
    [330, 215, -70, 0x8fe5ff, 145, 160, 2],
    [-352, 200, -74, 0x8fe5ff, 145, 160, 2],
    [36, 150, -182, 0xffcf9a, 90, 110, 2],
    [-36, 144, -182, 0xffcf9a, 90, 110, 2],
    [302, 196, -120, 0x7fd8ec, 110, 150, 2],
    [-300, 182, -76, 0x7fd8ec, 110, 150, 2],
    [366, 174, -186, 0xffc18a, 100, 130, 2],
    [-336, 186, -128, 0xffc18a, 100, 130, 2],
    [0, 68, 372, 0xffc37f, 100, 130, 2],
    [180, 54, 118, 0x7fd8ec, 70, 100, 2],
    [-180, 46, 118, 0x7fd8ec, 70, 100, 2],
    [160, 204, -196, 0x7fd8ec, 100, 130, 2],
    [-160, 188, -196, 0x7fd8ec, 100, 130, 2],
    [212, 150, -210, 0x7fd8ec, 80, 100, 2]
  ];
  for (const [x, y, z, col, inten, dist, dec] of lights) {
    const pl = new THREE.PointLight(col, inten, dist, dec);
    pl.position.set(x, y, z);
    group.add(pl);
  }

  // A few connecting sky-rail bridges between upper galleries (not blocking camera)
  const skyLinks = [
    [[-352, 130, -74], [-336, 132, -128]],
    [[330, 152, -70], [302, 156, -120]],
    [[-36, 120, -182], [36, 124, -182]],
    [[160, 170, -196], [212, 118, -210]],
    [[-160, 156, -196], [-208, 112, -196]]
  ];
  for (const [a, c] of skyLinks) {
    addTruss(b, MAT.steel, a, c, 0.9, 8, 0.26, 0.12, MAT.steelBright);
    addPipe(b, MAT.steel, [a[0], a[1] + 1.2, a[2]], [c[0], c[1] + 1.2, c[2]], 0.3, 8, MAT.hull, 8);
  }
  // Second batch pass for the sky links added after the hull build.
  if (b.map.size) {
    b.build(group, { shadow: true, receive: true, cast: true, name: 'towerLinks' });
  }

  return { group, CROWN_TOPS, STACK_TOPS };
}
