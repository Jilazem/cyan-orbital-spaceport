// Cyan Orbital Spaceport — Chapter 2 interior: control room between the arrival
// gallery (z=-831) and the terrace ramp head (z=-1016).
//
// Room reference: floor 44.9, ceiling 57.5, interior x -10..8, centre aisle at
// x=0.4 (the camera track runs x 0.6 -> 1.7 -> 0.6 -> 0).  A rear partition at
// z=-1012 carries the readable NH-12 / HORIZON display wall on its left bay and
// status / telemetry panels on its right bay, leaving a 7.2 m centre opening
// that lines up with the exit portal at z=-1016.  The camera never crosses the
// partition faces (x > -3.6), so the screens stay in view until the exit.
import * as THREE from 'three';
import { Batch } from './geo.js';
import { placePeople } from './humans.js';

const FLOOR = 44.9;
const CEIL = 57.5;
const X_MIN = -10;
const X_MAX = 8;
const Z0 = -831;
const Z1 = -1016;
const Z_PART = -1012;
const AISLE_X = 0.4;
const SCREEN_Z = -1011.4;

function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

// Rectangular portal frame around an opening [xL,xR] x [yB,yT].  Beams sit
// outside the opening so the passage stays clear and glows sit on the inner
// faces facing +z (toward the approaching camera).
function portalFrame(b, z, xL, xR, yB, yT, mat, thick, depth, bevel = 0.06) {
  const cx = (xL + xR) * 0.5;
  const h = yT - yB;
  const cy = (yB + yT) * 0.5;
  b.box(thick, h, depth, mat, [xL - thick * 0.5, cy, z], [0, 0, 0], bevel);
  b.box(thick, h, depth, mat, [xR + thick * 0.5, cy, z], [0, 0, 0], bevel);
  b.box((xR - xL) + thick * 2, thick, depth, mat, [cx, yT + thick * 0.5, z], [0, 0, 0], bevel);
}

// White seat built facing -z (toward the display wall).  Person spec p shares
// the same x/z anchor so the seated human sits over the cushion.
function seat(b, MAT, x, z) {
  b.box(0.64, 0.16, 0.6, MAT.whiteSeat, [x, 45.22, z], [0, 0, 0], 0.05);
  b.box(0.54, 0.26, 0.54, MAT.darkSteel, [x, 45.03, z + 0.02], [0, 0, 0], 0.04);
  b.box(0.64, 0.66, 0.12, MAT.whiteSeat, [x, 45.66, z + 0.31], [-0.1, 0, 0], 0.06);
  b.box(0.52, 0.15, 0.1, MAT.whiteSeat, [x, 46.0, z + 0.38], [-0.1, 0, 0], 0.04);
  for (const sx of [-1, 1]) {
    b.box(0.1, 0.45, 0.55, MAT.whiteSeat, [x + sx * 0.36, 45.5, z + 0.03], [0, 0, 0], 0.035);
    b.box(0.06, 0.06, 0.46, MAT.cyanGlow, [x + sx * 0.36, 45.24, z + 0.03], [0, 0, 0], 0.01);
  }
  b.box(0.28, 0.1, 0.2, MAT.darkSteel, [x, 45.13, z + 0.3], [-0.1, 0, 0], 0.02);
}

// Rigid pipe/conduit box with luminous core; used for ceiling runs and wall trays.
function lightRunX(b, MAT, x0, x1, y, z, w, h, mat) {
  const len = Math.abs(x1 - x0);
  b.box(len, h, w, mat, [(x0 + x1) * 0.5, y, z]);
}

