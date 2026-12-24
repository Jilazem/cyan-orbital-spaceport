// Gas giant: banded amber/cream sphere with fetured storm belts, three luminous ring bands,
// shepherd moons, far dust veil and ring spokes. Placed far beyond the port so it dominates
// upper frames during wide shots.
import * as THREE from 'three';
import { rng, rr, hash1, hash2, clamp } from './geo.js';

export const PLANET = {
  x: -560, y: 330, z: -2150, R: 700,
  normal: new THREE.Vector3(0.34, 0.88, 0.32).normalize(),
  light: new THREE.Vector3(-0.48, 0.42, 0.77).normalize(),
  inner: 1.28, outer: 2.74
};

const planetVertex = `
varying vec3 vObj;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vObj = normalize(position);
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const planetFragment = `
precision highp float;
uniform float uTime;
uniform vec3 uLight;
varying vec3 vObj;
varying vec3 vNormal;
varying vec3 vView;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                 mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                 mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float v = 0.0, a = 0.55;
  for (int i = 0; i < 5; i++) {
    v += a * noise3(p);
    p = p * 2.07 + vec3(11.3, 4.1, 7.9);
    a *= 0.49;
  }
  return v;
}
vec3 bandPalette(float t, vec3 p) {
  // warm amber / cream / coral belts
  vec3 c0 = vec3(0.98, 0.80, 0.50);
  vec3 c1 = vec3(0.86, 0.55, 0.27);
  vec3 c2 = vec3(0.70, 0.37, 0.17);
  vec3 c3 = vec3(1.00, 0.88, 0.68);
  vec3 c4 = vec3(0.57, 0.27, 0.13);
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.26, t));
  col = mix(col, c2, smoothstep(0.24, 0.47, t) * (0.55 + 0.45 * sin(p.x * 9.0)));
  col = mix(col, c3, smoothstep(0.46, 0.64, t));
  col = mix(col, c4, smoothstep(0.58, 0.68, t));
  col = mix(col, c1, smoothstep(0.68, 0.80, t));
  col = mix(col, c0, smoothstep(0.80, 1.0, t));
  return col;
}
void main() {
  vec3 p = vObj;
  float t = uTime * 0.008;
  // zonal flow warp: longitudes drift at different speeds by latitude
  float lat = p.y;
  float flow = t * (0.22 + lat * 0.35);
  vec3 q = vec3(p.x * cos(flow) - p.z * sin(flow), p.y, p.x * sin(flow) + p.z * cos(flow));
  float warp = fbm(q * 5.6 + vec3(2.0, t, 0.0)) * 0.17;
  float latN = clamp(lat * 0.5 + 0.5 + warp * 0.5 + (fbm(q * 13.0) - 0.5) * 0.06, 0.0, 1.0);
  float bandMain = sin(latN * 42.0 + warp * 12.0) * 0.5 + 0.5;
  float bandBand = smoothstep(0.35, 0.69, bandMain);
  float tIdx = clamp(latN * 0.72 + bandBand * 0.28, 0.0, 1.0);
  vec3 col = bandPalette(tIdx, q);
  // push saturation so ACES keeps a warm amber read instead of pale cream
  col = max(mix(vec3(dot(col, vec3(0.333))), col, 1.75), 0.0);
  // swirl detail: cream filaments, amber storms, dark barges
  float f = fbm(q * 32.0 + vec3(7.3, 2.1, t * 2.0));
  float plume = smoothstep(0.53, 0.76, fbm(q * 12.0 + vec3(0.0, t * 1.2, 3.0)));
  col = mix(col, vec3(1.0, 0.92, 0.74), plume * 0.46);
  col *= 0.86 + 0.3 * (f - 0.5) + 0.03 * sin(p.y * 95.0);
  // one large storm oval in the southern hemisphere
  vec3 sc = normalize(vec3(-0.56, -0.36, 0.75));
  float sd = dot(q, sc);
  vec3 sx = normalize(cross(sc, vec3(0.0, 1.0, 0.0)));
  vec3 sy = normalize(cross(sc, sx));
  float u = dot(q, sx), v = dot(q, sy);
  float storm = exp(-(u * u / 0.028 + v * v / 0.012));
  col = mix(col, vec3(0.93, 0.63, 0.31) * (0.8 + 0.35 * sin(atan(v, u) * 3.0)), storm * 0.75);
  // small circulation systems
  float storm2 = exp(-(pow(dot(q, normalize(vec3(0.25, 0.22, -0.94))) - 0.84, 2.0)) * 38.0);
  col = mix(col, vec3(1.0, 0.86, 0.63), storm2 * 0.6);
  // lighting: warm sun from upper-left-front, limb falloff, rim glow
  vec3 n = normalize(vNormal);
  vec3 l = normalize(uLight);
  float ndl = max(dot(n, l), 0.0);
  float wrap = pow(clamp(0.42 + ndl * 0.75, 0.0, 1.0), 1.15);
  float limb = pow(1.0 - clamp(dot(n, normalize(vView)), 0.0, 1.0), 2.2);
  vec3 lit = col * (0.36 + wrap * 1.55);
  lit += vec3(0.95, 0.55, 0.24) * limb * 0.26 * (0.35 + ndl);
  // polar cooler, bluer caps
  lit = mix(lit, lit * vec3(0.82, 0.87, 1.02), smoothstep(0.52, 0.9, abs(p.y)) * 0.5);
  gl_FragColor = vec4(lit, 1.0);
}
`;

function makePlanetRings(T, rnd) {
  const group = new THREE.Group();
  const N = PLANET.normal;
  // Orthonormal ring basis
  let U = new THREE.Vector3(1, 0, 0).sub(N.clone().multiplyScalar(N.x)).normalize();
  let V = new THREE.Vector3().crossVectors(N, U).normalize();
  const R = PLANET.R, inner = R * PLANET.inner, outer = R * PLANET.outer;

  // Band density profiles (ring C, B, Cassini gap, A, F)
  const bands = [
    { a: 1.20, b: 1.43, weight: 0.16, size: [11, 17], bright: 0.35, hue: 0 },
    { a: 1.43, b: 1.86, weight: 0.3, size: [11, 19], bright: 1.0, hue: 1 },
    { a: 1.86, b: 2.03, weight: 0.1, size: [10, 16], bright: 0.55, hue: 2 },
    { a: 2.08, b: 2.43, weight: 0.29, size: [12, 20], bright: 0.8, hue: 1 },
    { a: 2.45, b: 2.49, weight: 0.05, size: [9, 13], bright: 0.95, hue: 0 },
    { a: 2.56, b: 2.68, weight: 0.1, size: [8, 12], bright: 0.4, hue: 3 }
  ];
  const palette = [
    [1.0, 0.80, 0.46], [0.97, 0.70, 0.34], [0.84, 0.58, 0.26],
    [0.71, 0.47, 0.22], [1.0, 0.92, 0.72], [0.58, 0.35, 0.16]
  ];
  const allPos = [];
  const allCol = [];
  const dustPos = [];
  const dustCol = [];
  const total = 35000;
  // scatter bands proportional to weight
  const wsum = bands.reduce((s, b) => s + b.weight, 0);
  for (const b of bands) {
    const count = Math.floor(total * b.weight / wsum);
    const rmin = R * b.a, rmax = R * b.b;
    for (let i = 0; i < count; i++) {
      // triangular radial distribution concentrated mid-band
      const k = (rnd() + rnd()) / 2;
      const rad = rmin + (rmax - rmin) * k;
      // slight orbital eccentricity and knotted structure
      const ang = rnd() * Math.PI * 2;
      const ecc = 1 + 0.012 * Math.sin(ang * 3 + rad * 0.0011);
      const rr2 = rad * ecc;
      const density = 0.52 + 0.48 * Math.sin(rr2 * 0.018 + Math.sin(ang * 7) * 0.5);
      if (rnd() > density * 1.12) continue;
      // uneven ring rotation angles, gentle height scatter
      const h = (rnd() - 0.5) * R * (0.0012 + 0.0014 * (rad - inner) / (outer - inner));
      const x = (U.x * Math.cos(ang) + V.x * Math.sin(ang)) * rr2 + N.x * h;
      const y = (U.y * Math.cos(ang) + V.y * Math.sin(ang)) * rr2 + N.y * h;
      const z = (U.z * Math.cos(ang) + V.z * Math.sin(ang)) * rr2 + N.z * h;
      allPos.push(x, y, z);
      // brightness varies by radial density waves and azimuth streaks
      const streak = 0.72 + 0.3 * Math.sin(ang * 11 + rad * 0.004) + 0.25 * (rnd() - 0.5);
      const base = palette[(b.hue + Math.floor(rnd() * 3)) % palette.length];
      const bright = clamp(b.bright * streak * (0.55 + rnd() * 0.55), 0.2, 1.35);
      allCol.push(base[0] * bright, base[1] * bright, base[2] * bright);
    }
  }
  // fine dust around ring plane and spokes (stretched radial streamers)
  for (let i = 0; i < 3600; i++) {
    const band = bands[Math.floor(rnd() * bands.length)];
    const rad = R * rr(band.a, band.b, rnd());
    // spokes concentrated at a few longitudes
    const spokeBase = Math.floor(rnd() * 6) * (Math.PI / 3) + 0.2;
    const ang = spokeBase + (rnd() - 0.5) * 0.07 + (rnd() - 0.5) * 0.01;
    const h = (rnd() - 0.5) * R * 0.004;
    const x = (U.x * Math.cos(ang) + V.x * Math.sin(ang)) * rad + N.x * h;
    const y = (U.y * Math.cos(ang) + V.y * Math.sin(ang)) * rad + N.y * h;
    const z = (U.z * Math.cos(ang) + V.z * Math.sin(ang)) * rad + N.z * h;
    dustPos.push(x, y, z);
    dustCol.push(0.7 + rnd() * 0.25, 0.52 + rnd() * 0.25, 0.32 + rnd() * 0.15);
  }

  // Main glowing ring layer
  const ringGeo = new THREE.BufferGeometry();
  ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(allPos, 3));
  ringGeo.setAttribute('color', new THREE.Float32BufferAttribute(allCol, 3));
  const ringMat = new THREE.PointsMaterial({
    size: 20, map: T.glow, vertexColors: true, transparent: true, opacity: 0.52,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    alphaTest: 0.01, toneMapped: false
  });
  const ring = new THREE.Points(ringGeo, ringMat);
  ring.name = 'planetRingMain';
  ring.frustumCulled = false;
  group.add(ring);

  // Secondary smaller bright grains for crisp band edges
  const grainPos = [], grainCol = [];
  for (let i = 0; i < 9000; i++) {
    const band = bands[Math.floor(rnd() * bands.length)];
    const edge = rnd() > 0.5 ? band.a : band.b;
    const rad = R * (edge + (rnd() - 0.5) * 0.025);
    const ang = rnd() * Math.PI * 2;
    const x = (U.x * Math.cos(ang) + V.x * Math.sin(ang)) * rad;
    const y = (U.y * Math.cos(ang) + V.y * Math.sin(ang)) * rad;
    const z = (U.z * Math.cos(ang) + V.z * Math.sin(ang)) * rad;
    grainPos.push(x, y, z);
    grainCol.push(1.0, 0.84 + rnd() * 0.1, 0.58 + rnd() * 0.14);
  }
  const grainGeo = new THREE.BufferGeometry();
  grainGeo.setAttribute('position', new THREE.Float32BufferAttribute(grainPos, 3));
  grainGeo.setAttribute('color', new THREE.Float32BufferAttribute(grainCol, 3));
  const grainMat = new THREE.PointsMaterial({
    size: 11, map: T.glow, vertexColors: true, transparent: true, opacity: 0.62,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false
  });
  const grain = new THREE.Points(grainGeo, grainMat);
  grain.frustumCulled = false;
  group.add(grain);

  // Spoke dust veil
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('color', new THREE.Float32BufferAttribute(dustCol, 3));
  const dustMat = new THREE.PointsMaterial({
    size: 9, map: T.glow, vertexColors: true, transparent: true, opacity: 0.25,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  group.add(dust);

  // Thin translucent inner ring sheet for an atmospheric halo (very faint backing glow)
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(R * 1.18, R * 2.78, 96, 1),
    new THREE.MeshBasicMaterial({
      color: 0xc99156, transparent: true, opacity: 0.045, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: false
    })
  );
  halo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), N);
  halo.renderOrder = -1;
  group.add(halo);

  // Manually oriented particle/material transform: points are already in world offsets but
  // we want the glow map oriented correctly; group is positioned at planet center.
  return { group, U, V, N };
}

// Small moons riding the ring edges and beyond (lathe then lit-ish standard emissive).
function addMoons(group, rnd, T, MAT) {
  const R = PLANET.R;
  const moons = [
    { a: 1.18, s: 13, off: 0.4, col: 0xd8c0a1 },
    { a: 2.02, s: 9, off: 2.1, col: 0xb9ad9d },
    { a: 2.56, s: 15, off: 4.4, col: 0xe6d6c2 },
    { a: 3.35, s: 34, off: 1.2, col: 0xcbae8d },
    { a: -3.95, s: 40, off: 3.3, col: 0xd0b190 }
  ];
  const { U, V, N } = makeBasis();
  function makeBasis() {
    const nn = PLANET.normal;
    const u = new THREE.Vector3(1, 0, 0).sub(nn.clone().multiplyScalar(nn.x)).normalize();
    const v = new THREE.Vector3().crossVectors(nn, u).normalize();
    return { U: u, V: v, N: nn };
  }
  for (const m of moons) {
    const rad = R * Math.abs(m.a);
    const ang = m.off;
    const dir = m.a > 0 ? 1 : -1;
    const x = (U.x * Math.cos(ang) + V.x * Math.sin(ang)) * rad + N.x * (dir * 26);
    const y = (U.y * Math.cos(ang) + V.y * Math.sin(ang)) * rad + N.y * (dir * 26);
    const z = (U.z * Math.cos(ang) + V.z * Math.sin(ang)) * rad + N.z * (dir * 26);
    const geo = new THREE.IcosahedronGeometry(m.s, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: m.col, roughness: 0.8, metalness: 0.03, emissive: m.col, emissiveIntensity: 0.24,
      flatShading: true, fog: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.name = 'ringMoon';
    group.add(mesh);
    // thin halo billboard-ish glow ring around each moon
    const halo = new THREE.PointLight(m.col, 0, 0);
    halo.visible = false;
  }
  return moons;
}

export function buildPlanet(parent, T, MAT) {
  const rnd = rng(7741);
  const group = new THREE.Group();
  group.name = 'gasGiant';
  group.position.set(PLANET.x, PLANET.y, PLANET.z);

  // Atmospheric shell (slightly larger than surface) with additive warm haze
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(PLANET.R * 1.032, 64, 40),
    new THREE.ShaderMaterial({
      transparent: true, blending: THREE.AdditiveBlending, side: THREE.BackSide, depthWrite: false,
      toneMapped: false,
      uniforms: { uColor: { value: new THREE.Color(0xd58a4e) } },
      vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uColor; varying vec3 vN; varying vec3 vV; void main(){ float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 3.0); gl_FragColor = vec4(uColor * rim * 0.55, rim * 0.36); }`
    })
  );
  atmo.name = 'giantAtmo';
  group.add(atmo);

  // Surface sphere with banded storm shader
  const surfMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uLight: { value: PLANET.light.clone() }
    },
    vertexShader: planetVertex,
    fragmentShader: planetFragment,
    toneMapped: false
  });
  const surface = new THREE.Mesh(new THREE.SphereGeometry(PLANET.R, 128, 96), surfMat);
  surface.name = 'giantSurface';
  group.add(surface);

  // Rings
  const { group: ringGroup } = makePlanetRings(T, rnd);
  ringGroup.name = 'giantRings';
  group.add(ringGroup);

  // Moons
  addMoons(group, rnd, T, MAT);

  // Far ring dust halo sprites outside ring plane for bloom pickup
  const haloCount = 420;
  const hp = [], hc = [];
  const NN = PLANET.normal;
  const UU = new THREE.Vector3(1, 0, 0).sub(NN.clone().multiplyScalar(NN.x)).normalize();
  const VV = new THREE.Vector3().crossVectors(NN, UU).normalize();
  for (let i = 0; i < haloCount; i++) {
    const a = rnd() * Math.PI * 2;
    const rad = PLANET.R * rr(1.27, 2.78, rnd());
    const x = (UU.x * Math.cos(a) + VV.x * Math.sin(a)) * rad;
    const y = (UU.y * Math.cos(a) + VV.y * Math.sin(a)) * rad;
    const z = (UU.z * Math.cos(a) + VV.z * Math.sin(a)) * rad;
    hp.push(x, y, z);
    hc.push(1.0, 0.78, 0.5);
  }
  const hgeo = new THREE.BufferGeometry();
  hgeo.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3));
  hgeo.setAttribute('color', new THREE.Float32BufferAttribute(hc, 3));
  const hmat = new THREE.PointsMaterial({
    size: 42, map: T.glow, vertexColors: true, transparent: true, opacity: 0.1,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false
  });
  const hpts = new THREE.Points(hgeo, hmat);
  hpts.name = 'ringHalo';
  hpts.frustumCulled = false;
  group.add(hpts);

  // Lighting: a huge remote warm directional source accenting planet and port metal.
  const warmKey = new THREE.DirectionalLight(0xffcf96, 1.25);
  warmKey.position.set(PLANET.x - 800, PLANET.y + 480, PLANET.z - 420);
  warmKey.target.position.set(0, 20, -200);
  warmKey.name = 'farWarmKey';
  parent.add(warmKey);
  parent.add(warmKey.target);

  // subtle local glow that reaches station surfaces nearest the giant
  const rim = new THREE.PointLight(0xe3a25c, 1800, 2400, 1.9);
  rim.position.set(PLANET.x - 220, PLANET.y - 140, PLANET.z + 640);
  rim.name = 'giantRim';
  parent.add(rim);

  parent.add(group);

  return {
    group, surface, atmo, ringGroup, surfMat,
    update(t) {
      surfMat.uniforms.uTime.value = t;
      ringGroup.rotation.y = t * 0.0012;
      ringGroup.rotation.z = Math.sin(t * 0.026) * 0.008;
      group.position.y = PLANET.y + Math.sin(t * 0.035) * 3.5;
    }
  };
}
