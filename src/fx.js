// Atmospheric effects: drifting steam/vapour plumes, pulsing guideway beads, blinking
// aviation beacons, spinning ring-station halo arcs, weld sparks and screen shimmer.
import * as THREE from 'three';
import { Batch, rng, rr, clamp, smoothstep } from './geo.js';
import { RING, LONG_MODULE } from './station.js';

const puffVert = `
attribute float aSize;
attribute float aAlpha;
varying float vAlpha;
varying float vPhase;
uniform float uTime;
void main() {
  vAlpha = aAlpha;
  vPhase = fract(aSize * 7.31 + position.x * 0.013 + position.z * 0.017);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * (320.0 / max(1.0, -mv.z));
  gl_Position = projectionMatrix * mv;
}`;

const puffFrag = `
precision highp float;
uniform sampler2D uMap;
uniform vec3 uColor;
uniform float uTime;
varying float vAlpha;
varying float vPhase;
void main() {
  vec4 tex = texture2D(uMap, gl_PointCoord);
  float a = tex.a * vAlpha;
  if (a < 0.004) discard;
  vec3 col = tex.rgb * uColor;
  gl_FragColor = vec4(col, a * 0.62);
}`;

function makePuffMesh(T, color, count, sources, rnd) {
  const pos = new Float32Array(count * 3);
  const size = new Float32Array(count);
  const alpha = new Float32Array(count);
  const data = [];
  for (let i = 0; i < count; i++) {
    const s = sources[Math.floor(rnd() * sources.length)];
    const ang = rnd() * Math.PI * 2;
    const rad = Math.pow(rnd(), 0.6) * s.r;
    const x = s.x + Math.cos(ang) * rad;
    const z = s.z + Math.sin(ang) * rad;
    const y = s.y + rnd() * s.h;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    size[i] = rr(28, 96, rnd()) * (s.size || 1);
    alpha[i] = rr(0.16, 0.46, rnd());
    data.push({
      bx: x, by: y, bz: z,
      vx: s.dx + (rnd() - 0.5) * s.spread,
      vy: s.dy * rr(0.7, 1.35, rnd()),
      vz: s.dz + (rnd() - 0.5) * s.spread,
      life: rr(0.0, 1.0, rnd()),
      period: rr(s.period * 0.7, s.period * 1.3, rnd()),
      baseAlpha: alpha[i],
      size0: size[i]
    });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: T.puff },
      uColor: { value: new THREE.Color(color) },
      uTime: { value: 0 }
    },
    vertexShader: puffVert,
    fragmentShader: puffFrag,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    toneMapped: false
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 4;
  pts.name = 'vapourPlume';
  return { pts, geo, mat, data };
}

