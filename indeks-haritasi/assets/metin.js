const ORNEK = ['tarla', 'baraj', 'yangin'];
const BOYUT = 84;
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
    adimlar: ['ZIP dosyasını indir. QGIS’te Eklentiler &gt; Eklentileri Yönet ve Kur &gt; ZIP’ten Kur yolundan kur. Hesap veya API anahtarı gerekmez.', 'Ne görmek istediğini yaz. Eklenti ne anladığını hemen altında gösterir.', 'Alanı çiz. Harita, uydu görüntüsü ve grafik gelir; PDF, PNG ve CSV olarak alabilirsin.'],
    ekran: 'QGIS penceresi: ortada yeşillik haritası, sağda eklentinin paneli ve grafiği',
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
    adimlar: ['Download the ZIP. In QGIS, install it from Plugins &gt; Manage and Install Plugins &gt; Install from ZIP. No account or API key is needed.', 'Type what you want to see. The plugin shows what it understood right below.', 'Draw the area. You get the map, the satellite image and a chart, and can export them as PDF, PNG and CSV.'],
    ekran: 'QGIS window: greenness map in the middle, the plugin panel and chart on the right',
    dogruB: 'Is it accurate?',
    dogru: '<p>Five maps were recomputed in Google Earth Engine with separate code, for the same areas and days, and compared pixel by pixel.</p>' + tablo(['Map', 'Days', 'Pixels', 'Largest difference'], 'en-US') + '<p>Index values run from -1 to 1. This checks the calculation; nothing was verified in the field.</p>',
    sinirB: 'Limits',
    sinirlar: ['From 1 January 2022. Most of 25 January - 12 March that year is missing.', 'Up to 250 km² and one year.', 'Thin cloud and shadow can remain in the map.', 'The greenness map does not separate trees, crops and grass.', 'The panel is in Turkish; it also understands English sentences.', 'Tested on macOS with QGIS 4.4 and 3.44, not on Windows or Linux.'],
    kaynak: 'Contains modified Copernicus Sentinel data 2022–2025. Images via <a href="https://earth-search.aws.element84.com/v1">Element 84 Earth Search</a>, basemap in the screenshot © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors. The plugin is licensed under GPL-2.0-or-later.',
  },
};
