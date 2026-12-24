// Cyan Orbital Spaceport — unified PBR material library.
// Textured ceramic armor, dark hull plating, glass, luminous cyan strips, white interior surfaces,
// readable screen surfaces (NH-12 / HORIZON) and accent metals. No reveal or transitional states.
import * as THREE from 'three';

export let MAT = null;

function texMat(opts, maps = {}) {
  return new THREE.MeshStandardMaterial({ ...maps, ...opts });
}
function physMat(opts, maps = {}) {
  return new THREE.MeshPhysicalMaterial({ ...maps, ...opts });
}

export function initMaterials(T) {
  const M = {};
  const setRepeat = (tex, x, y) => { tex.repeat.set(x, y); return tex; };
  M.armor = physMat({
    color: 0xd7e4ea, map: setRepeat(T.armor, 2, 2), metalness: 0.32, roughness: 0.34,
    clearcoat: 0.45, clearcoatRoughness: 0.22, envMapIntensity: 1.05
  });
  M.armorFine = physMat({
    color: 0xe1edf2, map: setRepeat(T.armor, 4, 4), metalness: 0.28, roughness: 0.3,
    clearcoat: 0.55, clearcoatRoughness: 0.18, envMapIntensity: 1.15
  });
  M.armorBlue = physMat({
    color: 0x9dbed2, map: setRepeat(T.armorBlue, 2, 2), metalness: 0.5, roughness: 0.3,
    clearcoat: 0.42, clearcoatRoughness: 0.24, envMapIntensity: 1.15
  });
  M.armorBlueFine = physMat({
    color: 0xa9c8db, map: setRepeat(T.armorBlue, 4, 4), metalness: 0.48, roughness: 0.28,
    clearcoat: 0.46, clearcoatRoughness: 0.2, envMapIntensity: 1.2
  });
  M.armorGrey = physMat({
    color: 0xa5b1bb, map: setRepeat(T.armorGrey, 2, 2), metalness: 0.45, roughness: 0.38,
    clearcoat: 0.3, clearcoatRoughness: 0.3, envMapIntensity: 1.0
  });
  M.armorWarm = physMat({
    color: 0xdfd9c7, map: setRepeat(T.armorWarm, 2, 2), metalness: 0.22, roughness: 0.36,
    clearcoat: 0.38, clearcoatRoughness: 0.28, envMapIntensity: 0.95
  });
  M.hull = physMat({
    color: 0x7e9aab, map: setRepeat(T.hull, 2, 2), metalness: 0.82, roughness: 0.38,
    clearcoat: 0.16, clearcoatRoughness: 0.35, envMapIntensity: 1.15
  });
  M.hullFine = physMat({
    color: 0x6c8a9d, map: setRepeat(T.hull, 4, 4), metalness: 0.86, roughness: 0.34,
    clearcoat: 0.12, envMapIntensity: 1.2
  });
  M.hullDeep = texMat({
    color: 0x5b7990, map: setRepeat(T.hullDeep, 2, 2), metalness: 0.78, roughness: 0.46, envMapIntensity: 0.9
  });
  M.steel = texMat({ color: 0x7e95a3, metalness: 0.9, roughness: 0.26, envMapIntensity: 1.2 });
  M.steelBright = texMat({ color: 0xb2c7d2, metalness: 0.92, roughness: 0.2, envMapIntensity: 1.35 });
  M.darkSteel = texMat({ color: 0x253a4a, metalness: 0.86, roughness: 0.34, envMapIntensity: 1.0 });
  M.navy = texMat({ color: 0x0c1a26, metalness: 0.55, roughness: 0.5, envMapIntensity: 0.8 });
  M.rubber = texMat({ color: 0x0b1015, metalness: 0.05, roughness: 0.94, envMapIntensity: 0.4, map: T.hullDeep });
  M.trimWarm = texMat({ color: 0xc3a67a, metalness: 0.78, roughness: 0.32, envMapIntensity: 1.0 });
  M.yellowPaint = texMat({ color: 0xe8bd52, metalness: 0.55, roughness: 0.42, envMapIntensity: 0.9 });
  M.yellowSoft = texMat({ color: 0xd8ae4b, metalness: 0.4, roughness: 0.55, envMapIntensity: 0.7 });
  M.orangeMat = texMat({ color: 0xd48745, metalness: 0.55, roughness: 0.42, envMapIntensity: 0.9 });
  M.deck = texMat({
    color: 0x8b929b, map: setRepeat(T.deck, 3, 3), metalness: 0.28, roughness: 0.66, envMapIntensity: 0.55
  });
  M.deckFine = texMat({
    color: 0x8f96a0, map: setRepeat(T.deck, 8, 8), metalness: 0.24, roughness: 0.6, envMapIntensity: 0.6
  });
  M.deckPanel = texMat({ color: 0x1c262e, metalness: 0.5, roughness: 0.44, envMapIntensity: 0.85 });
  M.concrete = texMat({
    color: 0x929da6, map: setRepeat(T.concrete, 2, 2), metalness: 0.2, roughness: 0.72, envMapIntensity: 0.6
  });
  M.greebleCool = texMat({
    color: 0xc7d9e2, map: setRepeat(T.greebleCool, 1, 1), metalness: 0.52, roughness: 0.46, envMapIntensity: 0.95
  });
  M.greebleDeep = texMat({
    color: 0x737f8e, map: setRepeat(T.greebleDeep, 1, 1), metalness: 0.66, roughness: 0.42, envMapIntensity: 1.0
  });
  M.greebleWarm = texMat({
    color: 0xd8c8ac, map: setRepeat(T.greebleWarm, 1, 1), metalness: 0.42, roughness: 0.5, envMapIntensity: 0.9
  });
  M.greebleOnce = texMat({
    color: 0xb6c7d1, map: T.greebleCool, metalness: 0.56, roughness: 0.48, envMapIntensity: 0.95
  });
  M.circuit = texMat({
    color: 0x8bb4c8, map: T.circuit, metalness: 0.62, roughness: 0.34, envMapIntensity: 1.05
  });
  M.hazard = texMat({
    color: 0xc4c6c8, map: setRepeat(T.hazard, 2, 2), metalness: 0.4, roughness: 0.52, envMapIntensity: 0.8
  });
  M.glass = physMat({
    color: 0x8fd0e4, metalness: 0.08, roughness: 0.05, transparent: true, opacity: 0.27,
    side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.8, clearcoat: 1.0, clearcoatRoughness: 0.03
  });
  M.glassBlue = physMat({
    color: 0x49b4da, metalness: 0.1, roughness: 0.04, transparent: true, opacity: 0.32,
    side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.9, clearcoat: 1.0
  });
  M.glassDeep = physMat({
    color: 0x1d5d79, metalness: 0.14, roughness: 0.06, transparent: true, opacity: 0.4,
    side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.5, clearcoat: 1.0
  });
  M.glassWarm = physMat({
    color: 0xb6a081, metalness: 0.05, roughness: 0.08, transparent: true, opacity: 0.24,
    side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.3, clearcoat: 0.8
  });

  // Self-illuminated surfaces in linear HDR so bloom picks them up.
  const glow = (color, emissive, intensity, roughness = 0.3) => texMat({
    color, emissive, emissiveIntensity: intensity, metalness: 0.25, roughness, envMapIntensity: 0.5
  });
  M.cyanGlow = glow(0x081924, 0x45dff2, 2.7);
  M.cyanStrong = glow(0x0a2230, 0x74ecff, 3.4);
  M.cyanSoft = glow(0x12202a, 0x4fc5e4, 1.3);
  M.whiteGlow = glow(0x1a232c, 0xe0f4ff, 3.0);
  M.whiteSoft = glow(0x202a31, 0xd2e9f7, 1.55);
  M.warmGlow = glow(0x31271d, 0xffd7a0, 2.5);
  M.warmSoft = glow(0x322a20, 0xf5c98a, 1.35);
  M.amberGlow = glow(0x2e2314, 0xf3b954, 2.3);
  M.cyanWindow = glow(0x0a1823, 0x62cfe8, 1.55);
  M.whiteWindow = glow(0x16262e, 0xd4f0fc, 1.75);
  M.warmWindow = glow(0x261f16, 0xe7c28c, 1.35);
  M.orangeWindow = glow(0x2a1a12, 0xf0a55f, 1.3);
  M.emissiveBlack = texMat({ color: 0x02060a, emissive: 0x222c36, emissiveIntensity: 0.4, roughness: 0.6 });

  // Readable screens — canvas map + emissiveMap. Text is exactly NH-12 09:15 TS-31 / HORIZON.
  const screen = (tex, intensity = 1.2) => texMat({
    color: 0xffffff, map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: intensity,
    metalness: 0.1, roughness: 0.36, envMapIntensity: 0.25, toneMapped: false
  });
  M.screenNH12 = screen(T.displayNH12, 1.0);
  M.screenHorizon = screen(T.displayHorizon, 1.02);
  M.screenTS31 = screen(T.displayTS31, 0.95);
  M.screenOrbit = screen(T.displayOrbit, 1.5);
  M.screenHologram = M.screenOrbit;
  M.screenTelemetry = screen(T.displayTelemetry, 1.35);
  M.screenFeed = screen(T.displayFeed, 1.45);
  M.screenMap = screen(T.displayMap, 1.35);
  M.screenStatus = screen(T.displayStatus, 1.35);

  const sign = (tex, intensity = 0.85) => texMat({
    color: 0xffffff, map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: intensity,
    metalness: 0.15, roughness: 0.5, envMapIntensity: 0.3
  });
  M.signHorizon = sign(T.signHorizon, 0.9);
  M.signApron = sign(T.signApron, 0.8);
  M.signControl = sign(T.signControl, 0.85);
  M.signDock = sign(T.signDock, 0.8);
  M.signTunnel = sign(T.signTunnel, 0.9);
  M.signHangar = sign(T.signHangar, 0.8);

  // Interior finishes
  M.whiteSeat = physMat({
    color: 0xf1f4f3, map: setRepeat(T.armorWarm, 3, 3), metalness: 0.1, roughness: 0.27,
    clearcoat: 0.62, clearcoatRoughness: 0.16, envMapIntensity: 1.1
  });
  M.whitePanel = physMat({
    color: 0xe6ebec, map: setRepeat(T.armor, 2, 2), metalness: 0.25, roughness: 0.32,
    clearcoat: 0.4, clearcoatRoughness: 0.25, envMapIntensity: 1.05
  });
  M.whiteGloss = texMat({ color: 0xe9edf0, metalness: 0.18, roughness: 0.16, envMapIntensity: 1.2 });
  M.creamPanel = texMat({ color: 0xd9d4c5, metalness: 0.18, roughness: 0.42, envMapIntensity: 0.8 });
  M.chrome = texMat({ color: 0xb9c4c8, metalness: 0.96, roughness: 0.12, envMapIntensity: 1.4 });

  // Skin for human figures (plain matte material; instance colors carry uniform tones).
  M.skin = texMat({ color: 0x9b9184, metalness: 0.0, roughness: 0.82, envMapIntensity: 0.3 });
  M.uniform = texMat({ color: 0xffffff, metalness: 0.05, roughness: 0.66, envMapIntensity: 0.4 });
  M.visor = texMat({ color: 0x29343a, metalness: 0.35, roughness: 0.32, envMapIntensity: 0.8 });

  M.holo = new THREE.MeshBasicMaterial({
    color: 0x8ce8ff, map: T.displayOrbit, transparent: true, opacity: 0.72,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: true
  });

  MAT = M;
  return M;
}

export function matList(M) {
  // Stable palette lookup for catalog tone indices.
  return [
    M.armor, M.armorBlue, M.armorGrey, M.armorFine, M.armorWarm, M.hull, M.hullDeep,
    M.steel, M.darkSteel, M.navy, M.glass, M.glassBlue, M.glassWarm, M.greebleCool,
    M.greebleDeep, M.greebleWarm, M.circuit, M.whitePanel, M.creamPanel
  ];
}
export function toneMat(tone = 0) {
  const M = MAT;
  const list = [M.armor, M.armorBlue, M.armorGrey, M.greebleCool, M.hull, M.greebleDeep, M.armorWarm, M.greebleWarm, M.whitePanel];
  return list[((tone | 0) % list.length + list.length) % list.length];
}
export function glowMat(tone = 0) {
  const M = MAT;
  const list = [M.cyanGlow, M.cyanSoft, M.whiteGlow, M.cyanStrong, M.warmGlow, M.amberGlow, M.cyanWindow, M.warmWindow, M.whiteWindow];
  return list[((tone | 0) % list.length + list.length) % list.length];
}
