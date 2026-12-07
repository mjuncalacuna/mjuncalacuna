// Fotografía poster.html: los pósters del vídeo de la portada y la imagen para compartir.
//   node herramientas/video/poster.js
// Usa las capturas de la carta de ejemplo (node herramientas/cartas/capturas.js ejemplo).
const { chromium } = require('playwright');
const path = require('path');
const REPO = path.resolve(__dirname, '../..');
const SALIDAS = [
  ['h', 1280, 720, 'web/video/poster.jpg'],
  ['v', 720, 1280, 'web/video/poster-vertical.jpg'],
  ['og', 1200, 630, 'web/img/og.jpg'],
];

(async () => {
  const b = await chromium.launch();
  for (const [modo, w, h, out] of SALIDAS) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto(`file://${path.join(__dirname, 'poster.html')}#${modo}`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(REPO, out), type: 'jpeg', quality: 86 });
    await p.close(); console.log(out);
  }
  await b.close();
})();
