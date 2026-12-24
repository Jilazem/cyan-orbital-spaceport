// Apron ground field, raised maglev guideways, landing pads, vent geysers and cryo tank farm.
// Ground surface sits at y=0 so crowd specs and the low camera approach stay unobstructed.
import * as THREE from 'three';
import {
  Batch, box, sphere, disc, torus, cyl, instanced,
  addPipe, addTruss, rng, rr, clamp, lerp
} from './geo.js';

export function kurApron(parent, T, MAT) {
  const group = new THREE.Group();
  group.name = 'apron';
  parent.add(group);
  const b = new Batch();
  const cyanPucks = [], warmPucks = [];
  const cyanWins = [], warmWins = [];
  const rnd = rng(4107);

  // ---------- Ground field: tiled slabs (keeps concrete map density even) ----------
  const tile = 35.92;
  for (let ix = 0; ix < 30; ix++) {
    const x = -540 + 18 + ix * 36;
    for (let iz = 0; iz < 29; iz++) {
      const z = -620 + 18 + iz * 36;
      const tone = ((ix * 7 + iz * 13) % 5 === 0) ? MAT.deck : MAT.concrete;
      b.box(tile, 0.9, tile, tone, [x, -0.45, z], [0, 0, 0], 0);
    }
  }

  // ---------- Central avenue tiles ----------
  const avenueRows = 26;
  const aveZ0 = -340, aveZ1 = 320;
  const rowLen = (aveZ1 - aveZ0) / avenueRows;
  for (let i = 0; i < avenueRows; i++) {
    const z = aveZ0 + (i + 0.5) * rowLen;
    const mat = i % 2 ? MAT.deck : MAT.deckFine;
    b.box(27.6, 0.12, rowLen - 0.18, mat, [0, -0.02, z], [0, 0, 0], 0.04);
    // cross seams
    b.box(26.0, 0.06, 0.24, MAT.darkSteel, [0, 0.025, z + rowLen * 0.5], [0, 0, 0], 0);
    // lane centre dashes + arrows
    for (let k = -3; k <= 3; k++) {
      b.box(0.26, 0.05, 2.4, MAT.whiteSoft,
        [0, 0.055, z + k * (rowLen / 7)], [0, 0, 0], 0);
    }
    for (const sx of [-13.3, 13.3]) {
      b.box(0.34, 0.07, rowLen * 0.9, MAT.cyanSoft,
        [sx, 0.04, z], [0, 0, 0], 0);
    }
  }

  // Crowd plazas (very thin slabs, top ~0.015 so people at y=0 stay grounded)
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -130 : 14.4;
    const w = 115.6;
    const cx = side < 0 ? (-130 + 14.4) * 0.5 : (14.4 + 130) * 0.5;
    for (let i = 0; i < 10; i++) {
      const z = -318 + 14.4 + i * 28.8;
      b.box(w - 0.15, 0.05, 28.4, (i % 2 ? MAT.deckFine : MAT.deck),
        [cx, -0.012, z], [0, 0, 0], 0);
    }
  }

  // ---------- Raised maglev guideways ----------
  function guideway(x, z0, z1, topY, width, matDeck, edgeMat, markerMat) {
    const len = z1 - z0;
    const mid = (z0 + z1) * 0.5;
    const deckT = 0.46;
    b.box(width, deckT, len, matDeck, [x, topY - deckT * 0.5, mid], [0, 0, 0], 0.14);
    // support spine / feet
    const baseH = Math.max(0.12, topY - deckT);
    b.box(width * 0.84, baseH, len * 0.99, MAT.darkSteel,
      [x, baseH * 0.5, mid], [0, 0, 0], 0.06);
    // edge emissive rails
    for (const s of [-1, 1]) {
      const ex = x + s * (width * 0.5 - 0.28);
      b.box(0.34, 0.09, len * 0.985, edgeMat, [ex, topY + 0.015, mid], [0, 0, 0], 0);
      b.box(0.22, 0.16, len * 0.985, MAT.steelBright, [ex + s * 0.32, topY - 0.06, mid], [0, 0, 0], 0.03);
    }
    // centre dashed markers
    const dashes = Math.floor(len / 12);
    for (let i = 0; i < dashes; i++) {
      const z = z0 + 6 + i * 12;
      b.box(0.36, 0.06, 3.6, markerMat, [x, topY + 0.025, z], [0, 0, 0], 0);
    }
    // periodic guide feet with glow pucks
    const steps = Math.floor(len / 20);
    for (let i = 0; i <= steps; i++) {
      const z = z0 + i * (len / Math.max(1, steps));
      b.box(width * 1.16, 0.34, 2.2, MAT.armorGrey, [x, topY - 0.12, z], [0, 0, 0], 0.14);
      b.box(width * 0.5, 0.1, 2.8, MAT.cyanSoft, [x, topY - 0.31, z], [0, 0, 0], 0);
      for (const s of [-1, 1]) {
        cyanPucks.push({
          p: [x + s * (width * 0.5 - 0.28), topY + 0.09, z],
          r: [0, 0, 0], s: [0.5, 0.12, 1.6]
        });
      }
    }
  }
  // Lane A: ±16.2, z -330..420, top 0.88
  guideway(-16.2, -330, 420, 0.88, 4.4, MAT.deckFine, MAT.cyanGlow, MAT.cyanSoft);
  guideway(16.2, -330, 420, 0.88, 4.4, MAT.deckFine, MAT.cyanGlow, MAT.cyanSoft);
  // Lane B: ±62, z -230..230, top 0.95
  guideway(-62, -230, 230, 0.95, 4.8, MAT.deck, MAT.amberGlow, MAT.warmSoft);
  guideway(62, -230, 230, 0.95, 4.8, MAT.deck, MAT.amberGlow, MAT.warmSoft);
  // Lane C: ±112, z -260..240, top 0.92
  guideway(-112, -260, 240, 0.92, 4.6, MAT.deckFine, MAT.cyanGlow, MAT.whiteSoft);
  guideway(112, -260, 240, 0.92, 4.6, MAT.deckFine, MAT.cyanGlow, MAT.whiteSoft);

  // ---------- Landing pads ----------
  const pads = [
    [-150, -60, 13, 'cyan'], [150, -60, 13, 'amber'],
    [-150, 200, 14, 'amber'], [150, 200, 14, 'cyan'],
    [-70, 300, 12, 'cyan'], [70, 300, 12, 'amber']
  ];
  for (const [px, pz, pr, warm] of pads) {
    const rimGlow = warm ? MAT.warmGlow : MAT.cyanGlow;
    const ringMat = warm ? MAT.hazard : MAT.whiteSoft;
    b.cyl(pr, pr * 1.03, 0.14, MAT.armorGrey, [px, 0.07, pz], [0, 0, 0], 28);
    b.geo(disc(pr * 0.78, 32), MAT.deckPanel, [px, 0.145, pz], [-Math.PI / 2, 0, 0]);
    b.torus(pr - 1.4, 0.34, MAT.hazard, [px, 0.14, pz], [Math.PI / 2, 0, 0], 8, 42);
    b.torus(pr * 0.5, 0.16, rimGlow, [px, 0.17, pz], [Math.PI / 2, 0, 0], 8, 36);
    b.torus(pr * 0.34, 0.12, ringMat, [px, 0.17, pz], [Math.PI / 2, 0, 0], 8, 30);
    // pad edge light pucks
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      cyanPucks.push({
        p: [px + Math.cos(a) * (pr - 0.5), 0.22, pz + Math.sin(a) * (pr - 0.5)],
        r: [0, -a, 0], s: [0.55, 0.14, 1.2]
      });
    }
    // pad guide stripes
    for (const s of [-1, 1]) {
      b.box(0.35, 0.06, pr * 1.0, MAT.yellowPaint,
        [px + s * pr * 0.38, 0.16, pz], [0, 0, 0], 0);
    }
    b.box(pr * 1.5, 0.22, 0.5, MAT.steel, [px, 0.28, pz + pr * 0.72], [0, 0, 0], 0.1);
  }

  // ---------- Vent geysers (tops locked to fx steam sources) ----------
  function geyser(x, z, topY, r, warm) {
    const glowMat = warm ? MAT.warmSoft : MAT.cyanSoft;
    const trimMat = warm ? MAT.warmGlow : MAT.cyanGlow;
    const baseH = Math.max(0.28, topY - 0.55);
    // stepped basin
    b.cyl(r * 1.06, r * 1.18, 0.34, MAT.armorGrey, [x, 0.17, z], [0, 0, 0], 20);
    b.cyl(r * 0.86, r * 0.98, baseH, MAT.hull, [x, 0.34 + baseH * 0.5, z], [0, 0, 0], 20);
    b.torus(r * 0.92, 0.26, MAT.steelBright,
      [x, topY - 0.22, z], [Math.PI / 2, 0, 0], 8, 28);
    b.torus(r * 0.97, 0.14, trimMat,
      [x, topY - 0.10, z], [Math.PI / 2, 0, 0], 8, 32);
    b.geo(disc(r * 0.8, 26), MAT.emissiveBlack,
      [x, topY - 0.02, z], [-Math.PI / 2, 0, 0]);
    // grille vanes
    for (let k = -2; k <= 2; k++) {
      const w = Math.sqrt(Math.max(0.1, (r * 0.8) ** 2 - (k * 0.34 * r) ** 2)) * 2;
      b.box(w, 0.1, 0.24, MAT.darkSteel,
        [x, topY + 0.01, z + k * 0.34 * r], [0, 0, 0], 0);
    }
    // hazard ring around basin
    b.torus(r + 1.7, 0.24, MAT.hazard,
      [x, 0.09, z], [Math.PI / 2, 0, 0], 6, 36);
    // service flange and glow markers
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + 0.2;
      cyanPucks.push({
        p: [x + Math.cos(a) * (r + 0.9), 0.24, z + Math.sin(a) * (r + 0.9)],
        r: [0, -a, 0], s: [0.4, 0.12, 0.9]
      });
    }
    // small vent stacks around the rim for the low geysers
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + 0.55;
      const h = Math.max(0.45, topY - 0.65);
      b.cyl(0.36, 0.6, h, MAT.steel,
        [x + Math.cos(a) * r * 1.18, h * 0.5, z + Math.sin(a) * r * 1.18],
        [0, 0, 0], 10, false);
      b.box(0.5, 0.28, 0.5, glowMat,
        [x + Math.cos(a) * r * 1.18, h + 0.1, z + Math.sin(a) * r * 1.18], [0, 0, 0], 0);
    }
  }
  geyser(42, 60, 1.5, 4.4, false);
  geyser(-18, 128, 1.2, 3.8, false);
  geyser(196, 28, 2.2, 2.8, true);
  geyser(126, 146, 2.0, 3.0, true);
  geyser(-150, 96, 3.0, 3.4, true);

  // ---------- West cryo tank farm (legs leave the ground walkable for crew) ----------
  function cryoTank(x, z, topY, r, tone) {
    const cy = topY - r;
    const bottom = cy - r;
    const bodyMat = tone === 0 ? MAT.armorBlue : tone === 1 ? MAT.hull : MAT.armorGrey;
    // pressure sphere
    b.geo(sphere(r, 32, 22), bodyMat, [x, cy, z]);
    // frost belts (slices of the sphere)
    b.torus(r + 0.1, 0.55, MAT.steel, [x, cy, z], [Math.PI / 2, 0, 0], 10, 44);
    for (const lat of [-0.58, 0.56]) {
      const yy = cy + r * Math.sin(lat);
      const rr2 = r * Math.cos(lat);
      b.torus(rr2, 0.36, MAT.steelBright,
        [x, yy, z], [Math.PI / 2, 0, 0], 8, 38);
    }
    // top cap collar
    b.torus(r * 0.30, 0.3, MAT.steelBright,
      [x, cy + r * 0.955, z], [Math.PI / 2, 0, 0], 8, 28);
    // support legs and cradle
    const legH = Math.max(1.6, bottom + 0.9);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
      const lx = x + Math.cos(a) * r * 0.7;
      const lz = z + Math.sin(a) * r * 0.7;
      b.box(1.25, legH, 1.25, MAT.armorGrey, [lx, legH * 0.5, lz], [0, -a, 0], 0.28);
      b.box(1.8, 0.42, 1.8, MAT.steel, [lx, 0.24, lz], [0, -a, 0], 0.12);
      b.box(0.2, legH * 0.55, 0.6, MAT.cyanSoft,
        [lx + Math.cos(a) * 0.66, legH * 0.46, lz + Math.sin(a) * 0.66], [0, -a, 0], 0);
      b.beam([lx, legH * 0.55, lz], [x + Math.cos(a) * r * 0.28, bottom + 0.5, z + Math.sin(a) * r * 0.28], 0.42, MAT.steelBright);
    }
    b.torus(r * 0.72, 0.42, MAT.steel, [x, bottom + 0.55, z], [Math.PI / 2, 0, 0], 8, 34);
    // skirt intake collar
    b.cyl(r * 0.55, r * 0.66, 1.2, MAT.hullDeep, [x, bottom + 0.25, z], [0, 0, 0], 22, false);
    b.torus(r * 0.6, 0.22, MAT.cyanSoft, [x, bottom - 0.2, z], [Math.PI / 2, 0, 0], 8, 30);
    // pipes and manifold
    addPipe(b, MAT.hull,
      [x + r * 0.62, cy - r * 0.44, z + r * 0.35],
      [x + r * 1.05, Math.max(1.0, bottom * 0.5), z + r * 1.2], 0.42, 6, MAT.steel, 8);
    addPipe(b, MAT.steel,
      [x - r * 0.65, cy - r * 0.45, z + r * 0.2],
      [x - r * 1.12, 1.1, z + r * 0.7], 0.36, 5, MAT.steelBright, 8);
    // ground manifold block
    b.box(2.4, 1.0, 2.4, MAT.greebleCool, [x + r * 1.05, 0.5, z + r * 1.2], [0, 0.25, 0], 0.2);
    // frost window bands on the sphere
    const lats = [-0.42, 0.0, 0.38];
    for (let li = 0; li < lats.length; li++) {
      const lat = lats[li];
      const yw = cy + r * Math.sin(lat);
      const radW = r * Math.cos(lat) + 0.06;
      const count = 14;
      for (let k = 0; k < count; k++) {
        if ((k + li * 3) % 4 === 0) continue;
        const lon = (k / count) * Math.PI * 2;
        const px = x + Math.cos(lon) * radW;
        const pz = z + Math.sin(lon) * radW;
        const item = { p: [px, yw, pz], r: [0, Math.PI / 2 - lon, 0], s: [0.72, 1.05, 0.16] };
        if ((k + li) % 5 === 0) warmWins.push(item); else cyanWins.push(item);
      }
    }
    // tank number band and warning lamps
    b.box(r * 0.8, 0.55, 0.3, MAT.hazard, [x, cy + 0.2, z + r * 0.93], [0, 0, 0], 0.05);
    cyanPucks.push({ p: [x, topY - 0.62, z], r: [0, 0, 0], s: [1.6, 0.28, 1.6] });
    b.torus(1.9, 0.24, MAT.whiteGlow, [x, topY - 0.42, z], [Math.PI / 2, 0, 0], 8, 24);
    // ground frost apron ring
    b.torus(r + 2.1, 0.2, tone === 1 ? MAT.cyanSoft : MAT.warmSoft,
      [x, 0.1, z], [Math.PI / 2, 0, 0], 6, 38);
  }
  cryoTank(-292, -52, 22, 7.8, 0);
  cryoTank(-252, -86, 26, 8.2, 1);
  cryoTank(-276, 38, 18, 6.2, 2);

  // Tank farm pipe bridge (raised above head height)
  addPipe(b, MAT.steel, [-292, 9.2, -52], [-252, 11.5, -86], 0.5, 7, MAT.hull, 10);
  addPipe(b, MAT.steel, [-252, 13.0, -86], [-276, 8.9, 38], 0.44, 8, MAT.hull, 10);
  addTruss(b, MAT.steel, [-326, 4.4, -126], [-326, 4.4, 72], 1.0, 6.2, 0.2, 0.1, MAT.steelBright);
  addPipe(b, MAT.cyanSoft, [-326.4, 4.4, -120], [-326.4, 4.4, 66], 0.26, 9, MAT.steel, 8);

  // ---------- Apron landmark sign gantry, mounted on the first ramp portal ----------
  const signs = [];
  function addSign(mat, w, h, x, y, z, rotY = 0, backing = true) {
    const geo = new THREE.PlaneGeometry(w, h);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.name = 'apronSign';
    group.add(mesh);
    signs.push(mesh);
    if (backing) {
      b.box(w + 1.4, h + 1.2, 0.35, MAT.darkSteel,
        [x, y, z - 0.24], [0, rotY, 0], 0.12);
      for (const sx of [-w * 0.36, w * 0.36]) {
        b.box(0.4, 0.34, 0.5, MAT.cyanGlow,
          [x + sx, y + h * 0.34, z + 0.24], [0, rotY, 0], 0);
        b.box(0.4, 0.34, 0.5, MAT.cyanGlow,
          [x + sx, y - h * 0.34, z + 0.24], [0, rotY, 0], 0);
      }
    }
    return mesh;
  }
  // Main APRON 04 board hanging under the first portal arch (z=-382)
  const signZ = -380.4;
  addSign(MAT.signApron, 13.2, 4.2, 0, 19.1, signZ);
  for (const sx of [-4.6, 4.6]) {
    b.box(0.55, 2.8, 0.55, MAT.steel, [sx, 22.0, signZ - 1.2], [0, 0, 0], 0.12);
  }
  // Side boards along the central avenue
  for (const [bx, bz] of [[-11.4, 66], [11.4, -128]]) {
    b.box(0.7, 4.8, 0.7, MAT.steel, [bx, 2.4, bz], [0, 0, 0], 0.15);
    b.box(1.8, 0.5, 1.6, MAT.armorGrey, [bx, 0.25, bz], [0, 0, 0], 0.12);
    b.box(4.6, 0.8, 0.4, MAT.steel, [bx, 4.6, bz], [0, 0, 0], 0.1);
    addSign(MAT.signApron, 4.4, 1.9, bx, 4.7, bz + 0.28, 0, false);
  }

  // ---------- Cargo crates and low freight pods outside walkable lanes ----------
  const crates = [
    [-188, 38, 12, 5.4, 6.8, 27], [-160, 112, 10, 4.8, 5.6, 18],
    [318, -108, 14, 5.6, 7.4, 12], [346, -72, 12, 4.6, 6.0, 22],
    [-208, 206, 13, 5.0, 6.4, 16], [242, 148, 12, 5.2, 5.8, 9]
  ];
  for (const [cx, cz, w, h, d, rot] of crates) {
    const grp = MAT.greebleWarm;
    b.box(w, h, d, grp, [cx, h * 0.5, cz], [0, rot, 0], 0.6);
    b.box(w * 0.82, 0.8, d * 0.86, MAT.armorGrey, [cx, h + 0.2, cz], [0, rot, 0], 0.3);
    b.box(w * 0.5, 0.5, 0.4, MAT.hazard, [cx + Math.cos(rot) * w * 0.5, h * 0.6, cz - Math.sin(rot) * d * 0.5 + 0.4], [0, rot, 0], 0.06);
    b.box(0.9, 0.7, 0.9, MAT.cyanSoft,
      [cx - Math.sin(rot) * d * 0.46, 1.6, cz + Math.cos(rot) * d * 0.46], [0, rot, 0], 0.1);
    cyanPucks.push({ p: [cx - Math.sin(rot) * d * 0.5, 2.4, cz + Math.cos(rot) * d * 0.5], r: [0, rot, 0], s: [1.2, 0.25, 1.2] });
    // small wheeled tug at one end
    b.box(w * 0.72, 1.2, 2.2, MAT.armorBlue,
      [cx + Math.cos(rot) * (w * 0.55 + 2.0), 0.7, cz - Math.sin(rot) * (w * 0.55 + 2.0)], [0, rot, 0], 0.3);
    for (const s of [-1, 1]) {
      b.cyl(0.55, 0.55, 0.42, MAT.rubber,
        [cx + Math.cos(rot) * (w * 0.55 + 2.0) + s * Math.sin(rot) * 1.0,
          0.55,
          cz - Math.sin(rot) * (w * 0.55 + 2.0) + s * Math.cos(rot) * 1.0],
        [Math.PI / 2, 0, rot + Math.PI / 2], 12, false);
    }
  }

  // ---------- Perimeter ground pucks and apron edge lamps ----------
  for (let z = -330; z <= 320; z += 24) {
    for (const x of [-48.5, 48.5]) {
      cyanPucks.push({ p: [x, 0.36, z], r: [0, 0, 0], s: [0.55, 0.34, 0.55] });
      b.box(0.34, 1.0, 0.34, MAT.steel, [x, 0.5, z], [0, 0, 0], 0.08);
    }
  }
  for (let z = -210; z <= 40; z += 34) {
    for (const x of [-92, 92]) {
      b.box(0.42, 1.25, 0.42, MAT.steel, [x, 0.625, z], [0, 0, 0], 0.1);
      warmPucks.push({ p: [x, 1.3, z], r: [0, 0, 0], s: [0.8, 0.32, 0.8] });
    }
  }

  // ---------- Build merged geometry ----------
  b.build(group, { shadow: true, receive: true, cast: true, name: 'apronHull' });

  const geoBox = box(1, 1, 1);
  const imC = instanced(geoBox, MAT.cyanGlow, cyanPucks, { shadow: false, name: 'apronCyanPucks' });
  if (imC) { imC.frustumCulled = false; group.add(imC); }
  const imW = instanced(geoBox, MAT.amberGlow, warmPucks, { shadow: false, name: 'apronWarmPucks' });
  if (imW) { imW.frustumCulled = false; group.add(imW); }

  const winGeo = box(1, 1, 1);
  const imCW = instanced(winGeo, MAT.cyanWindow, cyanWins, { shadow: false, name: 'tankCyanWindows' });
  if (imCW) { imCW.frustumCulled = false; group.add(imCW); }
  const imWW = instanced(winGeo, MAT.warmWindow, warmWins, { shadow: false, name: 'tankWarmWindows' });
  if (imWW) { imWW.frustumCulled = false; group.add(imWW); }

  // Local accent lights (kept few for forward-render light budget)
  const l1 = new THREE.PointLight(0x55d8f0, 55, 80, 2);
  l1.position.set(-286, 26, -30);
  group.add(l1);
  const l2 = new THREE.PointLight(0xffc58e, 36, 45, 2);
  l2.position.set(42, 4.2, 60);
  group.add(l2);

  return { group, guideways: { A: 0.88, B: 0.95, C: 0.92 }, signs };
}
