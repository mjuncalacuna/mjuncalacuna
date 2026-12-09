/* Carta «Noche»: pinta portada, secciones, ficha, filtro e índice. LOCAL.layout: noche (por defecto) | pantalla | estante. */
{
const TM = LOCAL.tema, R = document.documentElement.style, LAY = LOCAL.layout || 'noche';
['bg', 'bg2', 'ink', 'mut', 'acc', 'warn', 'head', 'body', 'hw'].forEach(k => R.setProperty('--' + k, TM[k]));
document.querySelector('meta[name=theme-color]')?.setAttribute('content', TM.bg);
document.body.classList.add('v-' + LAY); if (TM.mayus) document.body.classList.add('mayus');
document.body.insertAdjacentHTML('beforeend', `<header class="cov" id="cov"></header><main id="main"></main><footer id="foot"></footer>
  <button class="bar" id="bar" type="button"></button><div class="scrim" id="scrim" hidden></div><section class="sheet" id="sheet" hidden role="dialog" aria-modal="true"></section>`);
const X = () => `<button class="x" data-cerrar aria-label="${t('cerrar')}"><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg></button>`;
const FIL = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18l-7 8.5V19l-4 2v-7.5z"/></svg>';
const CHEV = '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
const nom = d => `${esc(tr(d.n))}${d.u ? `<span class="u">${esc(tr(d.u))}</span>` : ''}`;
const als = d => d.al && d.al.length ? `<div class="als">${d.al.map(a => `<span title="${esc(alNom(a))}">${ico(AL[a][0])}</span>`).join('')}</div>` : '';
const warn = d => { const w = aviso(d); return w ? `<span class="warn">${esc(w)}</span>` : ''; };
const off = d => sel.size && !apto(d) ? ' off' : '';
const precio = d => tamanos(d) ? `<span class="p"><small>${t('desdeT')}</small>${eur(desde(d))}</span>` : `<span class="p">${eur(d.p)}</span>`;
const tams = d => tamanos(d) ? `<div class="tams">${d.p.map(([l, v]) => `<span>${esc(tr(l))}<b>${eur(v)}</b></span>`).join('')}</div>` : '';
const cap = (d, corto) => `<div class="cap"><div class="t"><span class="n H">${nom(d)}</span>${corto || !tamanos(d) ? precio(d) : ''}</div>${corto ? '' : tams(d)}${d.d ? `<p class="d">${esc(tr(d.d))}</p>` : ''}${warn(d)}${corto ? '' : als(d)}</div>`;
const grande = d => `<button class="full rv${off(d)}" data-plato="${d.id}"><img src="${foto(d)}" alt="" loading="lazy">${cap(d)}</button>`;
const pareja = (a, b) => `<div class="pair rv">${[a, b].map(d => `<button class="${off(d).trim()}" data-plato="${d.id}"><img src="${foto(d, true)}" alt="" loading="lazy">${cap(d, true)}</button>`).join('')}</div>`;
const fila = d => `<button class="row${off(d)}" data-plato="${d.id}"><div class="t"><span class="n H">${nom(d)}</span>${tamanos(d) ? '' : precio(d)}</div>${tams(d)}${d.d ? `<p class="d">${esc(tr(d.d))}</p>` : ''}${warn(d)}${als(d)}</button>`;
const pantalla = (d, i, n) => `<button class="fs${off(d)}" data-plato="${d.id}"><img src="${foto(d)}" alt="" loading="lazy"><span class="num">${i} / ${n}</span>${cap(d)}</button>`;
const tarjeta = d => `<button class="card${off(d)}" data-plato="${d.id}"><img src="${foto(d)}" alt="" loading="lazy"><div class="cap"><span class="n H">${nom(d)}</span>${precio(d)}${warn(d)}</div></button>`;
function cuerpo(s, ps) {
  if (LAY === 'estante') {
    const con = ps.filter(d => d.img), sin = ps.filter(d => !d.img);
    return (con.length ? `<div class="rail" data-rail>${con.map(tarjeta).join('')}</div>${con.length > 1 ? `<div class="dots">${con.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}` : '') + sin.map(fila).join('');
  }
  if (LAY === 'pantalla') {
    const n = ps.filter(d => d.img).length; let i = 0;
    return ps.map(d => d.img ? pantalla(d, ++i, n) : fila(d)).join('');
  }
  let out = '', ultimaGrande = false;
  for (let i = 0; i < ps.length; i++) {
    const d = ps[i], sig = ps[i + 1];
    if (d.img && sig?.img && ultimaGrande) { out += pareja(d, sig); i++; ultimaGrande = false; }
    else if (d.img) { out += grande(d); ultimaGrande = true; }
    else { out += fila(d); ultimaGrande = false; }
  }
  return out;
}
const seccion = s => {
  const ps = platos(s), nota = LOCAL.notas?.[s.id];
  return `<section class="sec" id="s-${s.id}"><button class="sh" data-indice><h2 class="H">${esc(tr(s.name))}</h2><span>${ps.length} ${t('platos')}</span>${CHEV}</button>
    ${nota ? `<p class="nsec">${esc(tr(nota))}</p>` : ''}${cuerpo(s, ps)}</section>`;
};
window.pinta = function () {
  document.documentElement.lang = lang;
  R.setProperty('--indfs', TM.indfs || (MENU.length > 4 ? '25px' : '30px')); if (TM.shfs) R.setProperty('--shfs', TM.shfs);
  $('#cov').classList.toggle('sin', !HERO_IMG);
  $('#cov').innerHTML = `${HERO_IMG ? `<img src="${LOCAL.dir}${HERO_IMG}" alt="">` : ''}
    <div class="tp"><span class="mk">${LOCAL.marca}</span>${LANGS.length > 1 ? `<span class="lg">${LANGS.map(l => `<button data-lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join('')}</span>` : ''}</div>
    <div class="bt"><p class="lema">${esc(tr(LOCAL.lema))}</p><p class="dirc">${esc(tr(LOCAL.calle))}${LOCAL.maps ? ` · <a href="${LOCAL.maps}" target="_blank" rel="noopener">${t('como')}</a>` : ''}</p>
      <ol class="ind">${MENU.map(s => `<li><a href="#s-${s.id}"><span class="H">${esc(tr(s.name))}</span><span>${s.ids.length} ${t('platos')}${CHEV}</span></a></li>`).join('')}</ol></div>`;
  $('#main').innerHTML = MENU.map(seccion).join('');
  $('#foot').innerHTML = `${LOCAL.pie}<p>${esc(tr(LOCAL.direccion))}</p>
    <div class="acts">${LOCAL.maps ? `<a href="${LOCAL.maps}" target="_blank" rel="noopener">${t('como')}</a>` : ''}${LOCAL.tel ? `<a href="${LOCAL.telHref}">${t('llamar')}</a>` : ''}${LOCAL.ig ? `<a href="https://www.instagram.com/${LOCAL.ig}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div>
    ${LOCAL.tel ? `<p>${LOCAL.tel}</p>` : LOCAL.correo ? `<p>${LOCAL.correo}</p>` : ''}<p class="nota">${esc(t('nota'))}</p>`;
  $('#bar').innerHTML = `${FIL}${t('alergenos')}${sel.size ? `<b>${sel.size}</b>` : ''}`;
  aparece(); carriles();
};
let io;
function aparece() {
  io?.disconnect();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.rv:not(.vis)').forEach(el => io.observe(el));
}
function carriles() {
  document.querySelectorAll('[data-rail]').forEach(r => r.addEventListener('scroll', () => {
    const cs = [...r.children], i = Math.round(r.scrollLeft / (cs[0].offsetWidth + 10));
    r.nextElementSibling?.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k === Math.min(i, cs.length - 1)));
  }, { passive: true }));
}
window.abrePlato = id => {
  const d = Object.assign({ id }, D[id]);
  abreHoja(`${X()}${d.img ? `<div class="fh"><img src="${foto(d)}" alt=""></div>` : '<div style="height:44px"></div>'}<div class="fb"><div class="n H">${nom(d)}</div>
    ${tamanos(d) ? tams(d) : `<span class="p">${eur(d.p)}</span>`}${d.d ? `<p class="d">${esc(tr(d.d))}</p>` : ''}${warn(d)}
    ${d.al == null ? `<p class="nt">${t('sinDecl')}</p>` : d.al.length ? `<ul>${d.al.map(a => `<li>${ico(AL[a][0])}${esc(alNom(a))}</li>`).join('')}</ul>` : `<p class="nt">${t('sinAl')}</p>`}
    <p class="nt">${esc(t('nota'))}</p></div>`);
};
window.pintaFiltro = () => {
  const g = $('#sheet .gr'); if (!g) return;
  g.innerHTML = Object.keys(AL).map(k => `<button data-al="${k}" aria-pressed="${sel.has(k)}">${ico(AL[k][0])}${esc(alNom(k))}</button>`).join('');
  $('#sheet .cnt').textContent = t('quedan')(todos().filter(apto).length, todos().length);
};
window.abreFiltro = () => {
  abreHoja(`${X()}<div class="fil"><h3 class="H">${t('filtroT')}</h3><p>${t('filtroP')}</p><p class="cnt"></p><div class="gr"></div>
    <div class="acts2"><button class="q" data-quitar>${t('quitar')}</button><button class="pri" data-cerrar>${t('ver')}</button></div></div>`);
  pintaFiltro();
};
function abreIndice() {
  abreHoja(`${X()}<div class="idx"><h3 class="H">${t('secciones')}</h3>${MENU.map((s, k) => {
    const f = platos(s).find(d => d.img);
    return `<a href="#s-${s.id}" data-cerrar>${f ? `<img src="${foto(f, true)}" alt="">` : `<i class="H">${String(k + 1).padStart(2, '0')}</i>`}<span class="H">${esc(tr(s.name))}</span><span>${s.ids.length} ${t('platos')}</span></a>`;
  }).join('')}</div>`);
}
document.addEventListener('click', e => {
  if (e.target.closest('#bar')) abreFiltro();
  if (e.target.closest('[data-indice]')) abreIndice();
  const a = e.target.closest('.idx a'); if (a) { e.preventDefault(); cierraHoja(); setTimeout(() => document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' }), 280); }
});
pinta(); estadoInicial();
if (location.hash === '#indice') abreIndice();
}
