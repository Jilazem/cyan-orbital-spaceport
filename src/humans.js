// Small hooded/jacketed human figures for interiors, terrace, corridors and apron.
// Built as merged deterministic geometry + InstancedMesh with per-instance clothing
// colors; three pose sets (standing, seated, leaning) sharing the same silhouette.
import * as THREE from 'three';
import * as BGU from 'three/addons/utils/BufferGeometryUtils.js';
import { capsule, box, sphere, placed, rng, rr, pick, clamp } from './geo.js';

function partGeos() {
  const legs = [], torso = [], arms = [], hood = [], skin = [], metal = [], visor = [], backpack = [];
  // Standing pose — origin at feet, forward +Z, height ≈ 1.82
  for (const sx of [-1, 1]) {
    legs.push(placed(capsule(0.088, 0.74, 8), [sx * 0.125, 0.44, 0], [0, 0, 0], 1));
    legs.push(placed(box(0.17, 0.10, 0.30), [sx * 0.125, 0.055, 0.06], [0, 0, 0], 1));
    // upper arm, slightly out from shoulder
    arms.push(placed(capsule(0.072, 0.44, 8), [sx * 0.30, 1.18, 0.02], [0, 0, -sx * 0.10], 1));
    arms.push(placed(capsule(0.062, 0.34, 8), [sx * 0.35, 0.82, 0.12], [0.35, 0, -sx * 0.24], 1));
    skin.push(placed(sphere(0.055, 10, 8), [sx * 0.36, 0.64, 0.20], [0, 0, 0], 1));
  }
  torso.push(placed(capsule(0.185, 0.48, 12), [0, 1.16, 0], [0, 0, 0], [1.05, 1, 0.86]));
  torso.push(placed(capsule(0.155, 0.34, 12), [0, 1.40, 0], [0, 0, Math.PI / 2], [1, 1, 0.9]));
  torso.push(placed(box(0.36, 0.20, 0.20), [0, 0.92, 0.02], [0, 0, 0], 1));
  // head + hood
  skin.push(placed(sphere(0.122, 14, 10), [0, 1.67, 0.028], [0, 0, 0], 1));
  hood.push(placed(capsule(0.158, 0.10, 12), [0, 1.715, -0.035], [0, 0, 0], [1, 1, 0.92]));
  hood.push(placed(sphere(0.164, 12, 8), [0, 1.70, -0.05], [0, 0, 0], [0.92, 0.94, 0.7]));
  // dark visor band across the eyes
  visor.push(placed(box(0.20, 0.045, 0.035), [0, 1.68, 0.145], [0.08, 0, 0], 1));
  // backpack / shoulder kit
  backpack.push(placed(box(0.28, 0.34, 0.13), [0, 1.24, -0.205], [0, 0, 0], 1));
  backpack.push(placed(box(0.13, 0.16, 0.07), [0.12, 1.12, -0.275], [0, 0, 0], 1));
  return { legs, torso, arms, hood, skin, metal, visor, backpack };
}

