// Prosedürel canvas dokuları: zırh paneli, metal kabuk, gürültü, tabela ve hologram.
// Tüm dokular mipmap + anizotropik süzgeçlidir; renderer kurulunca setAniso ile güncellenir.
import * as THREE from 'three';
import { mulberry32 } from './anim.js';

let ANISO = 8;
export function setAniso(n) { ANISO = Math.max(1, n); }

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function finish(c, { srgb = true, repeat = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.anisotropy = ANISO;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.needsUpdate = true;
  return t;
}

// Glacier cyan-white zırh: panel dikişleri, perçinler, hafif aşınma.
export function texArmor(base = '#d8ecef', seam = '#7e9aa2', seed = 11) {
  const W = 512, c = makeCanvas(W, W), g = c.getContext('2d');
  const rnd = mulberry32(seed);
  g.fillStyle = base; g.fillRect(0, 0, W, W);
  // geniş panel bloğu
  for (let y = 0; y < W; y += 64) {
    for (let x = 0; x < W; x += 128) {
      const v = 0.94 + rnd() * 0.08;
      g.fillStyle = `rgba(${Math.floor(216 * v)},${Math.floor(236 * v)},${Math.floor(240 * v)},0.55)`;
      g.fillRect(x + 2, y + 2, 124, 60);
    }
  }
  // dikiş çizgileri
  g.strokeStyle = seam; g.lineWidth = 2.2;
  for (let y = 0; y <= W; y += 64) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
  for (let y = 0; y < W; y += 64) {
    const off = (y / 64) % 2 ? 64 : 0;
    for (let x = off; x <= W; x += 128) {
      g.beginPath(); g.moveTo(x + 0.5, y); g.lineTo(x + 0.5, y + 64); g.stroke();
    }
  }
  // perçinler
  g.fillStyle = '#5d757d';
  for (let y = 0; y < W; y += 64) for (let x = 0; x < W; x += 32) {
    g.beginPath(); g.arc(x + 8, y + 8, 1.7, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(x + 8, y + 56, 1.7, 0, Math.PI * 2); g.fill();
  }
  // mikro çizik ve leke
  for (let i = 0; i < 60; i++) {
    g.strokeStyle = `rgba(120,150,158,${0.05 + rnd() * 0.1})`;
    g.lineWidth = 0.7;
    const x = rnd() * W, y = rnd() * W;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd() * 26 - 13, y + rnd() * 26 - 13); g.stroke();
  }
  return finish(c);
}

// Koyu teal-gri metal kabuk: kaynak izi, dikiş, oksit lekesi.
export function texHull(base = '#2c3f45', seam = '#10181c', seed = 29) {
  const W = 512, c = makeCanvas(W, W), g = c.getContext('2d');
  const rnd = mulberry32(seed);
  g.fillStyle = base; g.fillRect(0, 0, W, W);
  for (let y = 0; y < W; y += 32) {
    g.fillStyle = `rgba(${30 + Math.floor(rnd() * 16)},${54 + Math.floor(rnd() * 12)},${60 + Math.floor(rnd() * 12)},0.6)`;
    g.fillRect(0, y, W, 30);
  }
  g.strokeStyle = seam; g.lineWidth = 1.6;
  for (let y = 0; y <= W; y += 32) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
  for (let x = 0; x <= W; x += 96) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, W); g.stroke(); }
  for (let i = 0; i < 90; i++) {
    g.fillStyle = `rgba(${90 + rnd() * 50},${120 + rnd() * 30},${128 + rnd() * 20},${0.03 + rnd() * 0.08})`;
    g.fillRect(rnd() * W, rnd() * W, 8 + rnd() * 40, 2 + rnd() * 6);
  }
  return finish(c);
}

