// Ana giriş: sahne kurulumu, ışık/ortam, son-işleme (MSAA + GTAO + bloom), tek çekim kamera ve keşif zaman çizelgesi.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';

import { initMaterials } from './materials.js';
import { updateReveal, REVEAL_T1, SUN_DIR } from './reveal.js';
import { kurZemin } from './ground.js';
import { kurSektorler } from './sectors.js';
import { kurOrbital } from './orbital.js';
import { kurTrafik } from './traffic.js';
import { kurEfektler } from './fx.js';
import { kurGok } from './sky.js';

const DURATION = 62.0;

// ---- Zaman-parametreli Hermite/Catmull-Rom (teğetler zaman farkından → hız sürekli) ----
function makeTrack(keys) {
  const n = keys.length;
  const tang = [];
  for (let i = 0; i < n; i++) {
    if (i === 0 || i === n - 1) {
      tang.push(new THREE.Vector3(0, 0, 0));
    } else {
      const dt = keys[i + 1].t - keys[i - 1].t;
      tang.push(keys[i + 1].p.clone().sub(keys[i - 1].p).multiplyScalar(1 / dt));
    }
  }
  return {
    keys, tang,
    at(t) {
      if (t <= keys[0].t) return keys[0].p.clone();
      if (t >= keys[n - 1].t) return keys[n - 1].p.clone();
      let i = 0;
      while (i < n - 2 && t > keys[i + 1].t) i++;
      const a = keys[i], b = keys[i + 1];
      const h = b.t - a.t;
      const u = (t - a.t) / h;
      const u2 = u * u, u3 = u2 * u;
      const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
      return a.p.clone().multiplyScalar(h00)
        .add(tang[i].clone().multiplyScalar(h10 * h))
        .add(b.p.clone().multiplyScalar(h01))
        .add(tang[i + 1].clone().multiplyScalar(h11 * h));
    }
  };
}

// ---- Kamera anahtar çerçeveleri (tek çekim: keşif öncesi yüksek bakış → plaza → pist → kapı → konsorsiyum → jet köprüsü → kule → güney overlook) ----
const CAM_KEYS = [
  { t: 0.0, p: new THREE.Vector3(70, 150, 470), l: new THREE.Vector3(-150, 90, -400), f: 50 },
  { t: 7.0, p: new THREE.Vector3(52, 108, 320), l: new THREE.Vector3(-110, 60, -330), f: 50 },
  { t: 13.4, p: new THREE.Vector3(34, 58, 172), l: new THREE.Vector3(-28, 20, -40), f: 53 },
  { t: 17.4, p: new THREE.Vector3(4, 12, 48), l: new THREE.Vector3(42, 6, 2), f: 60 },
  { t: 21.0, p: new THREE.Vector3(58, 4.6, 0), l: new THREE.Vector3(132, 4.6, 0), f: 64 },
  { t: 24.2, p: new THREE.Vector3(118, 4.4, 0), l: new THREE.Vector3(178, 4.8, 0), f: 66 },
  { t: 26.2, p: new THREE.Vector3(142, 4.3, 0), l: new THREE.Vector3(196, 4.6, 0), f: 66 },
  { t: 29.4, p: new THREE.Vector3(168, 4.3, -2), l: new THREE.Vector3(212, 6.2, -12), f: 66 },
  { t: 32.0, p: new THREE.Vector3(226, 4.5, -2), l: new THREE.Vector3(268, 5.2, 0), f: 64 },
  { t: 33.6, p: new THREE.Vector3(252, 5.0, 0), l: new THREE.Vector3(296, 6.4, 0), f: 62 },
  { t: 35.4, p: new THREE.Vector3(270, 5.4, 0), l: new THREE.Vector3(290, 7.0, -2), f: 62 },
  { t: 37.0, p: new THREE.Vector3(268, 8.0, -10), l: new THREE.Vector3(220, 24, -46), f: 60 },
  { t: 40.4, p: new THREE.Vector3(200, 36, -60), l: new THREE.Vector3(60, 76, -112), f: 58 },
  { t: 43.4, p: new THREE.Vector3(120, 82, -118), l: new THREE.Vector3(0, 98, -130), f: 57 },
  { t: 46.0, p: new THREE.Vector3(58, 130, -148), l: new THREE.Vector3(0, 100, -130), f: 56 },
  { t: 49.4, p: new THREE.Vector3(26, 190, -190), l: new THREE.Vector3(-150, 128, 50), f: 56 },
  { t: 53.4, p: new THREE.Vector3(92, 228, -160), l: new THREE.Vector3(-330, 235, 390), f: 56 },
  { t: 62.0, p: new THREE.Vector3(100, 240, -140), l: new THREE.Vector3(-368, 275, 380), f: 56 }
];

const posTrack = makeTrack(CAM_KEYS.map(k => ({ t: k.t, p: k.p })));
const lookTrack = makeTrack(CAM_KEYS.map(k => ({ t: k.t, p: k.l })));

function fovAt(t) {
  const ks = CAM_KEYS;
  if (t <= ks[0].t) return ks[0].f;
  if (t >= ks[ks.length - 1].t) return ks[ks.length - 1].f;
  let i = 0;
  while (i < ks.length - 2 && t > ks[i + 1].t) i++;
  const a = ks[i], b = ks[i + 1];
  let u = (t - a.t) / (b.t - a.t);
  u = u * u * (3 - 2 * u);
  return a.f + (b.f - a.f) * u;
}