function poseGeos(pose) {
  const arms = [], legs = [], torso = [], hood = [], skin = [], metal = [], visor = [], backpack = [];
  if (pose === 'stand') {
    return partGeos();
  }
  if (pose === 'sit') {
    // origin at floor under seat; torso leans slightly back/forward
    for (const sx of [-1, 1]) {
      legs.push(placed(capsule(0.085, 0.28, 8), [sx * 0.13, 0.30, 0.36], [0, 0, 0], 1));
      legs.push(placed(capsule(0.08, 0.36, 8), [sx * 0.13, 0.19, 0.49], [Math.PI / 2, 0, 0], 1));
      legs.push(placed(capsule(0.085, 0.28, 8), [sx * 0.13, 0.52, 0.20], [Math.PI / 2, 0, 0], 1));
      legs.push(placed(box(0.16, 0.09, 0.27), [sx * 0.13, 0.045, 0.58], [0, 0, 0], 1));
      arms.push(placed(capsule(0.07, 0.36, 8), [sx * 0.27, 0.94, 0.12], [0.85, 0, -sx * 0.16], 1));
      arms.push(placed(capsule(0.06, 0.30, 8), [sx * 0.30, 0.80, 0.30], [1.15, 0, -sx * 0.1], 1));
      skin.push(placed(sphere(0.052, 10, 8), [sx * 0.30, 0.70, 0.46], [0, 0, 0], 1));
    }
    torso.push(placed(capsule(0.18, 0.43, 12), [0, 0.85, 0.05], [-0.12, 0, 0], [1.05, 1, 0.86]));
    torso.push(placed(capsule(0.15, 0.32, 12), [0, 1.04, 0.03], [-0.12, 0, Math.PI / 2], [1, 1, 0.9]));
    skin.push(placed(sphere(0.12, 14, 10), [0, 1.31, 0.02], [0, 0, 0], 1));
    hood.push(placed(capsule(0.156, 0.10, 12), [0, 1.355, -0.04], [-0.1, 0, 0], [1, 1, 0.92]));
    hood.push(placed(sphere(0.162, 12, 8), [0, 1.34, -0.055], [-0.1, 0, 0], [0.92, 0.94, 0.7]));
    visor.push(placed(box(0.19, 0.042, 0.035), [0, 1.32, 0.125], [0.02, 0, 0], 1));
    backpack.push(placed(box(0.24, 0.30, 0.12), [0, 0.92, -0.17], [0, 0, 0], 1));
    return { legs, torso, arms, hood, skin, metal, visor, backpack };
  }
  // lean: standing with hands on rail / console, leaning forward
  const base = partGeos();
  // tip torso forward via replacing torso pieces; reuse parts for simplicity
  torso.push(placed(capsule(0.18, 0.45, 12), [0, 1.12, 0.10], [0.18, 0, 0], [1.05, 1, 0.86]));
  torso.push(placed(capsule(0.15, 0.33, 12), [0, 1.34, 0.20], [0.18, 0, Math.PI / 2], [1, 1, 0.9]));
  torso.push(placed(box(0.36, 0.20, 0.20), [0, 0.92, 0.02], [0, 0, 0], 1));
  legs.push(...base.legs);
  for (const sx of [-1, 1]) {
    arms.push(placed(capsule(0.07, 0.40, 8), [sx * 0.31, 1.12, 0.26], [0.85, 0, -sx * 0.14], 1));
    arms.push(placed(capsule(0.06, 0.33, 8), [sx * 0.33, 0.94, 0.55], [1.2, 0, -sx * 0.1], 1));
    skin.push(placed(sphere(0.052, 10, 8), [sx * 0.33, 0.85, 0.70], [0, 0, 0], 1));
  }
  skin.push(placed(sphere(0.122, 14, 10), [0, 1.555, 0.29], [0, 0, 0], 1));
  hood.push(placed(capsule(0.158, 0.10, 12), [0, 1.60, 0.235], [0.14, 0, 0], [1, 1, 0.92]));
  hood.push(placed(sphere(0.164, 12, 8), [0, 1.585, 0.22], [0, 0, 0], [0.92, 0.94, 0.7]));
  visor.push(placed(box(0.20, 0.045, 0.035), [0, 1.555, 0.405], [0.16, 0, 0], 1));
  backpack.push(placed(box(0.27, 0.32, 0.13), [0, 1.13, -0.12], [0.14, 0, 0], 1));
  // standing parts legs from base contain boots at y=.055 and legs .44; duplicate removed
  const seenLegs = base.legs.slice(0);
  return { legs: seenLegs, torso, arms, hood, skin, metal, visor, backpack };
}

function merged(base, extra, pose) {
  // Use the pose-specific elements only (parts lists already complete for pose)
  const gList = base.filter(Boolean);
  if (!gList.length) return null;
  const g = BGU.mergeGeometries(gList.map(x => x.index ? x.toNonIndexed() : x), false);
  return g;
}

let cache = null;
function getGeos() {
  if (cache) return cache;
  const poses = {};
  for (const pose of ['stand', 'sit', 'lean']) {
    const p = pose === 'lean' ? poseGeos('lean') : pose === 'sit' ? poseGeos('sit') : poseGeos('stand');
    const coatParts = [...p.torso, ...p.arms, ...p.hood, ...p.legs];
    poses[pose] = {
      coat: merged(coatParts),
      skin: merged(p.skin),
      visor: merged(p.visor),
      backpack: merged(p.backpack)
    };
  }
  cache = poses;
  return cache;
}

const COAT_COLORS = [0x243447, 0x2f4a63, 0x566a80, 0x8c96a4, 0x304b5c, 0x3e556b, 0x1c2734, 0x6d7b8a, 0x8194a8, 0x232f3d];
const WARM_COAT = [0xd9cbb2, 0xe2d5c0, 0xc8b89e, 0xb89f82];
const SKIN_COLORS = [0xd8b59a, 0xc79c7c, 0xe1c0a3, 0xa98263, 0xe8caae];
const VISOR_COLORS = [0x64d8f2, 0x9ae9ff, 0x5cc2e0, 0xffc078, 0x7bc7de];

