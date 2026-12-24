// Deep-space dome: navy zenith, layered blue haze and nebula clouds, milky band, warm
// light spill from the gas giant, and a deterministic high-density starfield.
import * as THREE from 'three';
import { rng, rr, clamp } from './geo.js';
import { PLANET } from './planet.js';

const skyVert = `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const skyFrag = `
precision highp float;
varying vec3 vDir;
uniform vec3 uPlanetDir;
uniform vec3 uPortDir;
uniform float uTime;

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise3(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
                 mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
                 mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise3(p);
    p = p * 2.03 + vec3(3.7, 1.9, 8.2);
    a *= 0.5;
  }
  return v;
}
float band(vec3 p, vec3 n, float width) {
  float d = dot(p, n);
  return exp(-d * d / (width * width));
}
void main() {
  vec3 d = normalize(vDir);
  // vertical gradient: deep navy zenith to smoky blue horizon
  float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 zen = vec3(0.006, 0.011, 0.028);
  vec3 mid = vec3(0.028, 0.060, 0.120);
  vec3 hor = vec3(0.095, 0.170, 0.270);
  vec3 col = mix(hor, mid, smoothstep(0.42, 0.62, h));
  col = mix(col, zen, smoothstep(0.60, 0.95, h));

  // blue nebula clouds sweeping across the dust lanes
  float n1 = fbm(d * 3.8 + vec3(0.0, uTime * 0.004, 1.4));
  float n2 = fbm(d * 9.0 + vec3(4.2, 1.1, uTime * 0.002));
  float clouds = smoothstep(0.44, 0.76, n1 * 0.7 + n2 * 0.3);
  col += vec3(0.055, 0.115, 0.185) * clouds * (0.55 + 0.45 * band(d, normalize(vec3(0.1, 0.4, -0.9)), 0.48));
  col += vec3(0.035, 0.075, 0.145) * smoothstep(0.5, 0.85, n2) * 0.5;

  // milky band tilted across the sky
  vec3 mn = normalize(vec3(0.44, 0.22, 0.86));
  float mw = band(d, mn, 0.19);
  float mwNoise = fbm(d * 11.0 + vec3(2.1, 5.7, 0.3));
  float mwDust = smoothstep(0.43, 0.64, mwNoise);
  col += vec3(0.15, 0.22, 0.34) * mw * (0.35 + 0.65 * mwDust) * 0.85;
  col += vec3(0.05, 0.07, 0.12) * mw * (1.0 - mwDust);

  // warm glow behind gas giant (prevents hard cut-out edge, adds depth)
  float pg = max(dot(d, normalize(uPlanetDir)), 0.0);
  float halo = pow(pg, 9.0) * 0.27 + pow(pg, 40.0) * 0.55 + pow(pg, 180.0) * 0.55;
  col += vec3(0.62, 0.35, 0.16) * halo * 0.75;
  col += vec3(0.14, 0.18, 0.26) * pow(pg, 6.0) * 0.35;

  // port light pollution / luminous apron atmosphere low in the sky
  float pd = max(dot(d, normalize(uPortDir)), 0.0);
  col += vec3(0.026, 0.065, 0.105) * pow(pd, 3.0) * 0.55;
  // thin horizontal blue haze layers hugging the horizon
  float hband = exp(-pow((d.y - 0.02) / 0.055, 2.0));
  col += vec3(0.055, 0.095, 0.14) * hband * (0.4 + 0.6 * fbm(d * 13.0 + vec3(0.0, 0.0, uTime * 0.002)));
  // faint aurora curtains high on the left
  float aur = smoothstep(0.58, 0.78, fbm(vec3(d.x * 5.0, d.y * 8.0 + uTime * 0.004, d.z * 3.0)));
  col += vec3(0.018, 0.08, 0.11) * aur * smoothstep(0.15, 0.65, d.y) * 0.38;

  // subtle vignette-like darkening away from horizon
  col *= 0.94 + 0.06 * smoothstep(0.0, 0.6, h);

  gl_FragColor = vec4(col, 1.0);
}`;

function makeStars(rnd, T) {
  const group = new THREE.Group();
  group.name = 'starfield';
  const layers = [
    { count: 5200, size: [3.2, 8.5], opacity: 0.85, band: 0.35 },
    { count: 1200, size: [8.0, 16.0], opacity: 0.9, band: 0.5 }
  ];
  const bandNormal = new THREE.Vector3(0.44, 0.22, 0.86).normalize();
  for (let li = 0; li < layers.length; li++) {
    const L = layers[li];
    const pos = [], col = [];
    for (let i = 0; i < L.count; i++) {
      // uniform sphere direction
      let x, y, z, len;
      do {
        x = rnd() * 2 - 1; y = rnd() * 2 - 1; z = rnd() * 2 - 1;
        len = Math.sqrt(x * x + y * y + z * z);
      } while (len < 0.1 || len > 1.0);
      x /= len; y /= len; z /= len;
      // concentrate some stars along the galactic band
      if (rnd() < L.band * (0.4 + 0.6 * Math.exp(-Math.pow((x * bandNormal.x + y * bandNormal.y + z * bandNormal.z) / 0.24, 2)))) {
        // push toward band plane
        const d = x * bandNormal.x + y * bandNormal.y + z * bandNormal.z;
        x -= bandNormal.x * d * 0.72; y -= bandNormal.y * d * 0.72; z -= bandNormal.z * d * 0.72;
        const l2 = Math.sqrt(x * x + y * y + z * z) || 1;
        x /= l2; y /= l2; z /= l2;
      }
      // keep stars from crowding low horizon where dome haze dominates (still allow some)
      if (y < -0.28 && rnd() > 0.35) { y = Math.abs(y) * 0.4 + 0.02; const k = Math.sqrt(x * x + y * y + z * z) || 1; x /= k; y /= k; z /= k; }
      const R = 6400;
      pos.push(x * R, y * R, z * R);
      // star colors: ice blue, pale gold, neutral white, occasional ember
      const r = rnd();
      let cr, cg, cb;
      if (r < 0.52) { cr = 0.75; cg = 0.86; cb = 1.0; }
      else if (r < 0.78) { cr = 1.0; cg = 0.92; cb = 0.82; }
      else if (r < 0.92) { cr = 0.86; cg = 0.93; cb = 0.97; }
      else { cr = 1.0; cg = 0.68; cb = 0.45; }
      const b = 0.55 + rnd() * 0.6;
      col.push(cr * b, cg * b, cb * b);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: rr(L.size[0], L.size[1], rnd()) + (li === 0 ? 1.0 : 1.5),
      sizeAttenuation: false, map: T.glow, vertexColors: true, transparent: true,
      opacity: L.opacity, blending: THREE.AdditiveBlending, depthWrite: false,
      toneMapped: false, alphaTest: 0.01
    });
    const pts = new THREE.Points(geo, mat);
    pts.name = 'starsLayer' + li;
    pts.frustumCulled = false;
    pts.renderOrder = -9;
    group.add(pts);
  }
  return group;
}

// Very distant filamentary nebula sheets (large additive billboard planes beyond station).
function makeNebulaVeils(T, rnd) {
  const group = new THREE.Group();
  group.name = 'nebulaVeils';
  // faint azure glow planes behind the orbital station to add depth layering
  const configs = [
    { pos: [-1900, 900, -5200], rot: [0.1, 0.3, 0.22], w: 5600, h: 2600, color: 0x1f4b78, opacity: 0.1 },
    { pos: [1250, 1300, -5600], rot: [-0.12, -0.25, -0.3], w: 6200, h: 3000, color: 0x243b6a, opacity: 0.075 },
    { pos: [-500, -100, -4200], rot: [0.02, 0.1, 0.0], w: 8000, h: 1300, color: 0x2c6a8a, opacity: 0.06 }
  ];
  for (const c of configs) {
    const geo = new THREE.PlaneGeometry(c.w, c.h, 1, 1);
    const mat = new THREE.MeshBasicMaterial({
      color: c.color, transparent: true, opacity: c.opacity, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...c.pos);
    mesh.rotation.set(...c.rot);
    mesh.renderOrder = -8;
    mesh.frustumCulled = false;
    group.add(mesh);
  }
  return group;
}

export function buildSky(parent, T) {
  const rnd = rng(9351);
  const domeGeo = new THREE.SphereGeometry(7200, 40, 22);
  const domeMat = new THREE.ShaderMaterial({
    vertexShader: skyVert,
    fragmentShader: skyFrag,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    toneMapped: false,
    fog: false,
    uniforms: {
      uTime: { value: 0 },
      uPlanetDir: { value: new THREE.Vector3(PLANET.x, PLANET.y, PLANET.z).normalize() },
      uPortDir: { value: new THREE.Vector3(0, 0.12, -1).normalize() }
    }
  });
  const dome = new THREE.Mesh(domeGeo, domeMat);
  dome.name = 'skyDome';
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  parent.add(dome);

  const stars = makeStars(rnd, T);
  stars.position.set(0, 0, 0);
  parent.add(stars);

  const veils = makeNebulaVeils(T, rnd);
  parent.add(veils);

  // A few bright navigation stars picked from the field for compositional anchors
  const beaconPos = [], beaconCol = [];
  const anchors = [
    [-0.42, 0.46, -0.78], [0.63, 0.31, -0.72], [0.2, 0.63, -0.75], [-0.3, 0.32, -0.9],
    [0.78, 0.12, -0.61], [-0.68, 0.4, -0.61]
  ];
  for (const a of anchors) {
    const v = new THREE.Vector3(...a).normalize();
    beaconPos.push(v.x * 6450, v.y * 6450, v.z * 6450);
    beaconCol.push(1.0, 0.93, 0.8);
  }
  const bgeo = new THREE.BufferGeometry();
  bgeo.setAttribute('position', new THREE.Float32BufferAttribute(beaconPos, 3));
  bgeo.setAttribute('color', new THREE.Float32BufferAttribute(beaconCol, 3));
  const bmat = new THREE.PointsMaterial({
    size: 26, map: T.glow, vertexColors: true, transparent: true, opacity: 0.95,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: false, toneMapped: false
  });
  const bpts = new THREE.Points(bgeo, bmat);
  bpts.name = 'beaconStars';
  bpts.frustumCulled = false;
  bpts.renderOrder = -9;
  parent.add(bpts);

  return {
    dome, domeMat, stars, veils,
    update(t, camera) {
      domeMat.uniforms.uTime.value = t;
      dome.position.copy(camera.position);
      stars.position.copy(camera.position);
      // keep nebula veils static in world; they sit far behind the port
    }
  };
}