// ---- Kurulum ----
const canvas = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.98;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050b12);
scene.fog = new THREE.FogExp2(0x14283a, 0.000032);

initMaterials();

// Ortam haritası (PBR yansımaları için yumuşak stüdyo ışığı).
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.45;
pmrem.dispose();

// Işık: tek güneş yönü + gökyüzü/yer yarı küre dolgusu.
const sunDir = SUN_DIR;
const sun = new THREE.DirectionalLight(0xfff1dc, 2.9);
sun.position.copy(sunDir).multiplyScalar(600);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.camera.near = 50;
sun.shadow.camera.far = 1600;
sun.shadow.camera.left = -520; sun.shadow.camera.right = 520;
sun.shadow.camera.top = 520; sun.shadow.camera.bottom = -520;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.06;
scene.add(sun, sun.target);
sun.target.position.set(0, 0, 0);

const hemi = new THREE.HemisphereLight(0x7fb4c8, 0x16242c, 0.72);
scene.add(hemi);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.4, 30000);

// Modüller.
const zemin = kurZemin(scene);
const sektor = kurSektorler(scene);
const orbital = kurOrbital(scene);
const trafik = kurTrafik(scene);
const efekt = kurEfektler(scene, sektor.skynet);
const gok = kurGok(scene);

// ---- Son-işleme: MSAA'lı yüksek duyarlıklı hedef + Render → GTAO → Bloom → Output → SMAA ----
const rt = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, {
  type: THREE.HalfFloatType,
  samples: 4,
  colorSpace: THREE.LinearSRGBColorSpace
});
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));

const gtao = new GTAOPass(scene, camera, window.innerWidth, window.innerHeight);
gtao.output = GTAOPass.OUTPUT.Default;
gtao.blendIntensity = 1.0;
gtao.updateGtaoMaterial({
  radius: 3.2, distanceExponent: 1.6, thickness: 1.4, scale: 1.15,
  samples: 16, distanceFallOff: 1.0, screenSpaceRadius: false
});
gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 1, rings: 2, samples: 16 });
composer.addPass(gtao);

const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.2, 0.3, 1.7);
composer.addPass(bloom);

composer.addPass(new OutputPass());

const smaa = new SMAAPass();
composer.addPass(smaa);

// ---- Zaman ve denetim ----
let t = 0, playing = true, last = performance.now();
let yaw = 0, pitch = 0, dragX = 0, dragY = 0, dragging = false, moved = 0;
const hud = document.getElementById('hud');

function applyCamera(time) {
  const p = posTrack.at(time);
  const l = lookTrack.at(time);
  camera.position.copy(p);
  camera.fov = fovAt(time);
  camera.lookAt(l);
  if (yaw !== 0 || pitch !== 0) {
    camera.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), yaw);
    camera.rotateX(pitch);
  }
  camera.updateProjectionMatrix();
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (playing) t += dt;
  if (t > DURATION) { t = DURATION; playing = false; }

  applyCamera(t);
  updateReveal(t);
  gok.update(t);
  sektor.update(t);
  orbital.update(t);
  trafik.update(t);
  efekt.update(t, camera, renderer.domElement.height);

  composer.render();
  if (hud) hud.style.opacity = (t > 3.0 || !playing) ? '0' : '0.85';
}

// ---- Etkileşim: boşluk = duraklat/oynat, R ya da tıklama = baştan, oklar = ±2 sn ----
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') { playing = !playing; e.preventDefault(); }
  else if (e.code === 'KeyR') { t = 0; playing = true; yaw = 0; pitch = 0; }
  else if (e.code === 'ArrowLeft') { t = Math.max(0, t - 2); }
  else if (e.code === 'ArrowRight') { t = Math.min(DURATION, t + 2); }
});
canvas.addEventListener('pointerdown', (e) => { dragging = true; moved = 0; dragX = e.clientX; dragY = e.clientY; if (e.isTrusted) canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - dragX, dy = e.clientY - dragY;
  dragX = e.clientX; dragY = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
  yaw -= dx * 0.0035;
  pitch = Math.max(-0.85, Math.min(0.85, pitch - dy * 0.0035));
});
canvas.addEventListener('pointerup', (e) => {
  dragging = false;
  if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
});
canvas.addEventListener('click', () => {
  if (moved > 6) { moved = 0; return; }
  t = 0; playing = true; yaw = 0; pitch = 0;
});

window.addEventListener('resize', () => {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h);
  composer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
});

// Keşif başlangıcı: ilk kare hemen.
applyCamera(0);
updateReveal(0);
composer.render();
requestAnimationFrame(frame);

// Hata ayıklama / video çekimi için dış erişim.
window.__spaceport = { camera, scene, composer, renderer, setTime(v) { t = v; playing = false; yaw = 0; pitch = 0; applyCamera(v); updateReveal(v); gok.update(v); sektor.update(v); orbital.update(v); trafik.update(v); efekt.update(v, camera, renderer.domElement.height); composer.render(); } };
