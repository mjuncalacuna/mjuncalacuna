// Imprime una página HTML a PDF con el tamaño de @page: node herramientas/cartas/pdf.js <entrada.html> <salida.pdf>
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const [ent, sal] = process.argv.slice(2);
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.resolve(ent), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: sal, printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
