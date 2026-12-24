// Ana giriş: 2001 tarzı yörünge uzay limanı sahnesi. Tam renkli kare 0'dan, tek çekim
// 64 sn kamera (yörünge → gaz devi → apron → köprü koridoru → altıgen tünel → kontrol
// salonu → teras → liman panoraması → halka istasyon → yüksek yörünge), sürükle-bakış,
// GTAO + bloom + SMAA + ACES son-işleme. Harici ağ isteği yok; deterministik kurulum.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';

import { makeTextures } from './textures.js';
import { initMaterials } from './materials.js';
import { buildSky } from './sky.js';
import { buildPlanet } from './planet.js';
import { buildStation } from './station.js';
import { kurTowers } from './towers.js';
import { kurBridges } from './bridges.js';
import { kurApron } from './apron.js';
import { kurHangars } from './hangars.js';
import { kurShips } from './ships.js';
import { kurInteriors } from './interiors.js';
import { buildCrowd } from './humans.js';
import { buildFX } from './fx.js';
import { buildCamera, DURATION } from './camera.js';
import { buildHUD } from './hud.js';

// ---- hata toplayıcı ----
window.__errs = window.__errs || [];
window.addEventListener('error', (e) => { window.__errs.push(String(e.message || e)); });
window.addEventListener('unhandledrejection', (e) => { window.__errs.push(String(e.reason || e)); });

// ---- kurulum ----
const canvas = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x04080f);
scene.fog = new THREE.FogExp2(0x1a3046, 0.000012);

const T = makeTextures();
const MAT = initMaterials(T);

// PBR ortam haritası (yumuşak stüdyo ışığı).
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.42;
pmrem.dispose();

// Soğuk beyaz-mavi ana güneş + sıcak gaz devi ışığı (planet.js kendi ışıklarını ekler).
const sun = new THREE.DirectionalLight(0xdcf2ff, 2.75);
sun.position.set(520, 900, 340);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.camera.near = 80;
sun.shadow.camera.far = 2600;
sun.shadow.camera.left = -760;
sun.shadow.camera.right = 760;
sun.shadow.camera.top = 760;
sun.shadow.camera.bottom = -760;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.06;
scene.add(sun, sun.target);
sun.target.position.set(0, 0, -520);

const hemi = new THREE.HemisphereLight(0x8fc0dc, 0x182632, 0.68);
scene.add(hemi);

const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.35, 16000);
const cam = buildCamera(camera);

// ---- sahne modülleri ----
const sky = buildSky(scene, T);
const planet = buildPlanet(scene, T, MAT);
const station = buildStation(scene, T, MAT);
const towers = kurTowers(scene, T, MAT);
const bridges = kurBridges(scene, T, MAT);
const apron = kurApron(scene, T, MAT);
const hangars = kurHangars(scene, T, MAT);
const ships = kurShips(scene, T, MAT);
const interiors = kurInteriors(scene, T, MAT);
const crowd = buildCrowd(scene, MAT);
const fx = buildFX(scene, T, MAT);

// ---- son-işleme: MSAA hedef + Render → GTAO → Bloom → Output → SMAA ----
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
  radius: 3.4, distanceExponent: 1.5, thickness: 1.4, scale: 1.1,
  samples: 16, distanceFallOff: 1.0, screenSpaceRadius: false
});
gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 1, rings: 2, samples: 16 });
composer.addPass(gtao);

const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.17, 0.36, 1.55);
composer.addPass(bloom);

composer.addPass(new OutputPass());

const smaa = new SMAAPass();
composer.addPass(smaa);

// ---- durum ve denetim ----
let t = 0, playing = true, last = performance.now();
let yaw = 0, pitch = 0, dragX = 0, dragY = 0, dragging = false, moved = 0;
const hudEl = document.getElementById('hud');
const hud = buildHUD(hudEl);

function aspect() { return window.innerWidth / Math.max(1, window.innerHeight); }

function applyLook(time) {
  cam.apply(time, aspect());
  if (yaw !== 0 || pitch !== 0) {
    camera.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), yaw);
    camera.rotateX(pitch);
  }
}

function updateWorld(time) {
  sky.update(time, camera);
  planet.update(time);
  fx.update(time);
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (playing) t += dt;
  if (t >= DURATION) { t = DURATION; playing = false; }

  applyLook(t);
  updateWorld(t);
  composer.render();
  hud.setText(t, !playing);
}

// ---- etkileşim ----
function restart() { t = 0; playing = true; yaw = 0; pitch = 0; hud.wake(); }

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') { playing = !playing; hud.wake(); e.preventDefault(); }
  else if (e.code === 'KeyR') { restart(); }
  else if (e.code === 'ArrowLeft') { t = Math.max(0, t - 2); playing = false; hud.wake(); }
  else if (e.code === 'ArrowRight') { t = Math.min(DURATION, t + 2); playing = false; hud.wake(); }
});

canvas.addEventListener('pointerdown', (e) => {
  dragging = true; moved = 0; dragX = e.clientX; dragY = e.clientY; hud.wake();
  if (e.isTrusted) canvas.setPointerCapture(e.pointerId);
});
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
  restart();
});

window.addEventListener('resize', () => {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h);
  composer.setSize(w, h);
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
});

// ---- ilk kare: tam renkli, tam detay ----
applyLook(0);
updateWorld(0);
hud.setText(0, false);
composer.render();
requestAnimationFrame(frame);

// Hata ayıklama / kare çekimi için dış erişim.
window.__spaceport = {
  camera, scene, composer, renderer, cam, sky, planet, station, towers, bridges,
  apron, hangars, ships, interiors, crowd, fx,
  duration: DURATION,
  setTime(v) {
    t = Math.max(0, Math.min(DURATION, v));
    playing = false; yaw = 0; pitch = 0;
    cam.snap(t, aspect());
    updateWorld(t);
    composer.render();
    hud.setText(t, true);
  }
};
