/* Türkçe ve İngilizce metinler */
const METIN = {
tr: {
  atla: 'İçeriğe geç', dilAd: 'EN', dilEtiket: 'Switch to English', temaEtiket: 'Açık veya koyu tema',
  baslik: 'Yanan ormanlara <span class="vurgu">sonra</span> ne oldu?', sayfaAdi: 'Yanan ormanlara sonra ne oldu?',
  giris: 'Üç büyük orman yangını. Bir yangın seç, çizgiyi kaydırarak öncesini ve sonrasını karşılaştır.',
  adlar: { izmir: 'İzmir 2019', marmaris: 'Marmaris 2021', manavgat: 'Manavgat 2021' },
  yer: { izmir: 'Menderes ve Seferihisar', marmaris: 'Marmaris, Muğla', manavgat: 'Manavgat, Akseki ve İbradı, Antalya' },
  tarih: { izmir: '18-20 Ağustos 2019', marmaris: '29 Temmuz - 5 Ağustos 2021', manavgat: '28 Temmuz - 6 Ağustos 2021' },
  kisa: { izmir: 'Yamaçlarda yeni teraslar ve toprak yollar görülüyor.', marmaris: 'Yeni toprak yollar görülüyor, teras az.', manavgat: 'Yanan alandan 2025-2026\'da geniş bir yol şeridi geçti.' },
  ozet: {
    izmir: 'Rastgele seçilen noktaların çoğunun yakınında yeni toprak yol ve teras veya dikim sırası görülüyor. Birkaç yerde yeni yapı ve düzleştirilmiş alan var.',
    marmaris: 'En sık görülen değişim yeni toprak yollar. Teras az. Bir yerde geniş bir kazı, bir yerde duvarla çevrili parselli bir alan var.',
    manavgat: '2025 ve 2026 yazları arasında yanan orman ve çalılıkta 15 yer, toplam yaklaşık 56 hektar açıldı. Çoğu, ilçeyi batıdan doğuya geçen yeni bir şeridin üstünde veya yakınında. Şerit büyük olasılıkla Antalya-Alanya Otoyolu. Bu yorumu yapay zekâ yaptı. Otoyolun ÇED onayı 2018\'de, yangından önce verildi.' },
  erken: 'Yangının üzerinden beş yıl geçti. Yeşerme sonucu için henüz erken.',
  geriDon: 'Bütün yangınlar', yanginaDon: 'Yangına dön',
  yanan: 'ha yangın alanı (EFFIS)', kural: (y, o) => `Uydu verisiyle ölçülen yanan alan ${y} ha. Bunun ${o} hektarı yangından önce orman veya çalılıktı.`,
  yesillik: 'Ne kadar yeşerdi?', siniflar: ['Büyük ölçüde yeşerdi', 'Kısmen yeşerdi', 'Az yeşerdi', 'Hâlâ çıplak'],
  yesilNot: 'Yanan orman ve çalılığın yüzdesi, 2024-2026 yazları. Yeşermek orman olmak demek değil: çalı, ot ve dikilen fidan da yeşil görünür.',
  grafik: 'Yıllara göre yaz yeşilliği', yananAd: 'yanan alan', yanmayanAd: 'yanmamış benzer alan', yanginEt: 'yangın',
  grafikNot: 'NDVI, 1 Haziran-10 Ağustos ortancası (Sentinel-2). Yıla basınca harita o yazı gösterir.', bos2021: ' 2021 yazı yangınla çakıştığı için boş.', tablo: 'Tablo olarak göster', yil: 'Yıl',
  gorulen: 'Fotoğraflarda ne görülüyor?', yakin: { yol: 'Yakınında yeni toprak yol', teras: 'Yakınında teras veya dikim sırası', yapi: 'Yakınında yeni yapı' },
  okumaNot: 'Yanan orman ve çalılıktan rastgele seçilen 100 nokta; her noktanın çevresinde yaklaşık 250 metrelik kare. Bu, alanın yüzdesi değildir. "Yeni", önceki fotoğraftan sonra ortaya çıkmış demektir.',
  okumaYok: 'Yangın sonrası fotoğraf 100 rastgele noktanın yalnızca 33\'ünde var. Bu yüzden Manavgat için oran verilmiyor.',
  aralik: (a, b) => `%95 aralık: ${a}-${b}`, de: (x, n) => `${n} noktanın ${x}'${ek(x)}`,
  oneCikan: 'Yakından bak',
  yerler: { K140: 'Teraslanmış yamaç', K252: 'Düzleştirilip bölünmüş alan', K205: 'Yeni yapılar', K044: 'Duvarla çevrili, parselli alan', K187: 'Geniş kazı ve yeni yol', K179: 'Yeni yol ve toprak dolgu', Y02: 'Yol şeridinin batı ucu', Y08: 'Yanan alandan geçen şerit', Y15: 'Şeridin doğusunda açılan alan', Y01: 'Yeni açılan alan' },
  yerNot: { K252: 'Ne için kullanıldığı fotoğraftan anlaşılmıyor.', K044: 'Mezarlığa benziyor; doğrulanmadı.', K187: 'İki okuma da burada geniş bir kazı ve yeni yol gördü; noktanın kendisinin türünde anlaşamadı.', Y08: 'Şerit büyük olasılıkla Antalya-Alanya Otoyolu; resmî güzergâh çizimiyle karşılaştırılmadı. Bu yorumu yapay zekâ yaptı.' },
  tur: { teras: 'Teras veya dikim sırası', yol: 'Yol', yapi: 'Yapı veya düzleştirilmiş alan', bitki: 'Çalı, ot veya ağaç', ciplak: 'Çıplak toprak veya kaya', belirsiz: 'Belirsiz', acilan: '2025-2026 yazları arasında açılan yer' },
  cip: { teras: 'Teras', yol: 'Yol', yapi: 'Yapı', acilan: 'Yeni açılan', bitki: 'Bitki', ciplak: 'Çıplak', belirsiz: 'Belirsiz' },
  noktada: 'Noktanın kendisi', cevrede: 'Çevresinde yeni olanlar', hicbiri: 'belirgin bir değişim yok', cev: ['toprak yol', 'teras', 'yapı'],
  acilanMetin: h => `2025 yazında yeşil olan ${h} hektarlık yer 2026 yazında çıplak. Nedeni uydu görüntüsünden kesin anlaşılmaz. Yer NDVI kuralıyla bulundu, arazide doğrulanmadı.`,
  yorum: 'Fotoğrafı yapay zekâ yorumladı, arazide doğrulanmadı.', belirsizMetin: 'İki okuma aynı sonucu vermedi veya fotoğraf yeterince açık değil.',
  gearth: 'Google Earth\'te aç', wayback: 'Esri Wayback\'te aç',
  once: 'Yangından önce', yaz: y => `${y} yazı`, fotoTarih: t => `Fotoğraf: ${t}`, onceTarih: t => `Önce: ${t}`,
  modOnce: 'Önce / sonra', modDegisim: 'Değişim', yukleniyor: 'Görüntü yükleniyor', yuklenmedi: 'Görüntü yüklenemedi. Bağlantını kontrol edip sayfayı yenile.', kaydir: 'Önce ve sonra ayırıcısı', filtre: 'Haritada gösterilen yerler', yilSec: 'Yıl seç', gorunum: 'Görünüm', yakin2: 'Yakınlaştır', uzak2: 'Uzaklaştır',
  notlar: (d) => `
  <details><summary>Nasıl yapıldı?</summary><ul>
  <li>Yangın sınırları EFFIS\'ten alındı. Yanan alan, yangından önceki ve sonraki Sentinel-2 görüntülerinin farkıyla (dNBR) bulundu. Kural: ilk 60 günde fark 0,27\'den büyük ya da ilk 60 günde 0,10\'dan, ertesi yaza kadar 0,27\'den büyük.</li>
  <li>Yangından önce orman veya çalılık olan yerler CORINE 2018 ile ayrıldı.</li>
  <li>Yeşerme, kaybolan yaz yeşilliğinin (NDVI) ne kadarının geri geldiğidir; yakındaki yanmamış benzer alanla karşılaştırıldı. En az yarısı geldiyse "büyük ölçüde", dörtte biri ile yarısı arası "kısmen", daha azı "az". Yangından önce yeşil olup üç yazdır NDVI\'si 0,25\'in altında kalan yer "hâlâ çıplak".</li>
  <li>Bu hesaplarda yapay zekâ yok, yalnızca açık eşikler var. Fotoğraf yorumunda yapay zekâ (Claude) kullanıldı: 299 yerin önce ve sonra fotoğrafı iki kez, birbirinden bağımsız okundu; yalnızca iki okumada da aynı çıkan sonuç sayıldı.</li>
  <li>Haritadaki işaretler rastgele noktaları ve "hâlâ çıplak" kuralıyla bulunan özel yerleri birlikte gösterir (İzmir 100 + 22, Marmaris 100 + 30, Manavgat 33 + 14); yeni açılan yerler ayrıdır. Düğmelerdeki sayılar oran değildir.</li></ul></details>
  <details><summary>Ne kadar güvenilir?</summary><ul>
  <li>Arazide doğrulama yapılmadı, bu yüzden bir doğruluk oranı yok.</li>
  <li>İki fotoğraf okuması 299 yerin %77\'sinde aynı türü verdi; yeni yolda %97, terasta %99 uyuştu. İki okumayı da aynı yapay zekâ yaptı, aynı hatayı iki kez yapmış olabilir.</li>
  <li>Önceki fotoğraflar yangından hemen önce çekilmedi: İzmir\'de Temmuz 2016, Marmaris\'te 2019-2020, Manavgat\'ta çoğunlukla Ağustos 2020. "Yeni" denenlerin bazıları yangından önce yapılmış olabilir.</li>
  <li>Bazı yollar yangından önce de vardı ama ağaçların altında görünmüyordu; bunlar yeni sanılmış olabilir.</li>
  <li>Yeşerme oranı seçilen sınıra ve yıla göre değişir. İzmir ile 2021 yangınları farklı yaşta olduğu için doğrudan kıyaslanamaz.</li>
  <li>Yazın yeşil görünen tarla ve bahçeler gözden kaçmış olabilir.</li>
  <li>Üç yangın bulundukları illerin tamamını temsil etmez.</li></ul></details>
  <details><summary>Anayasa ne diyor?</summary>
  <p>Anayasa\'nın 169. maddesine göre "Yanan ormanların yerinde yeni orman yetiştirilir"; bu yerlerde başka tür tarım ve hayvancılık yapılamaz. (<a href="https://www.anayasa.gov.tr/tr/mevzuat/anayasa/">Anayasa Mahkemesi, Anayasa metni</a>)</p>
  <p>Bu harita bir yerin hukuki durumunu, sahibini veya iznini göstermez. Gösterdiği şey, incelenmesi gereken değişimdir.</p></details>
  <details><summary>Kaynaklar</summary><ul>
  <li><a href="https://forest-fire.emergency.copernicus.eu/">EFFIS</a>, yangın sınırları, © Avrupa Birliği, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Sınırlar sadeleştirildi</li>
  <li>Değiştirilmiş Copernicus Sentinel verisi içerir (2016-2026), Google Earth Engine ile işlendi</li>
  <li>Avrupa Birliği Copernicus Arazi İzleme Servisi bilgileri kullanılarak üretildi: <a href="https://doi.org/10.2909/960998c1-1870-4e82-8051-6485205ebbac">CORINE Arazi Örtüsü 2018</a></li>
  <li>Yakın fotoğraflar: Esri World Imagery Wayback, ${d}</li>
  <li>Altlık harita: Esri Light ve Dark Gray Canvas</li>
  <li><a href="https://www.aiib.org/en/projects/details/2026/_download/Turkiye/SEP_Turkish_Paydas-Katlm-Plan-PKP.pdf">Antalya-Alanya Otoyolu Paydaş Katılım Planı</a>, Temmuz 2026: güzergâh mahalleleri ve ÇED kararı</li></ul></details>
  <p class="son">Hazırlayan: <a href="https://umutceyran.com">Umut Ceyran</a>, Aralık 2026.</p>`
},
en: {
  atla: 'Skip to content', dilAd: 'TR', dilEtiket: 'Türkçeye geç', temaEtiket: 'Light or dark theme',
  baslik: 'What happened <span class="vurgu">after</span> the forests burned?', sayfaAdi: 'What happened after the forests burned?',
  giris: 'Three large forest fires in Türkiye. Pick one, then drag the line to compare before and after.',
  adlar: { izmir: 'İzmir 2019', marmaris: 'Marmaris 2021', manavgat: 'Manavgat 2021' },
  yer: { izmir: 'Menderes and Seferihisar', marmaris: 'Marmaris, Muğla', manavgat: 'Manavgat, Akseki and İbradı, Antalya' },
  tarih: { izmir: '18-20 August 2019', marmaris: '29 July - 5 August 2021', manavgat: '28 July - 6 August 2021' },
  kisa: { izmir: 'New terraces and dirt roads are visible on the slopes.', marmaris: 'New dirt roads are visible, with few terraces.', manavgat: 'A wide road corridor crossed the burned area in 2025-2026.' },
  ozet: {
    izmir: 'Most of the random points have a new dirt road and terraces or planting rows nearby. A few places have new buildings or levelled ground.',
    marmaris: 'New dirt roads are the most common change. Terraces are rare. One place has a large excavation, another a walled area divided into plots.',
    manavgat: 'Between the summers of 2025 and 2026, 15 places in burned forest and shrub were cleared, about 56 hectares in total. Most lie on or near a new corridor crossing the district from west to east. It is very likely the Antalya-Alanya motorway; this interpretation was made by AI. The motorway\'s environmental approval dates from 2018, before the fire.' },
  erken: 'Five years have passed since the fire. It is still early to judge the regrowth.',
  geriDon: 'All fires', yanginaDon: 'Back to the fire',
  yanan: 'ha fire area (EFFIS)', kural: (y, o) => `Burned area measured from satellite data: ${y} ha. Of this, ${o} ha was forest or shrub before the fire.`,
  yesillik: 'How much greened up?', siniflar: ['Mostly greened up', 'Partly greened up', 'Little regrowth', 'Still bare'],
  yesilNot: 'Share of burned forest and shrub, summers 2024-2026. Green does not mean forest: shrubs, grass and planted saplings look green too.',
  grafik: 'Summer greenness by year', yananAd: 'burned area', yanmayanAd: 'similar unburned area', yanginEt: 'fire',
  grafikNot: 'NDVI, median of 1 June-10 August (Sentinel-2). Select a year to see that summer on the map.', bos2021: ' Summer 2021 is blank because it overlaps the fire.', tablo: 'Show as a table', yil: 'Year',
  gorulen: 'What do the photos show?', yakin: { yol: 'New dirt road nearby', teras: 'Terraces or planting rows nearby', yapi: 'New building nearby' },
  okumaNot: '100 random points in burned forest and shrub, each with a square of about 250 metres around it. This is not a share of the area. "New" means it appeared after the earlier photo.',
  okumaYok: 'Only 33 of the 100 random points have a photo taken after the fire, so no rates are given for Manavgat.',
  aralik: (a, b) => `95% interval: ${a}-${b}`, de: (x, n) => `${x} of ${n} points`,
  oneCikan: 'Look closer',
  yerler: { K140: 'Terraced slope', K252: 'Levelled and divided ground', K205: 'New buildings', K044: 'Walled area divided into plots', K187: 'Large excavation and new road', K179: 'New road and earth fill', Y02: 'Western end of the corridor', Y08: 'Corridor through the burned area', Y15: 'Cleared area east of the corridor', Y01: 'Newly cleared area' },
  yerNot: { K252: 'Its use cannot be told from the photo.', K044: 'It resembles a cemetery; not verified.', K187: 'Both readings saw a large excavation and a new road here; they disagreed on the type of the point itself.', Y08: 'The corridor is very likely the Antalya-Alanya motorway; it was not compared with the official route drawing. This interpretation was made by AI.' },
  tur: { teras: 'Terraces or planting rows', yol: 'Road', yapi: 'Building or levelled ground', bitki: 'Shrub, grass or trees', ciplak: 'Bare soil or rock', belirsiz: 'Unclear', acilan: 'Cleared between summers 2025 and 2026' },
  cip: { teras: 'Terraces', yol: 'Roads', yapi: 'Buildings', acilan: 'Newly cleared', bitki: 'Plants', ciplak: 'Bare', belirsiz: 'Unclear' },
  noktada: 'At the point', cevrede: 'New nearby', hicbiri: 'no clear change', cev: ['dirt road', 'terraces', 'building'],
  acilanMetin: h => `This ${h} ha area was green in summer 2025 and bare in summer 2026. Satellite images alone cannot confirm why. The place was found with an NDVI rule and not checked on the ground.`,
  yorum: 'The photo was read by AI and not checked on the ground.', belirsizMetin: 'The two readings disagreed or the photo is not clear enough.',
  gearth: 'Open in Google Earth', wayback: 'Open in Esri Wayback',
  once: 'Before the fire', yaz: y => `Summer ${y}`, fotoTarih: t => `Photo: ${t}`, onceTarih: t => `Before: ${t}`,
  modOnce: 'Before / after', modDegisim: 'Change', yukleniyor: 'Loading image', yuklenmedi: 'The image did not load. Check your connection and reload the page.', kaydir: 'Before and after divider', filtre: 'Places shown on the map', yilSec: 'Choose a year', gorunum: 'View', yakin2: 'Zoom in', uzak2: 'Zoom out',
  notlar: (d) => `
  <details><summary>How was it made?</summary><ul>
  <li>Fire outlines come from EFFIS. The burned area was found from the difference between Sentinel-2 images before and after the fire (dNBR). Rule: a difference above 0.27 in the first 60 days, or above 0.10 in the first 60 days and above 0.27 by the next summer.</li>
  <li>CORINE 2018 was used to separate land that was forest or shrub before the fire.</li>
  <li>Regrowth is the part of the lost summer greenness (NDVI) that has returned, compared with similar unburned land nearby. At least half is "mostly", a quarter to half is "partly", less is "little". Land that was green before the fire and has stayed below NDVI 0.25 for three summers is "still bare".</li>
  <li>These calculations use open thresholds and no AI. AI (Claude) was used to read the photos: before and after photos of 299 places were read twice, independently, and only results that matched in both readings were counted.</li>
  <li>The markers combine random points with special places found by the "still bare" rule (İzmir 100 + 22, Marmaris 100 + 30, Manavgat 33 + 14); newly cleared places are separate. The numbers on the buttons are not rates.</li></ul></details>
  <details><summary>How reliable is it?</summary><ul>
  <li>Nothing was checked on the ground, so there is no accuracy figure.</li>
  <li>The two photo readings gave the same type at 77% of the 299 places; they agreed on new roads in 97% and on terraces in 99%. The same AI did both readings and may have made the same mistake twice.</li>
  <li>The earlier photos were not taken right before the fires: July 2016 in İzmir, 2019-2020 in Marmaris and mostly August 2020 in Manavgat. Some things marked "new" may have been built before the fire.</li>
  <li>Some roads existed before the fire but were hidden under trees; they may have been counted as new.</li>
  <li>Regrowth figures depend on the chosen limit and year. İzmir and the 2021 fires are of different ages and cannot be compared directly.</li>
  <li>Fields and orchards that look green in summer may have been missed.</li>
  <li>Three fires do not represent their whole provinces.</li></ul></details>
  <details><summary>What does the Constitution say?</summary>
  <p>Under Article 169 of the Turkish Constitution, new forest is to be grown where forests have burned, and no other kind of farming or animal husbandry is allowed there. (<a href="https://www.anayasa.gov.tr/tr/mevzuat/anayasa/">Constitutional Court, text in Turkish</a>)</p>
  <p>This map does not show the legal status, owner or permits of any place. It shows change that deserves a closer look.</p></details>
  <details><summary>Sources</summary><ul>
  <li><a href="https://forest-fire.emergency.copernicus.eu/">EFFIS</a>, fire outlines, © European Union, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Outlines were simplified</li>
  <li>Contains modified Copernicus Sentinel data (2016-2026), processed with Google Earth Engine</li>
  <li>Generated using European Union\'s Copernicus Land Monitoring Service information: <a href="https://doi.org/10.2909/960998c1-1870-4e82-8051-6485205ebbac">CORINE Land Cover 2018</a></li>
  <li>Close-up photos: Esri World Imagery Wayback, ${d}</li>
  <li>Base map: Esri Light and Dark Gray Canvas</li>
  <li><a href="https://www.aiib.org/en/projects/details/2026/_download/Turkiye/SEP_Turkish_Paydas-Katlm-Plan-PKP.pdf">Antalya-Alanya Motorway Stakeholder Engagement Plan</a>, July 2026 (in Turkish): neighbourhoods on the route and the environmental decision</li></ul></details>
  <p class="son">Made by <a href="https://umutceyran.com">Umut Ceyran</a>, December 2026.</p>`
}
};
/* 64'ü, 89'u, 5'i, 1'i, 63'ü */
function ek(x) {
  const s = { 1: 'i', 2: 'si', 3: 'ü', 4: 'ü', 5: 'i', 6: 'sı', 7: 'si', 8: 'i', 9: 'u' }, o = { 1: 'u', 2: 'si', 3: 'u', 4: 'ı', 5: 'si', 6: 'ı', 7: 'i', 8: 'i', 9: 'ı' };
  return x % 10 ? s[x % 10] : x === 100 ? 'ü' : o[x / 10] || 'ı';
}
