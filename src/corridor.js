// Cyan Orbital Spaceport — Chapter 1 interior: ramp mouth, hex transit tunnel and
// the arrival gallery leading to the control room.
//
// Anchor chain (camera keys): ramp ends z=-598, hex tunnel z=-598..-790,
// gallery z=-790..-831 (control room begins at -831).
// The exterior ramp slab in bridges.js is 1.2 thick and its rendered upper face
// sits 1.2*|cos(slope)| above rampFloorY, so the corridor threshold starts at
// that surface (~50.68) and descends 24 m to the tunnel floor at 44.9.
import * as THREE from 'three';
import { Batch } from './geo.js';
import { rampFloorY, RAMP } from './bridges.js';

// Interior envelope: octagonal rib cage, flat 8.8 m deck, 8.8 m ceiling.
const FLOOR = 44.9;
const CEIL = 57.5;
const HALF_FLOOR = 4.4;
const HALF_W = 7.7;
const CHAMFER = 1.7; // vertical rise of the 45-ish degree side chamfer
const Z_IN = -598;
const Z_RAMP_END = -622;
const Z_TUNNEL_END = -790;
const Z_VEST_END = -831;
const RIB_STEP = 8;
const N_RIBS = 24; // 24 bays * 8 m = 192 m mouth..exit portal

// Gallery vestibule between exit portal and control room (narrower & lower).
const GAL_HW = 4.8;
const GAL_CEIL = 55.0;
const GAL_FLOOR = FLOOR;

// Outer octagon profile in the (x,y) plane, clockwise from lower-right.
const OCT_PROFILE = [
  [HALF_FLOOR, FLOOR],
  [HALF_W, FLOOR + CHAMFER],
  [HALF_W, CEIL - CHAMFER],
  [HALF_FLOOR, CEIL],
  [-HALF_FLOOR, CEIL],
  [-HALF_W, CEIL - CHAMFER],
  [-HALF_W, FLOOR + CHAMFER],
  [-HALF_FLOOR, FLOOR]
];

function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

// Slab top surface runs zA,yA -> zB,yB. The box is rotated so its local -y face
// (the upper face) lands exactly on that line: center = M - halfThick*localY.
function topSlab(b, zA, yA, zB, yB, width, thick, mat, bevelR = 0.05) {
  const dz = zB - zA; // forward is negative
  const dy = yB - yA;
  const len = Math.hypot(dz, dy);
  const theta = Math.atan2(-dy, dz);
  const zMid = (zA + zB) * 0.5;
  const yMid = (yA + yB) * 0.5;
  const cz = zMid - 0.5 * thick * Math.sin(theta);
  const cy = yMid - 0.5 * thick * Math.cos(theta);
  b.box(width, thick, len, mat, [0, cy, cz], [theta, 0, 0], bevelR);
  return { zMid, yMid, len, theta };
}

// Strip that sits on a sloped surface: its underside is at top-surface height.
function slopeBand(b, mat, x, width, height, len, zMid, topY, theta, lift = 0) {
  const cz = zMid - (0.5 * height + lift) * Math.sin(theta);
  const cy = topY - (0.5 * height + lift) * Math.cos(theta);
  b.box(width, height, len, mat, [x, cy, cz], [theta, 0, 0], 0);
}

// Octagonal rib / portal ring built from 8 chamfered beams.
function octRing(b, z, mat, thick, depth, bevelR = 0) {
  for (let i = 0; i < 8; i++) {
    const a = OCT_PROFILE[i];
    const c = OCT_PROFILE[(i + 1) % 8];
    const dx = c[0] - a[0];
    const dy = c[1] - a[1];
    const len = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx);
    b.box(len + thick * 0.82, thick, depth, mat,
      [(a[0] + c[0]) * 0.5, (a[1] + c[1]) * 0.5, z], [0, 0, ang], bevelR);
  }
}

