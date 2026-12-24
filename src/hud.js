// Compact HUD: timeline read-out + chapter name + control hints. Keeps DOM writes sparse.
import { chapterAt } from './camera.js';

export function buildHUD(el) {
  const span = el ? el.querySelector('span') : null;
  let lastChapter = '', lastSec = -1, lastPaused = null;
  let idleTimer = 0, idle = false;
  function setText(t, paused) {
    if (!span) return;
    const sec = Math.floor(t);
    const ch = chapterAt(t);
    if (ch.name !== lastChapter || sec !== lastSec || paused !== lastPaused) {
      lastChapter = ch.name;
      lastSec = sec;
      lastPaused = paused;
      span.textContent =
        `t ${String(sec).padStart(2, '0')} / 64 · ${ch.tr}` +
        (paused ? ' · DURAKLATILDI' : '') +
        ' · Boşluk: duraklat · R ya da tıklama: baştan · ← → : 2 sn · sürükle: serbest bakış';
    }
    idleTimer += 1 / 60;
    if (!idle && idleTimer > 7) {
      idle = true;
      el.style.opacity = '0.62';
    }
  }
  function wake() {
    idleTimer = 0; idle = false;
    if (el) el.style.opacity = '1';
  }
  function setVisible(v) {
    if (el) el.style.opacity = v ? '1' : '0';
  }
  if (el) el.style.opacity = '1';
  span.textContent = 't 00 / 64 · Yörünge bakışı · Boşluk: duraklat · R ya da tıklama: baştan · ← → : 2 sn · sürükle: serbest bakış';
  return { setText, wake, setVisible, el, span };
}
