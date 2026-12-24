/* Türkçe ve İngilizce metinler */
const METIN = {
tr: {
  baslik: 'Adana\'da en yakın park kaç dakika?', ana: 'Ana sayfa', hakkinda: 'Hakkında', kapat: 'Kapat',
  dil: 'EN', dilEtiket: 'Switch to English', koyu: 'Koyu', acik: 'Açık', harita: 'Harita', sec: 'Mahalleni seç',
  ipucu: 'Evinin olduğu yere tıkla, en yakın parka giden yolu gör',
  siniflar: ['5 dakikaya kadar', '5-10 dakika', '10-15 dakika', '15 dakikadan uzun'], park: 'Park', kirsal: 'Süre verilmedi',
  anlat: 'Renkler, Seyhan ve Çukurova\'da her mahalleden en yakın parka yürüme süresini gösterir', disari: 'Yüreğir<br>hesaplanmadı', yolYok: 'Yol çizilemedi, süre doğru.', dk: n => `${n} dk`,
  buradan: dk => `Buradan en yakın park ${dk} dakika`,
  buradanMetin: (ad, me, mah, dk) => `${ad}, yaklaşık ${me} metre. ${dk ? `${mah} mahallesinin orta değeri ${dk} dakika.` : ''}`,
  genel: (ad, dk) => `${ad}: en yakın park ${dk} dakika`, genelMetin: 'Orta değer: yerleşimin yarısı parka bundan yakın, yarısı uzak. Kendi evin için haritaya tıkla.',
  kirsalBaslik: ad => `${ad} için süre veremiyoruz`, kirsalMetin: 'Bu çevredeki bazı parklar haritada eksik olabilir. Çıkan uzun süre yanıltıcı olurdu.',
  bosBaslik: 'Burada konut görünmüyor', bosMetin: 'Renkli bir yere, örneğin evinin olduğu sokağa tıkla.',
  parkMetin: ha => `Büyüklüğü yaklaşık ${ha} metrekare.`,
  adsiz: 'Adı haritada yazmayan bir park', baglanamadi: 'Buradan süre hesaplanamadı', baglanamadiMetin: 'Yakınında, haritada çizilmiş ve ulaşılabilen bir yol bulunamadı.',
  geri: 'Bütün haritaya dön', yuklenmedi: 'Harita yüklenemedi. Sayfayı yenile.', yakin: 'Yakınlaştır', uzak: 'Uzaklaştır',
  metin: `
  <h3>Yöntem</h3><ul>
  <li>Yerleşim alanlarında 100 metre arayla 8.960 nokta alındı. Her noktadan en yakın parka, sokaklar boyunca yürüme mesafesi hesaplandı.</li>
  <li>Mahallenin süresi, o mahalledeki noktaların, yerleşim alanına göre ağırlıklı ortancasıdır (orta değer): yerleşimin yarısı parka bundan yakın, yarısı uzaktır.</li>
  <li>Yürüme hızı saatte 4,8 km, yani dakikada 80 metre kabul edildi. Aynı varsayım <a href="https://doi.org/10.3390/ijgi13020055">2024 tarihli bir makalede</a> de kullanılmış.</li>
  <li>OpenStreetMap'te park veya rekreasyon alanı olarak çizilen yerler sayıldı. Oyun alanı ve bahçe, yalnız herkese açık olduğu yazıyorsa sayıldı. İlçe sınırının 1,5 km dışına kadar olan parklar da hesaba katıldı.</li>
  <li>Mahalle sınırları OpenStreetMap'ten alındı. Çukurova'nın kuzeyinde (Karslılar, Güzelyalı, Beyazevler, Kurttepe ve çevresi) sınır çizilmediği için mahalleler en yakın mahalle adına göre yaklaşık ayrıldı.</li></ul>
  <h3>Sınırlar</h3><ul>
  <li>OpenStreetMap'te kullanılabilir park girişi işareti bulunamadığı için girişler tahmin edildi. İki ilçedeki 350 yeşil alanın 241'inde yalnız parkın kenarındaki yola dayanıldı. Bunlar çıkarılırsa, parka 5 dakikaya kadar uzaklıktaki yerleşimin payı %47'den %21'e iner.</li>
  <li>OpenStreetMap'te bazı parklar eksik olabilir; eksik park, çevresini olduğundan uzak gösterir. Çukurova Belediyesi <a href="https://cukurova.bel.tr/images/faaliyet/faaliyet-raporu_1.pdf">2025 raporunda</a> 224 park bildiriyor, bu haritada ilçede 171 yeşil alan var. İki sayının tanımı aynı değil.</li>
  <li>Eksik bir park, süreyi olduğundan uzun gösterir. Bu yüzden ana kent alanının dışında süresi 15 dakikayı aşan mahallelere ve Kabasakal ile Esentepe'ye süre verilmedi. Çukurova Belediyesi'nin <a href="https://cukurova.bel.tr/parklar.html">park listesinde</a> Kabasakal ve Esentepe'de parklar var, OpenStreetMap'te bulunamadı. Seyhan için böyle bir liste karşılaştırılmadı.</li>
  <li>Kaldırım, eğim, karşıdan karşıya geçiş, güvenlik ve parkın bakımı hesaba katılmadı.</li>
  <li>Arazide doğrulama yapılmadı.</li></ul>
  <h3>Kaynaklar</h3><ul>
  <li>Altlık harita: Esri Gray Canvas</li>
  <li>Harita verisi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap katkıda bulunanları</a>, <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a>; <a href="https://download.geofabrik.de/europe/turkey.html">Geofabrik</a> özütü, 23 Aralık 2026</li></ul>
  <p class="son"><a href="https://umutceyran.com">Umut Ceyran</a>, Aralık 2026</p>`
},
en: {
  baslik: 'How far is the nearest park in Adana?', ana: 'Home', hakkinda: 'About', kapat: 'Close',
  dil: 'TR', dilEtiket: 'Türkçeye geç', koyu: 'Dark', acik: 'Light', harita: 'Map', sec: 'Pick a neighbourhood',
  ipucu: 'Click on a home to see the way to the nearest park',
  siniflar: ['Up to 5 minutes', '5-10 minutes', '10-15 minutes', 'Over 15 minutes'], park: 'Park', kirsal: 'No time given',
  anlat: 'Colours show the walking time to the nearest park for each neighbourhood of Seyhan and Çukurova', disari: 'Yüreğir<br>not calculated', yolYok: 'The way could not be drawn. The time is correct.', dk: n => `${n} min`,
  buradan: dk => `The nearest park is ${dk} ${dk === 1 ? 'minute' : 'minutes'} from here`,
  buradanMetin: (ad, me, mah, dk) => `${ad}, about ${me} metres. ${dk ? `The middle value for ${mah} is ${dk} ${dk === 1 ? 'minute' : 'minutes'}.` : ''}`,
  genel: (ad, dk) => `${ad}: the nearest park is ${dk} ${dk === 1 ? 'minute' : 'minutes'} away`, genelMetin: 'Middle value: half of the residential area is closer, half is further. Click the map for a specific home.',
  kirsalBaslik: ad => `No time for ${ad}`, kirsalMetin: 'Some parks around here may be missing from the map, so the long time found could mislead.',
  bosBaslik: 'No homes found here', bosMetin: 'Click a coloured place, such as a street with homes.',
  parkMetin: ha => `About ${ha} square metres.`,
  adsiz: 'A park with no name on the map', baglanamadi: 'No time from here', baglanamadiMetin: 'No mapped street could be reached from here.',
  geri: 'Back to the whole map', yuklenmedi: 'The map did not load. Reload the page.', yakin: 'Zoom in', uzak: 'Zoom out',
  metin: `
  <h3>Method</h3><ul>
  <li>8,960 points were taken 100 metres apart in residential areas. The walking distance along the streets was calculated from each point to its nearest park.</li>
  <li>A neighbourhood's time is the area-weighted median of its points (middle value): half of its residential area is closer to a park than this, half is further.</li>
  <li>Walking speed is taken as 4.8 km per hour, or 80 metres per minute. <a href="https://doi.org/10.3390/ijgi13020055">A 2024 paper</a> uses the same assumption.</li>
  <li>Places drawn as a park or recreation ground in OpenStreetMap were counted. Playgrounds and gardens were counted only if marked as open to everyone. Parks up to 1.5 km outside the districts were included.</li>
  <li>Neighbourhood boundaries come from OpenStreetMap. In the north of Çukurova (around Karslılar, Güzelyalı, Beyazevler and Kurttepe) none are drawn, so areas were divided approximately, by the nearest neighbourhood name.</li></ul>
  <h3>Limits</h3><ul>
  <li>OpenStreetMap has no usable park entrance marks here, so entrances were estimated. For 241 of the 350 green spaces in the two districts, only a street along the edge was available. Without them, the share of residential area within 5 minutes of a park falls from 47% to 21%.</li>
  <li>Some parks may be missing from OpenStreetMap, which makes their surroundings look further away than they are. Çukurova Municipality reports 224 parks in its <a href="https://cukurova.bel.tr/images/faaliyet/faaliyet-raporu_1.pdf">2025 report</a>; this map has 171 green spaces in the district. The two counts use different definitions.</li>
  <li>A missing park makes the time look longer than it is. So no time is given for neighbourhoods outside the main urban area whose time exceeds 15 minutes, nor for Kabasakal and Esentepe. Çukurova Municipality's <a href="https://cukurova.bel.tr/parklar.html">park list</a> has parks in those two that were not found in OpenStreetMap. No such list was compared for Seyhan.</li>
  <li>Pavements, slopes, road crossings, safety and park upkeep were not considered.</li>
  <li>Nothing was checked on the ground.</li></ul>
  <h3>Sources</h3><ul>
  <li>Basemap: Esri Gray Canvas</li>
  <li>Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a>; <a href="https://download.geofabrik.de/europe/turkey.html">Geofabrik</a> extract, 23 December 2026</li></ul>
  <p class="son"><a href="https://umutceyran.com">Umut Ceyran</a>, December 2026</p>`
}
};
