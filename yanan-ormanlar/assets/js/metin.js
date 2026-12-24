/* Türkçe ve İngilizce metinler */
const METIN = {
tr: {
  baslik: 'Yanan ormanlara sonra ne oldu?', ana: 'Ana sayfa', hakkinda: 'Hakkında', kapat: 'Kapat',
  dil: 'EN', dilEtiket: 'Switch to English', koyu: 'Koyu', acik: 'Açık', yanginlar: 'Yangınlar', gorunum: 'Harita',
  adlar: { izmir: 'İzmir 2019', marmaris: 'Marmaris 2021', manavgat: 'Manavgat 2021' },
  bulgu: yuzde => `Kaybolan yeşilliğin ${yuzde} geri geldi`,
  tarih: { izmir: 'Ağustos 2019\'da', marmaris: 'Temmuz-Ağustos 2021\'de', manavgat: 'Temmuz-Ağustos 2021\'de' },
  alan: (ha, tarih) => `${tarih} ${ha} hektar yandı.`,
  siniflar: ['Büyük ölçüde yeşerdi', 'Kısmen', 'Az veya hiç'],
  yesilNot: erken => `Yeşermek orman olmak değil: çalı ve ot da yeşil görünür.${erken ? ' Sonuç için henüz erken.' : ''}`,
  gri: 'Gri yerler hesaba girmedi.',
  once: 'Yangından önce', yaz: y => `${y} yazı`, modOnce: 'Önce ve sonra', modYeserme: 'Yeşerme',
  yerEtiket: ha => `${ha} ha çıplak`, yerBaslik: ha => `${ha} hektar hâlâ çıplak`,
  yerMetin: 'Çizginin içi yangından önce yeşildi, 2024-2026 yazlarında çıplak ölçüldü.',
  acilanBaslik: ha => `${ha} hektar 2026'da çıplaklaştı`,
  acilanMetin: 'Çizginin içi 2025 yazında yeşildi, 2026 yazında çıplak ölçüldü.',
  geri: 'Yangına dön',
  yukleniyor: 'Yükleniyor', yuklenmedi: 'Görüntü yüklenemedi. Sayfayı yenile.', kaydir: 'Önce ve sonra ayırıcısı', yakin: 'Yakınlaştır', uzak: 'Uzaklaştır',
  metin: `
  <h3>Yöntem</h3><ul>
  <li>Yanan alan, yangından önceki ve sonraki Sentinel-2 görüntülerinin farkıyla (dNBR) bulundu. Haritadaki şekil bununla EFFIS sınırının birleşimidir; hektar değeri EFFIS'indir.</li>
  <li>Yeşerme, yanan orman ve çalılıkta kaybolan yaz yeşilliğinin (NDVI) 2024-2026'da geri gelen kısmıdır (ortanca değer). Yakındaki yanmamış benzer alanla karşılaştırıldı.</li>
  <li>En az yarısı geldiyse "büyük ölçüde", dörtte biri ile yarısı arasıysa "kısmen". Harita kolay okunsun diye sadeleştirildi, sınıfların payı korundu.</li>
  <li>"Çıplak" denen yerler yangından önce yeşildi (NDVI en az 0,40) ve son üç yazda 0,25'in altında kaldı. 2026'da çıplaklaşan yer 2025'te yeşildi. En az 1 hektar olanlar sayıldı; haritadakiler örnektir.</li>
  <li>Gri yerler yangından önce orman veya çalılık değildi ya da yandığı bu yöntemle görülmedi.</li></ul>
  <h3>Sınırlar</h3><ul>
  <li>Arazide doğrulama yapılmadı.</li>
  <li>Yakın fotoğrafların tarihi üzerinde yazar; önceki fotoğraf yangından yıllar önce çekilmiş olabilir.</li>
  <li>Yeşerme oranı yıla ve seçilen eşiğe göre değişir. Yangınlar farklı yaşta olduğu için birbiriyle kıyaslanamaz.</li>
  <li>Üç yangın, bulundukları illerin tamamını temsil etmez.</li></ul>
  <h3>Anayasa, madde 169</h3>
  <p>"Yanan ormanların yerinde yeni orman yetiştirilir"; bu yerlerde başka tür tarım ve hayvancılık yapılamaz (<a href="https://www.anayasa.gov.tr/tr/mevzuat/anayasa/">metin</a>). Bu harita bir yerin hukuki durumunu göstermez; incelenmesi gereken değişimi gösterir.</p>
  <h3>Kaynaklar</h3><ul>
  <li><a href="https://forest-fire.emergency.copernicus.eu/">EFFIS</a> yangın sınırları, © Avrupa Birliği, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, değiştirildi</li>
  <li>Değiştirilmiş Copernicus Sentinel verisi (2016-2026), Google Earth Engine ile işlendi</li>
  <li>Avrupa Birliği Copernicus Arazi İzleme Servisi bilgileri kullanılarak üretildi: <a href="https://doi.org/10.2909/960998c1-1870-4e82-8051-6485205ebbac">CORINE 2018</a></li>
  <li>Yakın fotoğraflar ve altlık: Esri</li></ul>
  <p class="son"><a href="https://umutceyran.com">Umut Ceyran</a>, Aralık 2026</p>`
},
en: {
  baslik: 'What happened after the forests burned?', ana: 'Home', hakkinda: 'About', kapat: 'Close',
  dil: 'TR', dilEtiket: 'Türkçeye geç', koyu: 'Dark', acik: 'Light', yanginlar: 'Fires', gorunum: 'Map',
  adlar: { izmir: 'İzmir 2019', marmaris: 'Marmaris 2021', manavgat: 'Manavgat 2021' },
  bulgu: yuzde => `${yuzde} of the lost greenness has returned`,
  tarih: { izmir: 'in August 2019', marmaris: 'in July-August 2021', manavgat: 'in July-August 2021' },
  alan: (ha, tarih) => `${ha} hectares burned ${tarih}.`,
  siniflar: ['Mostly green again', 'Partly', 'Little or none'],
  yesilNot: erken => `Green does not mean forest: shrubs and grass look green too.${erken ? ' It is still early to judge.' : ''}`,
  gri: 'Grey areas were not counted.',
  once: 'Before the fire', yaz: y => `Summer ${y}`, modOnce: 'Before and after', modYeserme: 'Regrowth',
  yerEtiket: ha => `${ha} ha bare`, yerBaslik: ha => `${ha} hectares are still bare`,
  yerMetin: 'Inside the line, the land was green before the fire and measured bare in the summers of 2024-2026.',
  acilanBaslik: ha => `${ha} hectares turned bare in 2026`,
  acilanMetin: 'Inside the line, the land was green in summer 2025 and measured bare in summer 2026.',
  geri: 'Back to the fire',
  yukleniyor: 'Loading', yuklenmedi: 'The image did not load. Reload the page.', kaydir: 'Before and after divider', yakin: 'Zoom in', uzak: 'Zoom out',
  metin: `
  <h3>Method</h3><ul>
  <li>The burned area comes from the difference between Sentinel-2 images before and after the fire (dNBR). The shape on the map joins it with the EFFIS outline; the hectare figure is from EFFIS.</li>
  <li>Regrowth is the part of the summer greenness (NDVI) lost in burned forest and shrub that had returned by 2024-2026 (median), compared with similar unburned land nearby.</li>
  <li>At least half is "mostly", a quarter to half is "partly". The map is simplified for easy reading, with the share of each class kept.</li>
  <li>Places called "bare" were green before the fire (NDVI at least 0.40) and stayed below 0.25 in each of the last three summers. The place that turned bare in 2026 was green in 2025. Only places of 1 hectare or more count; those on the map are examples.</li>
  <li>Grey areas were not forest or shrub before the fire, or this method did not detect burning there.</li></ul>
  <h3>Limits</h3><ul>
  <li>Nothing was checked on the ground.</li>
  <li>Close-up photos carry their dates; the earlier photo may be years older than the fire.</li>
  <li>Regrowth figures depend on the year and the chosen limit. The fires are of different ages and cannot be compared with each other.</li>
  <li>Three fires do not represent their whole provinces.</li></ul>
  <h3>Constitution, Article 169</h3>
  <p>New forest is to be grown where forests have burned, and no other kind of farming or animal husbandry is allowed there (<a href="https://www.anayasa.gov.tr/tr/mevzuat/anayasa/">text in Turkish</a>). This map does not show the legal status of any place; it shows change that deserves a closer look.</p>
  <h3>Sources</h3><ul>
  <li><a href="https://forest-fire.emergency.copernicus.eu/">EFFIS</a> fire outlines, © European Union, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, modified</li>
  <li>Contains modified Copernicus Sentinel data (2016-2026), processed with Google Earth Engine</li>
  <li>Generated using European Union's Copernicus Land Monitoring Service information: <a href="https://doi.org/10.2909/960998c1-1870-4e82-8051-6485205ebbac">CORINE 2018</a></li>
  <li>Close-up photos and base map: Esri</li></ul>
  <p class="son"><a href="https://umutceyran.com">Umut Ceyran</a>, December 2026</p>`
}
};
