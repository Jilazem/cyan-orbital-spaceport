// Procedural Canvas textures: armor panels, hull plating, apron tarmac, greeble tiles,
// readable control-room displays (NH-12 09:15 TS-31, HORIZON), signage and glow sprites.
// All content is generated locally and deterministically — no external URLs or network calls.
import * as THREE from 'three';
import { rng, hash1, clamp } from './geo.js';

let ANISO = 8;
export function setAniso(n) { ANISO = Math.max(1, n | 0); }

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function finish(c, { srgb = true, repeat = true, aniso = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (aniso) t.anisotropy = ANISO;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.needsUpdate = true;
  return t;
}

// White/blue ceramic armor plating: staggered seams, rivets, access hatches, hairline scratches.
export function texArmor(base = [226, 238, 243], tint = [160, 194, 206], seed = 11) {
  const W = 512, c = makeCanvas(W, W), g = c.getContext('2d');
  const rnd = rng(seed);
  g.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; g.fillRect(0, 0, W, W);
  for (let y = 0; y < W; y += 64) {
    for (let x = 0; x < W; x += 128) {
      const v = 0.94 + rnd() * 0.09;
      g.fillStyle = `rgba(${Math.floor(base[0] * v)},${Math.floor(base[1] * v)},${Math.floor(base[2] * v)},0.62)`;
      g.fillRect(x + 2, y + 2, 124, 60);
      if (rnd() > 0.55) {
        g.fillStyle = `rgba(${tint[0]},${tint[1]},${tint[2]},0.22)`;
        g.fillRect(x + 14 + rnd() * 40, y + 12 + rnd() * 18, 28 + rnd() * 20, 10 + rnd() * 8);
      }
    }
  }
  g.strokeStyle = `rgb(${tint[0] - 30},${tint[1] - 24},${tint[2] - 20})`; g.lineWidth = 2.4;
  for (let y = 0; y <= W; y += 64) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
  for (let y = 0; y < W; y += 64) {
    const off = ((y / 64) | 0) % 2 ? 64 : 0;
    for (let x = off; x <= W; x += 128) {
      g.beginPath(); g.moveTo(x + 0.5, y); g.lineTo(x + 0.5, y + 64); g.stroke();
    }
  }
  g.fillStyle = `rgb(${tint[0] - 44},${tint[1] - 38},${tint[2] - 32})`;
  for (let y = 4; y < W; y += 64) for (let x = 8; x < W; x += 32) {
    g.beginPath(); g.arc(x, y, 1.8, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(x, y + 55, 1.8, 0, Math.PI * 2); g.fill();
  }
  for (let i = 0; i < 70; i++) {
    g.strokeStyle = `rgba(110,150,162,${0.05 + rnd() * 0.12})`;
    g.lineWidth = 0.7;
    const x = rnd() * W, y = rnd() * W;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd() * 28 - 14, y + rnd() * 24 - 12); g.stroke();
  }
  for (let i = 0; i < 8; i++) {
    // little service hatches, vents and stenciled tags
    const x = 16 + rnd() * 400, y = 16 + rnd() * 420;
    g.strokeStyle = 'rgba(72,94,108,0.65)'; g.lineWidth = 2;
    g.strokeRect(x, y, 28 + rnd() * 20, 14 + rnd() * 10);
    g.fillStyle = 'rgba(84,110,122,0.55)';
    g.fillRect(x + 4, y + 4, 4, 4);
  }
  return finish(c);
}

// Dark blue-grey hull plating with weld seams and oxide patches.
export function texHull(base = [30, 54, 66], seam = [10, 20, 28], seed = 29) {
  const W = 512, c = makeCanvas(W, W), g = c.getContext('2d');
  const rnd = rng(seed);
  g.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; g.fillRect(0, 0, W, W);
  for (let y = 0; y < W; y += 32) {
    const d = 0.88 + rnd() * 0.2;
    g.fillStyle = `rgba(${Math.floor(base[0] * d)},${Math.floor(base[1] * d)},${Math.floor(base[2] * d)},0.65)`;
    g.fillRect(0, y + 1, W, 30);
  }
  g.strokeStyle = `rgb(${seam[0]},${seam[1]},${seam[2]})`; g.lineWidth = 1.8;
  for (let y = 0; y <= W; y += 32) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
  for (let x = 0; x <= W; x += 96) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, W); g.stroke(); }
  for (let i = 0; i < 95; i++) {
    g.fillStyle = `rgba(${76 + rnd() * 70},${112 + rnd() * 34},${128 + rnd() * 26},${0.03 + rnd() * 0.09})`;
    g.fillRect(rnd() * W, rnd() * W, 8 + rnd() * 42, 2 + rnd() * 8);
  }
  return finish(c);
}

