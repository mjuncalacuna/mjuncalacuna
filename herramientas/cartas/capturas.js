// Capturas para la propuesta de un local.
//   node herramientas/cartas/capturas.js <slug>            → antes y después, en herramientas/cartas/<slug>/.capturas/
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
  let ctx = await b.newContext(MOVIL), p = await ctx.newPage();
  await p.goto(P.antes.archivo ? 'file://' + path.join(D, P.antes.archivo) : P.antes.url, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(4000);
  await quitaCookies(p);
  if (P.antes.clic) { await p.getByText(P.antes.clic, { exact: true }).first().click().catch(() => console.log('sin', P.antes.clic)); await p.waitForTimeout(1500); }
  if (P.antes.sel) {
    await p.evaluate(sel => { const e = document.querySelector(sel); if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 20); }, P.antes.sel);
    await p.waitForTimeout(1500);
  }
  await p.screenshot({ path: path.join(OUT, 'antes.png') }); await ctx.close();
  // después: la carta nueva
  ctx = await b.newContext({ ...MOVIL, userAgent: undefined }); p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(REPO, 'web', slug, 'index.html'), { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  await p.screenshot({ path: path.join(OUT, 'despues-portada.png') });
  await p.evaluate(() => { const s = document.querySelector('#carta .sec') || document.querySelector('#carta'); scrollTo(0, s.getBoundingClientRect().top + scrollY - 60); });
  await p.waitForTimeout(900); await p.screenshot({ path: path.join(OUT, 'despues-carta.png') });
  if (await p.locator('.dish[data-id]').count()) {   // la ficha solo se abre en platos con foto
    await p.locator('.dish[data-id]').first().click(); await p.waitForTimeout(1100);
    await p.screenshot({ path: path.join(OUT, 'despues-plato.png') });
    await p.keyboard.press('Escape'); await p.waitForTimeout(500);
  }
  await p.locator('#fbtn').click(); await p.waitForTimeout(700);
  for (const a of ['gluten', 'lacteos']) await p.locator(`#sheet [data-al="${a}"]`).click();
  await p.waitForTimeout(600); await p.screenshot({ path: path.join(OUT, 'despues-filtro.png') });
  if (errs.length) { console.error('errores en la carta:', errs); process.exitCode = 1; }
  console.log('capturas en', OUT); await b.close();
})();
