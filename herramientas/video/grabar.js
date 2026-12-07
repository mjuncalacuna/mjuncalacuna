// Graba el vídeo demo de la portada a partir de escena.html y la carta de ejemplo.
//   node herramientas/video/grabar.js            → web/video/demo.mp4 y demo.jpg (1280×720)
//   node herramientas/video/grabar.js vertical   → web/video/demo-vertical.mp4 y .jpg (720×1280, para móvil)
// Necesita ffmpeg.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const REPO = path.resolve(__dirname, '../..'), OUT = path.join(REPO, 'web/video'), TMP = path.join(__dirname, '.grabacion');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const espera = ms => new Promise(r => setTimeout(r, ms));
const VERT = process.argv[2] === 'vertical', W = VERT ? 720 : 1280, H = VERT ? 1280 : 720, NOMBRE = VERT ? 'demo-vertical' : 'demo';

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
  await p.goto(`${base}/herramientas/video/escena.html${VERT ? '#v' : ''}`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready); await espera(800);
  const inicio = (Date.now() - t0) / 1000;
  const fr = p.frame({ url: /ejemplo/ });
  const toca = async sel => {   // dibuja el toque y pulsa dentro de la carta
    const r = await fr.evaluate(s => { const e = document.querySelector(s).getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; }, sel);
    await p.evaluate(({ x, y }) => window.toque(x, y), r); await espera(250);
    await fr.evaluate(s => document.querySelector(s).click(), sel); };
  const baja = async (y, ms = 1400) => { await fr.evaluate(y => scrollTo({ top: y, behavior: 'smooth' }), y); await espera(ms); };

  await espera(2200);                                   // título
  await p.evaluate(() => { window.card('ini', false); window.pantalla('antes'); window.cap(1); }); await espera(3200);
  await p.evaluate(() => { window.cap(2); window.zoom(true); }); await espera(3600);
  await p.evaluate(() => { window.zoom(false); window.cap(3); window.pantalla('despues'); }); await espera(2600);
  await baja(330); await p.evaluate(() => window.cap(4)); await espera(1200);
  await baja(700, 1800); await baja(1050, 1800);
  await p.evaluate(() => window.cap(5)); await espera(900);
  await toca('#fbtn'); await espera(1100);
  await toca('#sheet [data-al="gluten"]'); await espera(700);
  await toca('#sheet [data-al="lacteos"]'); await espera(1300);
  await p.evaluate(() => window.cap(6));
  const ver = await fr.evaluate(() => { const e = [...document.querySelectorAll('#sheet button')].find(b => /Ver la carta/.test(b.textContent)); e.id = 'ver'; return true; });
  if (ver) await toca('#ver'); await espera(1200);
  await baja(900, 1600); await baja(1500, 1800);
  await p.evaluate(() => window.cap(7)); await baja(0, 1500);
  await toca('.flags button[data-lang="en"]'); await espera(1600);
  await baja(380, 1500);
  await p.evaluate(() => window.cap(8)); await espera(3000);
  await p.evaluate(() => window.card('fin', true)); await espera(4200);
  const dur = (Date.now() - t0) / 1000 - inicio;
  await ctx.close(); await b.close(); srv.close();
  const webm = fs.readdirSync(TMP).find(x => x.endsWith('.webm'));
  const mp4 = path.join(OUT, NOMBRE + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', inicio.toFixed(2), '-i', path.join(TMP, webm), '-t', dur.toFixed(2),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '24', '-i', mp4, '-frames:v', '1', '-q:v', '4', path.join(OUT, NOMBRE + '.jpg')]);
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(mp4, (fs.statSync(mp4).size / 1e6).toFixed(1), 'MB,', dur.toFixed(1), 's');
})();
