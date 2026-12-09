// Capturas para la propuesta de un local.
//   node herramientas/cartas/capturas.js <slug>            → antes y después, en herramientas/cartas/<slug>/.capturas/
//   node herramientas/cartas/capturas.js <slug> --despues  → solo las de la carta nueva (deja la de «antes»)
//   node herramientas/cartas/capturas.js <slug> --tarjeta  → imagen 1200×630 para correo y vista previa
// La carta actual se lee de herramientas/cartas/<slug>/propuesta.json: antes.url y, si hace falta,
// antes.sel (elemento al que bajar) o antes.clic (texto de un botón que abre la carta). En lugar de antes.url
// vale antes.archivo, una imagen dentro de la carpeta del local.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const H = __dirname, REPO = path.resolve(H, '../..');
const [slug, modo] = process.argv.slice(2);
if (!slug) { console.error('uso: node capturas.js <slug> [--tarjeta]'); process.exit(1); }
const D = path.join(H, slug), OUT = path.join(D, '.capturas');
fs.mkdirSync(OUT, { recursive: true });
const P = JSON.parse(fs.readFileSync(path.join(D, 'propuesta.json'), 'utf8'));
const MOVIL = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'es-ES',
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' };
const COOKIES = /^(denegar|rechazar( todo| todas)?|solo (las )?necesarias|aceptar( todo| todas)?|acepto|accept( all)?)$/i;

async function quitaCookies(p) {
  for (const re of [/^(denegar|rechazar( todo| todas)?|solo (las )?necesarias)$/i, COOKIES]) {
    const b = p.getByRole('button', { name: re });
    if (await b.count()) { await b.first().click().catch(() => {}); await p.waitForTimeout(800); return; }
  }
}

(async () => {
  const b = await chromium.launch();
  if (modo === '--tarjeta') {
    const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await p.goto('file://' + path.join(OUT, 'tarjeta.html'), { waitUntil: 'networkidle' });
    await p.waitForTimeout(500);
    const dst = path.join(REPO, 'web', slug, 'propuesta', 'antes-despues.jpg');
    await p.screenshot({ path: dst, type: 'jpeg', quality: 84 });
    console.log(dst); await b.close(); return;
  }
  // antes: la carta actual tal como se ve en el móvil
  let ctx, p;
  if (modo !== '--despues') {
  ctx = await b.newContext(MOVIL); p = await ctx.newPage();
  await p.goto(P.antes.archivo ? 'file://' + path.join(D, P.antes.archivo) : P.antes.url, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(4000);
  await quitaCookies(p);
  if (P.antes.clic) { await p.getByText(P.antes.clic, { exact: true }).first().click().catch(() => console.log('sin', P.antes.clic)); await p.waitForTimeout(1500); }
  if (P.antes.sel) {
    await p.evaluate(sel => { const e = document.querySelector(sel); if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 20); }, P.antes.sel);
    await p.waitForTimeout(1500);
  }
  await p.screenshot({ path: path.join(OUT, 'antes.png') }); await ctx.close();
  }
  // después: la carta nueva
  ctx = await b.newContext({ ...MOVIL, userAgent: undefined }); p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(REPO, 'web', slug, 'index.html'), { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  await p.screenshot({ path: path.join(OUT, 'despues-portada.png') });
  // la carta: desde el primer plato con foto, con la cabecera de su sección fija arriba
  const baja = () => p.evaluate(() => {
    const f = document.querySelector('.full, .pair, .card') || document.querySelector('.sec');
    scrollTo(0, f.getBoundingClientRect().top + scrollY - document.querySelector('.sh').offsetHeight);
  });
  await baja(); await p.waitForTimeout(1200); await p.screenshot({ path: path.join(OUT, 'despues-carta.png') });
  // ficha de un plato, mejor uno con foto
  const conFoto = p.locator('.full[data-plato], .pair [data-plato], .card[data-plato]');
  await ((await conFoto.count()) ? conFoto : p.locator('[data-plato]')).first().click(); await p.waitForTimeout(1000);
  await p.screenshot({ path: path.join(OUT, 'despues-plato.png') });
  await p.keyboard.press('Escape'); await p.waitForTimeout(500);
  // filtro: se marca el alérgeno que lleva más o menos un tercio de la carta, para que se vean platos apagados y platos que sí
  const al = await p.evaluate(() => {
    const ds = Object.values(D), n = {};
    ds.forEach(d => (d.al || []).forEach(a => n[a] = (n[a] || 0) + 1));
    return Object.keys(n).sort((a, b) => Math.abs(n[a] / ds.length - .35) - Math.abs(n[b] / ds.length - .35))[0] || 'gluten';
  });
  await p.locator('#bar').click(); await p.waitForTimeout(700);
  await p.locator(`#sheet [data-al="${al}"]`).click();
  await p.locator('#sheet .pri').click(); await p.waitForTimeout(500);
  await p.evaluate(() => {   // desde el primer plato apagado que tenga al lado alguno que sí se puede pedir
    const xs = [...document.querySelectorAll('.full, .pair > button, .row, .card')];
    const i = Math.max(0, xs.findIndex((x, k) => x.classList.contains('off') && xs.slice(k + 1, k + 3).some(y => !y.classList.contains('off'))));
    scrollTo(0, xs[i].getBoundingClientRect().top + scrollY - document.querySelector('.sh').offsetHeight - 8);
  });
  await p.waitForTimeout(1200); await p.screenshot({ path: path.join(OUT, 'despues-filtro.png') });
  console.log('filtro de la captura:', al);
  if (errs.length) { console.error('errores en la carta:', errs); process.exitCode = 1; }
  console.log('capturas en', OUT); await b.close();
})();
