// Graba un vídeo antes/después a partir de escena.html.
//   node herramientas/video/grabar.js                  → web/video/demo.mp4 y demo.jpg (1280×720), con la carta de ejemplo
//   node herramientas/video/grabar.js vertical         → web/video/demo-vertical.mp4 y .jpg (720×1280, para móvil)
//   node herramientas/video/grabar.js <slug> [vertical] → web/<slug>/propuesta/video(-vertical).mp4 y .jpg: su carta de hoy
//     (herramientas/cartas/<slug>/.capturas/antes.png, de capturas.js) frente a la nueva (web/<slug>/index.html)
// Necesita ffmpeg.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ARGS = process.argv.slice(2), VERT = ARGS.includes('vertical'), SLUG = ARGS.find(a => a !== 'vertical') || 'ejemplo', LOCAL = SLUG !== 'ejemplo';
const W = VERT ? 720 : 1280, H = VERT ? 1280 : 720;
const NOMBRE = (LOCAL ? 'video' : 'demo') + (VERT ? '-vertical' : '');
const REPO = path.resolve(__dirname, '../..'), TMP = path.join(__dirname, `.grabacion-${SLUG}${VERT ? '-v' : ''}`);
const OUT = path.join(REPO, LOCAL ? `web/${SLUG}/propuesta` : 'web/video');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
function consulta() {   // nombre del local (conf.py) y los defectos de su carta de hoy (propuesta.json)
  if (!LOCAL) return '';
  const C = path.join(REPO, 'herramientas/cartas', SLUG);
  const nombre = execFileSync('python3', ['-c', 'import runpy,sys; print(runpy.run_path(sys.argv[1])["C"]["name"])', path.join(C, 'conf.py')]).toString().trim();
  const pj = JSON.parse(fs.readFileSync(path.join(C, 'propuesta.json'), 'utf8'));
  if (!(pj.defectos || []).length) throw new Error('Faltan los «defectos» de su carta de hoy en propuesta.json');
  if (!fs.existsSync(path.join(C, '.capturas/antes.png'))) throw new Error('Falta .capturas/antes.png: node herramientas/cartas/capturas.js ' + SLUG);
  return '?' + new URLSearchParams({ local: SLUG, nombre, def: JSON.stringify(pj.defectos) });
}
const espera = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(OUT, { recursive: true }); fs.rmSync(TMP, { recursive: true, force: true });
  const srv = http.createServer((q, r) => {
    const f = path.join(REPO, decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  }).listen(0);
  const base = `http://localhost:${srv.address().port}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: TMP, size: { width: W, height: H } } });
  const t0 = Date.now();
  const p = await ctx.newPage();
  await p.goto(`${base}/herramientas/video/escena.html${consulta()}${VERT ? '#v' : ''}`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready); await espera(800);
  const inicio = (Date.now() - t0) / 1000;
  const fr = p.frame({ url: new RegExp(`/web/${SLUG}/`) });
  const toca = async sel => {   // dibuja el toque y pulsa dentro de la carta
    const r = await fr.evaluate(s => { const e = document.querySelector(s).getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; }, sel);
    await p.evaluate(({ x, y }) => window.toque(x, y), r); await espera(250);
    await fr.evaluate(s => document.querySelector(s).click(), sel); };
  const baja = async (y, ms = 1400) => { await fr.evaluate(y => scrollTo({ top: y, behavior: 'smooth' }), y); await espera(ms); };

  await espera(2200);                                   // título
  await p.evaluate(() => { window.card('ini', false); window.pantalla('antes'); window.cap(1); window.lista(true); }); await espera(1500);
  // los defectos de su carta de hoy, de uno en uno: los importantes (los que llevan explicación) más rato, con la lupa sobre la carta
  const defs = await p.evaluate(() => [...document.querySelectorAll('#c1 .def li')].map(li => !li.classList.contains('menor')));
  for (const [i, imp] of defs.entries()) {
    await p.evaluate(i => { window.defecto(i); if (i === 0) window.zoom(true); if (i === 3) window.zoom(false); }, i);
    await espera(imp ? 1900 : 1100); }
  await p.evaluate(() => window.zoom(false)); await espera(1800);
  const poster = (Date.now() - t0) / 1000 - inicio - .3;   // la lista entera, para el póster
  await p.evaluate(() => { window.lista(false); window.cap(3); window.pantalla('despues'); }); await espera(2600);
  const sec = await fr.evaluate(() => {   // el primer plato con foto, justo bajo la cabecera de su sección
    const f = document.querySelector('.full, .pair, .card') || document.querySelector('.sec');
    return Math.max(0, f.getBoundingClientRect().top + scrollY - document.querySelector('.sh').offsetHeight - 8); });
  await baja(sec); await p.evaluate(() => window.cap(4)); await espera(1400);
  await baja(sec + 420, 1800);
  await p.evaluate(() => window.cap(5)); await baja(sec, 1300);
  await fr.evaluate(() => {   // un plato con foto y alérgenos que esté a la vista
    const vis = [...document.querySelectorAll('[data-plato]')].filter(b => { const r = b.getBoundingClientRect();
      return r.top + r.height / 2 > 120 && r.top + r.height / 2 < innerHeight - 160; });
    const nota = b => { const d = D[b.dataset.plato]; return (d.img ? 10 : 0) + (d.al ? d.al.length : 0); };
    (vis.sort((a, b) => nota(b) - nota(a))[0] || document.querySelector('[data-plato]')).id = 'tp'; });
  await toca('#tp'); await espera(1300);
  await fr.evaluate(() => document.querySelector('#sheet').scrollTo({ top: 9999, behavior: 'smooth' })); await espera(2600);
  await toca('#sheet .x'); await espera(700); await baja(sec + 760, 1500);
  // en la carta de ejemplo, gluten y lácteos; en la de un local, el gluten si lo lleva entre el 15 y el 60 % de la carta,
  // y si no, el alérgeno que lleve más o menos un tercio
  const als = LOCAL ? [await fr.evaluate(() => {
    const ds = Object.values(D), n = {};
    ds.forEach(d => (d.al || []).forEach(a => n[a] = (n[a] || 0) + 1));
    if (n.gluten / ds.length >= .15 && n.gluten / ds.length <= .6) return 'gluten';
    return Object.keys(n).sort((a, b) => Math.abs(n[a] / ds.length - .35) - Math.abs(n[b] / ds.length - .35))[0] || 'gluten'; })] : ['gluten', 'lacteos'];
  if (LOCAL) { const nom = await fr.evaluate(k => AL[k][1].toLowerCase(), als[0]); await p.evaluate(t => { document.querySelector('#c6 p').textContent = t; }, `Por ejemplo, ${nom}.`); }
  await p.evaluate(() => window.cap(6)); await espera(900);
  await toca('#bar'); await espera(1100);
  for (const a of als) { await toca(`#sheet [data-al="${a}"]`); await espera(700); }
  await espera(600);
  await p.evaluate(() => window.cap(7));
  await toca('#sheet .pri'); await espera(1200);
  const y = await fr.evaluate(() => {   // desde el primer plato apagado que tenga al lado alguno que sí se puede pedir
    const xs = [...document.querySelectorAll('.full, .pair > button, .row, .card')];
    const i = Math.max(0, xs.findIndex((x, k) => x.classList.contains('off') && xs.slice(k + 1, k + 3).some(y => !y.classList.contains('off'))));
    return Math.max(0, xs[i].getBoundingClientRect().top + scrollY - document.querySelector('.sh').offsetHeight - 8); });
  await baja(y, 1800); await baja(y + 500, 2000);
  const otro = await fr.evaluate(() => LANGS.includes('en') ? 'en' : LANGS.find(l => l !== lang));
  if (otro) await p.evaluate(() => window.cap(8));
  await baja(0, 1500);
  await fr.evaluate(() => { sel.clear(); pinta(); });   // quita el filtro mientras solo se ve la portada
  if (otro) { await toca(`.lg button[data-lang="${otro}"]`); await espera(1600); }
  await baja(sec, 1500); await espera(800);
  await p.evaluate(() => window.cap(9)); await baja(sec + 420, 1500); await espera(1500);
  await p.evaluate(() => window.card('fin', true)); await espera(4200);
  const dur = (Date.now() - t0) / 1000 - inicio;
  await ctx.close(); await b.close(); srv.close();
  const webm = fs.readdirSync(TMP).find(x => x.endsWith('.webm'));
  const mp4 = path.join(OUT, NOMBRE + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', inicio.toFixed(2), '-i', path.join(TMP, webm), '-t', dur.toFixed(2),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', LOCAL ? poster.toFixed(2) : '26.5', '-i', mp4,   // póster: en un local, su carta de hoy con todos sus defectos
    '-frames:v', '1', '-q:v', '4', path.join(OUT, NOMBRE + '.jpg')]);
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(mp4, (fs.statSync(mp4).size / 1e6).toFixed(1), 'MB,', dur.toFixed(1), 's');
})();