export function placePeople(parent, MAT, specs, opts = {}) {
  const geos = getGeos();
  const group = new THREE.Group();
  group.name = opts.name || 'people';
  const buckets = { stand: [], sit: [], lean: [] };
  for (const s of specs) {
    const pose = s.pose || 'stand';
    if (!buckets[pose]) buckets[pose] = [];
    buckets[pose].push(s);
  }
  const mats = {
    coat: MAT.uniform || MAT.steel,
    skin: MAT.skin || MAT.creamPanel,
    visor: MAT.visor || MAT.cyanGlow,
    pack: MAT.rubber || MAT.darkSteel
  };
  for (const pose of Object.keys(buckets)) {
    const list = buckets[pose];
    if (!list.length) continue;
    const g = geos[pose];
    // coat (uniform cloth) — instanced per-instance color
    const coatMesh = new THREE.InstancedMesh(g.coat, mats.coat, list.length);
    const skinMesh = new THREE.InstancedMesh(g.skin, mats.skin, list.length);
    const visorMesh = new THREE.InstancedMesh(g.visor, mats.visor, list.length);
    const packMesh = new THREE.InstancedMesh(g.backpack, mats.pack, list.length);
    coatMesh.castShadow = true; coatMesh.receiveShadow = true;
    skinMesh.castShadow = true; skinMesh.receiveShadow = true;
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    for (let i = 0; i < list.length; i++) {
      const s = list[i];
      const sc = (s.scale || 1) * (s.height || 1);
      const w = (s.width || 1) * (pose === 'sit' ? 0.95 : 1);
      const p = s.p || s;
      m.compose(new THREE.Vector3(p[0], p[1], p[2]), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s.rot || 0, 0)), new THREE.Vector3(w * sc, sc, w * sc));
      coatMesh.setMatrixAt(i, m);
      skinMesh.setMatrixAt(i, m);
      visorMesh.setMatrixAt(i, m);
      packMesh.setMatrixAt(i, m);
      const warm = (s.warm != null ? s.warm : (s.index != null ? (s.index % 7 === 0) : (i % 6 === 0)));
      const palette = warm ? WARM_COAT : COAT_COLORS;
      const hi = s.coat != null ? s.coat : Math.floor((Math.abs(Math.sin(i * 12.9898 + (s.seed || opts.seed || 3))) * 43758.5453) % 1 * palette.length);
      c.setHex(palette[hi % palette.length]);
      coatMesh.setColorAt(i, c);
      c.setHex(SKIN_COLORS[(i + (s.seed || 0)) % SKIN_COLORS.length]);
      skinMesh.setColorAt(i, c);
      const visorCol = s.visor != null ? s.visor : VISOR_COLORS[(i * 3 + (s.seed || 0)) % VISOR_COLORS.length];
      visorMesh.setColorAt(i, c.setHex(visorCol).multiplyScalar(1.35));
    }
    for (const im of [coatMesh, skinMesh, visorMesh, packMesh]) {
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.frustumCulled = false;
      group.add(im);
    }
  }
  parent.add(group);
  return group;
}

// Exterior crowd generator: deterministic workers on apron, walkways, terrace / balcony
// positions are provided by caller; this fills additional apron, gangway and hangar staff.
export function buildCrowd(parent, MAT) {
  const rnd = rng(7711);
  const specs = [];
  // apron walkers along the central lane edges
  for (let i = 0; i < 34; i++) {
    const side = i % 2 ? 1 : -1;
    specs.push({
      p: [side * rr(20, 27, rnd()), 0.4, rr(-190, 240, rnd())],
      rot: side > 0 ? Math.PI * 0.5 + rr(-0.4, 0.4, rnd()) : -Math.PI * 0.5 + rr(-0.4, 0.4, rnd()),
      pose: rnd() < 0.15 ? 'lean' : 'stand',
      scale: rr(0.9, 1.08, rnd())
    });
  }
  // clusters near hall entrances and ramps
  for (let i = 0; i < 18; i++) {
    const side = i % 2 ? 1 : -1;
    specs.push({ p: [side * rr(31, 44, rnd()), 0.5, rr(-130, 80, rnd())], rot: rr(0, 6.28, rnd()), pose: 'stand', scale: rr(0.9, 1.05, rnd()) });
  }
  // terminal stairs / gantry landings
  for (let i = 0; i < 12; i++) {
    specs.push({ p: [rr(-120, 120, rnd()), rr(0.6, 25, rnd()) * 0, rr(-300, -110, rnd())], rot: rr(0, 6.28, rnd()), pose: 'stand', scale: rr(0.9, 1.05, rnd()) });
  }
  // hangar staff (elevated? ground floor of east hangars)
  for (let i = 0; i < 10; i++) {
    specs.push({ p: [rr(190, 250, rnd()), 0.5, rr(-120, 40, rnd())], rot: rr(0, 6.28, rnd()), pose: rnd() < 0.35 ? 'lean' : 'stand', scale: rr(0.9, 1.06, rnd()) });
  }
  // west tank farm workers
  for (let i = 0; i < 10; i++) {
    specs.push({ p: [rr(-320, -240, rnd()), 0.5, rr(-90, 60, rnd())], rot: rr(0, 6.28, rnd()), pose: 'stand', scale: rr(0.9, 1.06, rnd()) });
  }
  return placePeople(parent, MAT, specs, { name: 'apronCrowd', seed: 19 });
}
