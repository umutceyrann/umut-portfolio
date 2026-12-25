(() => {
'use strict';
const $ = s => document.querySelector(s);
const oku = (k, y) => { try { return localStorage.getItem(k) || y; } catch { return y; } };
const yaz = (k, d) => { try { localStorage.setItem(k, d); } catch { /* özel pencere */ } };
let dil = new URLSearchParams(location.search).get('lang') || oku('site-lang', 'tr');
if (!Object.hasOwn(METIN, dil)) dil = 'tr';
let secili = 0;
const kok = document.documentElement;

function goster(i) {
  secili = i;
  const o = ORNEK[i], t = METIN[dil].ornek[i];
  $('#harita').src = `assets/${o}_harita.webp`; $('#harita').alt = t.alt;
  $('#uydu').src = `assets/${o}_uydu.webp`; $('#uydu').alt = METIN[dil].uyduUc;
  $('#aciklama').textContent = t.not;
  document.querySelectorAll('#cumleler button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
}
async function kopyala(c) {
  const T = METIN[dil];
  let oldu = true;
  try { await navigator.clipboard.writeText(c); } catch {
    // Pano izni vermeyen tarayıcılar için eski yol
    const k = Object.assign(document.createElement('textarea'), { value: c, readOnly: true });
    k.style.cssText = 'position:fixed;opacity:0';
    const odak = document.activeElement;
    document.body.append(k); k.select();
    oldu = document.execCommand('copy');
    k.remove(); odak?.focus({ preventScroll: true });
  }
  $('#durum').textContent = oldu ? `${T.kopyalandi}: ${c}` : T.kopyalanmadi;
}
function ciz() {
  const T = METIN[dil];
  kok.lang = dil;
  document.title = T.sekme;
  document.querySelectorAll('[data-i]').forEach(e => { e.innerHTML = T[e.dataset.i]; });
  $('#cumleler').setAttribute('aria-label', T.cumleler);
  $('#cumleler').replaceChildren(...T.ornek.map((o, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = o.cumle; b.onclick = () => goster(i); return b;
  }));
  $('#kaydir').setAttribute('aria-label', T.kaydir);
  $('#boyut').textContent = `(ZIP, ${BOYUT} KB)`;
  $('#adimlar').innerHTML = T.adimlar.map((a, i) => `<li><div><h3>${a[0]}</h3><p>${a[1]}</p></div><img src="assets/${ADIM[i][0]}.webp" width="${ADIM[i][1]}" height="${ADIM[i][2]}" loading="lazy" alt="${a[2]}"></li>`).join('');
  $('#ornekler').replaceChildren(...T.yazilar.map(([ad, cumleler]) => {
    const d = document.createElement('div'), h = document.createElement('h3');
    h.textContent = ad;
    d.append(h, ...cumleler.map(c => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = () => kopyala(c); return b;
    }));
    return d;
  }));
  $('#durum').textContent = '';
  $('#renkler').innerHTML = T.renkler.map((r, i) => `<div><h3>${r[0]}</h3><span class="serit" style="background:linear-gradient(90deg,${RENK[i]})"></span><p class="uclar"><span>${r[1]}</span><span>${r[2]}</span></p><p>${r[3]}</p></div>`).join('');
  $('#sorunlar').innerHTML = T.sorunlar.map(s => `<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join('');
  $('#sinirlar').innerHTML = T.sinirlar.map(a => `<li>${a}</li>`).join('');
  $('#dogru').innerHTML = T.dogru;
  $('#dil').textContent = T.dil;
  $('#tema').textContent = kok.dataset.theme === 'dark' ? T.acik : T.koyu;
  goster(secili);
}
$('#kaydir').oninput = e => $('#kars').style.setProperty('--x', `${e.target.value}%`);
$('#dil').onclick = () => { dil = dil === 'tr' ? 'en' : 'tr'; yaz('site-lang', dil); ciz(); };
$('#tema').onclick = () => { kok.dataset.theme = kok.dataset.theme === 'dark' ? 'light' : 'dark'; yaz('site-theme', kok.dataset.theme); ciz(); };
ciz();
// Adımlar sonradan yazıldığı için eklentiden gelen #kilavuz bağlantısını yeniden uygula.
if (location.hash === '#kilavuz') document.fonts.ready.then(() => $('#kilavuz').scrollIntoView());
})();
