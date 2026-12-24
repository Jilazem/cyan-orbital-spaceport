# Cyan Orbital Spaceport

Saf kod (Three.js r187, tek paket) ile kurulmuş etkileşimli uzay limanı sahnesi:
aşamalı keşif açılışı (tel çerçeve → kil → gri → tam renk) ve 62 saniyelik
kesintisiz tek çekim sinematik uçuş (64 sn).

## Açılış
`index.html` dosyasını tarayıcıda açın (sunucu gerekmez, tüm kod `dist/app.js` içinde).
İlk açılışta keşif dalgası plazadan gökyüzüne yayılır ve doğrudan tura akar.

## Kontroller
- Boşluk: duraklat / devam
- R veya tıklama: baştan (kamera ve keşif sıfırlanır)
- ← → : 2 saniye geri / ileri
- Fare sürükle: serbest bakış (yaw/pitch)
- Konsoldan: `window.__spaceport.setTime(sn)` ile herhangi bir ana atlama

## Sahne içeriği
- Zemin: şamferli ana güverte, çelik kafes köprüler, alt omurga katı, kontrol
  kulesi, iki katlı terminal (cam perde, sıcak afişler, cam jet köprüsü, yolcu
  konsorsiyumu, check-in adaları, holo uçuş tabelaları, kafe), pistler, iniş
  yastıkları, bekleyiş kanopileri, ekip bölgeleri.
- Kuzey: maglev hattı, ikiz kuleli kemer köprü, istasyon holleri.
- Doğu: süper kule araştırma kulesi, jeodezik kubbeler, teraslı konut kuleleri
  (sıcak balkonlar, çatı bahçeleri), veri merkezi, radyo dizisi.
- Batı: kuru havuz kemeri (onarımda kruvazör), hangarlar, tersane, gantry vinçler.
- Güney: ağır fırlatma rampası (roket + omurga kulesi, salıncak kollar, kryo
  buharı) ve SkyNet elektromanyetik fırlatma dizisi (karşı dönen halkalar,
  ışıklı düğümler, şarj ışını).
- Güneybatı/çevre: enerji kulesi kümesi, füzyon santrali (buharlı soğutma
  kuleleri), şamandıralar, yüzen kargo terminalleri, konteyner alanları.
- Gökyüzü: altın halkalı gaz devi, Samanyolu, yıldız alanı; kafes uzay istasyonu,
  dönen halka habitat, beyaz parabolik radyo teleskobu, yörünge asansörü
  (karşı ağırlık + kabinler), açık çerçeve kuru havuz ana gemisi, eğik yıldız
  kapısı (sıcak düğüm bölmeleri + turkuaz kılavuz halkası), güneş yelkenli sonda,
  astronomi uydu oluşumu, seyir fenerleri, çok şeritli trafik.

## Kod düzeni (`src/`)
- `main.js` — kurulum, kamera, kontroller, bloom/GTAO/MSAA, kare döngüsü
- `materials.js` — birleşik PBR malzeme kütüphanesi
- `geo.js` — pahlı kutu, flanşlı boru, panjur, kafes vb. yeniden kullanılabilir üreticiler
- `textures.js` — canvas dokuları (kaplama, tabela, holo ekran, kauçuk)
- `ground.js` — güverte, terminal, kule, pistler, adalar, kafe, insanlar
- `sectors.js` — kuzey/doğu/batı/güney/güneybatı bölgeleri
- `orbital.js` — yörünge mega yapıları
- `sky.js` — gaz devi, halkalar, Samanyolu, yıldız alanı
- `reveal.js` — dalga cephesi alanı ve aşamalı malzeme geçişi
- `traffic.js` — mekikler, maglev, araçlar, yürüyen insanlar (InstancedMesh)
- `fx.js` — buhar, kıvılcım, ışık şeridi, kule ışıkları
- `anim.js` — ortak saat ve hareket eğrileri
- `controlroom.js` — kontrol salonu, NH-12/HORIZON ekran duvarı, portal çerçevesi
- `camera.js` — tek çekim kamera anahtar kareleri
- `terrace.js` — teras, kule blokları, köprü, hangar ve oturan misafirler
- `humans.js` — insan geometrisi (otur/ayakta/eğik pozlar)
- `hud.js` — başlık, bölüm şeridi ve ilerleme göstergesi

## Derleme
`bun build src/main.js --outfile dist/app.js --format iife --target browser --minify`
(Three.js r187 yerel `vendor/node_modules/three` içinden paketlenir.)

## Kanıt
`KANIT/v11_*.png` son sürüm kareleri; ölçümler `KANIT/olcumler.md` içinde
(konsol hatası 0, NaN geometri 0, ekran sınırları, görsel puanlar).
