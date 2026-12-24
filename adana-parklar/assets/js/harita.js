(async () => {
'use strict';
const $ = s => document.querySelector(s);
const oku = (k, y) => { try { return localStorage.getItem(k) || y; } catch { return y; } };
const yaz = (k, d) => { try { localStorage.setItem(k, d); } catch { /* özel pencere */ } };
const getir = async ad => { const r = await fetch(`assets/data/${ad}.json`); if (!r.ok) throw Error(ad); return r.json(); };
let dil = new URLSearchParams(location.search).get('lang') || oku('site-lang', 'tr');
if (!Object.hasOwn(METIN, dil)) dil = 'tr';
const T = () => METIN[dil];
const say = n => n.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-US');
const kacis = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const koyu = () => document.documentElement.dataset.theme === 'dark';
const renk = k => getComputedStyle(document.documentElement).getPropertyValue(`--${k}`).trim();
const ILCE = ['Seyhan', 'Çukurova'], DK = 80;
const dakika = m => Math.max(1, Math.ceil(m / DK));
const sinif = h => h.m === null ? 'k' : Math.min(3, Math.floor((dakika(h.m) - 1) / 5));

let V, yolSozu;
try { if (!window.L) throw 0; yolSozu = getir('yol'); yolSozu.catch(() => {}); V = await getir('veri'); }
catch { $('h1').textContent = T().baslik; ['.arac', '#mahalle', '#ipucu'].forEach(s => { $(s).hidden = true; }); $('#durum').hidden = false; $('#durum').textContent = T().yuklenmedi; return; }
const nokta = (a, b) => [a / 1e5 + V.taban[0], b / 1e5 + V.taban[1]];

/* secim: {tur: 'nokta', i, yer} | {tur: 'mahalle', i} | {tur: 'park', i} | {tur: 'bos'} | null */
let secim = null;

/* ---------- harita ---------- */
const m = L.map('harita', { zoomControl: false, minZoom: 10, maxZoom: 18, zoomSnap: .25, attributionControl: false, maxBounds: L.latLngBounds(V.kutu).pad(1.6) });
const zum = L.control.zoom({ position: 'topright' }).addTo(m);
L.control.attribution({ prefix: false }).addAttribution('© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, Esri, HERE, Garmin').addTo(m);
const pane = (ad, z) => { const p = m.createPane(ad); p.style.zIndex = z; p.style.pointerEvents = 'none'; return L.canvas({ pane: ad, padding: .3 }); };
const kat = { alan: pane('alan', 310), sokak: pane('sokak', 320), park: pane('park', 330), sinir: pane('sinir', 340), yol: pane('yol', 350), yazi: pane('yazi', 660) };
const sec = (ad, ek) => ({ renderer: kat[ad], pane: ad, interactive: false, ...ek });
const KARO = (tur, k) => `https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_${k ? 'Dark' : 'Light'}_Gray_${tur}/MapServer/tile/{z}/{y}/{x}`;
const altlik = L.tileLayer(KARO('Base', koyu()), { maxNativeZoom: 16, maxZoom: 18 }).addTo(m);
const adlar = L.tileLayer(KARO('Reference', koyu()), { pane: 'sokak', minZoom: 15, maxNativeZoom: 16, maxZoom: 18 }).addTo(m);
const alan = V.mahalle.map(h => L.polygon(h.alan, sec('alan', { weight: 1.5, fillOpacity: 1 })).addTo(m));
const park = V.park.map(p => L.polygon(p[0], sec('park', { weight: 1, fillOpacity: 1 })).addTo(m));
const sinir = V.ilce.map(g => L.polyline(g, sec('sinir', { weight: 2.5 })).addTo(m));
const ciz = L.layerGroup().addTo(m), yazi = L.layerGroup().addTo(m);

/* Üst üste binmeyen yazılar: önce ilçe, sonra seçilen park, büyük parklar ve mahalleler */
function yazilar() {
  yazi.clearLayers();
  const z = m.getZoom(), dolu = [], b = m.getSize(), dar = innerWidth <= 760;
  const koy = (yer, sinifAd, html, en, boy, zorla, dy = 0) => {
    const p = m.latLngToContainerPoint(yer).add([0, dy]);
    if (sinifAd === 'parkad' && zorla && p.x > 0 && p.x < b.x) p.x = Math.max(en / 2 + 4, Math.min(b.x - en / 2 - 4, p.x));
    const k = [p.x - en / 2, p.y - boy / 2, p.x + en / 2, p.y + boy / 2];
    if (k[2] < 0 || k[3] < 0 || k[0] > b.x || k[1] > b.y) return;
    if (!zorla && (k[0] < 2 || k[2] > b.x - 2 || k[1] < 2 || k[3] > b.y - 2 || dolu.some(d => k[0] < d[2] && k[2] > d[0] && k[1] < d[3] && k[3] > d[1]))) return;
    dolu.push(k);
    L.marker(m.containerPointToLatLng(p), { pane: 'yazi', interactive: false, keyboard: false, icon: L.divIcon({ className: `ad ${sinifAd}`, iconSize: [0, 0], html: `<span>${html}</span>` }) }).addTo(yazi);
  };
  if (z < 14 && !dar) V.ilceYer.forEach((y, i) => koy(y, 'ilce', ILCE[i], ILCE[i].length * 19, 34, true));
  if (z < 14 && dar) ILCEDAR.forEach((y, i) => koy(y, 'ilce', ILCE[i], ILCE[i].length * 8, 20, true, i ? -20 : 18));
  if (z < 14 && !dar) koy(DISARI, 'disari', T().disari, 190, 34);
  const seciliPark = secim?.park;
  const parkAd = i => { const b = L.polygon(V.park[i][0]).getBounds(), ust = i === seciliPark, tam = V.park[i][1] || T().park, ad = ust && dar && tam.length > 24 ? T().park : tam; koy(ust ? [b.getNorth(), b.getCenter().lng] : b.getCenter(), 'parkad', kacis(ad), ad.length * 7.2 + 6, 18, ust, ust ? -16 : 0); };
  if (seciliPark >= 0) parkAd(seciliPark);
  const buyukluk = z >= 16 ? 0 : z >= 15 ? .3 : z >= 14 ? 2 : z >= 13 ? 8 : 25;
  const pl = PARKSIRA.filter(i => V.park[i][2] >= buyukluk && i !== seciliPark);
  if (z >= 15) pl.forEach(parkAd);
  MAHSIRA.forEach(i => { const h = V.mahalle[i]; if (z < 13 && h.m === null) return; const ad = kacis(h.ad); koy(h.yer, 'mah', h.m === null ? ad : `${ad}<b>${T().dk(dakika(h.m))}</b>`, Math.max(ad.length * (dar ? 6.4 : 7.4), 34) + 4, h.m === null ? 18 : 32); });
  if (z < 15) pl.forEach(parkAd);
}
const ILCEDAR = [[37.0295, 35.2259], [37.0295, 35.2282]], DISARI = [36.985, 35.385]; // telefonda ilçe sınırının iki yanı; nehrin doğusu
const PARKSIRA = V.park.map((p, i) => i).filter(i => V.park[i][1]).sort((a, b) => V.park[b][2] - V.park[a][2]);
const MAHSIRA = V.mahalle.map((h, i) => i).sort((a, b) => V.mahalle[b].ha - V.mahalle[a].ha);

function boya() {
  [[altlik, 'Base'], [adlar, 'Reference']].forEach(([k, t]) => { const u = KARO(t, koyu()); if (k._url !== u) k.setUrl(u); });
  const pr = renk('park'), z = renk('bg'), yz = renk('text');
  alan.forEach((x, i) => { const h = V.mahalle[i], on = !secim || secim.mah === undefined || secim.mah === i; x.setStyle({ color: z, fillColor: renk(`s${sinif(h)}`), fillOpacity: secim?.tur === 'nokta' ? .4 : on ? 1 : .45 }); });
  park.forEach(x => x.setStyle({ color: pr, fillColor: pr }));
  sinir.forEach(x => x.setStyle({ color: yz }));
}

/* ---------- seçim ---------- */
const uzak2 = (n, y) => ((n[0] / 1e5 + V.taban[0] - y.lat) * 111000) ** 2 + ((n[1] / 1e5 + V.taban[1] - y.lng) * 88600) ** 2;
const icinde = (halka, y) => { let ic = false; for (let i = 0, j = halka.length - 1; i < halka.length; j = i++) { const [a, b] = halka[i], [c, d] = halka[j]; if ((b > y.lng) !== (d > y.lng) && y.lat < (c - a) * (y.lng - b) / (d - b) + a) ic = !ic; } return ic; };
const sekilde = (s, y) => s.some(p => icinde(p[0], y) && !p.slice(1).some(k => icinde(k, y)));
function tikla(y) {
  const p = V.park.findIndex(x => sekilde(x[0], y));
  if (p >= 0) return git({ tur: 'park', i: p, park: p });
  // önce tıklanan mahallenin noktaları, 110 metre içinde yoksa bütün noktalar
  const mah = V.mahalle.findIndex(h => sekilde(h.alan, y));
  const ara = hangi => { let en = -1, d = 110 ** 2; V.nokta.forEach((n, i) => { if (hangi >= 0 && n[2] !== hangi) return; const k = uzak2(n, y); if (k < d) { d = k; en = i; } }); return en; };
  let en = mah >= 0 ? ara(mah) : -1;
  if (en < 0) en = ara(-1);
  if (en < 0) return git({ tur: 'bos' });
  const n = V.nokta[en];
  if (V.mahalle[n[2]].kirsal) return git({ tur: 'mahalle', i: n[2], mah: n[2] });
  git({ tur: 'nokta', i: en, mah: n[2], park: n[4] });
}
// çift tıklama yalnız yakınlaştırır; harita hareket ederken gelen tıklama sayılmaz
let bekle = 0, hareket = false;
m.on('zoomstart', () => { hareket = true; }); m.on('zoomend', () => { hareket = false; });
m.on('click', e => { clearTimeout(bekle); if (!hareket && e.originalEvent.detail < 2) bekle = setTimeout(() => tikla(e.latlng), 260); });
m.on('dblclick', () => clearTimeout(bekle));
addEventListener('keydown', () => { document.documentElement.dataset.klavye = ''; });
addEventListener('pointerdown', () => { delete document.documentElement.dataset.klavye; });
$('#harita').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'harita') { e.preventDefault(); tikla(m.getCenter()); } });
const sigdir = (b, maxZoom) => { m.invalidateSize({ animate: false }); const s = m.getSize(); m.fitBounds(b, { padding: [Math.min(70, s.x * .12), Math.min(70, s.y * .14)], maxZoom }); };
let sira = 0;
async function git(s, bak = true) {
  secim = s; const no = ++sira;
  $('#ipucu').hidden = true; $('#durum').hidden = true;
  $('#mahalle').value = s?.mah ?? '';
  altCiz(); ciz.clearLayers(); boya();
  if (!s) { odakla(); yazilar(); return; }
  if (s.tur === 'mahalle' && bak) sigdir(L.polygon(V.mahalle[s.i].alan).getBounds(), 16);
  if (s.tur === 'park') halka(s.i);
  if (s.tur === 'nokta') {
    const n = V.nokta[s.i], bas = nokta(n[0], n[1]);
    const isaret = L.circleMarker(bas, sec('yol', { radius: 9, color: renk('bg'), weight: 3, fillColor: renk('text'), fillOpacity: 1 })).addTo(ciz);
    yazilar();
    if (s.park >= 0) {
      halka(s.park);
      const kutu = L.polygon(V.park[s.park][0]).getBounds().extend(bas);
      if (bak) sigdir(kutu, 16.5);
      let ag; try { ag = await yolSozu; } catch { ag = null; yolSozu = getir('yol'); yolSozu.catch(() => {}); }
      if (no !== sira) return;
      if (!ag) { $('#durum').hidden = false; $('#durum').textContent = T().yolYok; }
      if (ag) {
        const q = [bas, nokta(n[5], n[6])];
        for (let x = n[7]; x >= 0; x = ag[x][2]) q.push(nokta(ag[x][0], ag[x][1]));
        L.polyline(q, sec('yol', { color: renk('bg'), weight: 9 })).addTo(ciz);
        L.polyline(q, sec('yol', { color: renk('text'), weight: 4, dashArray: '1 8', lineCap: 'round' })).addTo(ciz);
        isaret.bringToFront();
        if (bak) sigdir(kutu.extend(L.latLngBounds(q)), 16.5);
      }
    }
  }
  yazilar();
}
const halka = i => L.polygon(V.park[i][0], sec('yol', { fill: false, weight: 3, color: renk('text') })).addTo(ciz);
m.on('zoomend moveend', yazilar);