export function kurControlRoom(parent, T, MAT) {
  const group = new THREE.Group();
  group.name = 'controlRoom';
  parent.add(group);

  const b = new Batch();
  const roomW = X_MAX - X_MIN; // 18
  const roomL = Z0 - Z1; // 185
  const roomCX = (X_MIN + X_MAX) * 0.5; // -1
  const roomCZ = (Z0 + Z1) * 0.5; // -923.5

  // ================================================================ shell
  // floor slab (top face 44.9) + structural belly
  b.box(roomW + 0.4, 0.7, roomL + 0.4, MAT.deck, [roomCX, FLOOR - 0.35, roomCZ], [0, 0, 0], 0.08);
  b.box(roomW + 0.8, 0.52, roomL + 0.4, MAT.hullDeep, [roomCX, FLOOR - 0.96, roomCZ], [0, 0, 0], 0.06);
  // underside keel girders under the slab edges
  for (const gx of [-6.6, -1.0, 4.6]) {
    b.box(0.42, 0.7, roomL - 6, MAT.steel, [gx, FLOOR - 1.55, roomCZ], [0, 0, 0], 0.05);
  }
  // ceiling plate (bottom face 57.5)
  b.box(roomW + 0.4, 0.46, roomL + 0.4, MAT.deck, [roomCX, CEIL + 0.23, roomCZ], [0, 0, 0], 0.04);
  b.box(roomW + 0.2, 0.3, roomL, MAT.hullDeep, [roomCX, CEIL + 0.62, roomCZ], [0, 0, 0], 0.05);

  // ================================================================ floor
  // polished centre aisle (kept slightly raised, camera never touches it)
  b.box(3.2, 0.08, roomL - 2, MAT.deckFine, [AISLE_X, FLOOR + 0.04, roomCZ], [0, 0, 0], 0.03);
  for (const sx of [-1, 1]) {
    b.box(0.22, 0.05, roomL - 2.4, MAT.cyanGlow, [AISLE_X + sx * 1.72, FLOOR + 0.075, roomCZ]);
    b.box(0.14, 0.045, roomL - 2.4, MAT.whiteGlow, [AISLE_X + sx * 1.42, FLOOR + 0.07, roomCZ]);
    // metallic lane trim
    b.box(0.44, 0.025, roomL - 2.4, MAT.steelBright, [AISLE_X + sx * 1.86, FLOOR + 0.06, roomCZ], [0, 0, 0], 0.03);
  }
  for (let z = -838; z > -1010; z -= 5.2) {
    b.box(0.24, 0.05, 1.2, MAT.whiteGlow, [AISLE_X, FLOOR + 0.095, z]);
  }
  // floor light channels hugging the two side walls
  b.box(0.26, 0.06, roomL - 4, MAT.cyanGlow, [X_MAX - 0.72, FLOOR + 0.03, roomCZ]);
  b.box(0.24, 0.06, roomL - 4, MAT.cyanGlow, [X_MIN + 0.72, FLOOR + 0.03, roomCZ]);
  // entry threshold plate under the gallery portal
  b.box(9.0, 0.06, 1.1, MAT.deckFine, [0, FLOOR + 0.03, -832.0], [0, 0, 0], 0.03);
  b.box(8.8, 0.07, 0.3, MAT.whiteGlow, [0, FLOOR + 0.07, -832.55]);
  // exit threshold strip
  b.box(6.8, 0.06, 0.35, MAT.whiteGlow, [0, FLOOR + 0.05, -1015.55]);

  // ================================================================ ceiling features
  // transverse structural ribs every 8 m (kept above head height)
  for (let z = -839; z > -1008; z -= 8) {
    b.box(roomW - 0.8, 0.48, 0.46, MAT.armorGrey, [roomCX, CEIL - 0.2, z], [0, 0, 0], 0.06);
    b.box(0.16, 0.1, 0.24, MAT.cyanSoft, [roomCX - 4.3, CEIL - 0.42, z]);
    b.box(0.16, 0.1, 0.24, MAT.cyanSoft, [roomCX + 3.9, CEIL - 0.42, z]);
  }
  // longitudinal cove lighting bands
  const coveDefs = [
    [-7.6, 0.5, MAT.whiteGlow],
    [-3.4, 0.24, MAT.cyanGlow],
    [1.6, 0.24, MAT.cyanGlow],
    [5.8, 0.5, MAT.whiteGlow]
  ];
  for (const [cx, w, mat] of coveDefs) {
    b.box(w, 0.12, roomL - 6, mat, [cx, CEIL - 0.06, roomCZ]);
    b.box(w + 0.28, 0.1, roomL - 6.4, MAT.steelBright, [cx, CEIL - 0.01, roomCZ], [0, 0, 0], 0.02);
  }
  // recessed longitudinal guide channel over the aisle
  b.box(0.36, 0.16, roomL - 12, MAT.darkSteel, [AISLE_X, CEIL - 0.1, roomCZ]);
  b.box(0.14, 0.07, roomL - 12, MAT.cyanStrong, [AISLE_X, CEIL - 0.22, roomCZ]);

  // --- circular ceiling ring above the audience axis ---
  const ringC = [-1.0, 57.26, -930];
  b.torus(6.4, 0.22, MAT.whiteGlow, ringC, [Math.PI / 2, 0, 0], 12, 64);
  b.torus(6.86, 0.1, MAT.cyanGlow, [ringC[0], ringC[1], ringC[2]], [Math.PI / 2, 0, 0], 8, 64);
  b.torus(5.96, 0.1, MAT.cyanSoft, [ringC[0], ringC[1], ringC[2]], [Math.PI / 2, 0, 0], 8, 64);
  // radial spokes to the ring
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    const r0 = 0.95, r1 = 6.4;
    const mid = (r0 + r1) * 0.5;
    const dirX = Math.cos(a), dirZ = Math.sin(a);
    b.box(r1 - r0, 0.13, 0.3, MAT.whiteGlow,
      [ringC[0] + dirX * mid, 57.38, ringC[2] + dirZ * mid], [0, -a, 0]);
  }
  // central hub + service boss
  b.cyl(1.15, 1.35, 0.34, MAT.whitePanel, [ringC[0], CEIL - 0.18, ringC[2]], [0, 0, 0], 24, false);
  b.cyl(0.82, 0.82, 0.14, MAT.darkSteel, [ringC[0], CEIL - 0.4, ringC[2]], [0, 0, 0], 24, false);
  b.torus(0.86, 0.07, MAT.cyanGlow, [ringC[0], CEIL - 0.46, ringC[2]], [Math.PI / 2, 0, 0], 6, 28);
  // pendant sensor pods around the ring
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI * 0.5 + Math.PI * 0.25;
    const px = ringC[0] + Math.cos(a) * 4.2;
    const pz = ringC[2] + Math.sin(a) * 4.2;
    b.cyl(0.2, 0.26, 0.55, MAT.darkSteel, [px, 57.2, pz], [0, 0, 0], 12, false);
    b.box(0.46, 0.14, 0.46, MAT.whiteGlow, [px, 56.94, pz], [0, 0, 0], 0.04);
  }

  // --- smaller circular ring above the command console ---
  const ringC2 = [-4.8, 57.3, -972];
  b.torus(3.4, 0.2, MAT.cyanGlow, ringC2, [Math.PI / 2, 0, 0], 10, 48);
  b.torus(3.76, 0.09, MAT.whiteGlow, ringC2, [Math.PI / 2, 0, 0], 8, 48);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
    const r0 = 0.65, r1 = 3.4;
    const mid = (r0 + r1) * 0.5;
    b.box(r1 - r0, 0.12, 0.26, MAT.whiteGlow,
      [ringC2[0] + Math.cos(a) * mid, 57.43, ringC2[2] + Math.sin(a) * mid], [0, -a, 0]);
  }
  b.cyl(0.8, 0.95, 0.28, MAT.whitePanel, [ringC2[0], CEIL - 0.16, ringC2[2]], [0, 0, 0], 20, false);
  b.torus(0.6, 0.06, MAT.whiteGlow, [ringC2[0], CEIL - 0.36, ringC2[2]], [Math.PI / 2, 0, 0], 6, 24);

  // ================================================================ left wall (x=-10)
  // base hull slab (interior face at x=-10) with attached panels, ribs, glazing slits
  b.box(0.66, 12.6, roomL + 0.6, MAT.hullDeep, [X_MIN - 0.33, 51.2, roomCZ], [0, 0, 0], 0.04);
  // lower/upper finish panels per 8 m bay
  for (let k = 0; k < 23; k++) {
    const z = -835 - k * 8; // pilaster positions
    b.box(0.7, 12.2, 0.52, MAT.armorGrey, [X_MIN + 0.24, 51.2, z], [0, 0, 0], 0.09);
    // dark armor mid panel
    const zc = z - 4;
    const panelMat = (k % 3 === 0) ? MAT.armorBlue : ((k % 3 === 1) ? MAT.armorGrey : MAT.armorWarm);
    b.box(0.26, 4.1, 6.4, panelMat, [X_MIN + 0.13, 48.5, zc], [0, 0, 0], 0.06);
    b.box(0.14, 0.5, 2.2, MAT.darkSteel, [X_MIN + 0.29, 48.5, zc], [0, 0, 0], 0.04);
    // vertical pilaster light accents
    b.box(0.09, 7.6, 0.13, MAT.whiteGlow, [X_MIN + 0.62, 50.7, z]);
    b.box(0.1, 0.9, 0.16, MAT.cyanGlow, [X_MIN + 0.62, 46.75, z]);
    // upper glazing slits between panel top and ceiling
    b.box(0.16, 3.0, 6.1, (k % 2 === 0 ? MAT.glassBlue : MAT.glass), [X_MIN + 0.07, 53.9, zc]);
    b.box(0.28, 0.22, 6.4, MAT.armorBlue, [X_MIN + 0.14, 55.44, zc], [0, 0, 0], 0.04);
    b.box(0.28, 0.22, 6.4, MAT.armorBlue, [X_MIN + 0.14, 52.36, zc], [0, 0, 0], 0.04);
  }
  // left wall longitudinal trim/lights
  b.box(0.08, 0.2, roomL - 4, MAT.whiteGlow, [X_MIN + 0.7, 51.2, roomCZ]);
  b.box(0.08, 0.14, roomL - 4, MAT.cyanGlow, [X_MIN + 0.7, 54.35, roomCZ]);
  b.box(0.08, 0.12, roomL - 4, MAT.cyanSoft, [X_MIN + 0.7, 47.4, roomCZ]);
  // wall-mounted cable trays / service conduits (kept high & tight to the wall)
  for (let z = -856; z > -1000; z -= 16) {
    b.box(0.14, 0.5, 5.6, MAT.darkSteel, [X_MIN + 0.8, 45.9, z]);
    for (let k = -1; k <= 1; k++) {
      b.cyl(0.13, 0.13, 5.2, MAT.hull, [X_MIN + 0.96, 45.7 + k * 0.24, z], [Math.PI / 2, 0, 0], 8, false);
    }
    b.box(0.07, 0.1, 4.8, MAT.cyanSoft, [X_MIN + 0.86, 46.2, z]);
  }

  // ================================================================ right wall (x=+8) glazing
  // sill + header walls, glazed bays between vertical mullions (6 m pitch)
  b.box(0.5, 1.5, roomL + 0.4, MAT.armorGrey, [X_MAX + 0.25, FLOOR + 0.75, roomCZ], [0, 0, 0], 0.05);
  b.box(0.6, 1.9, roomL + 0.4, MAT.hullDeep, [X_MAX + 0.3, CEIL - 0.95, roomCZ], [0, 0, 0], 0.05);
  const winZ0 = -834;
  for (let k = 0; k < 30; k++) {
    const z = winZ0 - k * 6;
    // mullion post (continuous sill-to-header)
    b.box(0.48, 12.6, 0.46, MAT.armorGrey, [X_MAX + 0.16, 51.2, z], [0, 0, 0], 0.08);
    b.box(0.08, 6.8, 0.12, MAT.whiteGlow, [X_MAX - 0.1, 50.9, z]);
    // glazing bay to the next post
    const zc = z - 2.75;
    const gmat = (k % 3 === 1) ? MAT.glass : MAT.glassBlue;
    b.box(0.15, 9.2, 5.4, gmat, [X_MAX + 0.05, 51.0, zc]);
    // horizontal transom splitting the glass
    b.box(0.3, 0.22, 5.32, MAT.armorGrey, [X_MAX + 0.06, 52.1, zc], [0, 0, 0], 0.04);
    b.box(0.12, 0.08, 5.3, MAT.cyanGlow, [X_MAX - 0.12, 46.52, zc]);
    b.box(0.12, 0.08, 5.3, MAT.whiteGlow, [X_MAX - 0.12, 55.46, zc]);
  }
  // continuous sills / lintel light lines
  b.box(0.09, 0.14, roomL - 4, MAT.cyanGlow, [X_MAX - 0.14, 46.5, roomCZ]);
  b.box(0.09, 0.16, roomL - 4, MAT.whiteGlow, [X_MAX - 0.14, 55.5, roomCZ]);
  // low bench ledge inside the window wall
  for (const z of [-870, -930, -990]) {
    b.box(0.5, 0.26, 3.2, MAT.whitePanel, [X_MAX - 0.28, FLOOR + 0.14, z], [0, 0, 0], 0.05);
    b.box(0.28, 0.05, 2.8, MAT.cyanGlow, [X_MAX - 0.3, FLOOR + 0.29, z]);
  }

  // ================================================================ entry portal (z=-831)
  // gallery is 9.6 wide and 55.0 high; control room opens up around it.
  b.box(5.2, 12.6, 0.7, MAT.armorBlue, [(X_MIN - 4.8) * 0.5, 51.2, Z0 - 0.35], [0, 0, 0], 0.06);
  b.box(3.2, 12.6, 0.7, MAT.armorBlue, [(X_MAX + 4.8) * 0.5, 51.2, Z0 - 0.35], [0, 0, 0], 0.06);
  b.box(9.6, 2.5, 0.7, MAT.hullDeep, [0, 56.25, Z0 - 0.35], [0, 0, 0], 0.05);
  portalFrame(b, Z0 - 0.05, -4.8, 4.8, FLOOR, 55.0, MAT.armorGrey, 0.62, 0.85, 0.08);
  // portal luminous trim facing the camera (+z side of the frame)
  for (const sx of [-1, 1]) {
    b.box(0.14, 9.3, 0.16, MAT.whiteGlow, [sx * 4.74, 50.1, Z0 + 0.44]);
    b.box(0.12, 0.7, 0.18, MAT.cyanStrong, [sx * 4.72, 46.0, Z0 + 0.44]);
    b.box(0.12, 0.7, 0.18, MAT.cyanStrong, [sx * 4.72, 54.1, Z0 + 0.44]);
    b.box(0.14, 9.3, 0.16, MAT.cyanGlow, [sx * 5.24, 50.1, Z0 + 0.42]);
    // frame lantern pods
    b.box(0.36, 0.7, 0.3, MAT.whiteGlow, [sx * 5.0, 53.9, Z0 + 0.38], [0, 0, 0], 0.08);
    b.box(0.3, 0.6, 0.28, MAT.warmSoft, [sx * 5.0, 47.3, Z0 + 0.38], [0, 0, 0], 0.06);
  }
  b.box(9.3, 0.15, 0.17, MAT.whiteGlow, [0, 54.74, Z0 + 0.44]);
  b.box(9.3, 0.08, 0.16, MAT.cyanGlow, [0, 54.46, Z0 + 0.44]);
  // 4:1 control room legend above the portal header
  b.box(5.6, 1.45, 0.24, MAT.darkSteel, [0, 56.25, Z0 + 0.04], [0, 0, 0], 0.05);
  const signGeo = new THREE.PlaneGeometry(5.2, 1.3);
  const sign = new THREE.Mesh(signGeo, MAT.signControl);
  sign.position.set(0, 56.25, Z0 + 0.17);
  sign.name = 'signControlRoom';
  group.add(sign);
  for (const sy of [-1, 1]) {
    b.box(5.4, 0.06, 0.1, MAT.cyanGlow, [0, 56.25 + sy * 0.71, Z0 + 0.19]);
  }
  // flanking wall dressing beside the portal
  for (const sx of [-1, 1]) {
    const wx = sx < 0 ? -7.4 : 6.4;
    b.box(2.6, 1.1, 0.2, MAT.armorGrey, [wx, 51.0, Z0 - 0.68], [0, 0, 0], 0.04);
    b.box(1.2, 0.14, 0.22, MAT.cyanGlow, [wx, 51.0, Z0 - 0.56]);
    b.box(0.55, 0.55, 0.3, MAT.warmGlow, [wx, 48.5, Z0 - 0.66], [0, 0, 0], 0.08);
  }

  // ================================================================ rear partition z=-1012
  // left display wall (NH-12 + HORIZON) sits at x -7.85..-4.25 inside the room,
  // clear of the portal post at x -4.16..-3.60; right bay x 3.6..8 carries
  // status/telemetry; centre opening x -3.6..3.6 stays fully clear.
  b.box(5.8, 12.6, 0.7, MAT.hullDeep, [-7.1, 51.2, Z_PART], [0, 0, 0], 0.04);
  b.box(4.4, 12.6, 0.7, MAT.hullDeep, [5.8, 51.2, Z_PART], [0, 0, 0], 0.04);
  b.box(7.2, 2.5, 0.7, MAT.armorBlue, [0, 56.25, Z_PART], [0, 0, 0], 0.06);
  // portal frame around the central gap at the partition (frame faces +z)
  portalFrame(b, Z_PART + 0.3, -3.6, 3.6, FLOOR, 55.0, MAT.armorGrey, 0.56, 0.75, 0.07);
  for (const sx of [-1, 1]) {
    b.box(0.13, 9.3, 0.15, MAT.whiteGlow, [sx * 3.56, 50.1, Z_PART + 0.72]);
    b.box(0.11, 0.6, 0.17, MAT.cyanStrong, [sx * 3.54, 46.6, Z_PART + 0.72]);
    b.box(0.11, 0.6, 0.17, MAT.cyanStrong, [sx * 3.54, 53.7, Z_PART + 0.72]);
  }
  b.box(7.0, 0.14, 0.15, MAT.whiteGlow, [0, 54.76, Z_PART + 0.72]);
  b.box(7.0, 0.08, 0.15, MAT.cyanGlow, [0, 54.5, Z_PART + 0.72]);

  // --- left display wall: NH-12 (lower) + HORIZON (upper) ---
  // 3.6 m wide wall centred at x=-6.05 spans [-7.85,-4.25]: inside the room
  // and fully clear of the portal post at x[-4.16,-3.60]. Bezels stay behind it.
  b.box(3.66, 1.94, 0.2, MAT.darkSteel, [-6.05, 48.9, Z_PART + 0.45], [0, 0, 0], 0.06);
  b.box(3.66, 1.94, 0.2, MAT.darkSteel, [-6.05, 52.3, Z_PART + 0.45], [0, 0, 0], 0.06);
  // NH-12 is a 1024x512 (2:1) screen
  const nhGeo = new THREE.PlaneGeometry(3.6, 1.8);
  const nh = new THREE.Mesh(nhGeo, MAT.screenNH12);
  nh.position.set(-6.05, 48.9, Z_PART + 0.62);
  nh.name = 'screenNH12';
  group.add(nh);
  // HORIZON is a 1024x512 (2:1) screen
  const horGeo = new THREE.PlaneGeometry(3.6, 1.8);
  const hor = new THREE.Mesh(horGeo, MAT.screenHorizon);
  hor.position.set(-6.05, 52.3, Z_PART + 0.62);
  hor.name = 'screenHorizon';
  group.add(hor);
  // screen bezel trim / light rails
  for (const sx of [-1, 1]) {
    b.box(0.1, 1.9, 0.14, MAT.whiteGlow, [-6.05 + sx * 1.80, 48.9, Z_PART + 0.66]);
    b.box(0.1, 1.9, 0.14, MAT.cyanSoft, [-6.05 + sx * 1.80, 52.3, Z_PART + 0.66]);
  }
  for (const sy of [-1, 1]) {
    b.box(3.6, 0.09, 0.14, MAT.whiteGlow, [-6.05, 48.9 + sy * 0.95, Z_PART + 0.66]);
    b.box(3.6, 0.08, 0.14, MAT.cyanGlow, [-6.05, 52.3 + sy * 0.95, Z_PART + 0.66]);
  }
  // divider bar between the two displays + wall header strips above them
  b.box(3.6, 0.13, 0.18, MAT.cyanGlow, [-6.05, 50.6, Z_PART + 0.52]);
  b.box(3.6, 0.4, 0.14, MAT.steelBright, [-6.05, 54.55, Z_PART + 0.52], [0, 0, 0], 0.04);
  b.box(3.6, 0.12, 0.16, MAT.whiteGlow, [-6.05, 54.34, Z_PART + 0.52]);
  // side vent stacks flanking the display bay
  for (const sx of [-1, 1]) {
    const vx = -6.05 + sx * 1.62;
    for (let k = 0; k < 4; k++) {
      b.box(0.42, 0.1, 0.16, MAT.steel, [vx, 46.0 + k * 0.32, Z_PART + 0.5], [0, 0, 0], 0.02);
      b.box(0.42, 0.1, 0.16, MAT.steel, [vx, 55.1 + k * 0.32, Z_PART + 0.5], [0, 0, 0], 0.02);
    }
  }
  // small warm beacons on the outer jambs of the display bay
  b.box(0.22, 0.6, 0.24, MAT.warmGlow, [-7.88, 50.8, Z_PART + 0.52], [0, 0, 0], 0.05);
  b.box(0.22, 0.6, 0.24, MAT.warmGlow, [-4.30, 50.8, Z_PART + 0.52], [0, 0, 0], 0.05);

  // --- right display bay: STATUS (lower) + TELEMETRY (upper) ---
  b.box(3.94, 2.0, 0.2, MAT.darkSteel, [5.8, 48.9, Z_PART + 0.45], [0, 0, 0], 0.05);
  b.box(3.56, 1.76, 0.2, MAT.darkSteel, [5.85, 51.95, Z_PART + 0.45], [0, 0, 0], 0.05);
  const stGeo = new THREE.PlaneGeometry(3.6, 1.8);
  const st = new THREE.Mesh(stGeo, MAT.screenStatus);
  st.position.set(5.8, 48.9, Z_PART + 0.62);
  st.name = 'screenStatus';
  group.add(st);
  const tlGeo = new THREE.PlaneGeometry(3.2, 1.6);
  const tl = new THREE.Mesh(tlGeo, MAT.screenTelemetry);
  tl.position.set(5.85, 51.95, Z_PART + 0.62);
  tl.name = 'screenTelemetry';
  group.add(tl);
  for (const sx of [-1, 1]) {
    b.box(0.08, 1.9, 0.12, MAT.whiteGlow, [5.8 + sx * 1.86, 48.9, Z_PART + 0.66]);
    b.box(0.08, 1.7, 0.12, MAT.cyanSoft, [5.85 + sx * 1.66, 51.95, Z_PART + 0.66]);
  }
  b.box(3.8, 0.08, 0.12, MAT.whiteGlow, [5.8, 48.9 - 0.94, Z_PART + 0.66]);
  b.box(3.8, 0.08, 0.12, MAT.whiteGlow, [5.8, 48.9 + 0.94, Z_PART + 0.66]);
  b.box(3.4, 0.08, 0.12, MAT.cyanGlow, [5.85, 51.95 - 0.84, Z_PART + 0.66]);
  b.box(3.4, 0.08, 0.12, MAT.cyanGlow, [5.85, 51.95 + 0.84, Z_PART + 0.66]);
  b.box(3.6, 0.1, 0.14, MAT.cyanGlow, [5.82, 50.45, Z_PART + 0.5]);
  // top header panel and accent bar above the right bay
  b.box(3.6, 0.9, 0.28, MAT.armorBlue, [5.85, 53.85, Z_PART + 0.42], [0, 0, 0], 0.06);
  b.box(2.6, 0.14, 0.12, MAT.whiteGlow, [5.85, 53.85, Z_PART + 0.58]);
  // outer jamb accent
  b.box(0.2, 1.0, 0.22, MAT.warmGlow, [7.45, 50.9, Z_PART + 0.5], [0, 0, 0], 0.05);

  // ================================================================ exit portal (z=-1016)
  // Room-side walls close around the 7.2 m opening x -3.6..3.6, floor->55.0;
  // the header continues to the control-room ceiling 57.5.
  b.box(6.4, 12.6, 0.7, MAT.armorBlue, [-6.8, 51.2, Z1 - 0.35], [0, 0, 0], 0.06);
  b.box(4.4, 12.6, 0.7, MAT.armorBlue, [5.8, 51.2, Z1 - 0.35], [0, 0, 0], 0.06);
  b.box(7.2, 2.5, 0.7, MAT.armorBlue, [0, 56.25, Z1 - 0.35], [0, 0, 0], 0.06);
  portalFrame(b, Z1 + 0.15, -3.6, 3.6, FLOOR, 55.0, MAT.armorGrey, 0.62, 0.85, 0.08);
  // inner glow frame facing the room
  for (const sx of [-1, 1]) {
    b.box(0.14, 9.3, 0.16, MAT.whiteGlow, [sx * 3.54, 50.1, Z1 + 0.64]);
    b.box(0.12, 0.7, 0.18, MAT.cyanStrong, [sx * 3.52, 46.1, Z1 + 0.64]);
    b.box(0.12, 0.7, 0.18, MAT.cyanStrong, [sx * 3.52, 54.0, Z1 + 0.64]);
    b.box(0.14, 9.3, 0.16, MAT.cyanGlow, [sx * 4.08, 50.1, Z1 + 0.62]);
  }
  b.box(7.0, 0.15, 0.17, MAT.whiteGlow, [0, 54.74, Z1 + 0.64]);
  b.box(7.0, 0.08, 0.16, MAT.cyanGlow, [0, 54.46, Z1 + 0.64]);
  // warm corner beacons on the outer cheeks
  for (const sx of [-1, 1]) {
    const bx = sx < 0 ? -4.5 : 4.4;
    b.box(0.6, 0.6, 0.26, MAT.warmGlow, [bx, 50.4, Z1 + 0.0], [0, 0, 0], 0.08);
    b.box(0.74, 0.74, 0.16, MAT.darkSteel, [bx, 50.4, Z1 - 0.12], [0, 0, 0], 0.04);
  }
  // wall dressing around the exit portal
  for (const sx of [-1, 1]) {
    const wx = sx < 0 ? -7.5 : 6.4;
    b.box(2.6, 1.2, 0.2, MAT.armorGrey, [wx, 50.9, Z1 - 0.72], [0, 0, 0], 0.04);
    b.box(1.0, 0.14, 0.22, MAT.cyanGlow, [wx, 50.9, Z1 - 0.6]);
  }

  // ================================================================ command console + dais
  const daisC = [-4.8, -972];
  // circular dais (thin, top 44.99) with cyan halo ring
  b.cyl(2.85, 2.85, 0.1, MAT.deckFine, [daisC[0], FLOOR + 0.05, daisC[1]], [0, 0, 0], 48, false);
  b.torus(2.9, 0.07, MAT.cyanGlow, [daisC[0], FLOOR + 0.12, daisC[1]], [Math.PI / 2, 0, 0], 8, 48);
  // console base pedestal + flared skirt
  b.cyl(2.05, 2.4, 0.5, MAT.darkSteel, [daisC[0], FLOOR + 0.36, daisC[1]], [0, 0, 0], 40, false);
  b.cyl(1.9, 2.05, 0.85, MAT.whitePanel, [daisC[0], FLOOR + 0.98, daisC[1]], [0, 0, 0], 40, false);
  b.torus(2.02, 0.11, MAT.chrome, [daisC[0], FLOOR + 1.42, daisC[1]], [Math.PI / 2, 0, 0], 10, 48);
  b.torus(1.7, 0.1, MAT.cyanGlow, [daisC[0], FLOOR + 1.5, daisC[1]], [Math.PI / 2, 0, 0], 8, 40);
  // console apron ring of micro terminals
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const rx = daisC[0] + Math.cos(a) * 1.55;
    const rz = daisC[1] + Math.sin(a) * 1.55;
    b.box(0.34, 0.07, 0.24, MAT.cyanSoft, [rx, FLOOR + 1.53, rz], [0, -a + Math.PI / 2, 0]);
  }
  // tabletop rounded cap
  b.cyl(1.55, 1.85, 0.24, MAT.whiteGloss, [daisC[0], FLOOR + 1.52, daisC[1]], [0, 0, 0], 36, false);
  b.torus(1.3, 0.07, MAT.cyanGlow, [daisC[0], FLOOR + 1.7, daisC[1]], [Math.PI / 2, 0, 0], 8, 32);
  // central holo projector mast
  b.cyl(0.32, 0.5, 0.9, MAT.darkSteel, [daisC[0], FLOOR + 2.0, daisC[1]], [0, 0, 0], 20, false);
  b.cyl(0.55, 0.55, 0.12, MAT.cyanStrong, [daisC[0], FLOOR + 2.5, daisC[1]], [0, 0, 0], 22, false);
  // floating orbital hologram (displayOrbit map, additive)
  const holoGeo = new THREE.PlaneGeometry(5.2, 2.6);
  const holo = new THREE.Mesh(holoGeo, MAT.holo);
  holo.position.set(daisC[0], FLOOR + 3.05, daisC[1] - 0.25);
  holo.rotation.x = -0.42;
  holo.name = 'consoleHolo';
  group.add(holo);
  // two angled auxiliary holo panes wrapping the console
  for (const sx of [-1, 1]) {
    const pg = new THREE.PlaneGeometry(2.2, 1.1);
    const pane = new THREE.Mesh(pg, MAT.holo);
    pane.position.set(daisC[0] + sx * 1.15, FLOOR + 2.25, daisC[1] - 0.4);
    pane.rotation.y = sx * 0.55;
    pane.rotation.x = -0.35;
    pane.name = 'consoleHoloAux';
    group.add(pane);
  }
  // operator touch rails around the console lip (front arc holds small light pips)
  for (let k = 0; k < 6; k++) {
    const a = -0.55 + k * 0.22;
    const rx = daisC[0] + Math.cos(a) * 1.9;
    const rz = daisC[1] + Math.sin(a) * 1.9;
    b.box(0.2, 0.16, 0.3, MAT.steelBright, [rx, FLOOR + 1.42, rz], [0, -a, 0], 0.04);
    b.box(0.1, 0.08, 0.12, MAT.whiteGlow, [rx, FLOOR + 1.55, rz], [0, -a, 0]);
  }
  // a pair of floor cabling conduits feeding the dais (left side, off aisle)
  for (const sx of [-1, 1]) {
    b.box(1.7, 0.1, 0.34, MAT.hazard, [daisC[0] + sx * 2.5, FLOOR + 0.08, daisC[1] + 1.4], [0, sx * 0.35, 0], 0.02);
  }

  // ================================================================ audience seating (left block)
  // Two rows facing the display wall (-z), all seats left of the aisle.
  const rowA = [-988.0, [-8.3, -6.9, -5.5, -4.1]];
  const rowB = [-992.5, [-8.4, -7.0, -5.6, -4.2]];
  for (const x of rowA[1]) seat(b, MAT, x, rowA[0]);
  for (const x of rowB[1]) seat(b, MAT, x, rowB[0]);
  // small shared side ledges / drink rails between rows
  for (let k = 0; k < 3; k++) {
    b.box(0.32, 0.06, 3.9, MAT.whitePanel, [-8.3 + k * 1.4 + 1.4, 45.02, -990.15], [0, 0, 0], 0.02);
  }

  // ================================================================ side kiosks (right side)
  // two compact telemetry cabinets hugging the window wall, clear of the aisle
  for (const z of [-956, -974]) {
    b.box(1.6, 1.0, 1.2, MAT.whitePanel, [6.85, FLOOR + 0.5, z], [0, 0, 0], 0.08);
    b.box(0.36, 0.1, 0.86, MAT.cyanGlow, [6.85, FLOOR + 1.06, z], [0, 0, 0], 0.04);
    b.box(0.5, 0.34, 0.2, MAT.darkSteel, [6.85, FLOOR + 1.2, z + 0.3], [0, 0, 0], 0.04);
    const kg = new THREE.PlaneGeometry(1.1, 0.55);
    const kp = new THREE.Mesh(kg, MAT.screenTelemetry);
    kp.position.set(6.5, FLOOR + 1.28, z + 0.4);
    kp.rotation.y = -0.5;
    kp.name = 'kioskScreen';
    group.add(kp);
  }

  // --- right wall briefing displays, readable from the camera lane
  for (const [z, y, mat, nm, w, h] of [
    [-962, 49.5, MAT.screenNH12, 'briefNH12', 6.6, 3.3],
    [-978, 52.2, MAT.screenHorizon, 'briefHorizon', 6.0, 3.0]
  ]) {
    const g = new THREE.PlaneGeometry(w, h);
    const m = new THREE.Mesh(g, mat);
    m.position.set(X_MAX - 0.35, y, z);
    m.rotation.y = -Math.PI / 2;
    m.name = nm;
    group.add(m);
    b.box(0.12, h + 0.5, w + 0.5, MAT.darkSteel, [X_MAX - 0.22, y, z], [0, 0, 0], 0.05);
  }

  const shell = b.build(group, { shadow: true, receive: true, cast: true, name: 'controlRoomShell' });

  // ================================================================ people
  const specs = [
    // seated audience facing the display wall
    { p: [-8.3, FLOOR, -988.0], rot: Math.PI, pose: 'sit', scale: 1.0, coat: 0xd6e3ec, index: 1 },
    { p: [-5.5, FLOOR, -988.0], rot: Math.PI, pose: 'sit', scale: 0.97, warm: true, coat: 0xefe2cb, index: 3, visor: false },
    { p: [-4.1, FLOOR, -988.0], rot: Math.PI, pose: 'sit', scale: 0.95, coat: 0xbfd6e8, index: 5, visor: true },
    { p: [-7.0, FLOOR, -992.5], rot: Math.PI, pose: 'sit', scale: 1.01, coat: 0xc7dbe9, index: 2 },
    { p: [-4.2, FLOOR, -992.5], rot: Math.PI, pose: 'sit', scale: 0.93, warm: true, coat: 0xede0c7, index: 6, visor: false },
    // standing console attendants (both flank the dais, off the aisle)
    { p: [-2.55, FLOOR, -966.4], rot: -1.83, pose: 'stand', scale: 1.02, coat: 0xe3edf4, index: 4, visor: true },
    { p: [-6.75, FLOOR, -974.6], rot: 0.54, pose: 'stand', scale: 0.96, warm: true, coat: 0xf0e3cc, index: 8 },
    // window-side observer and cabinet operator
    { p: [6.1, FLOOR, -904.0], rot: -1.45, pose: 'lean', scale: 1.0, coat: 0xd2e0ea, index: 7, visor: false },
    { p: [5.5, FLOOR, -973.5], rot: -1.95, pose: 'stand', scale: 0.99, coat: 0xc4d8e8, index: 9, visor: true }
  ];
  placePeople(group, MAT, specs, { name: 'controlRoomPeople', seed: 4107 });

  // ================================================================ lighting
  const lights = [
    { p: [-7.0, 54.6, -1002], c: 0xbfe8ff, i: 16, d: 40 },
    { p: [-6.2, 54.0, -966], c: 0xd0ecff, i: 12, d: 46 },
    { p: [-4.8, 53.2, -930], c: 0xcfe6ff, i: 10, d: 54 },
    { p: [0.6, 53.8, -886], c: 0x8fdcf4, i: 9, d: 56 },
    { p: [4.2, 53.6, -950], c: 0x9fd8ff, i: 11, d: 52 },
    { p: [0.0, 53.2, -830], c: 0xffd9a6, i: 7, d: 34 },
    { p: [0.0, 53.6, -1006], c: 0xc6e5ff, i: 10, d: 36 }
  ];
  for (const L of lights) {
    const pl = new THREE.PointLight(L.c, L.i, L.d, 2);
    pl.position.set(L.p[0], L.p[1], L.p[2]);
    group.add(pl);
  }

  return group;
}
