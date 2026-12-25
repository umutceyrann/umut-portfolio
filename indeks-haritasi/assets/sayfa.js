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
  $('#adimlar').innerHTML = T.adimlar.map(a => `<li>${a}</li>`).join('');
  $('#sinirlar').innerHTML = T.sinirlar.map(a => `<li>${a}</li>`).join('');
  $('#dogru').innerHTML = T.dogru;
  $('#ekran').alt = T.ekran;
  $('#dil').textContent = T.dil;
  $('#tema').textContent = kok.dataset.theme === 'dark' ? T.acik : T.koyu;
  goster(secili);
}
$('#kaydir').oninput = e => $('#kars').style.setProperty('--x', `${e.target.value}%`);
$('#dil').onclick = () => { dil = dil === 'tr' ? 'en' : 'tr'; yaz('site-lang', dil); ciz(); };
$('#tema').onclick = () => { kok.dataset.theme = kok.dataset.theme === 'dark' ? 'light' : 'dark'; yaz('site-theme', kok.dataset.theme); ciz(); };
ciz();
})();
