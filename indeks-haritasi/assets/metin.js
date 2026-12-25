const ORNEK = ['tarla', 'baraj', 'yangin'];
const BOYUT = 84;
const ADIM = [['kilavuz_kur', 1800, 540], ['kilavuz_alan', 1590, 978], ['kilavuz_sonuc', 1596, 1077]];
// Eklentinin renkleri (stil.py), değerlerin gerçek yerlerinde
const RENK = [
  '#854518 0%,#d8a560 18%,#fff2b0 36%,#84bf68 64%,#00552e 100%',
  '#b99b72 0%,#d9d4c6 33%,#efefef 50%,#c4e0f3 52.5%,#73b9e4 67%,#104788 100%',
  '#643866 0%,#ab7054 21%,#f6efd6 36%,#92bd79 64%,#185635 100%',
];
const TABLO = [
  ['Konya, NDVI', '16.06.2025', 1, 9760, 0],
  ['Eğirdir, NDWI', '06.2024', 10, 17559, 0],
  ['Marmaris, NBR', '15.08–20.09.2022', 14, 4463, 0],
  ['Konya, NDVI', '06–08.2024', 37, 9768, 0],
  ['Konya, NDVI', '2022', 102, 9768, .022],
];
const tablo = (b, yerel) => `<table><thead><tr>${b.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${TABLO.map(s =>
  `<tr><th scope="row">${s[0]}<br>${s[1]}</th><td>${s[2]}</td><td>${s[3].toLocaleString(yerel)}</td><td>${s[4].toLocaleString(yerel, { minimumFractionDigits: 3 })}</td></tr>`).join('')}</tbody></table>`;
