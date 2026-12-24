// Efektler: soğutma kulesi buharı, roket kriyojenik buharı, SkyNet camgöbeği şarj ışını, hologram titremesi.
import * as THREE from 'three';
import { MAT, TEX } from './materials.js';
import { REVEAL, revealUniforms } from './reveal.js';
import { texGlow } from './textures.js';

const TAU = Math.PI * 2;

export function kurEfektler(sahne, skynet) {
  const group = new THREE.Group();
  group.name = 'fx';
  sahne.add(group);

  // ---- Partikül bulutu (buhar + kriyojenik) tek Points sistemi ----
  const parts = [];
  // Soğutma kuleleri (güneybatı): (-438,414,h56), (-414,408,h62), (-486,412,h50).
  const towers = [[-438, 56, 414], [-414, 62, 408], [-486, 50, 412]];
  for (let i = 0; i < towers.length; i++) {
    const [cx, ch, cz] = towers[i];
    for (let k = 0; k < 18; k++) {
      parts.push({
        kind: 'steam', x: cx + (Math.random() - 0.5) * 16, y: ch + 1.5, z: cz + (Math.random() - 0.5) * 16,
        rise: 46 + Math.random() * 16, spread: 22 + Math.random() * 14,
        drift: (Math.random() - 0.5) * 10, ph: Math.random(), w: 0.075 + Math.random() * 0.03,
        s0: 8, s1: 30, a0: 0.55
      });
    }
  }
  // Roket kriyojenik buharı (70, 500): gövde yanları, kule kolları ve ped çevresi.
  for (let k = 0; k < 32; k++) {
    const a = Math.random() * TAU;
    const y = 22 + Math.random() * 56;
    const rad = 5.4 + Math.random() * 2.2;
    parts.push({
      kind: 'vapor', x: 70 + Math.cos(a) * rad, y, z: 500 + Math.sin(a) * rad,
      vx: Math.cos(a) * (10 + Math.random() * 8), vy: 2.0 + Math.random() * 4.0, vz: Math.sin(a) * (10 + Math.random() * 8),
      ph: Math.random(), w: 0.16 + Math.random() * 0.10, s0: 2.2, s1: 15, a0: 0.62
    });
  }
  // Ped çevresi soğuk sis (umbilikal kule dibi).
  for (let k = 0; k < 12; k++) {
    const a = Math.random() * TAU;
    parts.push({
      kind: 'vapor', x: 40 + Math.cos(a) * 5, y: 4 + Math.random() * 6, z: 500 + Math.sin(a) * 5,
      vx: Math.cos(a) * 7, vy: 1.6, vz: Math.sin(a) * 7,
      ph: Math.random(), w: 0.11 + Math.random() * 0.06, s0: 3.0, s1: 17, a0: 0.42
    });
  }
  const N = parts.length;
  const pos = new Float32Array(N * 3);
  const size = new Float32Array(N);
  const alpha = new Float32Array(N);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(-200, 100, 460), 3000);

  const glowTex = texGlow(96);
  const ptsMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: revealUniforms({
      uMap: { value: glowTex },
      uColor: { value: new THREE.Color(0.80, 0.90, 0.95) },
      uPix: { value: 1100.0 },
    }),
    vertexShader: `
      attribute float aSize;
      attribute float aAlpha;
      uniform float uPix;
      uniform float uRevealS, uRevealActive;
      uniform vec3 uRevealOrigin;
      varying float vA;
      varying vec3 vWPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vec4 mv = viewMatrix * wp;
        gl_PointSize = clamp(aSize * uPix / max(4.0, -mv.z), 1.0, 900.0);
        vA = aAlpha;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      precision highp float;
      uniform sampler2D uMap;
      uniform vec3 uColor;
      uniform float uRevealS, uRevealActive;
      uniform vec3 uRevealOrigin;
      varying float vA;
      varying vec3 vWPos;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      void main() {
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 0.2) discard;
          if (rAge < 1.45) discard;
        }
        float g = texture2D(uMap, gl_PointCoord).r;
        float a = g * vA;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uColor * a, a);
      }`
  });
  const points = new THREE.Points(geo, ptsMat);
  points.frustumCulled = false;
  points.renderOrder = 6;
  group.add(points);

  // ---- SkyNet şarj ışını: merkez sütundan gökyüzüne yükselen yumuşak camgöbeği koni ----
  const bx = skynet ? skynet.x : -120, bz = skynet ? skynet.z : 500;
  const beamH = 980, baseY = 84;
  const beamGeo = new THREE.CylinderGeometry(2.4, 40, beamH, 28, 12, true);
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: revealUniforms({}),
    vertexShader: `
      varying float vY;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vWPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vY = position.y / ${beamH.toFixed(1)} + 0.5;
        vec4 mv = viewMatrix * wp;
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      precision highp float;
      uniform float uTime, uRevealS, uRevealActive;
      uniform vec3 uRevealOrigin;
      varying float vY;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vWPos;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      void main() {
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float edge = pow(facing, 1.6);
        float fall = pow(1.0 - clamp(vY, 0.0, 1.0), 1.7);
        float pulse = 0.62 + 0.24 * sin(vY * 46.0 - uTime * 2.6) + 0.14 * sin(vY * 17.0 + uTime * 1.1);
        float a = edge * fall * pulse * 0.72;
        vec3 col = mix(vec3(0.50, 0.90, 1.0), vec3(0.78, 0.98, 1.0), fall) * (1.5 + 2.2 * fall);
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 1.45) discard;
          a *= smoothstep(1.45, 1.9, rAge);
        }
        gl_FragColor = vec4(col * a, a);
      }`
  });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  beam.position.set(bx, baseY + beamH / 2, bz);
  beam.frustumCulled = false;
  beam.renderOrder = 5;
  group.add(beam);

  // Şarj ışını taban halesi (ışın noktası).
  const haloGeo = new THREE.BufferGeometry();
  haloGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([bx, baseY + 1.5, bz, bx, baseY + 40, bz]), 3));
  haloGeo.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array([70, 48]), 1));
  haloGeo.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array([0.85, 0.5]), 1));
  const haloMat = ptsMat.clone();
  haloMat.uniforms.uColor.value = new THREE.Color(0.55, 0.92, 1.0);
  haloMat.uniforms.uPix = ptsMat.uniforms.uPix;
  const halo = new THREE.Points(haloGeo, haloMat);
  halo.frustumCulled = false;
  halo.renderOrder = 6;
  group.add(halo);

  function update(t, cam, height) {
    const tanHalf = Math.tan(THREE.MathUtils.degToRad((cam.fov || 50) * 0.5));
    ptsMat.uniforms.uPix.value = height / (2 * tanHalf);
    // Partiküller.
    for (let i = 0; i < N; i++) {
      const p = parts[i];
      const u = ((p.ph + t * p.w) % 1 + 1) % 1;
      let x, y, z;
      if (p.kind === 'steam') {
        const env = Math.sin(Math.PI * u);
        x = p.x + Math.sin(u * 3.1 + p.ph * 9.0) * p.spread * u * 0.55 + p.drift * u;
        y = p.y + p.rise * u;
        z = p.z + Math.cos(u * 2.7 + p.ph * 7.0) * p.spread * u * 0.55 + p.drift * u * 0.4;
        size[i] = p.s0 + (p.s1 - p.s0) * u;
        alpha[i] = p.a0 * env * env * 0.9;
      } else {
        x = p.x + p.vx * u;
        y = p.y + p.vy * u;
        z = p.z + p.vz * u;
        size[i] = p.s0 + (p.s1 - p.s0) * u;
        alpha[i] = p.a0 * Math.sin(Math.PI * Math.pow(u, 0.7));
      }
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.aSize.needsUpdate = true;
    geo.attributes.aAlpha.needsUpdate = true;
    haloMat.uniforms.uPix.value = ptsMat.uniforms.uPix.value;
    // Hologram titremesi.
    if (MAT.holo) MAT.holo.opacity = 0.88 + 0.05 * Math.sin(t * 6.1) + 0.03 * Math.sin(t * 17.3);
  }

  return { group, update };
}