export function buildFX(parent, T, MAT) {
  const rnd = rng(4242);
  const group = new THREE.Group();
  group.name = 'fxLayer';
  parent.add(group);

  // ---- Vapour/steam sources distributed across port infrastructure ----
  const steamSources = [
    // Cryo tanks west apron
    { x: -292, y: 22, z: -52, r: 7, h: 4, dx: -1.8, dy: 6.2, dz: 0.6, spread: 1.6, period: 11, size: 1.3 },
    { x: -252, y: 26, z: -86, r: 5, h: 3, dx: 2.4, dy: 5.0, dz: -1.2, spread: 1.2, period: 9, size: 1.1 },
    { x: -276, y: 18, z: 38, r: 6, h: 3, dx: 0.4, dy: 8.0, dz: 2.2, spread: 1.4, period: 12, size: 1.0 },
    // Hangar roof vents east
    { x: 214, y: 31, z: -190, r: 8, h: 5, dx: -1.5, dy: 6.8, dz: -1.0, spread: 1.6, period: 13, size: 1.35 },
    { x: 288, y: 24, z: -214, r: 5, h: 4, dx: 2.0, dy: 5.6, dz: 1.4, spread: 1.3, period: 10, size: 1.0 },
    // West tower cooling stacks
    { x: -352, y: 154, z: -74, r: 4, h: 5, dx: 1.0, dy: 5.4, dz: 1.6, spread: 1.1, period: 8, size: 1.25 },
    { x: -314, y: 118, z: -118, r: 3.5, h: 4, dx: -1.3, dy: 4.8, dz: 0.9, spread: 1.0, period: 7.5, size: 1.1 },
    // East research stacks
    { x: 330, y: 170, z: -70, r: 4, h: 5, dx: -0.8, dy: 5.8, dz: -1.2, spread: 1.2, period: 8.4, size: 1.2 },
    { x: 372, y: 126, z: -186, r: 4, h: 4, dx: 0.6, dy: 4.6, dz: 1.1, spread: 1.1, period: 9.2, size: 1.05 },
    // Central terminal vent near corridor
    { x: -64, y: 56, z: -432, r: 4, h: 4, dx: 1.5, dy: 3.8, dz: -1.0, spread: 0.9, period: 10, size: 1.0 },
    // Pad geysers
    { x: 42, y: 1.5, z: 60, r: 3, h: 1, dx: 0.0, dy: 3.6, dz: 2.2, spread: 0.7, period: 8, size: 0.9 },
    { x: -18, y: 1.2, z: 128, r: 2.5, h: 1, dx: 1.2, dy: 2.8, dz: 2.8, spread: 0.7, period: 7, size: 0.75 }
  ];
  const steamCool = makePuffMesh(T, 0xbfd9e3, 380, steamSources, rnd);
  steamCool.pts.name = 'steamCool';
  group.add(steamCool.pts);

  const steamSourcesWarm = [
    { x: 196, y: 2.2, z: 28, r: 3, h: 1, dx: 0.5, dy: 3.2, dz: 2.4, spread: 0.6, period: 7, size: 0.8 },
    { x: 126, y: 2.0, z: 146, r: 4, h: 1, dx: 1.3, dy: 3.0, dz: 2.0, spread: 0.7, period: 8, size: 0.9 },
    { x: -150, y: 3.0, z: 96, r: 3, h: 1, dx: -0.8, dy: 3.4, dz: 2.6, spread: 0.6, period: 7, size: 0.85 }
  ];
  const steamWarm = makePuffMesh(T, 0xffd2a4, 110, steamSourcesWarm, rnd);
  steamWarm.pts.name = 'steamWarm';
  group.add(steamWarm.pts);

  // ---- Guideway bead pulses running along apron lanes ----
  const beadGeo = new THREE.SphereGeometry(0.42, 8, 6);
  const beadMat = new THREE.MeshBasicMaterial({ color: 0x9af2ff, toneMapped: false, transparent: true, opacity: 1 });
  beadMat.color.multiplyScalar(2.6);
  const beadCount = 180;
  const beads = new THREE.InstancedMesh(beadGeo, beadMat, beadCount);
  beads.name = 'guidewayBeads';
  beads.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  beads.frustumCulled = false;
  group.add(beads);
  const beadData = [];
  const lanes = [
    { x: -16.2, z0: -330, z1: 420, dir: -1, speed: 34 }, { x: -16.2, z0: -330, z1: 420, dir: 1, speed: 28 },
    { x: 16.2, z0: -330, z1: 420, dir: -1, speed: 30 }, { x: 16.2, z0: -330, z1: 420, dir: 1, speed: 38 },
    { x: -62, z0: -230, z1: 230, dir: -1, speed: 25 }, { x: 62, z0: -230, z1: 230, dir: 1, speed: 22 },
    { x: -112, z0: -260, z1: 240, dir: 1, speed: 20 }, { x: 112, z0: -260, z1: 240, dir: -1, speed: 23 }
  ];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1);
  const col = new THREE.Color();
  for (let i = 0; i < beadCount; i++) {
    const li = i % lanes.length;
    const lane = lanes[li];
    beadData.push({ lane, phase: rnd(), speedMul: rr(0.8, 1.2, rnd()) });
    col.setHex(i % 3 === 0 ? 0x78e8ff : i % 3 === 1 ? 0xb8f4ff : 0xf0c873).multiplyScalar(2.0);
    beads.setColorAt(i, col);
  }
  beads.instanceColor.needsUpdate = true;

  // ---- Air-traffic beacons: 40 blinking emissive nodes above tower crowns and bridge decks ----
  const beaconPts = [];
  const beaconConfig = [
    // crown beacons
    [-352, 206, -74], [-336, 190, -128], [-300, 186, -76], [330, 222, -70], [366, 178, -186],
    [302, 200, -120], [212, 154, -210], [-208, 150, -196], [-104, 62, -470], [104, 66, -470],
    [36, 154, -182], [-36, 148, -182], [180, 56, 118], [-180, 48, 118], [0, 72, 372], [0, 72, -102],
    [420, 120, -310], [-420, 110, -310]
  ];
  for (const b of beaconConfig) beaconPts.push({ x: b[0], y: b[1], z: b[2], phase: rnd() * 6.28, rate: rr(1.6, 2.8, rnd()), col: rnd() < 0.3 ? 0xff9a5c : 0x7fe9ff });
  const bGeo = new THREE.BufferGeometry();
  const bPos = new Float32Array(beaconPts.length * 3);
  const bCol = new Float32Array(beaconPts.length * 3);
  for (let i = 0; i < beaconPts.length; i++) {
    bPos[i * 3] = beaconPts[i].x; bPos[i * 3 + 1] = beaconPts[i].y; bPos[i * 3 + 2] = beaconPts[i].z;
    const c = new THREE.Color(beaconPts[i].col);
    bCol[i * 3] = c.r; bCol[i * 3 + 1] = c.g; bCol[i * 3 + 2] = c.b;
  }
  bGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
  bGeo.setAttribute('color', new THREE.BufferAttribute(bCol, 3));
  const bMat = new THREE.PointsMaterial({
    size: 18, map: T.glow, vertexColors: true, transparent: true, opacity: 0.95,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: false, toneMapped: false
  });
  const beacon = new THREE.Points(bGeo, bMat);
  beacon.name = 'trafficBeacons';
  beacon.frustumCulled = false;
  beacon.renderOrder = 3;
  group.add(beacon);

  // Blink ring (soft halo under each crown beacon) using instanced flattened glowing spheres
  const haloGeo = new THREE.SphereGeometry(2.4, 10, 6);
  const haloMat = new THREE.MeshBasicMaterial({ color: 0x4ad4ee, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const halos = new THREE.InstancedMesh(haloGeo, haloMat, 22);
  halos.name = 'beaconHalos';
  halos.frustumCulled = false;
  const haloNodes = [
    [-352, 206, -74, 1], [330, 222, -70, 1], [36, 154, -182, 0.8], [-36, 148, -182, 0.8],
    [-104, 62, -470, 0.75], [104, 66, -470, 0.75], [0, 72, -102, 0.8], [0, 72, 372, 0.8],
    [-208, 150, -196, 0.8], [212, 154, -210, 0.8], [180, 56, 118, 0.7], [-180, 48, 118, 0.7],
    [-336, 190, -128, 0.85], [-300, 186, -76, 0.85], [366, 178, -186, 0.85], [302, 200, -120, 0.85],
    [420, 120, -310, 0.8], [-420, 110, -310, 0.8], [160, 206, -196, 0.8], [-160, 190, -196, 0.8],
    [RING.x + RING.radius * 0.74, RING.y + 8, RING.z - 70, 1.4], [LONG_MODULE.x - 40, LONG_MODULE.y + 22, LONG_MODULE.z, 1.2]
  ];
  const mh = new THREE.Matrix4();
  for (let i = 0; i < haloNodes.length; i++) {
    const n = haloNodes[i];
    mh.makeScale(n[3], n[3] * 0.55, n[3]);
    mh.setPosition(n[0], n[1], n[2]);
    halos.setMatrixAt(i, mh);
  }
  halos.instanceMatrix.needsUpdate = true;
  group.add(halos);

  // ---- Ring station halo arcs: three faint rotating luminous tori around the habitat ring ----
  const ringFxGroup = new THREE.Group();
  ringFxGroup.position.set(RING.x, RING.y, RING.z);
  ringFxGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), RING.normal.clone().normalize());
  parent.add(ringFxGroup);
  const arcMat = new THREE.MeshBasicMaterial({ color: 0x5fd0e8, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  arcMat.color.multiplyScalar(1.6);
  const arcGeo = new THREE.TorusGeometry(RING.radius + 15, 0.45, 6, 128);
  const arcA = new THREE.Mesh(arcGeo, arcMat);
  arcA.name = 'ringHaloArc';
  ringFxGroup.add(arcA);
  const arcB = new THREE.Mesh(new THREE.TorusGeometry(RING.radius + 26, 0.3, 6, 128), arcMat.clone());
  arcB.material.opacity = 0.18;
  arcB.material.color.multiplyScalar(1.3);
  ringFxGroup.add(arcB);
  const arcC = new THREE.Mesh(new THREE.TorusGeometry(RING.radius - 20, 0.25, 6, 128), arcMat.clone());
  arcC.material.opacity = 0.22;
  arcC.material.color.setHex(0xffc88d).multiplyScalar(1.2);
  ringFxGroup.add(arcC);

  // ---- Weld sparks: tiny additive points that flash around gantry work sites ----
  const sparkCenters = [
    [198, 42, -174], [238, 30, -140], [-282, 34, -102], [-176, 24, -62], [-112, 40, -398], [74, 4, 74]
  ];
  const sparkN = 160;
  const sparkGeo = new THREE.BufferGeometry();
  const sparkPos = new Float32Array(sparkN * 3);
  const sparkCol = new Float32Array(sparkN * 3);
  const sparkData = [];
  for (let i = 0; i < sparkN; i++) {
    const c = sparkCenters[i % sparkCenters.length];
    sparkData.push({ cx: c[0], cy: c[1], cz: c[2], phase: rnd(), period: rr(1.4, 4.2, rnd()), ax: rnd() * Math.PI * 2, ay: rr(0.4, 2.0, rnd()), ar: rr(0.6, 3.2, rnd()) });
    sparkPos[i * 3] = c[0]; sparkPos[i * 3 + 1] = c[1]; sparkPos[i * 3 + 2] = c[2];
    sparkCol[i * 3] = 1.0; sparkCol[i * 3 + 1] = 0.7 + rnd() * 0.15; sparkCol[i * 3 + 2] = 0.38;
  }
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));
  const sparkMat = new THREE.PointsMaterial({
    size: 8, map: T.glow, vertexColors: true, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: false, toneMapped: false
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  sparks.name = 'weldSparks';
  sparks.frustumCulled = false;
  sparks.renderOrder = 2;
  group.add(sparks);

  // ---- Screen shimmer: dedicated materials keep readable text static while add subtle pulse ----
  const screenMats = [MAT.screenNH12, MAT.screenHorizon, MAT.screenTS31, MAT.screenTelemetry, MAT.screenHologram || MAT.screenOrbit].filter(Boolean);
  const baseEmissive = screenMats.map(m => m.emissiveIntensity || 1);

  const dummy = new THREE.Object3D();
  function update(t) {
    // Steam
    for (const plumeSet of [steamCool, steamWarm]) {
      const arr = plumeSet.geo.attributes.position.array;
      const d = plumeSet.data;
      for (let i = 0; i < d.length; i++) {
        const p = d[i];
        const age = ((t / p.period) + p.life) % 1;
        arr[i * 3] = p.bx + p.vx * age * p.period * 0.55 + Math.sin(t * 0.7 + i) * 0.6 * age;
        arr[i * 3 + 1] = p.by + p.vy * age + Math.sin(age * Math.PI) * 1.2;
        arr[i * 3 + 2] = p.bz + p.vz * age * p.period * 0.42 + Math.cos(t * 0.5 + i * 0.7) * 0.5 * age;
      }
      plumeSet.geo.attributes.position.needsUpdate = true;
      plumeSet.mat.uniforms.uTime.value = t;
    }
    // Beads along guideway edges
    for (let i = 0; i < beadCount; i++) {
      const b = beadData[i];
      const L = b.lane.z1 - b.lane.z0;
      const dist = ((t * b.lane.speed * b.speedMul + b.phase * L) % L);
      const z = b.lane.dir > 0 ? b.lane.z0 + dist : b.lane.z1 - dist;
      dummy.position.set(b.lane.x, 0.95, z);
      dummy.scale.setScalar(0.8 + 0.2 * Math.sin(t * 3 + i));
      dummy.updateMatrix();
      beads.setMatrixAt(i, dummy.matrix);
    }
    beads.instanceMatrix.needsUpdate = true;
    // Beacons pulse through shader-amplified color multiplying opacity is global; use halo pulse scale
    bMat.opacity = 0.74 + 0.24 * Math.sin(t * 1.9);
    haloMat.opacity = 0.16 + 0.08 * Math.sin(t * 1.4);
    // Ring halo arcs rotate at different speeds
    arcA.rotation.z = t * 0.11;
    arcB.rotation.z = -t * 0.075;
    arcC.rotation.z = t * 0.05;
    arcA.material.opacity = 0.2 + 0.12 * Math.sin(t * 0.8);
    arcB.material.opacity = 0.12 + 0.08 * Math.sin(t * 0.6 + 1.4);
    arcC.material.opacity = 0.17 + 0.07 * Math.sin(t * 0.9 + 2.1);
    // Sparks flash and jitter
    const sa = sparkGeo.attributes.position.array;
    for (let i = 0; i < sparkData.length; i++) {
      const s = sparkData[i];
      const cyc = ((t / s.period) + s.phase) % 1;
      const flash = Math.pow(Math.max(0, Math.sin(cyc * Math.PI * 4)), 6);
      sa[i * 3] = s.cx + Math.cos(s.ax + t * 5) * s.ar * (0.4 + 0.6 * flash) * 0.6;
      sa[i * 3 + 1] = s.cy + Math.sin(t * 8 + i) * s.ay * 0.5 * flash;
      sa[i * 3 + 2] = s.cz + Math.sin(s.ax + t * 3) * s.ar * 0.4 * (0.5 + 0.5 * flash);
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 0.6 + 0.3 * Math.sin(t * 2.3);
    // Screen shimmer (±6% brightness, slow)
    for (let i = 0; i < screenMats.length; i++) {
      screenMats[i].emissiveIntensity = baseEmissive[i] * (0.97 + 0.05 * Math.sin(t * 0.44 + i * 1.7));
    }
  }

  return { group, update, ringFxGroup, beads, beacon };
}