/* ---------- yazı ---------- */
function altCiz() {
  const t = T(), s = secim, adi = i => V.park[i][1] ? kacis(V.park[i][1]) : t.adsiz;
  if (!s) {
    $('#alt').innerHTML = `<div><h2>${t.anlat}</h2><ul class="lejant">${t.siniflar.map((x, i) => `<li><i style="background:var(--s${i})"></i>${x}</li>`).join('')}<li><i style="background:var(--park)"></i>${t.park}</li><li><i style="background:var(--sk)"></i>${t.kirsal}</li></ul></div>`;
    return;
  }
  let b, p;
  if (s.tur === 'nokta') { const d = V.nokta[s.i][3]; [b, p] = d < 0 ? [t.baglanamadi, t.baglanamadiMetin] : [t.buradan(dakika(d)), t.buradanMetin(adi(s.park), say(Math.max(10, Math.ceil(d / 10) * 10)), kacis(V.mahalle[s.mah].ad), V.mahalle[s.mah].m === null ? 0 : dakika(V.mahalle[s.mah].m))]; }
  if (s.tur === 'mahalle') { const h = V.mahalle[s.i], ad = kacis(h.ad); [b, p] = h.kirsal ? [t.kirsalBaslik(ad), t.kirsalMetin] : [t.genel(ad, dakika(h.m)), t.genelMetin]; }
  if (s.tur === 'park') [b, p] = [adi(s.i), t.parkMetin(say(Math.max(100, Math.round(V.park[s.i][2] * 100) * 100)))];
  if (s.tur === 'bos') [b, p] = [t.bosBaslik, t.bosMetin];
  $('#alt').innerHTML = `<div><h2>${b}</h2><p>${p}</p></div><button type="button" class="dolu" data-geri>${t.geri}</button>`;
}
function sabitYaz() {
  const t = T();
  document.documentElement.lang = dil; document.title = t.baslik;
  document.querySelectorAll('[data-i]').forEach(e => { e.textContent = t[e.dataset.i]; });
  $('#dil').textContent = t.dil; $('#dil').setAttribute('aria-label', t.dilEtiket);
  $('#tema').textContent = koyu() ? t.acik : t.koyu;
  const sirali = V.mahalle.map((h, i) => [h, i]).sort((a, b) => a[0].ad.localeCompare(b[0].ad, 'tr', { numeric: true }));
  $('#mahalle').setAttribute('aria-label', t.sec);
  $('#mahalle').innerHTML = `<option value="">${t.sec}</option>` + ILCE.map((ad, k) => `<optgroup label="${ad}">${sirali.filter(([h]) => h.ilce === k).map(([h, i]) => `<option value="${i}">${kacis(h.ad)}</option>`).join('')}</optgroup>`).join('');
  $('#mahalle').value = secim?.mah ?? '';
  $('#harita').setAttribute('aria-label', t.harita);
  [[zum._zoomInButton, t.yakin], [zum._zoomOutButton, t.uzak]].forEach(([b, ad]) => { b.title = ad; b.setAttribute('aria-label', ad); });
  $('#hakkinda').innerHTML = `<div class="bas"><h2 id="hakkindaBaslik">${t.hakkinda}</h2><button type="button" data-kapat>${t.kapat}</button></div>${t.metin}`;
}
const odakla = () => m.fitBounds(V.kutu, { animate: false, paddingTopLeft: innerWidth <= 760 ? [0, 44] : [10, 50], paddingBottomRight: [6, 6] });

