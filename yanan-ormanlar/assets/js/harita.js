(async () => {
'use strict';
const $ = s => document.querySelector(s);
const SIMGE = { teras: 'bi-list', yol: 'bi-signpost-fill', yapi: 'bi-house-fill', acilan: 'bi-cone-striped', bitki: 'bi-tree-fill', ciplak: 'bi-triangle-fill', belirsiz: 'bi-question-lg' };
const RENK = ['#0072b2', '#8ec5e8', '#f0b64d', '#b5302a'];
const ONE = { izmir: ['K140', 'K252', 'K205'], marmaris: ['K044', 'K187'], manavgat: ['Y08', 'Y15', 'K179'] };
const WAYBACK = n => `https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/${n}/{z}/{y}/{x}`;
const COPERNICUS = 'Copernicus Sentinel-2', ESRI = 'Esri, Vantor, Earthstar Geographics, and the GIS User Community';
const oku = (k, y) => { try { return localStorage.getItem(k) || y; } catch { return y; } };
const yaz = (k, d) => { try { localStorage.setItem(k, d); } catch { /* özel pencere */ } };

let dil = new URLSearchParams(location.search).get('lang') || oku('site-lang', 'tr');
if (!Object.hasOwn(METIN, dil)) dil = 'tr';
const T = () => METIN[dil];
const say = (n, b = 0) => n.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-US', { minimumFractionDigits: b, maximumFractionDigits: b });
const yuz = n => dil === 'tr' ? `%${say(n)}` : `${say(n)}%`;
const gun = t => new Date(t + 'T00:00:00').toLocaleDateString(dil === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

let V;
try {
  V = await (await fetch('assets/data/veri.json')).json();
} catch { $('#durum').hidden = false; $('#durum').textContent = T().yuklenmedi; return; }
const yerler = new Map();
V.noktalar.forEach(([id, y, lat, lon, tur, tarih, yol, teras, yapi, onceTarih]) => yerler.set(id, { id, y, lat, lon, tur, tarih, onceTarih, cevre: [yol, teras, yapi] }));
V.serit.yerler.forEach(([id, y, lat, lon, ha]) => yerler.set(id, { id, y, lat, lon, ha, tur: 'acilan' }));

const durum = { yangin: null, yer: null, mod: 'once', yil: 2026, bol: .5, goster: new Set(['teras', 'yol', 'yapi', 'acilan']) };

/* ---------- harita ---------- */
const m = L.map('harita', { zoomControl: false, maxZoom: 18, minZoom: 6, zoomSnap: .25, attributionControl: false });
L.control.zoom({ position: 'topleft' }).addTo(m);
const kaynakca = L.control.attribution({ prefix: false }).addTo(m);
const CANVAS = (k, tur) => `https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_${k ? 'Dark' : 'Light'}_Gray_${tur}/MapServer/tile/{z}/{y}/{x}`;
const altlik = L.tileLayer('', { attribution: 'Esri, HERE, Garmin, © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, and the GIS user community', maxNativeZoom: 16, maxZoom: 18 });
const adlar = L.tileLayer('', { maxNativeZoom: 16, maxZoom: 18 });
['sol', 'sag', 'tek'].forEach((p, i) => { m.createPane(p).style.zIndex = 250 + i; });
const solK = L.layerGroup().addTo(m), sagK = L.layerGroup().addTo(m), tekK = L.layerGroup().addTo(m);
const isaretK = L.layerGroup().addTo(m), kapakK = L.layerGroup().addTo(m), sinirK = L.layerGroup().addTo(m);
const temaKoyu = () => document.documentElement.dataset.theme === 'dark';
// setUrl tek başına kesirli yakınlaştırmada yanlış karo istiyor; katman silinip yeniden eklenir
const altlikKur = () => [[altlik, 'Base'], [adlar, 'Reference']].forEach(([k, tur]) => { k.remove(); k.setUrl(CANVAS(temaKoyu(), tur), true); k.addTo(m); });
altlikKur();

const tumu = L.latLngBounds(Object.values(V.yanginlar).flatMap(y => y.bounds));

function kirp() {
  const bas = m.containerPointToLayerPoint([0, 0]), b = m.getSize(), x = bas.x + b.x * durum.bol, son = bas.add(b);
  m.getPane('sol').style.clip = `rect(${bas.y}px ${x}px ${son.y}px ${bas.x}px)`;
  m.getPane('sag').style.clip = `rect(${bas.y}px ${son.x}px ${son.y}px ${x}px)`;
  const a = $('#ayirac');
  a.style.left = durum.bol * 100 + '%';
  a.setAttribute('aria-valuenow', Math.round(durum.bol * 100));
}
m.on('move zoomend viewreset resize', kirp);
m.on('zoomend', () => m.getContainer().classList.toggle('uzak', m.getZoom() < 12.5));

let bekleyen = 0, sira = 0, hatali = false;
function katman(k, grup) {
  const no = sira;
  if (k instanceof L.ImageOverlay) {
    bekleyen++;
    const bitti = hata => { if (no !== sira) return; bekleyen--; hatali = hatali || hata; bildir(hatali ? 'yuklenmedi' : bekleyen > 0 ? 'yukleniyor' : null); };
    k.once('load', () => bitti(false)).once('error', () => bitti(true));
  }
  k.addTo(grup);
}
function bildir(k) { const d = $('#durum'); d.hidden = !k; d.textContent = k ? T()[k] : ''; }
const resim = (ad, b, pane, at = COPERNICUS) => L.imageOverlay(`assets/img/${ad}.webp`, b, { pane, attribution: at, alt: '', className: 'uydu' });

function ciz() {
  sira++; bekleyen = 0; hatali = false; bildir(null);
  [solK, sagK, tekK, sinirK, kapakK].forEach(g => g.clearLayers());
  const t = T(), y = durum.yangin && V.yanginlar[durum.yangin], yer = durum.yer && yerler.get(durum.yer);
  let sol = null, sag = null;
  if (!y) {
    Object.entries(V.yanginlar).forEach(([k, f]) => {
      L.geoJSON({ type: 'Feature', geometry: f.sinir }, { style: { color: '#b5302a', weight: 1.5, fillOpacity: .35 }, interactive: false }).addTo(sinirK);
      L.marker(L.latLngBounds(f.bounds).getCenter(), { icon: L.divIcon({ className: 'kapak', html: `<span>${t.adlar[k]}</span>`, iconSize: [0, 0] }), title: t.adlar[k], alt: t.adlar[k] })
        .on('click', () => git(k)).on('keydown', tus(() => git(k))).addTo(kapakK);
    });
  } else if (yer && yer.tur !== 'acilan') {
    const on = { pane: 'sol', maxNativeZoom: 17, maxZoom: 18, attribution: ESRI };
    solK.addLayer(L.tileLayer(WAYBACK(y.fotoOnce[1]), on));
    sagK.addLayer(L.tileLayer(WAYBACK(V.fotoSon[1]), { ...on, pane: 'sag' }));
    sol = t.onceTarih(new Date(yer.onceTarih + 'T00:00:00').toLocaleDateString(dil === 'tr' ? 'tr-TR' : 'en-GB', { month: 'long', year: 'numeric' }));
    sag = t.fotoTarih(gun(yer.tarih));
  } else if (yer) {
    const serit = durum.yangin === 'manavgat', ad = serit ? 'serit' : durum.yangin, b = serit ? V.serit.bounds : y.bounds;
    if (serit) { katman(resim('manavgat_2025', y.bounds, 'sol'), solK); katman(resim('manavgat_2026', y.bounds, 'sag'), sagK); }   // şeridin dışı
    katman(resim(`${ad}_2025`, b, 'sol'), solK); katman(resim(`${ad}_2026`, b, 'sag'), sagK);
    sol = t.yaz(2025); sag = t.yaz(2026);
  } else if (durum.mod === 'once') {
    katman(resim(`${durum.yangin}_once`, y.bounds, 'sol'), solK);
    katman(resim(`${durum.yangin}_${durum.yil}`, y.bounds, 'sag'), sagK);
    sol = t.once; sag = t.yaz(durum.yil);
  } else {
    katman(resim(`${durum.yangin}_degisim`, y.bounds, 'tek'), tekK);
  }
  if (y) L.geoJSON({ type: 'Feature', geometry: y.sinir }, { style: { color: durum.mod === 'degisim' && !yer && !temaKoyu() ? '#0d0d0d' : '#fff', weight: 1.5, fill: false }, interactive: false }).addTo(sinirK);
  $('#ayirac').hidden = !sol;
  [['#etSol', sol], ['#etSag', sag]].forEach(([s, x]) => { $(s).hidden = !x; $(s).textContent = x || ''; });
  if (bekleyen) bildir('yukleniyor');
  isaretCiz(); denetimCiz(); kirp();
}

const tus = f => e => { const k = e.originalEvent.key; if (k === 'Enter' || k === ' ') { e.originalEvent.preventDefault(); f(); } };
function isaretCiz() {
  isaretK.clearLayers();
  if (!durum.yangin) return;
  yerler.forEach(p => {
    if (p.y !== durum.yangin || !(durum.goster.has(p.tur) || p.id === durum.yer)) return;
    const s = p.id === durum.yer;
    // Seçili yerin işareti fotoğrafı örtmesin diye yalnızca bir halka
    if (s) { L.circleMarker([p.lat, p.lon], { radius: 26, color: '#6dbb00', weight: 3, fill: false, interactive: false }).addTo(isaretK); return; }
    const ad = T().yerler[p.id] || T().tur[p.tur];
    const mk = L.marker([p.lat, p.lon], { icon: L.divIcon({ className: 'isaret', html: `<span class="pul"><i class="bi ${SIMGE[p.tur]}" aria-hidden="true"></i></span>`, iconSize: [26, 26] }) })
      .bindTooltip(ad, { direction: 'top', offset: [0, -12] }).on('click', () => git(p.y, p.id)).on('keydown', tus(() => git(p.y, p.id))).addTo(isaretK);
    mk.getElement().setAttribute('aria-label', ad);
  });
}

function denetimCiz() {
  const k = $('#denetim'), t = T(), y = V.yanginlar[durum.yangin];
  k.hidden = !y || !!durum.yer;
  if (k.hidden) return;
  const dugme = (v, e, p, a = '') => `<button type="button" data-${v} aria-pressed="${p}"${a}>${e}</button>`;
  const turler = Object.keys(SIMGE).map(x => [x, [...yerler.values()].filter(p => p.y === durum.yangin && p.tur === x).length]).filter(x => x[1]);
  k.innerHTML = `<div class="grup" role="group" aria-label="${t.gorunum}">${dugme('mod="once"', t.modOnce, durum.mod === 'once')}${dugme('mod="degisim"', t.modDegisim, durum.mod === 'degisim')}</div>`
    + (durum.mod === 'once' ? `<div class="grup" role="group" aria-label="${t.yilSec}">${y.yillar.map(a => dugme(`yil="${a}"`, a, a === durum.yil)).join('')}</div>` : `<div class="grup lejant">${t.siniflar.map((s, i) => `<span><i class="kare" style="background:${RENK[i]}"></i>${s}</span>`).join('')}</div>`)
    + `<div class="grup" role="group" aria-label="${t.filtre}">${turler.map(([x, n]) => dugme(`tur="${x}"`, `<i class="bi ${SIMGE[x]}" aria-hidden="true"></i>${t.cip[x]} ${n}`, durum.goster.has(x))).join('')}</div>`;
  const yil = k.querySelector('[data-yil][aria-pressed="true"]');
  if (yil) yil.parentElement.scrollLeft = yil.offsetLeft - 60;
}
$('#denetim').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const { mod, yil, tur } = b.dataset, kay = [...document.querySelectorAll('.grup')].map(g => g.scrollLeft);
  if (tur) { durum.goster.has(tur) ? durum.goster.delete(tur) : durum.goster.add(tur); isaretCiz(); denetimCiz(); }
  if (mod) { durum.mod = mod; ciz(); }
  if (yil) { durum.yil = +yil; ciz(); grafikSec(); }
  const yeni = [...document.querySelectorAll('.grup')];
  if (yeni.length === kay.length) yeni.forEach((g, i) => { g.scrollLeft = kay[i]; });
  const [ad, deger] = tur ? ['tur', tur] : mod ? ['mod', mod] : ['yil', yil];
  document.querySelector(`.denetim [data-${ad}="${deger}"]`)?.focus({ preventScroll: true });
});
L.DomEvent.disableClickPropagation($('#denetim'));

/* ---------- ayırıcı ---------- */
const ay = $('#ayirac');
const bol = v => { durum.bol = Math.min(.98, Math.max(.02, v)); kirp(); };
ay.addEventListener('pointerdown', e => { ay.setPointerCapture(e.pointerId); e.preventDefault(); ay.focus({ preventScroll: true }); });
ay.addEventListener('pointermove', e => { if (!ay.hasPointerCapture(e.pointerId)) return; const r = $('#harita').getBoundingClientRect(); bol((e.clientX - r.left) / r.width); });
ay.addEventListener('keydown', e => {
  const d = { ArrowLeft: -.03, ArrowRight: .03, Home: -1, End: 1 }[e.key];
  if (d) { e.preventDefault(); bol(durum.bol + d); }
});

/* ---------- yazı ---------- */
const okSimge = '<span class="ok"><i class="bi bi-arrow-right" aria-hidden="true"></i></span>';
function girisHtml() {
  const t = T();
  return `<div class="giris"><h1>${t.baslik}</h1><p>${t.giris}</p></div><ul class="liste">${Object.entries(V.yanginlar).map(([k, y]) =>
    `<li><button type="button" class="yangin" data-git="${k}"><h2>${t.adlar[k]}${okSimge}</h2><p>${say(y.effis_ha)} ${t.yanan}. ${t.kisa[k]}</p></button></li>`).join('')}</ul>`;
}
function yanginHtml(k) {
  const t = T(), y = V.yanginlar[k], o = y.okuma;
  return `<div class="ayrinti"><button type="button" class="geri" data-git=""><i class="bi bi-arrow-left" aria-hidden="true"></i>${t.geriDon}</button>
  <h1>${t.adlar[k]}</h1><p class="kunye">${t.yer[k]}<br>${t.tarih[k]}<br>${say(y.effis_ha)} ${t.yanan}</p>
  <p class="ozet">${t.ozet[k]}</p>
  <h2>${t.oneCikan}</h2>${ONE[k].map(id => `<button type="button" class="yer" data-yer="${id}"><span class="pul"><i class="bi ${SIMGE[yerler.get(id).tur]}" aria-hidden="true"></i></span><span>${t.yerler[id]}</span></button>`).join('')}
  <h2>${t.yesillik}</h2>
  <div class="serit" aria-hidden="true">${y.siniflar.map((s, i) => `<span style="flex:${s};background:${RENK[i]}"></span>`).join('')}</div>
  <ul class="anahtar">${y.siniflar.map((s, i) => `<li><span class="kare" style="background:${RENK[i]}"></span>${t.siniflar[i]}<span>${yuz(s)}</span></li>`).join('')}</ul>
  ${k === 'izmir' ? '' : `<p class="uyari">${t.erken}</p>`}<p class="not">${t.yesilNot}</p>
  <h2>${t.grafik}</h2><div class="grafik" id="grafik"></div><p class="not">${t.grafikNot}${k === 'izmir' ? '' : t.bos2021}</p>
  <details><summary>${t.tablo}</summary><table><thead><tr><th scope="col">${t.yil}</th><th scope="col">${t.yananAd}</th><th scope="col">${t.yanmayanAd}</th></tr></thead><tbody>${y.seri.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b == null ? '-' : say(b, 2)}</td><td>${c == null ? '-' : say(c, 2)}</td></tr>`).join('')}</tbody></table></details>
  <h2>${t.gorulen}</h2>${o.n === 100 ? `<dl class="okuma">${['yol', 'teras', 'yapi'].map(b => `<div><dt>${t.yakin[b]}</dt><dd>${t.de(o[b][0], o.n)}<small>${t.aralik(o[b][1], o[b][2])}</small></dd></div>`).join('')}</dl><p class="not">${t.okumaNot} ${t.yorum}</p>` : `<p>${t.okumaYok}</p>`}
  <p class="not">${t.kural(say(y.yanan_ha), say(y.orman_ha))}</p></div>`;
}
function yerHtml(p) {
  const t = T(), c = t.cev.filter((_, i) => p.cevre?.[i]);
  const son = V.fotoSon[1], ad = t.yerler[p.id] || t.tur[p.tur];
  const govde = p.tur === 'acilan' ? `<p class="ozet">${t.acilanMetin(say(p.ha, 1))}</p>${t.yerNot[p.id] ? `<p class="ozet">${t.yerNot[p.id]}</p>` : ''}` : `<dl class="okuma ozet"><div><dt>${t.noktada}</dt><dd>${t.tur[p.tur]}</dd></div><div><dt>${t.cevrede}</dt><dd>${c.join(', ') || t.hicbiri}</dd></div></dl>
    ${p.tur === 'belirsiz' && !t.yerNot[p.id] ? `<p class="not">${t.belirsizMetin}</p>` : ''}${t.yerNot[p.id] ? `<p class="ozet">${t.yerNot[p.id]}</p>` : ''}<p class="not">${t.yorum}</p>`;
  return `<div class="ayrinti"><button type="button" class="geri" data-git="${p.y}"><i class="bi bi-arrow-left" aria-hidden="true"></i>${t.yanginaDon}</button>
  <h1>${ad}</h1><p class="kunye">${t.adlar[p.y]}<br>${p.lat.toFixed(5)}, ${p.lon.toFixed(5)}</p>${govde}
  <p class="baglar"><a href="https://earth.google.com/web/@${p.lat},${p.lon},300a,900d,35y,0h,0t,0r" target="_blank" rel="noopener">${t.gearth}</a>
  <a href="https://livingatlas.arcgis.com/wayback/#mapCenter=${p.lon},${p.lat},17&active=${son}" target="_blank" rel="noopener">${t.wayback}</a></p></div>`;
}

/* ---------- grafik ---------- */
function grafikCiz() {
  const k = $('#grafik'); if (!k) return;
  const t = T(), f = durum.yangin, s = V.yanginlar[f].seri, G = 390, H = 210, sl = 32, sg = 8, us = 22, al = 24;
  const x = a => sl + (a - 2016) / 10 * (G - sl - sg), y = v => us + (.8 - v) / .7 * (H - us - al);
  const yol = i => { let d = '', kalem = false; s.forEach(r => { if (r[i] == null) { kalem = false; return; } d += `${kalem ? 'L' : 'M'}${x(r[0]).toFixed(1)} ${y(r[i]).toFixed(1)}`; kalem = true; }); return d; };
  const yt = f === 'izmir' ? 2019.63 : 2021.58, ort = (x(2016) + x(2018.6)) / 2;
  k.innerHTML = `<svg viewBox="0 0 ${G} ${H}" role="img" aria-label="${t.grafik}: ${t.yananAd} ${s.map(r => r[1] == null ? '' : `${r[0]} ${say(r[1], 2)}`).filter(Boolean).join(', ')}">
  ${[.2, .4, .6, .8].map(v => `<line x1="${sl}" x2="${G - sg}" y1="${y(v)}" y2="${y(v)}" stroke="var(--border)"/><text x="${sl - 6}" y="${y(v) + 4}" text-anchor="end">${say(v, 1)}</text>`).join('')}
  ${[2016, 2018, 2020, 2022, 2024, 2026].map(a => `<text x="${x(a)}" y="${H - 6}" text-anchor="${a === 2026 ? 'end' : 'middle'}">${a}</text>`).join('')}
  <line x1="${x(yt)}" x2="${x(yt)}" y1="${us - 6}" y2="${H - al}" stroke="var(--text-3)" stroke-dasharray="4 4"/><text x="${x(yt)}" y="${us - 10}" text-anchor="middle">${t.yanginEt}</text>
  <path d="${yol(2)}" fill="none" stroke="var(--yanmayan)" stroke-width="2" stroke-dasharray="7 4"/><path d="${yol(1)}" fill="none" stroke="var(--yanan)" stroke-width="2"/>
  <text class="ad" x="${G - sg}" y="${y(s[10][2]) - 10}" text-anchor="end">${t.yanmayanAd}</text><text class="ad" x="${G - sg}" y="${y(Math.min(...s.slice(7).map(r => r[1]))) + 20}" text-anchor="end">${t.yananAd}</text>
  <g id="gsec"></g>${s.map(r => `<rect data-a="${r[0]}" x="${x(r[0]) - (G - sl - sg) / 20}" y="0" width="${(G - sl - sg) / 10}" height="${H}" fill="transparent" style="cursor:${V.yanginlar[f].yillar.includes(r[0]) ? 'pointer' : 'default'}"/>`).join('')}</svg><div class="balon" hidden></div>`;
  const b = k.querySelector('.balon');
  k.onpointerover = e => {
    const r = s.find(q => q[0] === +e.target.dataset?.a);
    if (!r || r[1] == null) { b.hidden = true; return; }
    b.innerHTML = `${r[0]}<br>${t.yananAd}: ${say(r[1], 2)}<br>${t.yanmayanAd}: ${say(r[2], 2)}`; b.hidden = false;
    const o = k.clientWidth / G, yari = b.offsetWidth / 2;
    b.style.left = Math.min(k.clientWidth - yari, Math.max(yari, x(r[0]) * o)) + 'px'; b.style.top = (y(r[2]) - 8) * o + 'px';
  };
  k.onpointerleave = () => { b.hidden = true; };
  k.onclick = e => { const a = +e.target.dataset?.a; if (V.yanginlar[f].yillar.includes(a)) { durum.yil = a; durum.mod = 'once'; ciz(); grafikSec(); } };
  grafikSec.x = x; grafikSec.y = y; grafikSec();
}
function grafikSec() {
  const g = $('#gsec'); if (!g) return;
  const r = V.yanginlar[durum.yangin].seri.find(q => q[0] === durum.yil);
  g.innerHTML = `<circle cx="${grafikSec.x(r[0])}" cy="${grafikSec.y(r[1])}" r="5" fill="var(--yanan)" stroke="var(--bg)" stroke-width="2"/>`;
}

/* ---------- gezinme ---------- */
function yazCiz() {
  const p = durum.yer && yerler.get(durum.yer);
  $('#icerik').innerHTML = p ? yerHtml(p) : durum.yangin ? yanginHtml(durum.yangin) : girisHtml();
  grafikCiz();
}
function sabitYaz() {
  const t = T();
  document.documentElement.lang = dil; document.title = t.sayfaAdi;
  document.querySelectorAll('[data-i]').forEach(e => { e.textContent = t[e.dataset.i]; });
  $('#dil').textContent = t.dilAd; $('#dil').setAttribute('aria-label', t.dilEtiket);
  $('#tema').setAttribute('aria-label', t.temaEtiket); $('#tema i').className = `bi ${temaKoyu() ? 'bi-sun' : 'bi-moon'}`;
  ay.setAttribute('aria-label', t.kaydir);
  [['in', t.yakin2], ['out', t.uzak2]].forEach(([k, ad]) => { const b = $(`.leaflet-control-zoom-${k}`); b.title = ad; b.setAttribute('aria-label', ad); });
  const acik = [...document.querySelectorAll('#notlar details')].map(d => d.open);
  $('#notlar').innerHTML = t.notlar(gun(V.fotoSon[0]));
  document.querySelectorAll('#notlar details').forEach((d, i) => { d.open = !!acik[i]; });
}
function odakla() {
  const p = durum.yer && yerler.get(durum.yer), dar = innerWidth <= 860;
  if (p) m.setView([p.lat, p.lon], p.tur === 'acilan' ? 14.5 : 17, { animate: false });
  else m.fitBounds(durum.yangin ? V.yanginlar[durum.yangin].bounds : tumu, { animate: false, ...(durum.yangin ? { paddingTopLeft: [10, 10], paddingBottomRight: [10, dar ? 112 : 110] } : { padding: dar ? [64, 30] : [70, 60] }) });
}
function uygula(canli) {
  const [y, p] = location.hash.slice(1).split('/');
  const f = Object.hasOwn(V.yanginlar, y) ? y : null;
  if (f !== durum.yangin) { durum.yil = 2026; durum.mod = 'once'; }
  durum.yangin = f; durum.yer = f && yerler.get(p)?.y === f ? p : null;
  durum.bol = durum.yer ? .3 : .5;   // yakın bakışta değişen yer ortada kalsın
  odakla(); ciz(); yazCiz();
  if (canli) {
    const ust = innerWidth <= 860 ? $('#haritaBolum').offsetTop : 0;
    if (scrollY > ust) scrollTo(0, ust);
    $('#icerik').focus({ preventScroll: true });
  }
}
const git = (y, p) => { location.hash = y ? (p ? `${y}/${p}` : y) : ''; };
addEventListener('hashchange', () => uygula(true));
$('#icerik').addEventListener('click', e => {
  const b = e.target.closest('[data-git], [data-yer]'); if (!b) return;
  b.dataset.yer ? git(durum.yangin, b.dataset.yer) : git(b.dataset.git);
});
$('#dil').onclick = () => { dil = dil === 'tr' ? 'en' : 'tr'; yaz('site-lang', dil); const u = new URL(location); u.searchParams.set('lang', dil); history.replaceState(null, '', u); sabitYaz(); ciz(); yazCiz(); };
$('#tema').onclick = () => { document.documentElement.dataset.theme = temaKoyu() ? 'light' : 'dark'; yaz('site-theme', document.documentElement.dataset.theme); altlikKur(); sabitYaz(); ciz(); };
$('.atla').addEventListener('click', e => { e.preventDefault(); $('#icerik').focus(); $('#icerik').scrollIntoView(); });
sabitYaz(); uygula(false);
})();
