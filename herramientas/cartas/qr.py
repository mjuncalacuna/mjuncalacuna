"""PDF con los QR de la carta de un local, listo para imprimir.

uso: python3 herramientas/cartas/qr.py <slug>
  → herramientas/cartas/<slug>/.capturas/qr-mesas.pdf (A4, dos páginas)
     1. doce pegatinas de 6 × 6 cm para las mesas
     2. dos carteles de mesa A5, para cortar por la línea

El QR lleva a {BASE}/<slug>/, la dirección fija de la carta: si un día cambia de sitio,
se redirige esa dirección y los QR impresos siguen valiendo.
Requiere segno (pip install segno) y Playwright (node).
"""
import sys, os, re, html, runpy, subprocess
import segno
from sitio import BASE

H = os.path.dirname(os.path.abspath(__file__))
slug = sys.argv[1]; D = f'{H}/{slug}'; CAP = f'{D}/.capturas'; os.makedirs(CAP, exist_ok=True)
C = runpy.run_path(f'{D}/conf.py')['C']; N = C['noche']; T = N['tema']
URL = f'{BASE}/{slug}/'
langs = N.get('langs', ['es', 'gl', 'en'])
qr = segno.make(URL, error='q').svg_inline(scale=10, border=0, dark='#111111', svgclass='qrs', omitsize=True)
# el logo del local, con los estilos de la carta (las reglas .mk y .m-*) en tinta negra sobre papel
css_marca = '\n'.join(l for l in open(f'{H}/noche/noche.css', encoding='utf-8').read().splitlines() if re.match(r'\.(mk|m-)', l))
marca = f'<div class="mk">{N["marca"]}</div>'
otra = '<span lang="en">Scan for the menu</span>' if 'en' in langs else ''
idiomas = ' y en varios idiomas' if len(langs) > 1 else ''
pegatina = f'<div class="peg">{marca}<div class="q">{qr}</div><p>Escanea y mira la carta</p></div>'
cartel = (f'<div class="cart"><div class="tx">{marca}<h1>Nuestra carta, en el móvil</h1>'
          f'<p>Con fotos de los platos, los alérgenos de cada uno{idiomas}.</p></div>'
          f'<div class="qq"><div class="q">{qr}</div><p>Escanea y mira la carta{"<br>" + otra if otra else ""}</p>'
          f'<small>{html.escape(URL.removeprefix("https://").rstrip("/"))}</small></div></div>')
pag = f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<link rel="stylesheet" href="{C['fonts']}">
<style>
@page{{size:A4;margin:0}}
:root{{--ink:#111;--acc:#111;--mut:#555;--bg:#fff;--head:{T['head']};--body:{T['body']}}}
*{{box-sizing:border-box}} body{{margin:0;color:#111;font-family:var(--body);-webkit-print-color-adjust:exact}}
svg.qrs{{display:block;width:100%;height:auto}}
.hoja{{width:210mm;height:297mm;display:grid;place-items:center;page-break-after:always;overflow:hidden}}
.hoja:last-child{{page-break-after:auto}}
{css_marca}
{C.get('css', '')}
.mk{{justify-content:center;gap:10px}}
/* pegatinas: 3 × 4 de 6 cm, con las líneas de corte en gris */
.pegs{{display:grid;grid-template-columns:repeat(3,60mm);grid-auto-rows:60mm;outline:.2mm dashed #bbb}}
.peg{{outline:.2mm dashed #bbb;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6mm;padding:4mm}}
.peg .mk{{zoom:.72;height:15mm}} .peg .q{{width:31mm}}
.peg p{{margin:0;font:500 8.5pt/1.2 var(--body)}}
/* carteles: dos A5 apaisados, uno encima de otro */
.carts{{width:210mm;height:297mm;display:grid;grid-template-rows:1fr 1fr}}
.cart{{display:grid;grid-template-columns:1fr 70mm;align-items:center;gap:12mm;padding:16mm 18mm}}
.cart+.cart{{border-top:.2mm dashed #bbb}}
.cart .mk{{justify-content:flex-start;zoom:1.25}}
.cart h1{{font:{T.get('hw', 600)} 25pt/1.08 var(--head);margin:9mm 0 4mm;letter-spacing:-.01em;text-wrap:balance{';text-transform:uppercase' if T.get('mayus') else ''}}}
.cart .tx p{{font-size:12.5pt;line-height:1.45;margin:0;color:#333;max-width:34ch}}
.qq{{text-align:center}} .qq .q{{width:62mm;margin:0 auto 4mm}}
.qq p{{margin:0;font:500 11.5pt/1.35 var(--body)}} .qq p span{{font-weight:400;color:#555}}
.qq small{{display:block;margin-top:3mm;font-size:8pt;color:#777}}
</style></head><body>
<svg width="0" height="0" style="position:absolute">{C.get('symbols', '')}</svg>
<section class="hoja"><div class="pegs">{pegatina * 12}</div></section>
<section class="hoja"><div class="carts">{cartel * 2}</div></section>
</body></html>'''
open(f'{CAP}/qr.html', 'w', encoding='utf-8').write(pag)
subprocess.run(['node', f'{H}/pdf.js', f'{CAP}/qr.html', f'{CAP}/qr-mesas.pdf'], check=True)
print(f'{CAP}/qr-mesas.pdf  →  {URL}')
