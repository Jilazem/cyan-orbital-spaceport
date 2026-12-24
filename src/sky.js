// Gökyüzü: yıldız alanı + Samanyolu kuşağı + alt ufukta asılı dev altın halkalı gaz devi (katmanlı halkalar).
import * as THREE from 'three';
import { REVEAL, revealUniforms } from './reveal.js';

const TAU = Math.PI * 2;

// ---- Ortak gürültü yardımcıları (shader içi) ----
const NOISE_GLSL = `
float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float vnoise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i);
  float n100 = hash13(i + vec3(1, 0, 0));
  float n010 = hash13(i + vec3(0, 1, 0));
  float n110 = hash13(i + vec3(1, 1, 0));
  float n001 = hash13(i + vec3(0, 0, 1));
  float n101 = hash13(i + vec3(1, 0, 1));
  float n011 = hash13(i + vec3(0, 1, 1));
  float n111 = hash13(i + vec3(1, 1, 1));
  return mix(mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
             mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec3(11.3, 4.7, 7.9); a *= 0.5; }
  return s;
}
`;

// ---- Gökyüzü kubbesi (yıldızlar + Samanyolu + ufuk gradyanı) ----
function makeDome() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: true, fog: false,
    uniforms: revealUniforms({}),
    vertexShader: `
      varying vec3 vDir;
      varying vec3 vWPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `
      precision highp float;
      uniform float uRevealS, uRevealActive, uTime;
      uniform vec3 uRevealOrigin, uSunDir;
      varying vec3 vDir;
      varying vec3 vWPos;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      ${NOISE_GLSL}
      // Yıldız katmanı: yön hücrelerinde parlak noktalar.
      float stars(vec3 d, float scale, float thr, float sz) {
        vec3 p = d * scale;
        vec3 ip = floor(p), fp = fract(p);
        vec3 h = vec3(hash13(ip), hash13(ip + 17.3), hash13(ip + 41.9));
        if (h.x < thr) return 0.0;
        vec3 c = 0.15 + 0.7 * vec3(h.y, hash13(ip + 7.7), h.z);
        float dist = length(fp - c);
        return smoothstep(sz, 0.0, dist) * (0.35 + 0.65 * h.y);
      }
      void main() {
        vec3 d = normalize(vDir);
        float el = d.y;
        // Ufuk gradyanı: koyu teal gece → derin uzay laciverti.
        vec3 col = mix(vec3(0.012, 0.028, 0.045), vec3(0.004, 0.010, 0.024), clamp(el * 1.6 + 0.35, 0.0, 1.0));
        col += vec3(0.010, 0.030, 0.036) * exp(-abs(el) * 9.0) * 0.9;

        // Samanyolu kuşağı: büyük daire + toz şeridi + yıldız yoğunluğu.
        vec3 gN = normalize(vec3(-0.47, 0.75, 0.40));
        float bd = dot(d, gN);
        float band = exp(-bd * bd * 22.0);
        float bandWide = exp(-bd * bd * 5.5);
        vec3 e1 = normalize(cross(gN, vec3(0.0, 0.0, 1.0)));
        vec3 e2 = cross(gN, e1);
        float ga = atan(dot(d, e2), dot(d, e1));
        float core = exp(-pow((ga - 0.55) / 0.75, 2.0));
        float n1 = fbm(d * 7.0 + vec3(3.1, 1.7, 9.2));
        float n2 = fbm(d * 21.0 + vec3(7.7, 2.2, 4.1));
        float dust = smoothstep(0.42, 0.62, n2) * (1.0 - 0.5 * smoothstep(0.55, 0.8, n1));
        vec3 mwCol = mix(vec3(0.20, 0.29, 0.42), vec3(0.72, 0.56, 0.36), core * 0.9);
        mwCol = mix(mwCol, vec3(0.85, 0.80, 0.70), core * smoothstep(0.6, 0.9, n1));
        float mw = band * (0.35 + 0.9 * n1) * (1.0 - 0.75 * dust) + bandWide * 0.16 * (0.4 + 0.6 * n2);
        col += mwCol * mw * (0.72 + 1.05 * core);

        // Yıldız alanı: üç yoğunluk katmanı + kuşakta yoğunlaşma.
        float s1 = stars(d, 240.0, 0.72, 0.28);
        float s2 = stars(d, 520.0, 0.80, 0.24);
        float s3 = stars(d, 900.0, 0.86, 0.20);
        float sBand = stars(d, 1400.0, 0.60, 0.22) * (0.25 + 1.6 * band);
        vec3 sc = vec3(0.95, 0.97, 1.0) * (s1 * 1.5 + s2 * 0.8 + s3 * 0.45 + sBand * 0.55);
        // Sıcak/soğuk yıldız tonu: yön hücresine göre hafif renk kayması.
        float tint = hash13(floor(d * 120.0));
        sc *= mix(vec3(0.78, 0.88, 1.0), vec3(1.0, 0.92, 0.78), tint);
        col += sc;

        // Keşif dalgası geçişi: tel çerçeve → beyaz kil → gri → tam renk.
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 0.0) { gl_FragColor = vec4(col * 0.45 + vec3(0.014, 0.030, 0.046), 1.0); return; }
          float fade = smoothstep(0.0, 0.4, rAge);
          if (rAge < 0.55) {
            // Küresel koordinat tel çerçevesi (boylam + enlem çizgileri).
            vec3 sp = vec3(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0)), 0.0);
            float lonL = abs(fract(sp.x / (3.14159 / 14.0)) - 0.5);
            float latL = abs(fract(sp.y / (3.14159 / 10.0)) - 0.5);
            float wire = max(smoothstep(0.44, 0.5, lonL), smoothstep(0.44, 0.5, latL));
            if (wire < 0.25) discard;
            float frontGlow = 1.0 - clamp(rAge / 0.55, 0.0, 1.0);
            col = mix(vec3(0.22, 0.82, 1.0), vec3(0.90, 0.99, 1.0), wire) * (1.1 + 1.6 * frontGlow);
          } else if (rAge < 1.0) {
            col = vec3(0.78 + 0.10 * clamp(d.y, 0.0, 1.0)) * fade;
          } else if (rAge < 1.45) {
            col = vec3(dot(col, vec3(0.299, 0.587, 0.114)) * 1.02 + 0.012) * fade;
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(20000, 64, 40), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

// ---- Dev gaz devi: prosedürel bulut kuşakları, fırtınalar, terminatör, atmosfer halesi ----
function makeGiant() {
  const planetDir = new THREE.Vector3(Math.sin(-0.32), 0.13, -Math.cos(-0.32)).normalize(); // az ~ -18°, el ~ 7.5°
  const DIST = 15000, RAD = 5200;
  const center = planetDir.clone().multiplyScalar(DIST);

  const mat = new THREE.ShaderMaterial({
    uniforms: revealUniforms({
      uPlanetRadius: { value: RAD },
    }),
    vertexShader: `
      varying vec3 vN;
      varying vec3 vL;
      varying vec3 vWPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vL = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `
      precision highp float;
      uniform float uRevealS, uRevealActive, uTime;
      uniform vec3 uRevealOrigin, uSunDir;
      varying vec3 vN;
      varying vec3 vL;
      varying vec3 vWPos;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      ${NOISE_GLSL}

      // Bulut kuşakları + fırtına girdapları.
      vec3 giantSurface(vec3 l, float t) {
        float lat = asin(clamp(l.y, -1.0, 1.0));
        float lon = atan(l.z, l.x);
        // Zonal akış: zamanla boylam sürüklenmesi.
        float flow = t * 0.012;
        float turb = fbm(vec3(lon * 2.4 + flow * (1.0 + lat), lat * 7.0, 3.0 + t * 0.01));
        float turb2 = fbm(vec3(lon * 7.0 - flow * 2.2, lat * 16.0, 8.5));
        float turb3 = fbm(vec3(lon * 18.0 + flow * 3.0, lat * 30.0, 1.3));
        float warp = (turb - 0.5) * 0.10 + (turb2 - 0.5) * 0.035;
        float b = lat + warp;
        // Kuşak salınımı: geniş altın/kehribar/sütlü krem bantlar.
        float band1 = sin(b * 9.5 + 0.4);
        float band2 = sin(b * 21.0 - 1.1 + 2.0 * turb);
        float band3 = sin(b * 46.0 + 0.7 * turb2);
        float k = 0.5 + 0.5 * (0.55 * band1 + 0.30 * band2 + 0.15 * band3);
        vec3 cGold = vec3(0.95, 0.71, 0.30);
        vec3 cCream = vec3(0.99, 0.87, 0.58);
        vec3 cAmber = vec3(0.72, 0.42, 0.15);
        vec3 cRust = vec3(0.58, 0.32, 0.13);
        vec3 col = mix(cAmber, cGold, smoothstep(0.15, 0.6, k));
        col = mix(col, cCream, smoothstep(0.62, 0.95, k));
        col = mix(col, cRust, smoothstep(0.35, 0.85, turb3) * 0.42);
        // Kutuplar: hafif camgöbeği-gri soğuk pus.
        float pole = smoothstep(0.72, 1.05, abs(lat));
        col = mix(col, vec3(0.50, 0.60, 0.64), pole * 0.65);
        // Büyük fırtınalar: üç oval girdap (lat, lon, yarıçap, dönüş).
        vec3 storms[3];
        storms[0] = vec3(-0.34, 0.9, 0.17);
        storms[1] = vec3(0.22, -2.1, 0.13);
        storms[2] = vec3(0.48, 2.4, 0.11);
        for (int i = 0; i < 3; i++) {
          vec3 st = storms[i];
          float dLat = (lat - st.x) / st.z;
          float dLon = (atan(sin(lon - st.y), cos(lon - st.y))) / (st.z * 1.7);
          float r2 = dLat * dLat + dLon * dLon;
          float sw = atan(dLat, dLon);
          float spiral = sin(sw * 2.0 - r2 * 9.0 + t * 0.06 * (i == 0 ? 1.0 : -1.0));
          float storm = exp(-r2 * 1.2) * (0.6 + 0.4 * spiral);
          vec3 sc = i == 0 ? vec3(0.96, 0.78, 0.55) : vec3(0.90, 0.84, 0.74);
          col = mix(col, sc, clamp(storm * 0.9, 0.0, 0.85));
          col *= 1.0 - 0.18 * exp(-r2 * 2.6) * smoothstep(0.1, 0.6, 1.0 - storm);
        }
        return col;
      }

      void main() {
        vec3 N = normalize(vN);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWPos);
        vec3 l = normalize(vL);
        vec3 base = giantSurface(l, uTime);
        // Terminatör: yumuşak geçişli yarım küre aydınlatması.
        float ndl = dot(N, L);
        float lit = smoothstep(-0.16, 0.42, ndl);
        float diff = pow(max(ndl, 0.0), 0.9) * 1.35 + 0.08;
        // Gece tarafı: çok koyu kızıl-esmer, hafif sıcak şimşek bulutları.
        vec3 night = base * vec3(0.10, 0.07, 0.05);
        vec3 day = base * diff * vec3(1.02, 0.96, 0.88) + base * 0.05;
        vec3 col = mix(night, day, lit);
        // Limb darkening + atmosfer halesi.
        float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.2);
        col += vec3(0.55, 0.78, 0.86) * rim * (0.25 + 0.75 * lit) * 0.55;
        col *= 1.0 - 0.18 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.0);
        // Keşif dalgası geçişi.
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 0.0) discard;
          float fade = smoothstep(0.0, 0.35, rAge);
          if (rAge < 0.55) {
            vec3 gp = l * 26.0;
            vec3 fw = fwidth(gp);
            vec3 gr = abs(fract(gp) - 0.5);
            vec3 l3 = 1.0 - smoothstep(vec3(0.0), vec3(0.06) + fw * 0.9, gr);
            float wl = max(l3.x, max(l3.y, l3.z));
            float far = max(fw.x, max(fw.y, fw.z));
            wl = mix(wl, 1.0, smoothstep(0.10, 0.22, far));
            if (wl < 0.18) discard;
            float frontGlow = 1.0 - clamp(rAge / 0.55, 0.0, 1.0);
            col = mix(vec3(0.22, 0.82, 1.0), vec3(0.90, 0.99, 1.0), wl) * (1.15 + 1.5 * frontGlow);
          } else if (rAge < 1.0) {
            float fres = pow(1.0 - abs(dot(N, V)), 2.0);
            col = vec3(0.72 + 0.15 * clamp(ndl, 0.0, 1.0) + 0.12 * fres) * fade;
          } else if (rAge < 1.45) {
            col = vec3(dot(col, vec3(0.299, 0.587, 0.114)) * 1.05 + 0.015) * fade;
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }`
  });

  const geo = new THREE.SphereGeometry(RAD, 96, 64);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(center);
  mesh.frustumCulled = false;
  return { mesh, center };
}

// ---- Katmanlı halkalar: geniş altın/krem kuşaklar, Cassini boşlukları, ince ringlet dokusu ----
function makeRings(center) {
  const RIN = 6300, ROUT = 12100;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    uniforms: revealUniforms({
      uRin: { value: RIN },
      uRout: { value: ROUT },
      uPlanetPos: { value: center.clone() },
      uPlanetR: { value: 5200 },
    }),
    vertexShader: `
      varying vec3 vWPos;
      varying float vR;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vR = length(position.xy);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `
      precision highp float;
      uniform float uRevealS, uRevealActive, uTime, uRin, uRout, uPlanetR;
      uniform vec3 uRevealOrigin, uSunDir, uPlanetPos;
      varying vec3 vWPos;
      varying float vR;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      float band(float u, float c, float w) { return 1.0 - smoothstep(w, w * 2.0, abs(u - c)); }
      void main() {
        float u = clamp((vR - uRin) / (uRout - uRin), 0.0, 1.0);
        // Ana kuşaklar ve boşluklar.
        float dens = smoothstep(0.015, 0.08, u) * (1.0 - smoothstep(0.92, 1.0, u));
        dens *= 0.62 + 0.20 * sin(u * 172.0) + 0.12 * sin(u * 53.0 + 1.3) + 0.07 * sin(u * 311.0 + 0.4);
        dens *= 1.0 - 0.92 * band(u, 0.30, 0.018);
        dens *= 1.0 - 0.85 * band(u, 0.57, 0.013);
        dens *= 1.0 - 0.65 * band(u, 0.72, 0.008);
        dens *= 1.0 - 0.45 * band(u, 0.44, 0.010);
        // İnce ringlet dokusu (yüksek frekans çizgileri).
        float fine = 0.5 + 0.5 * sin(u * 640.0 + sin(u * 47.0) * 2.0);
        dens *= 0.72 + 0.42 * fine * fine;
        dens = clamp(dens, 0.0, 1.0);
        // Renk: içte kehribar-altın, ortada krem, dışta buzlu camgöbeği-gri toz.
        vec3 cInner = vec3(0.88, 0.70, 0.42);
        vec3 cMid = vec3(0.96, 0.88, 0.72);
        vec3 cOuter = vec3(0.62, 0.74, 0.80);
        vec3 col = mix(cInner, cMid, smoothstep(0.08, 0.42, u));
        col = mix(col, cOuter, smoothstep(0.55, 0.98, u) * 0.8);
        col *= 0.85 + 0.25 * sin(u * 97.0 + 0.6);
        // Gezegen gölgesi: güneş yönünde gezegen arkasında kalan halka karanlık.
        vec3 rel = vWPos - uPlanetPos;
        float along = dot(rel, normalize(uSunDir));
        float perp = length(rel - normalize(uSunDir) * along);
        float shadow = (along < 0.0) ? smoothstep(uPlanetR * 0.9, uPlanetR * 1.08, perp) : 1.0;
        shadow = mix(0.12, 1.0, shadow);
        float alpha = dens * 0.82 * shadow;
        float bright = mix(0.55, 1.35, shadow);
        col *= bright;
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 0.0) discard;
          alpha *= smoothstep(0.0, 0.3, rAge);
          if (rAge < 0.55) {
            float wire = abs(fract(u * 34.0) - 0.5);
            if (wire > 0.16) discard;
            col = vec3(0.30, 0.86, 1.0) * 1.25;
            alpha = 0.9;
          } else if (rAge < 1.0) {
            col = vec3(0.80, 0.80, 0.80) * 0.75;
          } else if (rAge < 1.45) {
            col = vec3(dot(col, vec3(0.299, 0.587, 0.114)) * 1.05 + 0.02);
          }
        }
        gl_FragColor = vec4(col, alpha);
      }`
  });
  const mesh = new THREE.Mesh(new THREE.RingGeometry(RIN, ROUT, 256, 1), mat);
  mesh.position.copy(center);
  // Halka düzlemi gezegen ekvatoruna eğik: normal +Y'den kamera (+Z) yönüne 28° yatık.
  mesh.rotation.set(-Math.PI / 2 + 0.50, 0.22, 0.16);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  return mesh;
}

export function kurGok(sahne) {
  const group = new THREE.Group();
  group.name = 'sky';
  sahne.add(group);
  const dome = makeDome();
  const { mesh: giant, center } = makeGiant();
  const rings = makeRings(center);
  group.add(dome, giant, rings);
  return { group, update(t) { REVEAL.uTime.value = t; } };
}