// Rounded bridge deck height at the tunnel mouth (see header note).
const RAMP_SLOPE = Math.abs((RAMP.eye1 - RAMP.eye0) / (RAMP.z1 - RAMP.z0));
const RAMP_COS = 1 / Math.sqrt(1 + RAMP_SLOPE * RAMP_SLOPE);
const DECK_TOP = rampFloorY(Z_IN) + 1.2 * RAMP_COS;

// Threshold landing line: deck top at z=-598 -> tunnel floor 44.9 at z=-622.
function landingY(z) {
  return DECK_TOP + (FLOOR - DECK_TOP) * clamp01((Z_IN - z) / (Z_IN - Z_RAMP_END));
}

// Planter-style shoulder kerbs + recessed lip at the transition edges.
export function kurCorridor(parent, T, MAT) {
  const group = new THREE.Group();
  group.name = 'corridor';
  parent.add(group);

  const b = new Batch();

  // ---------------------------------------------------------------- deck slab
  // Tunnel floor runs continuously mouth -> exit portal (top face exactly 44.9).
  b.box(8.8, 0.7, 192, MAT.deck, [0, FLOOR - 0.35, (Z_IN + Z_TUNNEL_END) * 0.5], [0, 0, 0], 0.08);
  // structural belly below it
  b.box(9.6, 0.55, 192, MAT.hullDeep, [0, FLOOR - 0.94, (Z_IN + Z_TUNNEL_END) * 0.5], [0, 0, 0], 0.1);

  // ---------------------------------------------------------------- entry ramp
  // Four descending bays from the exterior deck top to the tunnel floor.
  const rampZ = [-598, -604, -610, -616, -622];
  const rampW = [15.2, 13.2, 11.2, 8.8];
  for (let i = 0; i < 4; i++) {
    const zA = rampZ[i];
    const zB = rampZ[i + 1];
    const yA = landingY(zA);
    const yB = landingY(zB);
    const w = rampW[i];
    const seg = topSlab(b, zA, yA, zB, yB, w, 0.62, MAT.deck, 0.06);
    const { zMid, yMid, len, theta } = seg;
    // concrete belly band under each ramp bay
    b.box(w * 0.9, 0.42, len * 0.98, MAT.concrete,
      [0, yMid - 0.62 * Math.cos(theta) - 0.2, zMid - 0.62 * Math.sin(theta)],
      [theta, 0, 0], 0.04);
    // shoulder kerbs + bevel trim at the slab edges
    for (const sx of [-1, 1]) {
      const kx = sx * (w * 0.5 - 0.3);
      slopeBand(b, MAT.steelBright, kx, 0.4, 0.32, len * 0.995, zMid, yMid, theta);
      slopeBand(b, MAT.hazard, sx * (w * 0.5 - 0.56), 0.16, 0.1, len * 0.98, zMid, yMid, theta, 0.32);
      slopeBand(b, MAT.cyanGlow, sx * (w * 0.5 - 0.92), 0.16, 0.06, len * 0.98, zMid, yMid, theta, 0.025);
      slopeBand(b, MAT.whiteGlow, sx * 1.05, 0.2, 0.06, len * 0.94, zMid, yMid, theta, 0.03);
    }
    // centre lane dashes on the threshold ramp
    const nDash = Math.max(2, Math.floor(len / 1.7));
    for (let k = 0; k < nDash; k++) {
      const zc = zA - (len === 0 ? 0 : (zA - zB)) * ((k + 0.5) / nDash);
      slopeBand(b, MAT.whiteGlow, 0, 0.32, 0.05, 1.0, zc, landingY(zc), theta, 0.035);
    }
  }

  // ---------------------------------------------------------------- hex rib cage
  // 24 bays; ribs 1..23 are ordinary frame rings, while the two mouth portals
  // and the exit portal are assembled separately below.
  for (let i = 1; i < N_RIBS; i++) {
    const z = Z_IN - i * RIB_STEP;
    // main composite frame
    octRing(b, z, MAT.armorGrey, 0.55, 0.85, 0);
    // outer flange lip (a second, wider ring slightly behind the main one)
    octRing(b, z + 0.32, MAT.hullDeep, 0.28, 0.42, 0);
    // luminous inner node strips on each rib
    for (const sx of [-1, 1]) {
      b.box(0.13, 4.2, 0.18, MAT.cyanSoft, [sx * 7.36, 50.8, z]);
      b.box(1.0, 0.12, 0.2, MAT.whiteGlow, [sx * 6.05, 56.56, z], [0, 0, sx > 0 ? Math.PI - 0.476 : 0.476]);
      b.box(1.0, 0.12, 0.2, MAT.cyanSoft, [sx * 6.05, 45.9, z], [0, 0, sx > 0 ? 0.476 : Math.PI - 0.476]);
    }
    b.box(1.35, 0.16, 0.22, MAT.whiteGlow, [0, 57.28, z]);
    // bolted foot plates on the deck edges (two per side)
    for (const sx of [-1, 1]) {
      for (const off of [-0.9, 0.9]) {
        b.box(0.62, 0.26, 0.62, MAT.steelBright, [sx * 4.18, 45.06, z + off], [0, 0, 0], 0.05);
        b.box(0.2, 0.08, 0.2, MAT.cyanGlow, [sx * 4.18, 45.2, z + off], [0, 0, 0], 0);
      }
    }
  }

  // ---------------------------------------------------------------- glass bays
  // Side, chamfer and ceiling panels between consecutive ribs.
  for (let i = 0; i < N_RIBS; i++) {
    const zA = Z_IN - i * RIB_STEP;
    const zB = zA - RIB_STEP;
    const zc = (zA + zB) * 0.5;
    const bayLen = 7.35; // leaves 0.65 m for rib depth
    // opaque service panels every fourth bay; glazing elsewhere
    const solid = (i % 4 === 3);
    const sideMat = solid ? MAT.armorGrey : ((i % 2 === 0) ? MAT.glassBlue : MAT.glass);
    const upperMat = (i % 2 === 0) ? MAT.glass : MAT.glassDeep;
    for (const sx of [-1, 1]) {
      // vertical side wall (y 46.6..55.8 centre 51.2)
      b.box(0.18, 9.2, bayLen, sideMat, [sx * HALF_W, 51.2, zc]);
      // side wall hoop frames top/bottom
      b.box(0.5, 0.26, bayLen + 0.05, MAT.armorBlue, [sx * HALF_W, 55.92, zc], [0, 0, 0], 0.05);
      b.box(0.5, 0.26, bayLen + 0.05, MAT.armorBlue, [sx * HALF_W, 46.48, zc], [0, 0, 0], 0.05);
      // lower chamfer glazing from (4.4,44.9) to (7.7,46.6)
      b.box(3.68, 0.2, bayLen, MAT.glassBlue,
        [sx * 6.05, 45.75, zc], [0, 0, sx > 0 ? 0.475 : Math.PI - 0.475]);
      // upper chamfer glazing from (7.7,55.8) to (4.4,57.5)
      b.box(3.68, 0.2, bayLen, upperMat,
        [sx * 6.05, 56.65, zc], [0, 0, sx > 0 ? Math.PI - 0.475 : 0.475]);
      // chamfer inner light rail (kept just inside the glazing)
      b.box(0.12, 0.14, bayLen * 0.96, MAT.whiteGlow,
        [sx * 6.0, 56.38, zc], [0, 0, sx > 0 ? Math.PI - 0.475 : 0.475]);
      // side wall inset glazing frame reveals
      b.box(0.06, 0.16, bayLen * 0.92, MAT.cyanGlow, [sx * 7.58, 53.4, zc]);
    }
    // ceiling plate (bottom face 57.5)
    b.box(8.8, 0.42, bayLen, MAT.deck, [0, 57.5 + 0.21, zc], [0, 0, 0], 0);
    // ceiling light beds: two white strips flanking a blue centre pair
    for (const sx of [-1, 1]) {
      b.box(0.62, 0.12, bayLen * 0.92, MAT.whiteGlow, [sx * 2.35, 57.2, zc]);
      b.box(0.3, 0.1, bayLen * 0.92, MAT.cyanGlow, [sx * 3.78, 57.22, zc]);
    }
    b.box(0.9, 0.1, bayLen * 0.84, MAT.cyanSoft, [0, 57.22, zc]);
  }

  // ---------------------------------------------------------------- continuous light rails
  // Long side-wall light lines tying all bays together, floor edge strips and
  // recessed centre lane (start where the tunnel floor becomes fully exposed).
  const railZ0 = Z_RAMP_END;
  const railLen = Z_TUNNEL_END - railZ0; // negative
  const railMid = (railZ0 + Z_TUNNEL_END) * 0.5;
  const railL = Math.abs(railLen);
  for (const sx of [-1, 1]) {
    b.box(0.1, 0.22, railL - 0.6, MAT.whiteGlow, [sx * 7.56, 51.2, railMid]);
    b.box(0.08, 0.14, railL - 0.6, MAT.cyanGlow, [sx * 7.56, 54.2, railMid]);
    b.box(0.08, 0.12, railL - 0.6, MAT.cyanSoft, [sx * 7.56, 48.2, railMid]);
    // deck edge light channels
    b.box(0.3, 0.07, railL - 0.4, MAT.cyanGlow, [sx * 3.98, 44.95, railMid]);
    b.box(0.18, 0.06, railL - 0.4, MAT.whiteGlow, [sx * 3.62, 44.94, railMid]);
    // thin deck edge metallic trim
    b.box(0.42, 0.24, railL - 0.4, MAT.steelBright, [sx * 4.33, 45.0, railMid], [0, 0, 0], 0.04);
  }
  // centre recessed running lane + guide rails + dashes
  b.box(3.38, 0.07, railL - 12, MAT.deckFine, [0, 44.935, railMid], [0, 0, 0], 0.03);
  for (const sx of [-1, 1]) {
    b.box(0.14, 0.1, railL - 12, MAT.steelBright, [sx * 1.66, 44.97, railMid], [0, 0, 0], 0.03);
    b.box(0.1, 0.04, railL - 12, MAT.cyanGlow, [sx * 1.5, 44.99, railMid]);
  }
  // dashed centre guides every 4.5 m (from full tunnel floor onward)
  for (let z = -626; z > -786; z -= 4.5) {
    b.box(0.34, 0.045, 1.45, MAT.whiteGlow, [0, 45.0, z]);
  }

  // ---------------------------------------------------------------- mouth portal (z = -598)
  // Heavy composite ring, inner luminous frame, outer pylons and overhead truss.
  octRing(b, Z_IN, MAT.armorGrey, 0.72, 1.2, 0.12);
  octRing(b, Z_IN + 0.48, MAT.armorBlue, 0.35, 0.5, 0.06);
  for (const sx of [-1, 1]) {
    // inner white frame posts + upper/lower glow edges
    b.box(0.14, 8.0, 0.14, MAT.whiteGlow, [sx * 7.34, 51.25, Z_IN + 0.68]);
    b.box(0.12, 0.5, 0.16, MAT.cyanStrong, [sx * 7.3, 47.05, Z_IN + 0.68]);
    b.box(0.12, 0.5, 0.16, MAT.cyanStrong, [sx * 7.3, 55.45, Z_IN + 0.68]);
    b.box(2.65, 0.13, 0.16, MAT.whiteGlow,
      [sx * 6.05, 56.57, Z_IN + 0.68], [0, 0, sx > 0 ? Math.PI - 0.476 : 0.476]);
    b.box(2.65, 0.13, 0.16, MAT.whiteGlow,
      [sx * 6.05, 45.72, Z_IN + 0.68], [0, 0, sx > 0 ? 0.476 : Math.PI - 0.476]);
    b.box(0.13, 2.65, 0.16, MAT.whiteGlow, [sx * 5.72, 48.13, Z_IN + 0.68]);
  }
  b.box(8.1, 0.14, 0.16, MAT.whiteGlow, [0, 57.28, Z_IN + 0.68]);
  // outer pylons standing on the apron (y 0..52) with caps and glass lanterns
  for (const sx of [-1, 1]) {
    const px = sx * 11.4;
    b.box(2.8, 52, 2.8, MAT.armorGrey, [px, 26, Z_IN], [0, 0, 0], 0.65);
    b.box(3.7, 2.7, 3.5, MAT.armorBlue, [px, 53.2, Z_IN], [0, 0, 0], 0.45);
    b.box(2.2, 3.2, 2.1, MAT.glassBlue, [px, 56.1, Z_IN], [0, 0, 0], 0.32);
    b.box(3.0, 1.0, 3.0, MAT.steel, [px, 57.7, Z_IN], [0, 0, 0], 0.3);
    b.box(0.22, 31, 0.82, MAT.cyanSoft, [px - sx * 1.35, 19, Z_IN + 0.5], [0, 0, 0], 0.04);
    b.box(0.18, 0.9, 0.86, MAT.warmSoft, [px - sx * 1.35, 41.5, Z_IN + 0.5], [0, 0, 0], 0.04);
    b.box(0.3, 1.4, 0.5, MAT.whiteGlow, [px, 50.6, Z_IN + 0.5]);
  }
  // overhead header beam spanning the pylons, just above the ceiling
  b.box(23.0, 1.35, 1.6, MAT.steel, [0, 58.2, Z_IN], [0, 0, 0], 0.32);
  b.box(10.6, 0.14, 0.22, MAT.cyanGlow, [0, 57.48, Z_IN + 0.1]);
  b.box(2.9, 1.1, 1.8, MAT.warmGlow, [0, 59.3, Z_IN], [0, 0, 0], 0.08);
  b.box(0.34, 0.9, 0.36, MAT.steelBright, [-4.4, 57.4, Z_IN], [0, 0, 0], 0.04);
  b.box(0.34, 0.9, 0.36, MAT.steelBright, [4.4, 57.4, Z_IN], [0, 0, 0], 0.04);

  // ---------------------------------------------------------------- exit portal (z = -790)
  // Rib ring, illuminated doorway trim, bulkhead cheeks and the readable sign.
  octRing(b, Z_TUNNEL_END, MAT.armorGrey, 0.7, 1.1, 0.1);
  // bulkhead panels: side cheeks x 4.8..7.7, and the header above the gallery
  for (const sx of [-1, 1]) {
    b.box(2.9, 12.6, 0.9, MAT.armorBlue, [sx * 6.25, 51.2, Z_TUNNEL_END - 0.18], [0, 0, 0], 0.1);
    b.box(0.26, 10.0, 0.22, MAT.cyanSoft, [sx * 4.95, 50.4, Z_TUNNEL_END + 0.42], [0, 0, 0], 0.02);
  }
  b.box(9.6, 2.5, 0.9, MAT.armorBlue, [0, 56.25, Z_TUNNEL_END - 0.18], [0, 0, 0], 0.1);
  // luminous gallery doorway frame
  for (const sx of [-1, 1]) {
    b.box(0.16, 9.6, 0.18, MAT.whiteGlow, [sx * 4.68, 50.1, Z_TUNNEL_END + 0.4]);
    b.box(0.1, 9.2, 0.2, MAT.cyanGlow, [sx * 5.2, 50.1, Z_TUNNEL_END + 0.4]);
  }
  b.box(9.5, 0.16, 0.18, MAT.whiteGlow, [0, 54.95, Z_TUNNEL_END + 0.4]);
  b.box(9.5, 0.1, 0.2, MAT.cyanGlow, [0, 54.6, Z_TUNNEL_END + 0.4]);
  // inner ring glow edges facing the tunnel
  for (const sx of [-1, 1]) {
    b.box(0.12, 7.6, 0.16, MAT.whiteGlow, [sx * 7.3, 51.2, Z_TUNNEL_END + 0.4]);
  }
  b.box(8.4, 0.12, 0.16, MAT.whiteGlow, [0, 57.25, Z_TUNNEL_END + 0.4]);
  // sign backing plate + 4:1 tunnel sign plane (texture is 512x128)
  b.box(6.2, 1.65, 0.26, MAT.darkSteel, [0, 56.15, Z_TUNNEL_END + 0.78], [0, 0, 0], 0.06);
  const signGeo = new THREE.PlaneGeometry(5.7, 1.425);
  const sign = new THREE.Mesh(signGeo, MAT.signTunnel);
  sign.position.set(0, 56.15, Z_TUNNEL_END + 0.92);
  sign.name = 'signTunnelInterior';
  group.add(sign);
  // sign trim bars (follow light accents, not the text)
  for (const sy of [-1, 1]) {
    b.box(5.9, 0.07, 0.12, MAT.cyanGlow, [0, 56.15 + sy * 0.78, Z_TUNNEL_END + 0.94]);
  }
  // header vent louvres flanking the sign
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      b.box(0.85, 0.22, 0.16, MAT.steel, [sx * 3.1, 56.0 + (k - 1) * 0.36, Z_TUNNEL_END + 0.84], [0, 0, 0], 0.02);
    }
  }
  // warm arrival beacons on the bulkhead shoulders
  for (const sx of [-1, 1]) {
    b.cyl(0.24, 0.3, 0.42, MAT.darkSteel, [sx * 5.9, 55.0, Z_TUNNEL_END + 0.84], [0, 0, 0], 12, false);
    b.box(0.4, 0.16, 0.4, MAT.warmGlow, [sx * 5.9, 55.28, Z_TUNNEL_END + 0.86], [0, 0, 0], 0.04);
  }

  // ---------------------------------------------------------------- vestibule gallery (-790..-831)
  const galL = Z_TUNNEL_END - Z_VEST_END; // 41
  const galMid = (Z_TUNNEL_END + Z_VEST_END) * 0.5;
  // floor and roof slabs (gallery is lower & narrower than the hex tunnel)
  b.box(9.6, 0.72, galL + 0.8, MAT.deck, [0, GAL_FLOOR - 0.36, galMid], [0, 0, 0], 0.06);
  b.box(9.6, 0.5, galL + 0.8, MAT.deck, [0, GAL_CEIL + 0.25, galMid], [0, 0, 0], 0.04);
  b.box(9.2, 0.14, galL - 2, MAT.deckFine, [0, GAL_FLOOR + 0.06, galMid], [0, 0, 0], 0.03);
  // frames every 8 m: -790, -798, ... -830, with a closing post at -831
  const galFrames = [-790, -798, -806, -814, -822, -830];
  for (let i = 0; i < galFrames.length; i++) {
    const z = galFrames[i];
    const zNext = (i + 1 < galFrames.length) ? galFrames[i + 1] : Z_VEST_END;
    const bayLen = (z - zNext) - 0.72;
    const zc = (z + zNext) * 0.5;
    for (const sx of [-1, 1]) {
      b.box(0.17, GAL_CEIL - GAL_FLOOR, bayLen, (i % 3 === 1 ? MAT.glass : MAT.glassBlue),
        [sx * GAL_HW, (GAL_CEIL + GAL_FLOOR) * 0.5, zc]);
    }
    // frame posts (skip the last bay's far end; control room portal covers -831)
    for (const sx of [-1, 1]) {
      b.box(0.56, 10.7, 0.56, MAT.armorGrey, [sx * GAL_HW, 49.85, z], [0, 0, 0], 0.09);
      b.box(0.1, 8.2, 0.12, MAT.whiteGlow, [sx * (GAL_HW - 0.3), 50.05, z + 0.3]);
      b.box(0.12, 0.8, 0.13, MAT.cyanGlow, [sx * (GAL_HW - 0.3), 47.05, z + 0.3]);
    }
    b.box(9.6, 0.5, 0.56, MAT.armorGrey, [0, 55.02, z], [0, 0, 0], 0.08);
    b.box(9.6, 0.34, 0.56, MAT.steelBright, [0, 45.06, z], [0, 0, 0], 0.06);
  }
  // ceiling light beds per gallery bay
  for (let i = 0; i < galFrames.length; i++) {
    const z = galFrames[i];
    const zNext = (i + 1 < galFrames.length) ? galFrames[i + 1] : Z_VEST_END;
    const bayLen = (z - zNext) - 0.9;
    const zc = (z + zNext) * 0.5;
    for (const sx of [-1, 1]) {
      b.box(0.48, 0.1, bayLen, MAT.whiteGlow, [sx * 1.72, GAL_CEIL - 0.1, zc]);
      b.box(0.2, 0.08, bayLen, MAT.cyanGlow, [sx * 3.72, GAL_CEIL - 0.11, zc]);
    }
    b.box(0.7, 0.08, bayLen * 0.9, MAT.cyanSoft, [0, GAL_CEIL - 0.1, zc]);
  }
  // long wall light bands, floor lane edges and recessed guide
  for (const sx of [-1, 1]) {
    b.box(0.08, 0.2, galL - 1.6, MAT.whiteGlow, [sx * (GAL_HW - 0.17), 52.5, galMid]);
    b.box(0.07, 0.15, galL - 1.6, MAT.cyanGlow, [sx * (GAL_HW - 0.17), 47.7, galMid]);
    b.box(0.26, 0.06, galL - 1.4, MAT.cyanGlow, [sx * 3.86, GAL_FLOOR + 0.08, galMid]);
    b.box(0.16, 0.05, galL - 1.4, MAT.whiteGlow, [sx * 3.5, GAL_FLOOR + 0.08, galMid]);
    b.box(0.34, 0.2, galL - 1.4, MAT.steelBright, [sx * 4.28, GAL_FLOOR + 0.1, galMid], [0, 0, 0], 0.04);
  }
  for (let z = -794; z > -829; z -= 4.2) {
    b.box(0.28, 0.045, 1.35, MAT.whiteGlow, [0, GAL_FLOOR + 0.14, z]);
  }
  // long white ceiling cove running the gallery
  b.box(2.6, 0.08, galL - 2.4, MAT.cyanSoft, [0, GAL_CEIL - 0.09, galMid]);
  // shallow wall service recesses / vents along the gallery
  for (let z = -798; z >= -830; z -= 8) {
    for (const sx of [-1, 1]) {
      b.box(0.18, 0.55, 2.0, MAT.darkSteel, [sx * (GAL_HW - 0.11), 49.0, z + 3.5], [0, 0, 0], 0.05);
      for (let k = 0; k < 4; k++) {
        b.box(0.1, 0.06, 1.6, MAT.steel, [sx * (GAL_HW - 0.23), 48.68 + k * 0.17, z + 3.5], [0, 0, 0], 0.01);
      }
    }
  }
  // gallery far-wall transition into the control room: dark wide portal cheek
  // (control room builds its own entry, so only trim is added here)
  for (const sx of [-1, 1]) {
    b.box(0.5, 10.6, 0.5, MAT.armorGrey, [sx * (GAL_HW - 0.05), 49.9, Z_VEST_END - 0.15], [0, 0, 0], 0.08);
    b.box(0.1, 7.8, 0.14, MAT.whiteGlow, [sx * (GAL_HW - 0.35), 50.0, Z_VEST_END - 0.42]);
  }
  b.box(9.5, 0.48, 0.5, MAT.armorGrey, [0, 55.02, Z_VEST_END - 0.15], [0, 0, 0], 0.07);
  b.box(9.2, 0.3, 0.5, MAT.steelBright, [0, 45.06, Z_VEST_END - 0.15], [0, 0, 0], 0.05);

  // ---------------------------------------------------------------- small props
  // ceiling sensor pods in the tunnel (kept near the crown, away from the camera axis)
  for (const z of [-634, -682, -730, -770]) {
    b.cyl(0.2, 0.3, 0.65, MAT.darkSteel, [0, 57.15, z], [0, 0, 0], 12, false);
    b.box(0.55, 0.16, 0.55, MAT.whiteGlow, [0, 56.8, z], [0, 0, 0], 0.04);
  }
  // twin vent stacks / service lockers on the deck shoulders
  for (const sx of [-1, 1]) {
    for (const z of [-628, -700, -744]) {
      b.box(0.72, 0.62, 1.9, MAT.greebleCool, [sx * 3.94, 45.22, z], [0, 0, 0], 0.09);
      b.box(0.5, 0.1, 1.5, MAT.darkSteel, [sx * 3.94, 45.56, z], [0, 0, 0], 0.03);
      b.box(0.18, 0.09, 0.9, MAT.cyanGlow, [sx * 3.94, 45.62, z], [0, 0, 0], 0.0);
    }
  }
  // waist-height service bollards along the tunnel shoulders
  for (const sx of [-1, 1]) {
    for (let z = -640; z > -786; z -= 12) {
      b.cyl(0.12, 0.16, 0.72, MAT.steelBright, [sx * 3.72, 45.26, z], [0, 0, 0], 10, false);
      b.box(0.34, 0.12, 0.34, MAT.whiteGlow, [sx * 3.72, 45.64, z], [0, 0, 0], 0.03);
    }
  }
  // wall-mounted cable trays / conduits along the tunnel sides
  for (const sx of [-1, 1]) {
    for (let z = -606; z > -788; z -= 8) {
      b.box(0.14, 0.4, 5.6, MAT.darkSteel, [sx * 7.38, 46.3, z - 4]);
      b.box(0.07, 0.1, 5.2, MAT.cyanSoft, [sx * 7.3, 46.52, z - 4]);
      for (let k = -1; k <= 1; k++) {
        b.cyl(0.15, 0.15, 5.4, MAT.hull, [sx * 7.22, 46.1 + k * 0.26, z - 4], [Math.PI / 2, 0, 0], 8, false);
      }
    }
  }

  // side window mullions rhythm (vertical micro lights every 4 m, both walls)
  for (let z = -606; z > -786; z -= 4) {
    for (const sx of [-1, 1]) {
      b.box(0.1, 3.6, 0.06, MAT.cyanSoft, [sx * 7.6, 49.7, z]);
    }
  }

  // ---------------------------------------------------------------- build + lights
  b.build(group, { shadow: true, receive: true, cast: true, name: 'corridorStructure' });

  const lights = [
    { p: [0, 53.2, -606], c: 0x8fdcf4, i: 26, d: 38 },
    { p: [0, 52.4, -650], c: 0xa8e2ff, i: 32, d: 52 },
    { p: [0, 52.4, -700], c: 0xa8e2ff, i: 32, d: 52 },
    { p: [0, 52.2, -750], c: 0xc8ddff, i: 34, d: 50 },
    { p: [0, 51.6, -788], c: 0xd5eeff, i: 42, d: 38 },
    { p: [0, 50.8, -810], c: 0xe2f2ff, i: 28, d: 38 }
  ];
  for (const L of lights) {
    const pl = new THREE.PointLight(L.c, L.i, L.d, 2);
    pl.position.set(L.p[0], L.p[1], L.p[2]);
    group.add(pl);
  }

  return group;
}