/* ---------- düğmeler ---------- */
$('#mahalle').onchange = e => { const v = e.target.value; git(v === '' ? null : { tur: 'mahalle', i: +v, mah: +v }); };
document.addEventListener('click', e => {
  if (e.target.closest('[data-geri]')) { git(null); $('#mahalle').focus({ preventScroll: true }); }
  if (e.target.closest('[data-kapat]')) $('#hakkinda').close();
});
$('#hakkinda').addEventListener('mousedown', e => { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close(); });
$('#hakkindaAc').onclick = () => { $('#hakkinda').showModal(); $('#hakkinda').scrollTop = 0; };
$('#dil').onclick = () => { dil = dil === 'tr' ? 'en' : 'tr'; yaz('site-lang', dil); const u = new URL(location); u.searchParams.delete('lang'); history.replaceState(null, '', u); sabitYaz(); altCiz(); yazilar(); };
$('#tema').onclick = () => { document.documentElement.dataset.theme = koyu() ? 'light' : 'dark'; yaz('site-theme', document.documentElement.dataset.theme); sabitYaz(); if (secim) git(secim, false); else boya(); };
let en = innerWidth;
addEventListener('resize', () => { if (innerWidth !== en) { en = innerWidth; m.invalidateSize({ animate: false }); if (!secim) odakla(); yazilar(); } });
new ResizeObserver(() => m.invalidateSize({ animate: false })).observe($('#harita'));
sabitYaz(); altCiz(); m.invalidateSize({ animate: false }); odakla(); boya(); yazilar();
})();
