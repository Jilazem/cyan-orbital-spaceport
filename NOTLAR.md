# NOTLAR — Cyan Orbital Spaceport

- Açılış dosyası: `index.html` (tek paket `dist/app.js`, Three.js r187 gömülü).
  Sunucu gerekmez; `file://` ile açıldı, konsol hatası 0.
- Denetim: 1280×720 kareler `KANIT/` altında (t=0 tel çerçeve, t=4.5 kil,
  t=13.4 gri, t=18/22 pist, t=29.4 konsorsiyum, t=33.6 jet köprüsü,
  t=37/43.4 dönüş, t=46 kule geçişi, t=61 son overlook, sürükle-bakış karesi).
- Bloom: güç 0.20, yarıçap 0.30, eşik 1.70; neon şerit 2.6, yumuşak şerit 1.6,
  sıcak pencere 2.2 — beyaz yıkanma azaltıldı.
- Holo uçuş tabelaları kalın satırlarla yeniden çizildi; arka plaka konumu
  yönüne göre düzeltildi (ry=-π/2 plakalar +x arkasında).
- Sürükle-bakış: yalnız gerçek işaretçi olayında `setPointerCapture` çağrılır;
  sentetik olayda hata vermez. Tıklama, sürükleme hareketi >6 px ise baştan
  alma tetiklemez.
- Kalan bilinen sınır: pistte sağ ön zemin güneş vurgusu parlak görünür
  (bloom değil, düz zemin ışığı); gaz devi keşif dalgasıyla en son renklenir.

- Kapanış denetimi tur 1 düzeltmeleri: (1) keşif başında gökyüzü düz lacivert değil, soluk yıldızlar görünür (rAge<0 dalı col*0.45 + taban); (2) güverte altına iki kademe koyu zırh kaide (y=-26 ve y=-80, kenar neonu) eklendi, havada kesilme azaldı; (3) plaza planterlerine 12 ağaç (gövde + konik taç) eklendi; (4) HUD koyu yarı saydam kapsül içine alındı; (5) setTime yaw/pitch sıfırlar. Yeni kareler KANIT/v10_*.png, konsol hatası 0.