// Grey concrete / service paving blocks.
export function texConcrete(seed = 41) {
  const W = 512, c = makeCanvas(W, W), g = c.getContext('2d');
  const rnd = rng(seed);
  g.fillStyle = '#8b9299'; g.fillRect(0, 0, W, W);
  for (let y = 0; y < W; y += 64) {
    for (let x = 0; x < W; x += 128) {
      const v = 78 + Math.floor(rnd() * 36);
      g.fillStyle = `rgba(${v},${v + 8},${v + 12},0.5)`;
      g.fillRect(x + 1, y + 1, 126, 62);
    }
  }
  g.strokeStyle = '#5e666e'; g.lineWidth = 2;
  for (let y = 0; y <= W; y += 64) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
  for (let y = 0; y < W; y += 64) {
    for (let x = ((y / 64) | 0) % 2 ? 64 : 0; x <= W; x += 128) {
      g.beginPath(); g.moveTo(x + 0.5, y); g.lineTo(x + 0.5, y + 64); g.stroke();
    }
  }
  for (let i = 0; i < 40; i++) {
    g.fillStyle = `rgba(30,38,46,${0.02 + rnd() * 0.05})`;
    g.fillRect(rnd() * W, rnd() * W, 20 + rnd() * 60, 4 + rnd() * 10);
  }
  return finish(c);
}

// Dark flight-deck / apron tarmac with slab joints, tire traces and guide paint hints.
export function texDeck(seed = 53) {
  const W = 512, c = makeCanvas(W, W), g = c.getContext('2d');
  const rnd = rng(seed);
  g.fillStyle = '#262e34'; g.fillRect(0, 0, W, W);
  for (let y = 0; y < W; y += 128) {
    for (let x = 0; x < W; x += 256) {
      const v = 28 + rnd() * 14;
      g.fillStyle = `rgba(${v},${v + 6},${v + 10},0.55)`;
      g.fillRect(x + 2, y + 2, 252, 124);
    }
  }
  g.strokeStyle = '#12171c'; g.lineWidth = 3;
  for (let y = 0; y <= W; y += 128) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
  for (let x = 0; x <= W; x += 256) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, W); g.stroke(); }
  // fine expansion joints
  g.strokeStyle = 'rgba(5,9,12,0.35)'; g.lineWidth = 1;
  for (let x = 0; x < W; x += 32) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, W); g.stroke(); }
  for (let i = 0; i < 30; i++) {
    g.strokeStyle = `rgba(8,12,15,${0.1 + rnd() * 0.25})`;
    g.lineWidth = 2 + rnd() * 3;
    g.beginPath();
    g.moveTo(rnd() * W, rnd() * W);
    g.lineTo(rnd() * W, rnd() * W);
    g.stroke();
  }
  return finish(c);
}

