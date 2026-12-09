/* Núcleo común de los tres prototipos: idioma, alérgenos, precios y hoja inferior. */
const BASE = '../../../../web/padal-da-santina/';
const LOCAL = {
  nombre: 'Padal da Santiña',
  dir: 'Avenida Santa María, 20 · 36002 Pontevedra', dirCorta: 'Avenida Santa María, 20',
  tel: '986 86 09 39', telHref: 'tel:+34986860939', ig: 'padaldasantina', correo: 'padaldasantina@gmail.com',
  maps: 'https://www.google.com/maps/search/?api=1&query=Padal%20da%20Santi%C3%B1a%2C%20Avenida%20Santa%20Mar%C3%ADa%2020%2C%20Pontevedra',
  lema: L('Producto gallego a la brasa y al vapor, con guiños a Asia y a México.',
          'Produto galego á brasa e ao vapor, con chiscadelas a Asia e a México.',
          'Galician produce from the grill and the steamer, with nods to Asia and Mexico.'),
  destacados: ['pulpo', 'taco', 'costilla', 'croquetas', 'panbao', 'chipirones', 'noodles'],
  portadaCat: { compartir: 'taco', principales: 'pulpo' }
};
const UI = {
  es: { market: 'Según mercado', alergenos: 'Alérgenos', filtroT: '¿Hay algo que no podáis tomar?',
    filtroP: 'Marcadlo y os señalamos los platos que lo llevan.', ver: 'Ver la carta', quitar: 'Quitar filtros',
    lleva: 'Lleva', sinDecl: 'Alérgenos sin declarar: preguntadnos', sinAl: 'Sin alérgenos declarados',
    cerrar: 'Cerrar', platos: 'platos', destacados: 'Destacados', como: 'Cómo llegar', llamar: 'Llamar',
    nota: 'Precios con IVA incluido. Si tenéis alguna alergia o intolerancia, avisadnos antes de pedir.',
    hola: '¿Qué os apetece?', carta: 'Carta', local: 'El local', aptos: (a, b) => `${a} de ${b} sin lo que habéis marcado`,
    quedan: (a, b) => `Os quedan ${a} de ${b} platos`, foto: 'Ver foto', alergia: 'Tengo alguna alergia',
    contiene: 'Contiene', idioma: 'Idioma', mas: 'Más', sin: 'Sin', marisco: 'marisco', frutos: 'frutos secos' },
  gl: { market: 'Segundo mercado', alergenos: 'Alérxenos', filtroT: 'Hai algo que non poidades tomar?',
    filtroP: 'Marcádeo e sinalámosvos os pratos que o levan.', ver: 'Ver a carta', quitar: 'Quitar filtros',
    lleva: 'Leva', sinDecl: 'Alérxenos sen declarar: preguntádenos', sinAl: 'Sen alérxenos declarados',
    cerrar: 'Pechar', platos: 'pratos', destacados: 'Destacados', como: 'Como chegar', llamar: 'Chamar',
    nota: 'Prezos con IVE incluído. Se tedes algunha alerxia ou intolerancia, avisádenos antes de pedir.',
    hola: 'Que vos apetece?', carta: 'Carta', local: 'O local', aptos: (a, b) => `${a} de ${b} sen o que marcastes`,
    quedan: (a, b) => `Quédanvos ${a} de ${b} pratos`, foto: 'Ver foto', alergia: 'Teño algunha alerxia',
    contiene: 'Contén', idioma: 'Idioma', mas: 'Máis', sin: 'Sen', marisco: 'marisco', frutos: 'froitos secos' },
  en: { market: 'Market price', alergenos: 'Allergens', filtroT: 'Anything you can’t have?',
    filtroP: 'Tick it and we’ll mark the dishes that contain it.', ver: 'See the menu', quitar: 'Clear filters',
    lleva: 'Contains', sinDecl: 'Allergens not declared: please ask', sinAl: 'No allergens declared',
    cerrar: 'Close', platos: 'dishes', destacados: 'Highlights', como: 'Directions', llamar: 'Call',
    nota: 'Prices include VAT. If you have an allergy or intolerance, please tell us before ordering.',
    hola: 'What are you in the mood for?', carta: 'Menu', local: 'About', aptos: (a, b) => `${a} of ${b} without your picks`,
    quedan: (a, b) => `${a} of ${b} dishes left`, foto: 'See photo', alergia: 'I have an allergy',
    contiene: 'Contains', idioma: 'Language', mas: 'More', sin: 'No', marisco: 'shellfish', frutos: 'nuts' }
};
const AL = {
  gluten: ['i-gluten', 'Gluten', 'Glute', 'Gluten'], crustaceos: ['i-crustaceos', 'Crustáceos', 'Crustáceos', 'Crustaceans'],
  huevo: ['i-huevo', 'Huevo', 'Ovo', 'Egg'], pescado: ['i-pescado', 'Pescado', 'Peixe', 'Fish'],
  cacahuetes: ['i-cacahuetes', 'Cacahuetes', 'Cacahuetes', 'Peanuts'], soja: ['i-soja', 'Soja', 'Soia', 'Soy'],
  lacteos: ['i-lacteos', 'Lácteos', 'Lácteos', 'Milk'], frutos: ['i-frutos', 'Frutos de cáscara', 'Froitos de casca', 'Tree nuts'],
  apio: ['i-apio', 'Apio', 'Apio', 'Celery'], mostaza: ['i-mostaza', 'Mostaza', 'Mostaza', 'Mustard'],
  sesamo: ['i-sesamo', 'Sésamo', 'Sésamo', 'Sesame'], sulfitos: ['i-sulfitos', 'Sulfitos', 'Sulfitos', 'Sulphites'],
  altramuces: ['i-altramuces', 'Altramuces', 'Chícharos bravos', 'Lupin'], moluscos: ['i-moluscos', 'Moluscos', 'Moluscos', 'Molluscs']
};
const LANGS = ['es', 'gl', 'en'];
let lang = 'es';
try { lang = LANGS.includes(localStorage.getItem('proto-lang')) ? localStorage.getItem('proto-lang') : 'es'; } catch (e) {}
const sel = new Set();
const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = k => UI[lang][k] ?? UI.es[k];
const tr = o => (o ? (o[lang] || o.es) : '');
const alNom = a => AL[a][LANGS.indexOf(lang) + 1];
const ico = (id, c = '') => `<svg class="ico ${c}" aria-hidden="true"><use href="#${id}"/></svg>`;
const eur = p => p == null ? t('market')
  : p.toLocaleString(lang === 'en' ? 'en-GB' : 'es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const foto = (d, peq) => d.img ? BASE + d.img.replace('.webp', peq ? '-m.webp' : '.webp') : '';
const choca = d => (d.al ? d.al.filter(a => sel.has(a)) : []);
const dudoso = d => sel.size > 0 && d.al == null;
const apto = d => !choca(d).length && !dudoso(d);
const lista = xs => {
  const n = xs.map(alNom);
  if (n.length < 2) return n.join('');
  return n.slice(0, -1).join(', ') + (lang === 'en' ? ' and ' : lang === 'gl' ? ' e ' : ' y ') + n.at(-1);
};
const aviso = d => {
  const c = choca(d);
  if (c.length) return `${t('lleva')} ${lista(c).toLowerCase()}`;
  return dudoso(d) ? t('sinDecl') : '';
};
const platos = sec => sec.ids.map(id => Object.assign({ id }, D[id]));
const todos = () => MENU.flatMap(platos);
function setLang(l) { lang = l; try { localStorage.setItem('proto-lang', l); } catch (e) {} document.documentElement.lang = l; pinta(); }

/* hoja inferior compartida */
function abreHoja(html, cls = '') {
  const h = $('#sheet'), s = $('#scrim');
  h.className = 'sheet ' + cls; h.innerHTML = html; h.scrollTop = 0;
  s.hidden = false; h.hidden = false;
  requestAnimationFrame(() => { s.classList.add('on'); h.classList.add('on'); });
  document.body.style.overflow = 'hidden';
  h.querySelector('[data-cerrar]')?.focus({ preventScroll: true });
}
function cierraHoja() {
  const h = $('#sheet'), s = $('#scrim');
  h.classList.remove('on'); s.classList.remove('on'); document.body.style.overflow = '';
  setTimeout(() => { h.hidden = true; s.hidden = true; }, 260);
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cierraHoja(); });
document.addEventListener('click', e => {
  if (e.target.closest('[data-cerrar]') || e.target.id === 'scrim') cierraHoja();
  const a = e.target.closest('[data-al]');
  if (a) { const k = a.dataset.al; sel.has(k) ? sel.delete(k) : sel.add(k); pinta(); if (typeof pintaFiltro === 'function') pintaFiltro(); }
  if (e.target.closest('[data-quitar]')) { sel.clear(); pinta(); if (typeof pintaFiltro === 'function') pintaFiltro(); }
  const p = e.target.closest('[data-plato]'); if (p) abrePlato(p.dataset.plato);
  const l = e.target.closest('[data-lang]'); if (l) setLang(l.dataset.lang);
});
/* para las capturas: #plato-pulpo abre la ficha, #filtro-gluten-lacteos marca alérgenos */
function estadoInicial() {
  const h = location.hash.slice(1);
  if (h.startsWith('filtro-')) { h.slice(7).split('-').forEach(k => AL[k] && sel.add(k)); pinta(); }
  if (h.startsWith('plato-') && D[h.slice(6)]) abrePlato(h.slice(6));
  if (h === 'alergenos' && typeof abreFiltro === 'function') abreFiltro();
}
