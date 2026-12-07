"""Maqueta la carta de ejemplo como una imagen, como las que cuelgan muchos locales: es el «antes».

uso: python3 herramientas/cartas/ejemplo/carta_imagen.py   → carta-imagen.html (y carta-imagen.jpg con Playwright)
"""
import os, re, subprocess
H = os.path.dirname(os.path.abspath(__file__))
js = open(f'{H}/data.js', encoding='utf-8').read()
D = {k: (n, p, d, al) for k, n, p, d, al in re.findall(
    r'(\w+):\{ n:E\("([^"]+)".*?p:([\d.]+|null),\s*d:E\("([^"]+)".*?al:(\[[^\]]*\])', js, flags=re.S)}
SECS = re.findall(r'name:E\("([^"]+)".*?ids:\[([^\]]+)\]', js.split('const MENU')[1])
NUM = {k: i for i, k in enumerate('gluten crustaceos huevo pescado cacahuetes soja lacteos frutos apio mostaza sesamo sulfitos altramuces moluscos'.split(), 1)}

def precio(p):
    return 'S/M' if p == 'null' else f'{float(p):.2f}'.replace('.', ',') + ' €'

def fila(k):
    n, p, d, al = D[k]
    cod = ' '.join(f'<i>{NUM[a]}</i>' for a in re.findall(r'"(\w+)"', al))
    return f'<div class="r"><div><b>{n.upper()}</b> {cod}<br><span>{d}</span></div><em>{precio(p)}</em></div>'

secs = [(t.upper(), re.findall(r'"(\w+)"', ids)) for t, ids in SECS]
cols = [secs[:2], secs[2:]]
cuerpo = ''.join('<div>' + ''.join(f'<h2>{t}</h2>' + ''.join(fila(k) for k in ks) for t, ks in c) + '</div>' for c in cols)
html = f'''<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Oswald:wght@500&family=Lato:wght@400;700&display=swap" rel="stylesheet"><style>
body{{margin:0;width:1240px;height:1754px;background:#fff;color:#222;font-family:Lato,sans-serif;padding:70px 80px;box-sizing:border-box;border:18px solid #f3efe6;position:relative}}
h1{{font-family:'Great Vibes',cursive;font-weight:400;font-size:110px;text-align:center;margin:0;color:#7a2f1f}}
.s{{text-align:center;letter-spacing:.4em;font-size:22px;margin:-6px 0 46px;color:#555}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:70px}}
h2{{font-family:Oswald;font-weight:500;font-size:34px;letter-spacing:.12em;border-bottom:2px solid #7a2f1f;padding-bottom:6px;margin:26px 0 18px;color:#7a2f1f}}
.r{{display:flex;justify-content:space-between;gap:20px;margin-bottom:18px;font-size:19px;line-height:1.3}}
.r b{{font-size:20px}} .r span{{color:#666;font-size:17px}} .r em{{font-style:normal;font-weight:700;white-space:nowrap}}
i{{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#7a2f1f;color:#fff;font-size:11px;font-style:normal;vertical-align:2px}}
.f{{position:absolute;bottom:60px;left:80px;right:80px;font-size:15px;color:#777;text-align:center}}
</style></head><body><h1>Taberna Ejemplo</h1><p class="s">TAPAS · COCINA DE SIEMPRE</p><div class="g">{cuerpo}</div>
<p class="f">Alérgenos: 1 gluten · 2 crustáceos · 3 huevo · 4 pescado · 5 cacahuetes · 6 soja · 7 lácteos · 8 frutos de cáscara · 9 apio · 10 mostaza · 11 sésamo · 12 sulfitos · 13 altramuces · 14 moluscos · IVA incluido</p></body></html>'''
open(f'{H}/carta-imagen.html', 'w', encoding='utf-8').write(html)
subprocess.run(['node', '-e', f'''const {{chromium}}=require("playwright");(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1240,height:1754}}}});
await p.goto("file://{H}/carta-imagen.html",{{waitUntil:"networkidle"}});await p.waitForTimeout(400);
await p.screenshot({{path:"{H}/carta-imagen.jpg",type:"jpeg",quality:70}});await b.close();}})()'''], check=True)
print(len(D), 'platos en', len(secs), 'secciones →', f'{H}/carta-imagen.jpg')
