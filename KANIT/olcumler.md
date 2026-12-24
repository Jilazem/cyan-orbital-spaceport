# Ölçüm kaydı — Cyan Orbital Spaceport (v11, 2026-12-24)

- Derleme: `bun build src/main.js --outfile dist/app.js --format iife --target browser --minify`
  → 827707 bayt, rc=0.
- Canlı yerel denetim (http://127.0.0.1:8798/index.html, 1280×720):
  `window.__errs` = [] (error, unhandledrejection ve console.error yakalanır).
- NaN geometri taraması: 0 nesne (önceki 16 computeBoundingSphere NaN hatası
  `rr(a,b,rnd)` ve `placed(sphere, ..., 1)` çağrılarından kaynaklanıyordu).
- Ekran duvarı sınırları (dünya koordinatı):
  NH-12  x -7.85..-4.25, y 48.0..49.8, z -1011.38
  HORIZON x -7.85..-4.25, y 51.4..53.2, z -1011.38
  Bezel x -7.88..-4.22 (3.66 m), trim -7.90..-4.20, sol bay kutusu -10..-4.2.
  Portal direği x -4.16..-3.60 → en yakın bezel kenarı 0.06 m boşluk, çakışma yok.
- Teras oturan misafir: 19; ayakta: 5.
- Kör görsel puanlar (yeni v11 kareler):
  t=33.6 kontrol salonu: 10/10 (NH-12 ve HORIZON tam kadraj, okunur, engelsiz).
  t=37.6 teras: 4/10 (kule, köprü, sıcak hangar ağzı ve oturan figürler görünür;
  geometri bloksu ve figürler küçük — açık görsel risk).
- Kareler: KANIT/v11_t0.png, v11_t4.5.png, v11_t13.4.png, v11_t22.png,
  v11_t29.4.png, v11_t33.6.png, v11_t37.0.png, v11_t37.6.png, v11_t43.4.png,
  v11_t46.0.png, v11_t61.0.png.