// Industrial greeble tile sheet: mixed colored panels, hex cutouts, vents, tiny labels.
export function texGreeble(seed = 61, palette = 'cool') {
  const W = 512, c = makeCanvas(W, W), g = c.getContext('2d');
  const rnd = rng(seed);
  const cool = ['#b9d5e2', '#8faabd', '#5c778a', '#d5e6ed', '#293f52', '#7e96a8', '#e7f4f8', '#3a5266'];
  const warm = ['#e9d7ba', '#cfb184', '#f2e4c7', '#67717d', '#3c4654', '#aeb9c4', '#d9b47c', '#f4ecd8'];
  const pal = palette === 'warm' ? warm : cool;
  g.fillStyle = '#18252f'; g.fillRect(0, 0, W, W);
  // 8x8 base grid of panels with random shapes and inset rims
  const cs = 64;
  for (let gy = 0; gy < 8; gy++) {
    for (let gx = 0; gx < 8; gx++) {
      const x = gx * cs, y = gy * cs;
      const col = pal[Math.floor(rnd() * pal.length)];
      g.fillStyle = col;
      const inset = 1 + rnd() * 5;
      const split = rnd() > 0.72;
      if (split) {
        g.fillRect(x + inset, y + inset, cs - inset * 2, cs * 0.42);
        g.fillStyle = pal[Math.floor(rnd() * pal.length)];
        g.fillRect(x + inset, y + cs * 0.52, cs - inset * 2, cs * 0.42);
      } else {
        g.fillRect(x + inset, y + inset, cs - inset * 2, cs - inset * 2);
      }
      g.strokeStyle = 'rgba(8,15,22,0.85)'; g.lineWidth = 2;
      g.strokeRect(x + 1, y + 1, cs - 2, cs - 2);
      const kind = rnd();
      if (kind < 0.22) {
        // vent slats
        g.fillStyle = 'rgba(10,18,26,0.75)';
        for (let k = 0; k < 5; k++) g.fillRect(x + 12, y + 12 + k * 8, cs - 24, 3);
      } else if (kind < 0.42) {
        // round port
        g.strokeStyle = 'rgba(20,32,44,0.85)'; g.lineWidth = 3;
        g.beginPath(); g.arc(x + cs * 0.5, y + cs * 0.5, cs * 0.24, 0, Math.PI * 2); g.stroke();
        g.fillStyle = pal[Math.floor(rnd() * pal.length)];
        g.beginPath(); g.arc(x + cs * 0.5, y + cs * 0.5, cs * 0.16, 0, Math.PI * 2); g.fill();
      } else if (kind < 0.58) {
        // hatch markers
        g.fillStyle = 'rgba(18,30,44,0.8)';
        g.fillRect(x + 9, y + 8, 6, 6); g.fillRect(x + cs - 15, y + 8, 6, 6);
        g.fillRect(x + 9, y + cs - 14, 6, 6); g.fillRect(x + cs - 15, y + cs - 14, 6, 6);
      }
      if (rnd() > 0.8) {
        g.fillStyle = rnd() > 0.5 ? 'rgba(238,204,112,0.85)' : 'rgba(105,214,246,0.75)';
        g.fillRect(x + 10, y + 20, 14 + rnd() * 18, 4);
      }
    }
  }
  // rivets on panel boundaries
  g.fillStyle = 'rgba(18,28,38,0.8)';
  for (let y = 0; y <= W; y += cs) for (let x = 0; x <= W; x += cs) {
    g.beginPath(); g.arc(clamp(x, 4, W - 4), clamp(y, 4, W - 4), 2.2, 0, Math.PI * 2); g.fill();
  }
  return finish(c);
}

