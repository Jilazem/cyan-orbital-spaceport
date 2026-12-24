// Paylaşılan küresel saat: tüm hareketler tek saatten beslenir.
const TICKS = [];

export function onTick(fn) {
  TICKS.push(fn);
}

export function runTicks(t, dt) {
  for (let i = 0; i < TICKS.length; i++) TICKS[i](t, dt);
}

// Deterministik sözde-rastgele (görünüm sabit kalsın diye).
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const ease = {
  inOut: (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2),
  out: (x) => 1 - Math.pow(1 - x, 3),
  in: (x) => x * x * x,
};

export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (x) => { const c = clamp(x, 0, 1); return c * c * (3 - 2 * c); };
