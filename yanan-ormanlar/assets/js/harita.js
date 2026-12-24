(async () => {
'use strict';
const $ = s => document.querySelector(s);
const WAYBACK = n => `https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/${n}/{z}/{y}/{x}`;
const CANVAS = (koyu, tur) => `https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_${koyu ? 'Dark' : 'Light'}_Gray_${tur}/MapServer/tile/{z}/{y}/{x}`;
const COPERNICUS = 'Copernicus Sentinel-2', ESRI = 'Esri, Vantor, Earthstar Geographics, and the GIS User Community';
const SOLDA = new Set(['K044', 'K140']);   // etiketi noktanın soluna yazılan yer; komşusuyla çakışmasın diye
const oku = (k, y) => { try { return localStorage.getItem(k) || y; } catch { return y; } };
const yaz = (k, d) => { try { localStorage.setItem(k, d); } catch { /* özel pencere */ } };

let dil = new URLSearchParams(location.search).get('lang') || oku('site-lang', 'tr');
if (!Object.hasOwn(METIN, dil)) dil = 'tr';
const T = () => METIN[dil];
const say = n => Math.round(n).toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-US');
const yuz = n => dil === 'tr' ? `%${say(n)}` : `${say(n)}%`;
const iyelik = n => { const s = { 1: 'i', 2: 'si', 3: 'ü', 4: 'ü', 5: 'i', 6: 'sı', 7: 'si', 8: 'i', 9: 'u' }, o = { 1: 'u', 2: 'si', 3: 'u', 4: 'ı', 5: 'si', 6: 'ı', 7: 'i', 8: 'i', 9: 'ı' }; return `'${n % 10 ? s[n % 10] : o[n / 10] || 'ü'}`; };
const hek = n => n.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-US', { maximumFractionDigits: 1 });
const ay = t => new Date(t + 'T00:00:00').toLocaleDateString(dil === 'tr' ? 'tr-TR' : 'en-GB', { month: 'long', year: 'numeric' });
const koyu = () => document.documentElement.dataset.theme === 'dark';

let V;
try { if (!window.L) throw 0; V = await (await fetch('assets/data/veri.json')).json(); } catch { $('h1').textContent = T().baslik; $('.arac').hidden = true; $('#durum').hidden = false; $('#durum').textContent = T().yuklenmedi; return; }
const durum = { yangin: null, yer: null, yeserme: false, bol: .5 };

/* ---------- harita ---------- */
const m = L.map('harita', { zoomControl: false, minZoom: 8, maxZoom: 18, zoomSnap: .25, attributionControl: false });
const zum = L.control.zoom({ position: 'topright' }).addTo(m);
L.control.attribution({ prefix: false }).addTo(m);
const altlik = ['Base', 'Reference'].map(tur => ({ tur, k: L.tileLayer('', { maxNativeZoom: 16, maxZoom: 18, opacity: tur === 'Base' ? .55 : .6, attribution: tur === 'Base' ? 'Esri, HERE, Garmin, © OpenStreetMap contributors' : '' }) }));
// setUrl tek başına kesirli yakınlaştırmada yanlış karo istiyor; katman silinip yeniden eklenir
const altlikKur = () => altlik.forEach(({ tur, k }) => { k.remove(); k.setUrl(CANVAS(koyu(), tur), true); k.addTo(m); });
['sekil', 'sol', 'sag', 'cizgi'].forEach((p, i) => { m.createPane(p).style.zIndex = 250 + i; });
const katmanlar = L.layerGroup().addTo(m), yerK = L.layerGroup().addTo(m);

function kirp() {
  const bas = m.containerPointToLayerPoint([0, 0]), b = m.getSize(), son = bas.add(b), x = bas.x + b.x * (durum.yeserme ? 1 : durum.bol);
  m.getPane('sol').style.clip = `rect(${bas.y}px ${x}px ${son.y}px ${bas.x}px)`;
  m.getPane('sag').style.clip = `rect(${bas.y}px ${son.x}px ${son.y}px ${x}px)`;
  $('#ayirac').style.left = durum.bol * 100 + '%';
  $('#ayirac').setAttribute('aria-valuenow', Math.round(durum.bol * 100));
}
m.on('move zoomend viewreset resize', kirp);

let sira = 0;
function bildir(k) { $('#durum').hidden = !k; $('#durum').textContent = k ? T()[k] : ''; }
function ciz() {
  const no = ++sira, f = durum.yangin, y = V.yanginlar[f], p = V.yerler[durum.yer], t = T();
  let bekleyen = 0, hata = false;
  katmanlar.clearLayers(); bildir(null);
  const resim = (ad, b, pane) => {
    bekleyen++;
    const bitti = h => { if (no !== sira) return; bekleyen--; hata = hata || h; bildir(hata ? 'yuklenmedi' : bekleyen ? 'yukleniyor' : null); };
    L.imageOverlay(`assets/img/${ad}.webp`, b, { pane, attribution: COPERNICUS, alt: '' }).once('load', () => bitti(false)).once('error', () => bitti(true)).addTo(katmanlar);
  };
  let adlar = [t.once, t.yaz(2026)];
  if (p?.bounds) {
    resim('serit_2025', p.bounds, 'sol'); resim('serit_2026', p.bounds, 'sag');
    adlar = [t.yaz(2025), t.yaz(2026)];
  } else if (p) {
    const eksik = new Set();
    [[y.fotoOnce, 'sol'], [V.fotoSon, 'sag']].forEach(([n, pane]) => {
      let gelen = 0;
      L.tileLayer(WAYBACK(n), { pane, maxNativeZoom: 17, maxZoom: 18, attribution: ESRI }).on('tileload', () => { gelen++; }).on('load', () => { if (no !== sira) return; eksik[gelen ? 'delete' : 'add'](pane); bildir(eksik.size ? 'yuklenmedi' : null); }).addTo(katmanlar);
    });
    adlar = [ay(p.once), ay(p.sonra)];
  } else {
    L.geoJSON({ type: 'Feature', geometry: y.sinir }, { pane: 'sekil', interactive: false, style: { stroke: false, fillColor: koyu() ? '#4a4a50' : '#d0d0d0', fillOpacity: 1 } }).addTo(katmanlar);
    if (durum.yeserme) resim(`${f}_yeserme`, y.bounds, 'sol');
    else { resim(`${f}_once`, y.bounds, 'sol'); resim(`${f}_2026`, y.bounds, 'sag'); }
  }
  if (p) [['#000', 5, .45], ['#fff', 2, 1]].forEach(([color, weight, opacity]) => L.geoJSON({ type: 'Feature', geometry: p.sekil }, { pane: 'cizgi', interactive: false, style: { color, weight, opacity } }).addTo(katmanlar));
  $('#ayirac').hidden = durum.yeserme;
  [$('#adSol').textContent, $('#adSag').textContent] = adlar;
  if (bekleyen) bildir('yukleniyor');
  yerCiz(); kirp();
}

function yerCiz() {
  yerK.clearLayers();
  if (durum.yer || durum.yeserme) return;
  Object.entries(V.yerler).filter(([, p]) => p.y === durum.yangin).forEach(([id, p]) => {
    const gir = () => { addEventListener('hashchange', () => $('#alt [data-git]')?.focus({ preventScroll: true }), { once: true }); git(p.y, id); }, ad = T().yerEtiket(hek(p.ha));
    const mk = L.marker([p.lat, p.lon], { icon: L.divIcon({ className: 'yer', iconSize: [0, 0], html: `<span class="${SOLDA.has(id) ? 'solda' : 'sagda'}"><b>${ad.replace(/( \S+)$/, '<i>$1</i>')}</b></span>` }) }).on('click', gir)
      .on('keydown', e => { if (['Enter', ' '].includes(e.originalEvent.key)) { e.originalEvent.preventDefault(); gir(); } }).addTo(yerK);
    mk.getElement().setAttribute('aria-label', ad);
  });
}

// Ayırıcının ilk yeri: ortaya en yakın, hiçbir etiketin üstüne gelmeyen yer
function bosYer() {
  const k = $('#harita').getBoundingClientRect(), dolu = [...document.querySelectorAll('.yer span')].map(e => e.getBoundingClientRect()), pay = innerWidth <= 760 ? 8 : 14;
  for (let d = 0; d <= .3; d += .01) for (const v of [.5 - d, .5 + d]) {
    const x = k.left + v * k.width;
    if (dolu.every(r => x < r.left - pay || x > r.right + pay)) return v;
  }
  return .5;
}

/* ---------- ayırıcı ---------- */
const kol = $('#ayirac');
let elle = false;   // kullanıcı ayırıcıyı oynattıysa yeri değiştirilmez
const bol = v => { durum.bol = Math.min(.98, Math.max(.02, v)); kirp(); };
kol.addEventListener('pointerdown', e => { kol.setPointerCapture(e.pointerId); e.preventDefault(); kol.focus({ preventScroll: true }); });
kol.addEventListener('pointermove', e => { if (!kol.hasPointerCapture(e.pointerId)) return; elle = true; const r = $('#harita').getBoundingClientRect(); bol((e.clientX - r.left) / r.width); });
kol.addEventListener('keydown', e => { if (e.altKey || e.ctrlKey || e.metaKey) return; const d = { ArrowLeft: -.03, ArrowRight: .03, Home: -1, End: 1 }[e.key]; if (d) { e.preventDefault(); elle = true; bol(durum.bol + d); } });

/* ---------- yazı ---------- */
function altCiz() {
  const t = T(), f = durum.yangin, y = V.yanginlar[f], erken = f !== 'izmir';
  if (durum.yer) {
    const p = V.yerler[durum.yer], baslik = p.bounds ? t.acilanBaslik(hek(p.ha)) : t.yerBaslik(hek(p.ha));
    $('#alt').innerHTML = `<div><h2>${baslik}</h2><p>${p.bounds ? t.acilanMetin : t.yerMetin}</p></div><div class="sec"><button type="button" data-git="${f}">${t.geri}</button></div>`;
    return;
  }
  const geri = Math.round(y.geri), dugme = (v, ad) => `<button type="button" data-git="${f}${v ? '/yeserme' : ''}" aria-pressed="${durum.yeserme === v}">${ad}</button>`;
  $('#alt').innerHTML = (durum.yeserme
    ? `<div><ul class="lejant">${y.siniflar.map((s, i) => `<li><i style="background:var(--${['iyi', 'orta', 'az'][i]})"></i>${t.siniflar[i]} ${yuz(s)}</li>`).join('')}</ul><p>${t.yesilNot(erken)} ${t.gri}</p></div>`
    : `<div><h2>${t.bulgu(yuz(geri) + (dil === 'tr' ? iyelik(geri) : ''))}</h2><p>${t.alan(say(y.ha), t.tarih[f])} ${t.yesilNot(erken)}</p></div>`)
    + `<div class="sec" role="group" aria-label="${t.gorunum}">${dugme(false, t.modOnce)}${dugme(true, t.modYeserme)}</div>`;
}
function sabitYaz() {
  const t = T();
  document.documentElement.lang = dil; document.title = t.baslik;
  document.querySelectorAll('[data-i]').forEach(e => { e.textContent = t[e.dataset.i]; });
  $('#dil').textContent = t.dil; $('#dil').setAttribute('aria-label', t.dilEtiket);
  $('#tema').textContent = koyu() ? t.acik : t.koyu;
  $('#yanginlar').setAttribute('aria-label', t.yanginlar);
  $('#yanginlar').innerHTML = Object.keys(V.yanginlar).map(k => `<button type="button" data-git="${k}" aria-current="${k === durum.yangin}">${t.adlar[k]}</button>`).join('');
  kol.setAttribute('aria-label', t.kaydir); $('#harita').setAttribute('aria-label', t.gorunum);
  [[zum._zoomInButton, t.yakin], [zum._zoomOutButton, t.uzak]].forEach(([b, ad]) => { b.title = ad; b.setAttribute('aria-label', ad); });
  $('#hakkinda').innerHTML = `<div class="bas"><h2 id="hakkindaBaslik">${t.hakkinda}</h2><button type="button" data-kapat>${t.kapat}</button></div>${t.metin}`;
}

/* ---------- gezinme ---------- */
function odakla() {
  const p = V.yerler[durum.yer], dar = innerWidth <= 760;
  if (p) {
    m.setView([p.lat, p.lon], (dar ? 16 : 17) - (p.bounds ? 1.5 : 0), { animate: false });
    m.panBy([-(dar ? .14 : .15) * m.getSize().x, 0], { animate: false });   // değişen yer ayırıcının sağında, tam görünsün
  }
  else m.fitBounds(V.yanginlar[durum.yangin].bounds, { animate: false, paddingTopLeft: dar ? [12, 24] : [32, 32], paddingBottomRight: dar ? [36, 24] : [32, 32] });
}
function uygula() {
  const [y, p] = location.hash.slice(1).split('/');
  const f = Object.hasOwn(V.yanginlar, y) ? y : 'izmir', yer = V.yerler[p]?.y === f ? p : null;
  const ayniKare = f === durum.yangin && !yer && !durum.yer;
  Object.assign(durum, { yangin: f, yer, yeserme: p === 'yeserme' });
  sabitYaz(); altCiz(); m.invalidateSize({ animate: false });
  if (!ayniKare) odakla();
  ciz();
  if (!ayniKare) elle = false;
  ayirKoy();
}
function ayirKoy() { if (!elle && !durum.yeserme) bol(durum.yer ? (innerWidth <= 760 ? .36 : .3) : bosYer()); }
const git = (y, p) => { location.hash = p ? `${y}/${p}` : y; };
addEventListener('hashchange', uygula);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-git]');
  if (b) {
    const hedef = b.dataset.git, alt = !!b.closest('#alt');
    if (location.hash.slice(1) === hedef) return;
    addEventListener('hashchange', () => ($(`${alt ? '#alt' : '#yanginlar'} [data-git="${hedef}"]`))?.focus({ preventScroll: true }), { once: true });
    location.hash = hedef;
  }
  if (e.target.closest('[data-kapat]')) $('#hakkinda').close();
});
$('#hakkinda').addEventListener('mousedown', e => { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close(); });
$('#hakkindaAc').onclick = () => { $('#hakkinda').showModal(); $('#hakkinda').scrollTop = 0; };
$('#dil').onclick = () => { dil = dil === 'tr' ? 'en' : 'tr'; yaz('site-lang', dil); const u = new URL(location); u.searchParams.delete('lang'); history.replaceState(null, '', u); sabitYaz(); altCiz(); ciz(); ayirKoy(); };
$('#tema').onclick = () => { document.documentElement.dataset.theme = koyu() ? 'light' : 'dark'; yaz('site-theme', document.documentElement.dataset.theme); altlikKur(); sabitYaz(); ciz(); };
let en = innerWidth;
addEventListener('resize', () => { if (innerWidth !== en) { en = innerWidth; m.invalidateSize({ animate: false }); odakla(); ayirKoy(); } });
new ResizeObserver(() => m.invalidateSize({ animate: false })).observe($('#harita'));
altlikKur(); uygula();
})();