// Yellow/black hazard chevron sheet.
export function texHazard(seed = 67) {
  const W = 512, c = makeCanvas(W, W), g = c.getContext('2d');
  g.fillStyle = '#121820'; g.fillRect(0, 0, W, W);
  for (let i = -W; i < W * 2; i += 64) {
    g.fillStyle = '#e6bd56';
    g.beginPath();
    g.moveTo(i, W); g.lineTo(i + 32, W); g.lineTo(i + W + 32, 0); g.lineTo(i + W, 0); g.closePath(); g.fill();
  }
  g.strokeStyle = 'rgba(16,24,32,0.85)'; g.lineWidth = 4;
  for (let y = 0; y <= W; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  return finish(c);
}

// Fine cyan circuit / glass sheen sheet.
export function texCircuit(seed = 73) {
  const W = 512, c = makeCanvas(W, W), g = c.getContext('2d');
  const rnd = rng(seed);
  g.fillStyle = '#0b1822'; g.fillRect(0, 0, W, W);
  g.lineCap = 'round';
  for (let k = 0; k < 90; k++) {
    let x = rnd() * W, y = rnd() * W;
    g.strokeStyle = rnd() > 0.3 ? 'rgba(82,196,224,0.55)' : 'rgba(150,222,244,0.4)';
    g.lineWidth = 1 + rnd() * 2.4;
    g.beginPath(); g.moveTo(x, y);
    for (let s = 0; s < 4; s++) {
      x += (rnd() > 0.5 ? 1 : -1) * (12 + rnd() * 40);
      y += (rnd() > 0.5 ? 1 : -1) * (12 + rnd() * 40);
      g.lineTo(x, y);
    }
    g.stroke();
    g.fillStyle = 'rgba(132,223,250,0.9)';
    g.beginPath(); g.arc(x, y, 2.5, 0, Math.PI * 2); g.fill();
  }
  for (let i = 0; i < 10; i++) {
    g.strokeStyle = 'rgba(95,205,238,0.35)';
    g.strokeRect(rnd() * W, rnd() * W, 30 + rnd() * 60, 20 + rnd() * 40);
  }
  return finish(c);
}

// Utility: wrap long text into lines that fit a target width.
function fitText(g, text, x, y, maxW, size, weight, color, align = 'left') {
  let sz = size;
  g.font = `${weight} ${sz}px "Helvetica Neue", Arial, sans-serif`;
  g.fillStyle = color;
  g.textAlign = align;
  g.textBaseline = 'middle';
  let w = g.measureText(text).width;
  if (w > maxW) {
    sz = Math.max(10, Math.floor(sz * maxW / w));
    g.font = `${weight} ${sz}px "Helvetica Neue", Arial, sans-serif`;
    w = g.measureText(text).width;
    if (w > maxW) {
      sz = Math.max(10, Math.floor(sz * maxW / w));
      g.font = `${weight} ${sz}px "Helvetica Neue", Arial, sans-serif`;
    }
  }
  g.fillText(text, x, y);
}

// Big readable control-room display. kind: 'NH12' | 'HORIZON' | 'TS31' | 'ORBIT' | 'TELEMETRY' | 'FEED' | 'MAP' | 'STATUS'.
export function texDisplay(kind) {
  const W = 1024, H = 512, c = makeCanvas(W, H), g = c.getContext('2d');
  const cyan = '#8fe9ff', ice = '#e9fbff', amber = '#f3c66f', dim = '#3c7d96';
  // rich dark glass background
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#071620'); bg.addColorStop(0.55, '#0a2634'); bg.addColorStop(1, '#030b12');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // subtle scan line banding
  for (let y = 0; y < H; y += 8) {
    g.fillStyle = `rgba(120,220,245,${0.02 + 0.02 * Math.sin(y * 0.09 + (kind.charCodeAt(0) || 0))})`;
    g.fillRect(0, y, W, 2);
  }
  // outer glass frame
  g.strokeStyle = 'rgba(127,225,250,0.75)'; g.lineWidth = 5;
  g.strokeRect(10, 10, W - 20, H - 20);
  g.strokeStyle = 'rgba(72,158,188,0.6)'; g.lineWidth = 2;
  g.strokeRect(22, 22, W - 44, H - 44);
  // corner brackets
  g.strokeStyle = cyan; g.lineWidth = 6;
  for (const [x, y, sx, sy] of [[10, 10, 1, 1], [W - 10, 10, -1, 1], [10, H - 10, 1, -1], [W - 10, H - 10, -1, -1]]) {
    g.beginPath(); g.moveTo(x + sx * 34, y); g.lineTo(x, y); g.lineTo(x, y + sy * 34); g.stroke();
  }
  const rnd = rng(kind.length * 997 + kind.charCodeAt(0) * 31 + 7);

  if (kind === 'NH12') {
    // top status strip
    g.fillStyle = 'rgba(30,86,112,0.9)'; g.fillRect(42, 42, W - 84, 76);
    fitText(g, 'ORBITAL OPERATIONS  ·  DEPARTURE CONTROL', 64, 78, 860, 32, 600, ice);
    g.fillStyle = amber; g.fillRect(64, 100, 940, 4);
    // main legible line, very high contrast
    g.fillStyle = 'rgba(2,12,20,0.4)'; g.fillRect(40, 144, W - 80, 168);
    fitText(g, 'NH-12', W / 2, 192, 440, 126, 800, ice, 'center');
    fitText(g, '09:15   TS-31', W / 2, 262, 780, 126, 800, ice, 'center');
    g.fillStyle = cyan; g.fillRect(60, 300, 904, 4);
    // data rows left
    const rows = ['GATE 04  ·  LOCKED', 'VECTOR  HORIZON', 'WINDOW  09:15 → 09:42', 'STATUS  NOMINAL'];
    rows.forEach((t, i) => fitText(g, t, 74, 346 + i * 38, 470, 28, 500, i === 2 ? amber : cyan));
    // right graph block
    g.strokeStyle = cyan; g.lineWidth = 3; g.beginPath();
    for (let i = 0; i <= 24; i++) {
      const x = 590 + i * 14;
      const y = 380 - Math.sin(i * 0.45) * 34 - rnd() * 9;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke();
    g.strokeStyle = dim; g.lineWidth = 1;
    g.strokeRect(580, 320, 370, 120);
    g.fillStyle = amber; g.fillRect(590, 450, 88, 8);
    g.fillStyle = cyan; g.fillRect(690, 450, 132, 8);
    g.fillStyle = dim; g.fillRect(836, 450, 102, 8);
  } else if (kind === 'HORIZON') {
    // huge word HORIZON
    g.fillStyle = 'rgba(3,14,22,0.55)'; g.fillRect(30, 118, W - 60, 270);
    fitText(g, 'HORIZON', W / 2, 246, 880, 228, 800, ice, 'center');
    g.fillStyle = cyan; g.fillRect(100, 382, W - 200, 5);
    fitText(g, 'ORBITAL SPACEPORT  ·  GATE 04  ·  OPEN', W / 2, 428, 860, 34, 600, amber, 'center');
    fitText(g, 'NH-12 09:15 TS-31', W / 2, 70, 740, 40, 600, cyan, 'center');
    // faint ring marque
    g.strokeStyle = 'rgba(132,222,244,0.35)'; g.lineWidth = 3;
    g.beginPath(); g.arc(W / 2, 246, 420, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(W / 2, 246, 398, 0, Math.PI * 2); g.stroke();
  } else if (kind === 'TS31') {
    g.fillStyle = 'rgba(3,14,22,0.5)'; g.fillRect(50, 120, W - 100, 210);
    fitText(g, 'TS-31', W / 2, 224, 780, 190, 800, ice, 'center');
    fitText(g, 'TERMINAL SEQUENCE  ·  NH-12 09:15', W / 2, 404, 840, 34, 600, amber, 'center');
    fitText(g, 'ORBITAL SPACEPORT CONTROL', W / 2, 68, 800, 32, 600, cyan, 'center');
  } else if (kind === 'ORBIT') {
    // orbital ring schematic
    const cx = W * 0.68, cy = H * 0.5;
    g.strokeStyle = cyan; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, 150, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(110,214,240,0.5)'; g.lineWidth = 2;
    for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(cx, cy, 180 + i * 38, 74 + i * 24, -0.35, 0, Math.PI * 2); g.stroke(); }
    g.fillStyle = amber; g.beginPath(); g.arc(cx - 150, cy - 50, 16, 0, Math.PI * 2); g.fill();
    g.fillStyle = ice; g.beginPath(); g.arc(cx + 70, cy + 110, 10, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785;
      g.fillStyle = cyan; g.fillRect(cx + Math.cos(a) * 142 - 3, cy + Math.sin(a) * 142 - 3, 6, 6);
    }
    fitText(g, 'ORBIT VECTOR  NH-12', 60, 88, 430, 42, 700, ice);
    const lines = ['ALT  418 KM', 'INC  12.4°', 'PERIOD  91 MIN', 'WINDOW  09:15', 'TS-31 LOCK'];
    lines.forEach((t, i) => fitText(g, t, 66, 190 + i * 48, 430, 28, 500, i === 4 ? amber : cyan));
  } else if (kind === 'TELEMETRY') {
    fitText(g, 'TELEMETRY  ·  NH-12 09:15 TS-31', 60, 66, 880, 36, 700, ice);
    for (let r = 0; r < 6; r++) {
      const y = 122 + r * 62;
      g.fillStyle = r % 2 ? 'rgba(38,92,114,0.35)' : 'rgba(14,42,58,0.45)';
      g.fillRect(50, y, 460, 48);
      fitText(g, ['POWER BUS', 'DOCK CLAMP', 'LIFE SUPPORT', 'COMM LINK', 'GRAV RING', 'THERMAL LOOP'][r], 66, y + 24, 260, 24, 500, cyan);
      const barW = 90 + Math.floor(rnd() * 120);
      g.fillStyle = r > 3 ? amber : '#65d7ef'; g.fillRect(340, y + 16, barW, 16);
      g.fillStyle = 'rgba(190,235,248,0.85)';
      fitText(g, `${72 + Math.floor(rnd() * 28)}%`, 470, y + 24, 70, 22, 600, ice);
    }
    // right chart
    g.strokeStyle = dim; g.lineWidth = 2; g.strokeRect(560, 120, 400, 300);
    g.strokeStyle = cyan; g.lineWidth = 3;
    for (let s = 0; s < 3; s++) {
      g.beginPath();
      for (let i = 0; i <= 40; i++) {
        const x = 570 + i * 9.5;
        const y = 150 + s * 80 + Math.sin(i * 0.34 + s * 1.7) * 34;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.strokeStyle = s === 2 ? amber : cyan; g.stroke();
    }
  } else if (kind === 'FEED') {
    // faux exterior feed with horizon/grid overlays
    const sky = g.createLinearGradient(0, 30, 0, H - 30);
    sky.addColorStop(0, '#071421'); sky.addColorStop(0.5, '#1a4056'); sky.addColorStop(0.58, '#8a4b24'); sky.addColorStop(0.65, '#291b21');
    g.fillStyle = sky; g.fillRect(26, 26, W - 52, H - 52);
    g.fillStyle = 'rgba(210,130,60,0.6)'; g.beginPath(); g.ellipse(690, 300, 250, 92, -0.25, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,215,160,0.5)'; g.lineWidth = 8; g.beginPath(); g.ellipse(690, 304, 390, 62, -0.42, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#111a22'; g.fillRect(26, 330, W - 52, H - 356);
    g.fillStyle = '#e6bd56'; g.fillRect(140, 345, 520, 7);
    g.fillStyle = '#69d8f3'; g.fillRect(78, 360, 140, 16);
    g.fillStyle = '#eef7ff';
    for (let i = 0; i < 30; i++) g.fillRect(90 + i * 27, 316 - Math.floor(rnd() * 24), 14, 16 + Math.floor(rnd() * 24));
    g.strokeStyle = cyan; g.lineWidth = 4; g.strokeRect(50, 282, 460, 190);
    fitText(g, 'FEED 04  ·  APRON / GATE 04', 64, 64, 820, 30, 600, ice);
    fitText(g, 'NH-12 09:15 TS-31', 640, 464, 320, 26, 600, amber, 'center');
  } else if (kind === 'MAP') {
    // apron schematic with guide paths
    g.strokeStyle = 'rgba(100,195,222,0.3)'; g.lineWidth = 1;
    for (let x = 50; x < W; x += 46) { g.beginPath(); g.moveTo(x, 30); g.lineTo(x, H - 30); g.stroke(); }
    for (let y = 50; y < H; y += 46) { g.beginPath(); g.moveTo(30, y); g.lineTo(W - 30, y); g.stroke(); }
    g.strokeStyle = cyan; g.lineWidth = 5;
    g.beginPath(); g.moveTo(100, 470); g.bezierCurveTo(280, 340, 340, 170, 540, 130); g.stroke();
    g.beginPath(); g.moveTo(540, 130); g.bezierCurveTo(700, 170, 820, 330, 940, 430); g.stroke();
    g.strokeStyle = amber; g.lineWidth = 4;
    g.beginPath(); g.moveTo(240, 460); g.bezierCurveTo(420, 320, 560, 300, 800, 120); g.stroke();
    g.fillStyle = 'rgba(52,110,135,0.7)';
    for (const [x, y, w, h] of [[150, 110, 120, 80], [660, 90, 150, 70], [440, 330, 130, 88], [820, 320, 90, 100]]) g.fillRect(x, y, w, h);
    g.fillStyle = cyan; g.beginPath(); g.arc(540, 200, 28, 0, Math.PI * 2); g.fill();
    g.fillStyle = amber; g.beginPath(); g.arc(380, 280, 20, 0, Math.PI * 2); g.fill();
    fitText(g, 'APRON MAP  ·  NH-12 09:15 TS-31', 60, 68, 860, 36, 700, ice);
    fitText(g, 'HORIZON  ·  GATE 04', 640, 460, 320, 28, 600, amber, 'right');
  } else {
    // STATUS — tall signal bars
    fitText(g, 'SYSTEM STATUS  ·  NH-12 09:15 TS-31', 70, 80, 860, 38, 700, ice);
    for (let i = 0; i < 12; i++) {
      const h = 90 + rnd() * 200;
      g.fillStyle = i % 3 === 0 ? amber : (i % 3 === 1 ? cyan : '#86dff5');
      g.fillRect(80 + i * 74, 430 - h, 42, h);
    }
    g.strokeStyle = cyan; g.lineWidth = 3; g.strokeRect(70, 430, 880, 8);
    fitText(g, 'HORIZON', 860, 460, 180, 30, 700, amber, 'right');
  }
  // glass reflections / dust specks
  g.fillStyle = 'rgba(180,230,248,0.05)';
  g.beginPath(); g.moveTo(0, 0); g.lineTo(280, 0); g.lineTo(90, H); g.lineTo(0, H); g.closePath(); g.fill();
  return finish(c, { repeat: false, srgb: true });
}

// Text panel/sign with optional subtitle and accent stripe.
export function texSign(text, { fg = '#d8f6ff', accent = '#6fd7f2', sub = '', W = 512, H = 128, seed = 5 } = {}) {
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = rng(seed);
  g.fillStyle = '#0a141d'; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(22,48,64,0.85)'; g.fillRect(8, 8, W - 16, H - 16);
  g.strokeStyle = '#223846'; g.lineWidth = 3; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = accent; g.fillRect(18, H - 26, W - 36, 7);
  fitText(g, text, W / 2, sub ? H * 0.40 : H * 0.50, W - 48, Math.min(H * 0.38, 84), 700, fg, 'center');
  if (sub) fitText(g, sub, W / 2, H * 0.68, W - 60, Math.min(H * 0.2, 32), 600, accent, 'center');
  // corner bolts and subtle wear
  g.fillStyle = 'rgba(120,142,156,0.8)';
  for (const [x, y] of [[14, 14], [W - 14, 14], [14, H - 14], [W - 14, H - 14]]) {
    g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
  }
  for (let i = 0; i < 12; i++) {
    g.fillStyle = `rgba(4,8,12,${0.04 + rnd() * 0.08})`;
    g.fillRect(rnd() * W, rnd() * H, 12 + rnd() * 40, 1 + rnd() * 4);
  }
  return finish(c, { repeat: false });
}

// Soft radial glow sprite for particles / beacons.
export function texGlow(inner = 'rgba(210,245,255,1)', outer = 'rgba(70,190,235,0)') {
  const S = 128, c = makeCanvas(S, S), g = c.getContext('2d');
  const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  gr.addColorStop(0, inner); gr.addColorStop(0.32, 'rgba(120,222,248,0.5)'); gr.addColorStop(1, outer);
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  return finish(c, { repeat: false });
}

// Soft blue-vapor puff sprite for exhaust/dust points.
export function texPuff() {
  const S = 128, c = makeCanvas(S, S), g = c.getContext('2d');
  const r = rng(97);
  const gr = g.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(205,235,248,0.7)'); gr.addColorStop(0.45, 'rgba(120,190,220,0.32)'); gr.addColorStop(1, 'rgba(90,160,200,0)');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 18; i++) {
    g.fillStyle = `rgba(180,220,240,${0.02 + r() * 0.05})`;
    g.beginPath(); g.arc(S / 2 + (r() - 0.5) * 50, S / 2 + (r() - 0.5) * 50, 8 + r() * 18, 0, Math.PI * 2); g.fill();
  }
  return finish(c, { repeat: false });
}

export function makeTextures() {
  const T = {};
  T.armor = texArmor([228, 240, 245], [158, 192, 204], 13);
  T.armorBlue = texArmor([176, 208, 222], [106, 146, 172], 23);
  T.armorGrey = texArmor([186, 196, 204], [122, 134, 146], 37);
  T.armorWarm = texArmor([232, 224, 206], [172, 152, 122], 43);
  T.hull = texHull([30, 54, 66], [8, 16, 24], 31);
  T.hullDeep = texHull([16, 30, 44], [4, 8, 14], 47);
  T.concrete = texConcrete(41);
  T.deck = texDeck(53);
  T.greebleCool = texGreeble(61, 'cool');
  T.greebleWarm = texGreeble(67, 'warm');
  T.greebleDeep = texGreeble(71, 'cool');
  T.hazard = texHazard(79);
  T.circuit = texCircuit(83);
  T.displayNH12 = texDisplay('NH12');
  T.displayHorizon = texDisplay('HORIZON');
  T.displayTS31 = texDisplay('TS31');
  T.displayOrbit = texDisplay('ORBIT');
  T.displayTelemetry = texDisplay('TELEMETRY');
  T.displayFeed = texDisplay('FEED');
  T.displayMap = texDisplay('MAP');
  T.displayStatus = texDisplay('STATUS');
  T.glow = texGlow();
  T.puff = texPuff();
  T.signHorizon = texSign('HORIZON', { fg: '#e9fbff', accent: '#77dfef', sub: 'ORBITAL SPACEPORT · GATE 04', seed: 8 });
  T.signApron = texSign('APRON 04', { fg: '#e8f6ff', accent: '#e7c05a', sub: 'DOCK B-12 · FREIGHT', seed: 9 });
  T.signControl = texSign('CONTROL  TS-31', { fg: '#dff8ff', accent: '#69d8f2', sub: 'NH-12 · 09:15 WINDOW', seed: 10 });
  T.signDock = texSign('DOCKING RING', { fg: '#e6f6ff', accent: '#f0bd58', sub: 'HABITAT · SECTOR 9', seed: 11 });
  T.signTunnel = texSign('HEX TRANSIT · EXIT', { fg: '#e6fbff', accent: '#7ee4f4', sub: 'TERMINAL HALL', seed: 12 });
  T.signHangar = texSign('HANGAR', { fg: '#dff5ff', accent: '#efc25a', sub: 'SERVICE BAY', seed: 13, W: 512, H: 160 });
  return T;
}
