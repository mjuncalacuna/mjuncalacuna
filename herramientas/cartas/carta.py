"""Genera web/<slug>/index.html con la carta «Noche» a partir de herramientas/cartas/<slug>/conf.py y data.js.

uso: python3 herramientas/cartas/carta.py <slug>

La página sale en un solo archivo: plantilla carta.html, motor noche/ (noche.css, core.js, noche.js),
iconos de alérgenos, logo del local, data.js y los datos del local (C['noche'] en conf.py).
Las fotos se leen de web/<slug>/img/ (fotos.py).
"""
import sys, os, re, json, base64, runpy
H = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(os.path.dirname(H))
slug = sys.argv[1]; D = f'{H}/{slug}'
C = runpy.run_path(f'{D}/conf.py')['C']; N = C['noche']
lee = lambda f: open(f, encoding='utf-8').read()

def trio(v):   # tupla (es, gl, en) → {es, gl, en}; un texto suelto o una lista (langs) se dejan tal cual
    return dict(zip(('es', 'gl', 'en'), v)) if isinstance(v, tuple) else v

local = {k: trio(v) for k, v in N.items() if k != 'notas'}
local['notas'] = {k: trio(v) for k, v in N.get('notas', {}).items()}
local['dir'] = ''
js_local = 'const LOCAL = ' + json.dumps(local, ensure_ascii=False).replace('</', '<\\/') + ';'
fav = C.get('favicon_svg')
fav = 'data:image/svg+xml;base64,' + base64.b64encode(fav.encode()).decode() if fav else ''
svg = lee(f'{H}/icons.svgfrag').rstrip('\n') + ('\n' + C['symbols'] if C.get('symbols') else '')
rep = {'__BG__': N['tema']['bg'], '__TITLE__': f"{C['name']} · Carta", '__DESC__': C['desc'], '__FAVICON__': fav,
       '__FONTS__': C['fonts'], '__CSS__': lee(f'{H}/noche/noche.css').rstrip('\n') + ('\n' + C['css'] if C.get('css') else ''),
       '__SVG__': svg, '__DATA__': lee(f'{D}/data.js').rstrip('\n'), '__LOCAL__': js_local,
       '__CORE__': lee(f'{H}/noche/core.js').rstrip('\n'), '__NOCHE__': lee(f'{H}/noche/noche.js').rstrip('\n')}
t = lee(f'{H}/carta.html')
huecos = re.findall(r'__[A-Z]+__', t); assert sorted(huecos) == sorted(rep), huecos
t = re.sub(r'__[A-Z]+__', lambda m: rep[m.group(0)], t)   # una sola pasada: el contenido no se vuelve a sustituir
if not fav: t = t.replace('<link rel="icon" href="">\n', '')
out = f'{REPO}/web/{slug}/index.html'; os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(t); print(out, len(t.encode()) // 1024, 'KB')
