# NOTLAR — Cyan Orbital Spaceport

- Açılış dosyası: `index.html` (tek paket `dist/app.js`, Three.js r187 gömülü).
  HTTP ile açıldı; `window.__errs` (console.error dahil) boş, NaN geometri 0.
- Denetim: 1280×720 kareler `KANIT/v11_*.png` (t=0, 4.5, 13.4, 22, 29.4,
  33.6 kontrol salonu, 37.0/37.6 teras, 43.4, 46, 61; HUD kare çekiminde gizli).
- Bloom: güç 0.17, yarıçap 0.36, eşik 1.55; neon şerit 2.6, yumuşak şerit 1.6,
  sıcak pencere 2.2 — beyaz yıkanma azaltıldı.
- Son onarım: `rr(a,b,rnd)` yerine `rr(a,b,rnd())` (fx/ships/humans),
  `placed(sphere(...), ..., 1)` dönüş argümanı `[0,0,0], 1` oldu; sol ekran
  duvarı 3.6×1.8 m, x -7.85..-4.25 (portal direği -4.16..-3.60 ile çakışmaz);
  NH-12 metni iki ayrı satır (84/78 px, 206/292 y; panel 128..328, ayırıcı 324);
  bezel 3.66×1.94, trim ±1.80, sol bay kutusu 5.8 m (-10..-4.2); 32.6/33.6
  kamera hedefi x=-6.05, y=50.6, fov 44/52; favicon gömülü, console.error ve
  console.warn yakalanır; gölge tipi PCFShadowMap.
- Holo uçuş tabelaları kalın satırlarla yeniden çizildi; arka plaka konumu
  yönüne göre düzeltildi (ry=-π/2 plakalar +x arkasında).
- Sürükle-bakış: yalnız gerçek işaretçi olayında `setPointerCapture` çağrılır;
  sentetik olayda hata vermez. Tıklama, sürükleme hareketi >6 px ise baştan
  alma tetiklemez.
- Kalan bilinen sınır: pistte sağ ön zemin güneş vurgusu parlak görünür
  (bloom değil, düz zemin ışığı); gaz devi keşif dalgasıyla en son renklenir.

- Kapanış denetimi tur 1 düzeltmeleri: (1) keşif başında gökyüzü düz lacivert değil, soluk yıldızlar görünür (rAge<0 dalı col*0.45 + taban); (2) güverte altına iki kademe koyu zırh kaide (y=-26 ve y=-80, kenar neonu) eklendi, havada kesilme azaldı; (3) plaza planterlerine 12 ağaç (gövde + konik taç) eklendi; (4) HUD koyu yarı saydam kapsül içine alındı; (5) setTime yaw/pitch sıfırlar. Yeni kareler KANIT/v10_*.png, konsol hatası 0.