const METIN = {
  tr: {
    sekme: 'İndeks Haritası, QGIS eklentisi', ana: 'Ana sayfa', dil: 'English', koyu: 'Koyu', acik: 'Açık',
    baslik: 'Cümleyi yaz, uydu haritası gelsin',
    tanim: 'QGIS eklentisi. Haritada bir alan çizersin, ne görmek istediğini yazarsın. Haritayı, grafiği ve raporu Sentinel-2 görüntülerinden çıkarır.',
    cumleler: 'Örnek cümleler', indir: 'Eklentiyi indir', kaydir: 'Haritayı uydu görüntüsüyle karşılaştır',
    haritaUc: 'Harita', uyduUc: 'Uydu görüntüsü',
    ornek: [
      { cumle: '2024 yazında tarlalar ne kadar yeşildi', alt: 'Konya tarlalarının yeşillik haritası', not: 'Konya, Yaz 2024. Koyu yeşil yerde bitki sık, sarı yerde seyrek. 37 günün görüntüsünden. Uydu görüntüsü 16 Temmuz 2024.' },
      { cumle: 'Ağustos 2024 barajdaki su', alt: 'Tahtalı Barajı su haritası', not: 'Tahtalı Barajı, İzmir, Ağustos 2024. Mavi yer su olabilir. 6 günün görüntüsünden. Uydu görüntüsü 19 Ağustos 2024.' },
      { cumle: 'Ağustos 2022 yangın izi', alt: 'Marmaris yangın izi haritası', not: 'Marmaris, Ağustos 2022. Mor ve kahverengi yer yanmış veya çıplak olabilir. Denizde bu değer güvenilir değildir. 11 günün görüntüsünden. Uydu görüntüsü 15 Ağustos 2022.' },
    ],
    nasilB: 'Nasıl kullanılır?',
    adimlar: [
      ['Kur', 'ZIP dosyasını indir, açma. QGIS’te Eklentiler &gt; Eklentileri Yükle ve Yönet &gt; ZIP dosyasından yükle bölümünde dosyayı seç, “Eklenti Kur”a bas. Panel sağda açılır; kapatırsan araç çubuğundaki yeşil harita simgesiyle geri gelir.', 'QGIS eklenti penceresinde ZIP dosyasından yükle bölümü'],
      ['Cümleni yaz, alanını çiz', 'Kutuya “Temmuz 2025 yeşillik” gibi kısa bir cümle yaz. Eklentinin ne anladığı hemen altında çıkar. Sonra “Alan çiz”e bas: sol tıkla köşeleri koy, sağ tıkla bitir. Çizmek istemezsen “Hazır kare”yi seç. Harita boşsa önce “Altlık harita ekle”ye bas.', 'Haritada çizilen alan ve panelde yazılan cümle'],
      ['Haritayı al, karşılaştır', '“Analizi başlat”a bas. Bir aylık harita genellikle 10-15 saniyede gelir. “Öteki” ile “Bu harita” arasındaki kaydırıcı, altındaki uydu görüntüsünü açar. “Dışa aktar” PDF, PNG ve CSV verir. Haritalar Belgeler içindeki indeks_haritalari klasöründe durur.', 'Tamamlanan yeşillik haritası, kaydırıcı ve gün gün grafik'],
    ],
    kilavuz: 'Kılavuz',
    yazB: 'Ne yazabilirim?', yazN: 'Bir konu ve bir dönem yeter. Kısa cümle en iyi sonucu verir. Kopyalamak için cümleye tıkla.',
    kopyalandi: 'Kopyalandı', kopyalanmadi: 'Kopyalanamadı, cümleyi elle yaz.',
    yazilar: [
      ['Yeşillik (NDVI)', ['Temmuz 2025 yeşillik', '15 Temmuz 2024 NDVI', '2025 yılı bitki örtüsü']],
      ['Su (NDWI)', ['Ağustos 2024 barajdaki su', '2024 yazında su', '1 Haziran 2025 ile 15 Temmuz 2025 su']],
      ['Yangın izi (NBR)', ['Ağustos 2022 yangın izi', 'Haziran 2022 yangın izi']],
    ],
    renkB: 'Renkler ne anlatıyor?',
    renkler: [
      ['Yeşillik', 'bitki yok, az', 'bitki sık', 'Ağacı, ekini ve otu ayırmaz. Su üstünde güvenilir değildir.'],
      ['Su', 'kara', 'su olabilir', 'Gölge, ıslak zemin ve parlak çatı da mavi çıkabilir.'],
      ['Yangın izi', 'yanmış veya çıplak olabilir', 'bitki sık', 'Yangını görmek için öncesini ve sonrasını ayrı ayrı çıkarıp karşılaştır.'],
    ],
    grafikN: 'Grafikteki her nokta bir gündür ve alanın orta değerini gösterir. İçi boş nokta, o gün bulut yüzünden alanın bir kısmının görülmediğini anlatır.',
    sorunB: 'Takılırsan',
    sorunlar: [
      ['“Dönem belirsiz” diyor', 'Cümleyi kısalt, ayı ve yılı açık yaz: “Temmuz 2025 yeşillik”.'],
      ['“Birden çok indeks bulundu” diyor', 'Tek konu yaz: ya yeşillik, ya su, ya da yangın izi.'],
      ['Haritada boş yerler var', 'Bu genellikle bulut yüzündendir. Daha uzun bir dönem seç, örneğin gün yerine ay.'],
      ['Alan çok büyük', 'En çok 250 km² seçilebilir. “Düzenle” ile küçült veya “Sil” ile yeniden çiz.'],
    ],
    dogruB: 'Doğru mu?',
    dogru: '<p>Beş harita Google Earth Engine’de aynı alan ve aynı günlerle, ayrı bir kodla yeniden hesaplandı ve piksel piksel karşılaştırıldı.</p>' + tablo(['Harita', 'Gün', 'Piksel', 'En büyük fark'], 'tr-TR') + '<p>İndeks değeri -1 ile 1 arasındadır. Bu, hesabı doğrular; arazide doğrulama yapılmadı.</p>',
    sinirB: 'Sınırları',
    sinirlar: ['1 Ocak 2022 ve sonrası. O yıl 25 Ocak - 12 Mart arasının çoğu eksik.', 'En çok 250 km² ve bir yıl.', 'İnce bulut ve gölge haritada kalabilir.', 'Yeşillik haritası ağacı, ekini ve otu ayırmaz.', 'macOS’ta QGIS 4.4 ve 3.44 ile denendi. Windows ve Linux’ta denenmedi.'],
    kaynak: 'Contains modified Copernicus Sentinel data 2022–2025. Görüntüler <a href="https://earth-search.aws.element84.com/v1">Element 84 Earth Search</a> üzerinden, ekrandaki altlık © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıcıları. Eklentinin lisansı GPL-2.0-or-later.',
  },
  en: {
    sekme: 'İndeks Haritası, a QGIS plugin', ana: 'Home', dil: 'Türkçe', koyu: 'Dark', acik: 'Light',
    baslik: 'Type a sentence, get a satellite map',
    tanim: 'A QGIS plugin. Draw an area on the map and type what you want to see. It builds the map, the chart and the report from Sentinel-2 images.',
    cumleler: 'Example sentences', indir: 'Download the plugin', kaydir: 'Compare the map with the satellite image',
    haritaUc: 'Map', uyduUc: 'Satellite image',
    ornek: [
      { cumle: 'How green were the fields in summer 2024', alt: 'Greenness map of fields in Konya', not: 'Konya, summer 2024. Dark green means dense plants, yellow means sparse. Built from 37 days of images. Satellite image: 16 July 2024.' },
      { cumle: 'Water in the reservoir, August 2024', alt: 'Water map of Tahtalı Reservoir', not: 'Tahtalı Reservoir, İzmir, August 2024. Blue may be water. Built from 6 days of images. Satellite image: 19 August 2024.' },
      { cumle: 'Burned area, August 2022', alt: 'Burn map of Marmaris', not: 'Marmaris, August 2022. Purple and brown may be burned or bare. The value is not reliable over the sea. Built from 11 days of images. Satellite image: 15 August 2022.' },
    ],
    nasilB: 'How to use it',
    adimlar: [
      ['Install', 'Download the ZIP and leave it zipped. In QGIS open Plugins &gt; Manage and Install Plugins &gt; Install from ZIP, choose the file and click Install Plugin. The panel opens on the right; if you close it, the green map icon in the toolbar brings it back.', 'The Install from ZIP page in the QGIS plugin window'],
      ['Type a sentence, draw your area', 'Type something short like “July 2025 greenness”. What the plugin understood appears right below. Then click “Alan çiz” (Draw area): left-click to add corners, right-click to finish. Or pick a ready-made square from “Hazır kare”. If the map is empty, click “Altlık harita ekle” (Add basemap) first.', 'An area drawn on the map and the sentence in the panel'],
      ['Get the map and compare', 'Click “Analizi başlat” (Start). A one-month map usually takes 10-15 seconds. The slider reveals the satellite image underneath. “Dışa aktar” (Export) gives PDF, PNG and CSV. Maps are saved in Documents, in the indeks_haritalari folder.', 'The finished greenness map with the slider and the daily chart'],
    ],
    kilavuz: 'Guide',
    yazB: 'What can I type?', yazN: 'One topic and one period are enough. Short sentences work best. Click a sentence to copy it.',
    kopyalandi: 'Copied', kopyalanmadi: 'Could not copy. Please type the sentence.',
    yazilar: [
      ['Greenness (NDVI)', ['July 2025 greenness', '15 July 2024 NDVI', '2025 vegetation']],
      ['Water (NDWI)', ['water in summer 2024', '1 June 2025 to 15 July 2025 water']],
      ['Burned area (NBR)', ['August 2022 burned area']],
    ],
    renkB: 'What do the colours mean?',
    renkler: [
      ['Greenness', 'little or no plants', 'dense plants', 'It does not separate trees, crops and grass. It is not reliable over water.'],
      ['Water', 'land', 'may be water', 'Shadow, wet ground and bright roofs can also look blue.'],
      ['Burned area', 'may be burned or bare', 'dense plants', 'To see a fire, make one map before it and one after, then compare them.'],
    ],
    grafikN: 'Each dot in the chart is one day and shows the middle value of your area. A hollow dot means clouds hid part of the area that day.',
    sorunB: 'If you get stuck',
    sorunlar: [
      ['It says “Dönem belirsiz” (unclear period)', 'Shorten the sentence and write the month and year: “July 2025 greenness”.'],
      ['It says “Birden çok indeks bulundu” (more than one topic)', 'Write one topic: greenness, water or burned area.'],
      ['Parts of the map are empty', 'Clouds are the usual reason. Choose a longer period, such as a month instead of a day.'],
      ['The area is too large', 'The limit is 250 km². Shrink it with “Düzenle” (Edit) or redraw it after “Sil” (Delete).'],
    ],
    dogruB: 'Is it accurate?',
    dogru: '<p>Five maps were recomputed in Google Earth Engine with separate code, for the same areas and days, and compared pixel by pixel.</p>' + tablo(['Map', 'Days', 'Pixels', 'Largest difference'], 'en-US') + '<p>Index values run from -1 to 1. This checks the calculation; nothing was verified in the field.</p>',
    sinirB: 'Limits',
    sinirlar: ['From 1 January 2022. Most of 25 January - 12 March that year is missing.', 'Up to 250 km² and one year.', 'Thin cloud and shadow can remain in the map.', 'The greenness map does not separate trees, crops and grass.', 'The panel is in Turkish; it also understands English sentences.', 'Tested on macOS with QGIS 4.4 and 3.44, not on Windows or Linux.'],
    kaynak: 'Contains modified Copernicus Sentinel data 2022–2025. Images via <a href="https://earth-search.aws.element84.com/v1">Element 84 Earth Search</a>, basemap in the screenshot © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors. The plugin is licensed under GPL-2.0-or-later.',
  },
};
