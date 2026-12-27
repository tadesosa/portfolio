import { BIZ, NEEDS } from './data.js';
import { createScreen, W, H } from './screen.js';

const WHATSAPP = '5492617118500'; // solo números, con código de país
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

const screen = createScreen();
screen.still(calm);
const st = { biz: 'barber', need: 'book', name: '', other: '', lang: 'es' };
const TITLE = { es: document.title, en: 'Tadeo Sosa: apps, websites and systems for your business' };

/* ── Frase, color y mensaje ── */
const phrase = () => st.biz === 'other' && st.other ? (st.lang === 'es' ? `un negocio de ${st.other}` : `a ${st.other} business`) : BIZ[st.biz][st.lang].phrase;
function message() {
  const n = st.name ? (st.lang === 'es' ? ` que se llama ${st.name}` : ` called ${st.name}`) : '';
  return st.lang === 'es'
    ? `Hola Tadeo, tengo ${phrase()}${n} y quiero ${NEEDS[st.need].es}. ¿Cómo lo harías?`
    : `Hi Tadeo, I run ${phrase()}${n} and I want ${NEEDS[st.need].en}. How would you build it?`;
}
const waLink = m => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
let edited = false;

function sync(assemble) {
  const b = BIZ[st.biz], root = document.documentElement;
  root.style.setProperty('--biz', b.bg); root.style.setProperty('--biz-ink', b.ink);
  $('meta[name=theme-color]').content = b.bg;
  $('#biz-text').textContent = phrase();
  $('#need-text').textContent = NEEDS[st.need][st.lang];
  $('#other-field').hidden = st.biz !== 'other';
  $$('[data-wa]').forEach(a => { a.href = waLink(message()); });
  if (!edited) $('#msg').value = message();
  screen.set({ biz: st.biz, need: st.need, lang: st.lang, name: st.name }, assemble);
  const gl = $('canvas.gl');
  if (gl) gl.setAttribute('aria-label', st.lang === 'es' ? `App de ejemplo para ${phrase()}: ${NEEDS[st.need].es}` : `Sample app for ${phrase()}: ${NEEDS[st.need].en}`);
}

function fill() {
  $('#biz').innerHTML = Object.entries(BIZ).map(([k, b]) => `<option value="${k}">${b[st.lang].opt}</option>`).join('');
  $('#need').innerHTML = Object.entries(NEEDS).map(([k, n]) => `<option value="${k}">${n[st.lang][0].toUpperCase() + n[st.lang].slice(1)}</option>`).join('');
  $('#biz').value = st.biz; $('#need').value = st.need;
}

/* ── Idioma: el español está en el HTML, el inglés en data-en ── */
const ATTR = [['enLabel', 'aria-label'], ['enPh', 'placeholder'], ['enAlt', 'alt']];
$$('[data-en]').forEach(e => { e.dataset.es = e.textContent; });
ATTR.forEach(([d, a]) => $$('*').forEach(e => { if (d in e.dataset) e.dataset['es' + d.slice(2)] = e.getAttribute(a); }));
function setLang(l) {
  st.lang = l; document.documentElement.lang = l; document.title = TITLE[l];
  $$('[data-en]').forEach(e => { e.textContent = e.dataset[l]; });
  ATTR.forEach(([d, a]) => $$('*').forEach(e => { if (d in e.dataset) e.setAttribute(a, e.dataset[l + d.slice(2)]); }));
  const b = $('#lang'); b.textContent = l === 'es' ? 'English' : 'Español'; b.lang = l === 'es' ? 'en' : 'es';
  b.setAttribute('aria-label', l === 'es' ? 'Switch to English' : 'Cambiar a español');
  fill(); sync(false);
}
$('#lang').onclick = () => { const l = st.lang === 'es' ? 'en' : 'es'; store.set('lang', l); setLang(l); };

$('#biz').onchange = e => { st.biz = e.target.value; sync(true); if (st.biz === 'other') $('#other').focus(); };
$('#need').onchange = e => { st.need = e.target.value; sync(true); };
$('#name').oninput = e => { st.name = e.target.value.trim(); sync(false); };
$('#other').oninput = e => { st.other = e.target.value.trim().toLowerCase(); sync(false); };
$('#msg').oninput = () => { edited = true; };
$('#chat').onsubmit = e => { e.preventDefault(); open(waLink($('#msg').value.trim() || message()), '_blank', 'noopener'); };

const asked = new URLSearchParams(location.search).get('lang') || store.get('lang') || (navigator.language || 'es').slice(0, 2);
setLang(asked === 'es' ? 'es' : asked === 'en' ? 'en' : 'es');

/* ── Celular: plano primero, 3D apenas carga ── */
const host = $('#stage'), flat = document.createElement('div');
flat.className = 'flat'; flat.append(screen.canvas); host.append(flat);
const paintFlat = () => { if (flat.isConnected && screen.draw()) requestAnimationFrame(paintFlat); };
screen.on('change', paintFlat);
screen.canvas.onclick = e => { const r = screen.canvas.getBoundingClientRect(); screen.tap((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); };
paintFlat();
const fonts = Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 20px "Mona Sans"`))).catch(() => {});
Promise.all([import('./scene.js'), Promise.race([fonts, new Promise(r => setTimeout(r, 2500))])]).then(([m]) => {
  m.createScene(host, screen, { calm }); flat.remove(); sync(false);
}).catch(err => { console.warn('Sin 3D, queda el celular plano:', err); paintFlat(); });
fonts.then(() => screen.set({}, false));

/* Si nadie toca nada, la muestra hace una reserva sola, una única vez */
if (!calm) {
  const demo = setTimeout(() => screen.tap(W / 2, 757), 4200);
  ['pointerdown', 'keydown', 'change', 'wheel'].forEach(ev => addEventListener(ev, () => clearTimeout(demo), { once: true, passive: true }));
}

/* ── Reel: solo se reproduce a la vista ── */
const vid = $('.panel-media video');
if (vid && !calm) new IntersectionObserver(([e]) => { e.isIntersecting ? vid.play().catch(() => {}) : vid.pause(); }, { threshold: .4 }).observe(vid);