// Gri tonlamalı gürültü (bumpMap ve roughnessMap için).
export function texNoise(seed = 7, size = 256) {
  const W = size, c = makeCanvas(W, W), g = c.getContext('2d');
  const rnd = mulberry32(seed);
  const img = g.createImageData(W, W);
  for (let i = 0; i < W * W; i++) {
    const v = 128 + (rnd() - 0.5) * 90;
    img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // yumuşat: birkaç kez box blur
  const tmp = makeCanvas(W, W), tg = tmp.getContext('2d');
  tg.drawImage(c, 0, 0);
  tg.globalAlpha = 0.35; tg.drawImage(c, -1, 0); tg.drawImage(c, 1, 0); tg.drawImage(c, 0, -1); tg.drawImage(c, 0, 1);
  return finish(tmp, { srgb: false });
}

// Tabela / pankart: metin, vurgu şeridi, çerçeve.
export function texSign(text, {
  fg = '#8ef4ff', bg = '#0b2430', accent = '#ffb35c', W = 512, H = 192, sub = '', vertical = false,
} = {}) {
  const c = makeCanvas(vertical ? H : W, vertical ? W : H), g = c.getContext('2d');
  const w = c.width, h = c.height;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, w, h);
  gr.addColorStop(0, 'rgba(10,36,48,1)'); gr.addColorStop(1, 'rgba(24,58,72,1)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = accent; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
  g.strokeStyle = fg; g.lineWidth = 2; g.strokeRect(4, 4, w - 8, h - 8);
  const fs = Math.min(h * 0.42, (w * 1.6) / Math.max(4, text.length));
  g.font = `700 ${Math.floor(fs)}px -apple-system, Helvetica Neue, Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = fg; g.shadowBlur = 14;
  g.fillStyle = '#f2fbff';
  g.fillText(text, w / 2, sub ? h * 0.42 : h * 0.52);
  g.shadowBlur = 0;
  if (sub) {
    g.font = `500 ${Math.floor(fs * 0.42)}px -apple-system, Helvetica Neue, Arial, sans-serif`;
    g.fillStyle = accent;
    g.fillText(sub, w / 2, h * 0.74);
  }
  return finish(c, { repeat: false });
}

// Holografik uçuş panosu: satırlar, grafik çizgileri, parlak vurgular.
export function texHolo(seed = 5) {
  const W = 512, H = 256, c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(seed);
  g.fillStyle = '#0f4a60'; g.fillRect(0, 0, W, H);
  // Başlık bandı: parlak turkuaz, sağda sıcak "LIVE" bloğu.
  g.fillStyle = '#8ef6ff'; g.fillRect(0, 0, W, 46);
  g.fillStyle = '#0f4a60'; g.fillRect(14, 12, 120, 24); g.fillRect(150, 12, 84, 24); g.fillRect(250, 12, 96, 24);
  g.fillStyle = '#ffb45e'; g.fillRect(370, 12, 126, 24);
  // Beş kalın uçuş satırı: kapı bloğu, hedef adı, sıcak/soğuk durum.
  let y = 62;
  for (let r = 0; r < 5; r++) {
    g.fillStyle = (r % 2 === 0) ? '#ffc46e' : '#e6feff';
    g.fillRect(14, y, 62, 22);
    g.fillStyle = (r % 2 === 0) ? '#a8f8ff' : '#7de9f6';
    g.fillRect(90, y, 150 + rnd() * 80, 22);
    g.fillStyle = (r % 3 === 0) ? '#ff9a54' : '#6be6f6';
    g.fillRect(330, y, 110 + rnd() * 60, 22);
    g.fillStyle = 'rgba(160,250,255,0.55)';
    g.fillRect(14, y + 30, 430 + rnd() * 50, 5);
    y += 38;
  }
  return finish(c, { repeat: false });
}

// Yumuşak radyal leke (partikül ve ışık noktası için).
export function texGlow(size = 64) {
  const c = makeCanvas(size, size), g = c.getContext('2d');
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, size, size);
  return finish(c, { repeat: false });
}
