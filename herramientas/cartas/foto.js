// Fotografía una página HTML a un tamaño fijo: node herramientas/cartas/foto.js <entrada.html> <salida.jpg|png> <ancho> <alto>
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const [ent, sal, w, h] = process.argv.slice(2);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +w, height: +h } });
  await p.goto('file://' + path.resolve(ent), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: sal, ...(sal.endsWith('.jpg') ? { type: 'jpeg', quality: 90 } : {}) });
  await b.close();
})();
