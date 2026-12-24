// Birleşik malzeme kütüphanesi: buzul camgöbeği-beyaz seramik, koyu teal-gri kafes, neon şeritler,
// sıcak iç mekân ışığı ve endüstriyel kehribar/vermilion/sıcak sarı vurgular.
import * as THREE from 'three';
import { applyReveal } from './reveal.js';
import { texArmor, texHull, texNoise, texSign, texHolo } from './textures.js';

export const TEX = {};
export const MAT = {};

const C = (hex) => new THREE.Color(hex);

export function initMaterials() {
  TEX.armor = texArmor('#d9edf0', '#7d99a1', 11);
  TEX.armor.repeat.set(2, 2);
  TEX.hull = texHull('#2b3e44', '#0d1519', 29);
  TEX.hull.repeat.set(3, 3);
  TEX.noise = texNoise(7, 256);
  TEX.holo = texHolo(5);
  TEX.glow = texSign('GATE 04', { fg: '#9af6ff', accent: '#ffb35c', sub: 'ORBITAL SPACEPORT' });

  const std = (o) => applyReveal(new THREE.MeshStandardMaterial(o));
  const phys = (o) => applyReveal(new THREE.MeshPhysicalMaterial(o));
  const basic = (o) => applyReveal(new THREE.MeshBasicMaterial(o));

  // --- Ana palet: buzul camgöbeği-beyaz seramik zırh ---
  MAT.ceramic = phys({
    color: C('#dceff2'), map: TEX.armor, bumpMap: TEX.noise, bumpScale: 0.55,
    metalness: 0.32, roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.22,
    envMapIntensity: 1.05,
  });
  MAT.ceramicDim = phys({
    color: C('#a9c4c9'), map: TEX.armor, bumpMap: TEX.noise, bumpScale: 0.45,
    metalness: 0.38, roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.3,
    envMapIntensity: 0.9,
  });
  MAT.ceramicWarm = phys({
    color: C('#e6e2d2'), map: TEX.armor, bumpMap: TEX.noise, bumpScale: 0.4,
    metalness: 0.28, roughness: 0.38, clearcoat: 0.45, clearcoatRoughness: 0.28,
    envMapIntensity: 0.95,
  });

  // --- Koyu teal-gri açık uzay kafesleri ---
  MAT.truss = std({
    color: C('#27393f'), map: TEX.hull, bumpMap: TEX.noise, bumpScale: 0.7,
    metalness: 0.88, roughness: 0.44, envMapIntensity: 0.9,
  });
  MAT.trussDark = std({
    color: C('#16262b'), map: TEX.hull, metalness: 0.92, roughness: 0.5, envMapIntensity: 0.7,
  });
  MAT.steel = std({
    color: C('#5c737a'), map: TEX.hull, bumpMap: TEX.noise, bumpScale: 0.4,
    metalness: 0.86, roughness: 0.36, envMapIntensity: 1.0,
  });

  // --- Neon camgöbeği şeritler (bloom eşiğini geçen HDR emisyon) ---
  MAT.neon = std({
    color: C('#0a2229'), emissive: C('#63efff'), emissiveIntensity: 2.6,
    roughness: 0.4, metalness: 0.2,
  });
  MAT.neonSoft = std({
    color: C('#0a2229'), emissive: C('#3fd8ee'), emissiveIntensity: 1.6,
    roughness: 0.5, metalness: 0.1,
  });
  MAT.neonDim = std({
    color: C('#0a2229'), emissive: C('#2ab2cc'), emissiveIntensity: 1.5,
    roughness: 0.6, metalness: 0.1,
  });

  // --- Sıcak iç mekân ışığı (pencereler, konkorlar, kabinler) ---
  MAT.warm = std({
    color: C('#2a1d10'), emissive: C('#ffbe74'), emissiveIntensity: 2.2,
    roughness: 0.5, metalness: 0.05,
  });
  MAT.warmSoft = std({
    color: C('#2a1d10'), emissive: C('#ffa757'), emissiveIntensity: 1.5,
    roughness: 0.6, metalness: 0.05,
  });
  MAT.warmGlow = basic({ color: C('#ffc98a') });
  MAT.warmGlow.toneMapped = true;

  // --- Endüstriyel vurgular: kehribar, vermilion, sıcak sarı ---
  MAT.amber = std({
    color: C('#e29a2f'), map: TEX.armor, metalness: 0.42, roughness: 0.38, envMapIntensity: 1.0,
  });
  MAT.amberDim = std({ color: C('#a86c1f'), map: TEX.hull, metalness: 0.55, roughness: 0.45 });
  MAT.vermilion = std({
    color: C('#d3452c'), map: TEX.armor, metalness: 0.35, roughness: 0.4, envMapIntensity: 0.95,
  });
  MAT.yellow = std({
    color: C('#efc958'), map: TEX.armor, metalness: 0.3, roughness: 0.42, envMapIntensity: 0.9,
  });

  // --- Cam ve pencere katmanları ---
  MAT.glass = phys({
    color: C('#bfe7ee'), metalness: 0.0, roughness: 0.06,
    transmission: 0.62, thickness: 0.35, ior: 1.45, transparent: true, opacity: 0.42,
    envMapIntensity: 1.4, clearcoat: 0.8, clearcoatRoughness: 0.05, side: THREE.DoubleSide,
    depthWrite: false,
  });
  MAT.glassThin = std({
    color: C('#b8e2ea'), metalness: 0.15, roughness: 0.08, transparent: true, opacity: 0.24,
    envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide,
  });
  MAT.windowWarm = std({
    color: C('#1d130a'), emissive: C('#ffbf78'), emissiveIntensity: 3.0, roughness: 0.3, metalness: 0.1,
  });
  MAT.windowCool = std({
    color: C('#07181f'), emissive: C('#66e3f5'), emissiveIntensity: 2.2, roughness: 0.3, metalness: 0.1,
  });

  // --- Gövde / güneş paneli / kaya ve zemin ---
  MAT.hull = std({
    color: C('#93aab0'), map: TEX.armor, bumpMap: TEX.noise, bumpScale: 0.5,
    metalness: 0.62, roughness: 0.42, envMapIntensity: 0.95,
  });
  MAT.hullDark = std({
    color: C('#42565c'), map: TEX.hull, metalness: 0.75, roughness: 0.5, envMapIntensity: 0.8,
  });
  MAT.white = std({
    color: C('#f3f8f8'), bumpMap: TEX.noise, bumpScale: 0.25,
    metalness: 0.18, roughness: 0.35, envMapIntensity: 1.0,
  });
  MAT.solar = std({
    color: C('#0e2b36'), metalness: 0.72, roughness: 0.2, envMapIntensity: 1.1,
    emissive: C('#12485a'), emissiveIntensity: 0.35,
  });
  MAT.deck = std({
    color: C('#8fa6ab'), map: TEX.armor, bumpMap: TEX.noise, bumpScale: 0.35,
    metalness: 0.45, roughness: 0.5, envMapIntensity: 0.85,
  });
  MAT.asphalt = std({
    color: C('#33444a'), bumpMap: TEX.noise, bumpScale: 0.5, metalness: 0.35, roughness: 0.62,
    envMapIntensity: 0.6,
  });
  MAT.concrete = std({
    color: C('#6c7f85'), bumpMap: TEX.noise, bumpScale: 0.6, metalness: 0.18, roughness: 0.72,
    envMapIntensity: 0.6,
  });
  MAT.grass = std({ color: C('#3b6a52'), roughness: 0.85, metalness: 0.02 });
  MAT.rock = std({ color: C('#5b6266'), roughness: 0.85, metalness: 0.05 });

  // --- Tabela / pankart ---
  const sign = (text, opt) => {
    const t = texSign(text, opt);
    return basic({ map: t, toneMapped: true });
  };
  MAT.signGate = sign('GATE 04', { fg: '#9af6ff', accent: '#ffb35c', sub: 'TERMİNAL · DOĞU' });
  MAT.signTerminal = sign('TERMİNAL 1', { fg: '#a6f8ff', accent: '#e9a23b', sub: 'CONCOURSE · JET BRIDGE' });
  MAT.signSkynet = sign('SKYNET', { fg: '#ffd27a', accent: '#ff8a3c', sub: 'ELECTROMAGNETIC LAUNCH ARRAY' });
  MAT.signCargo = sign('CARGO ANCHORAGE', { fg: '#ffd88a', accent: '#d24a2f', sub: 'DOCK B-12' });
  MAT.signShipyard = sign('TERSANE 2', { fg: '#a9f6ff', accent: '#efc958', sub: 'HULL BAY' });
  MAT.signRocket = sign('LAUNCH COMPLEX', { fg: '#fff1d0', accent: '#d3452c', sub: 'HEAVY LIFT · PAD 7' });
  MAT.signMaglev = sign('MAGLEV NORTH', { fg: '#9ff2ff', accent: '#ffc55e', sub: 'PLATFORM 2' });
  MAT.signResearch = sign('ARAŞTIRMA KULESİ', { fg: '#b5f7ff', accent: '#e9a23b', sub: 'SECTOR E' });
  MAT.signFusion = sign('FUSION', { fg: '#ffd89a', accent: '#efc958', sub: 'POWER STATION' });
  MAT.holo = basic({ map: TEX.holo, transparent: true, opacity: 0.9, toneMapped: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });

  MAT.signContainer = sign('ORBITAL FREIGHT', { fg: '#ffd18a', accent: '#d24a2f', sub: 'CX-7741', W: 512, H: 160 });
  MAT.signAwn = sign('CAFÉ · LOUNGE', { fg: '#fff3dd', accent: '#d3452c', W: 512, H: 128 });
  return MAT;
}
