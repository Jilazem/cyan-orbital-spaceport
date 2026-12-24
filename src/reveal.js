// Dalga cephesi keşif alanı: tüm malzeme ve özel shader'lara aynı uniform'lar enjekte edilir.
// Uzaklık s-uzayına logaritmik sıkıştırılır: s = log(1 + d/50). Sahne 0'dan 134 km'e kadar tek dalgayla açılır.
import * as THREE from 'three';

export const SUN_DIR = new THREE.Vector3(0.72, 0.52, 0.42).normalize();

export const REVEAL = {
  uRevealS: { value: -1.0 },        // dalga cephesinin s-uzayı konumu
  uRevealActive: { value: 0.0 },    // 1 = keşif açık, 0 = normal sahne
  uRevealOrigin: { value: new THREE.Vector3(0, 0, 0) },
  uSunDir: { value: SUN_DIR },
  uTime: { value: 0.0 },
};

export const STAGE = { WIRE: 0.55, CLAY: 1.0, GRAY: 1.45 };

export const VERT_PARS = `
varying vec3 vWPos;
varying vec3 vWNormal;
`;

export const VERT_NORMAL = `
vec3 rv_n = objectNormal;
#ifdef USE_INSTANCING
  rv_n = mat3(instanceMatrix) * rv_n;
#endif
vWNormal = normalize(mat3(modelMatrix) * rv_n);
`;

export const VERT_PROJECT = `
vec4 rv_wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  rv_wp = instanceMatrix * rv_wp;
#endif
vWPos = (modelMatrix * rv_wp).xyz;
`;

export const FRAG_PARS = `
uniform float uRevealS;
uniform float uRevealActive;
uniform vec3 uRevealOrigin;
uniform vec3 uSunDir;
varying vec3 vWPos;
varying vec3 vWNormal;
float revealAge(vec3 wp) {
  float d = length(wp - uRevealOrigin);
  return uRevealS - log(1.0 + d * 0.004);
}
`;

// outgoingLight'ı aşama aşama değiştirir: tel çerçeve → beyaz kil → gri → tam renk.
// Aşama sınırları s-uzayında sabittir; cephe geçerken her yüzey sırayla bu dört halden geçer.
export const FRAG_STAGE = `
if (uRevealActive > 0.5) {
  float rAge = revealAge(vWPos);
  if (rAge < 0.0) discard;
  if (rAge < 0.55) {
    vec3 gp = vWPos * 0.42;
    vec3 fw = fwidth(gp);
    vec3 gr = abs(fract(gp) - 0.5);
    vec3 l3 = 1.0 - smoothstep(vec3(0.0), vec3(0.055) + fw * 0.9, gr);
    float wl = max(l3.x, max(l3.y, l3.z));
    float far = max(fw.x, max(fw.y, fw.z));
    wl = mix(wl, 1.0, smoothstep(0.10, 0.22, far));
    if (wl < 0.18) discard;
    float frontGlow = 1.0 - clamp(rAge / 0.55, 0.0, 1.0);
    outgoingLight = mix(vec3(0.22, 0.82, 1.0), vec3(0.90, 0.99, 1.0), wl) * (0.72 + 0.75 * frontGlow);
  } else if (rAge < 1.0) {
    float ndl = clamp(dot(vWNormal, uSunDir), 0.0, 1.0);
    float fres = pow(1.0 - abs(dot(vWNormal, normalize(cameraPosition - vWPos))), 2.0);
    outgoingLight = vec3(0.72 + 0.15 * ndl + 0.12 * fres);
  } else if (rAge < 1.45) {
    float lum = dot(outgoingLight, vec3(0.299, 0.587, 0.114));
    outgoingLight = vec3(lum * 1.05 + 0.015);
  }
}
`;

// Standart/Physical/Basic malzemelere keşif kodunu ekler (tek program anahtarı, paylaşımlı uniform).
export function applyReveal(mat) {
  if (mat.userData && mat.userData.__reveal) return mat;
  mat.userData.__reveal = true;
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (shader) => {
    if (prev && prev !== applyReveal) prev(shader);
    shader.uniforms.uRevealS = REVEAL.uRevealS;
    shader.uniforms.uRevealActive = REVEAL.uRevealActive;
    shader.uniforms.uRevealOrigin = REVEAL.uRevealOrigin;
    shader.uniforms.uSunDir = REVEAL.uSunDir;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + VERT_PARS)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + VERT_NORMAL)
      .replace('#include <project_vertex>', '#include <project_vertex>\n' + VERT_PROJECT);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + FRAG_PARS)
      .replace('#include <opaque_fragment>', FRAG_STAGE + '\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey = () => 'reveal-v1';
  return mat;
}

// Özel ShaderMaterial'lar için: fragment shader'da revealAge(vWPos) kullanılabilir olur.
export function revealUniforms(extra) {
  return Object.assign({
    uRevealS: REVEAL.uRevealS,
    uRevealActive: REVEAL.uRevealActive,
    uRevealOrigin: REVEAL.uRevealOrigin,
    uSunDir: REVEAL.uSunDir,
    uTime: REVEAL.uTime,
  }, extra || {});
}

// Keşif zaman çizelgesi: cephe s-uzayında 7.9'a kadar ilerler (~13.2 sn), sonra normal sahneye döner.
export function updateReveal(t) {
  const T0 = -1.6, T1 = 11.0;
  if (t >= T1 + 0.15) {
    REVEAL.uRevealActive.value = 0.0;
    REVEAL.uRevealS.value = 99.0;
    return;
  }
  REVEAL.uRevealActive.value = 1.0;
  const x = Math.min(1, Math.max(0, (t - T0) / (T1 - T0)));
  REVEAL.uRevealS.value = 7.9 * Math.pow(x, 0.85);
  REVEAL.uTime.value = t;
}

export const REVEAL_T1 = 11.15;