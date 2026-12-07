"""Genera web/<slug>/index.html a partir de herramientas/cartas/<slug>/conf.py y data.js.

uso: python3 herramientas/cartas/carta.py <slug>
"""
import sys, os, re, base64, runpy
H = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(os.path.dirname(H))
slug = sys.argv[1]; D = f'{H}/{slug}'
C = runpy.run_path(f'{D}/conf.py')['C']
t = open(f'{H}/base.html', encoding='utf-8').read()
data = open(f'{D}/data.js', encoding='utf-8').read()
def rgb(h): h = h.lstrip('#'); return ','.join(str(int(h[i:i+2], 16)) for i in (0, 2, 4))
V = C['vars']
root = '\n'.join([
 f"  --paper:{V['paper']}; --card:{V['card']}; --chip:{V['chip']};",
 f"  --ink:{V['ink']}; --muted:{V['muted']}; --faint:{V['faint']};",
 f"  --line:{V['line']}; --line-soft:{V['line_soft']}; --dots:{V['dots']};",
 f"  --green:{V['head']}; --hero:{V['hero']}; --hero2:{V['hero2']}; --cream:{V['cream']};",
 f"  --wine:{V['accent']}; --accent-hover:{V['accent_hover']}; --on-wine:{V['on_accent']}; --brass:{V['gold']};",
 f"  --cream-rgb:{rgb(V['cream'])}; --hero-rgb:{rgb(V['hero'])}; --paper-rgb:{rgb(V['paper'])}; --ink-rgb:{rgb(V['ink'])};",
 "  --radius:12px; --bar:58px;",
 f"  --serif:{C['serif']}; --sans:{C['sans']}; --num:{C['num']};"])
tx = C.get('tx', '')
tx += '\nconst TXBASE={es:{market:"Según mercado"},gl:{market:"Segundo mercado"},en:{market:"Market price"}};\n' \
      'for(const k in T){ Object.assign(T[k], TXBASE[k], (typeof TX!=="undefined"&&TX[k])||{}); }'
fav = C.get('favicon_svg')
fav = 'data:image/svg+xml;base64,' + base64.b64encode(fav.encode()).decode() if fav else ''
rep = {'__THEME__': V['hero'], '__DESC__': C['desc'], '__FAVICON__': fav, '__TITLE__': f"{C['name']} · Carta",
  '__FONTS__': C['fonts'], '__ROOT__': root, '__CSS__': C.get('css', ''), '__SYMBOLS__': C.get('symbols', ''),
  '__HERO_GHOST__': C.get('hero_ghost', ''), '__HERO_MARK__': C['hero_mark'], '__HERO_ADDR__': C['hero_addr'],
  '__BAR_MARK__': C['bar_mark'], '__FOOT_ICON__': C.get('foot_icon', ''), '__NAME__': C['name'],
  '__CONTACT__': C['contact'], '__TX__': tx, '__DATA__': data,
  '__ICONS__': open(f'{H}/icons.svgfrag', encoding='utf-8').read().rstrip('\n')}
for k, v in rep.items():
    assert k in t, k; t = t.replace(k, v)
left = re.findall(r'__[A-Z_]{3,}__', t); assert not left, left
if not fav: t = t.replace('<link rel="icon" href="">\n', '')
out = f'{REPO}/web/{slug}/index.html'; os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(t); print(out, len(t.encode()) // 1024, 'KB')
