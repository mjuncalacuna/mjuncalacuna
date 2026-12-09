"""Genera la propuesta de un local: página, imagen para correo y texto del correo.

uso: python3 herramientas/cartas/propuesta.py <slug> [--capturas | --despues]

Necesita la carta ya generada (carta.py) y herramientas/cartas/<slug>/propuesta.json.
Hace las capturas con capturas.js si faltan (todas con --capturas; solo las de la carta nueva con --despues) y escribe:
  web/<slug>/propuesta/index.html          la página que se manda al local
  web/<slug>/propuesta/img/*.webp          capturas antes/después
  web/<slug>/propuesta/antes-despues.jpg   imagen 1200×630 para el correo y la vista previa
  herramientas/cartas/<slug>/.capturas/correo.{txt,html}   el correo, listo para un borrador
Requiere Pillow y segno (pip install pillow segno).
"""
import sys, os, re, json, html, base64, runpy, subprocess, datetime
from PIL import Image
import segno
from sitio import BASE, INSTAGRAM

MARCA = 'Manuel Juncal'
CORREO = 'manueljuncalacuna@gmail.com'
# El número de WhatsApp no va en el repositorio: se lee de la variable WHATSAPP o de
# herramientas/cartas/contacto.json ({"whatsapp": "346XXXXXXXX"}), que está en .gitignore.
# Sin número, el botón abre WhatsApp para elegir a quién mandar el mensaje.
VIDEO = '/video/propuesta.mp4'   # vídeo de presentación común a todas las propuestas, si existe en web/
MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
H = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(os.path.dirname(H))
slug = sys.argv[1]; D = f'{H}/{slug}'; CAP = f'{D}/.capturas'
C = runpy.run_path(f'{D}/conf.py')['C']
P = json.load(open(f'{D}/propuesta.json', encoding='utf-8'))
OUT = f'{REPO}/web/{slug}/propuesta'; os.makedirs(f'{OUT}/img', exist_ok=True)
URL = f'{BASE}/{slug}/propuesta/'
esc = html.escape
SHOTS = ['antes', 'despues-portada', 'despues-carta', 'despues-plato', 'despues-filtro']
from urllib.parse import quote
try: WA = os.environ.get('WHATSAPP') or json.load(open(f'{H}/contacto.json', encoding='utf-8')).get('whatsapp', '')
except FileNotFoundError: WA = ''
WA = ''.join(ch for ch in WA if ch.isdigit())

def node(*args):
    subprocess.run(['node', f'{H}/capturas.js', slug, *args], check=True)

TM = C['noche']['tema']
ROOT = '\n'.join([
 f"  --bg:{TM['bg']}; --bg2:{TM['bg2']}; --ink:{TM['ink']}; --mut:{TM['mut']}; --acc:{TM['acc']}; --warn:{TM['warn']};",
 f"  --head:{TM['head']}; --body:{TM['body']}; --hw:{TM['hw']}; --hk:{TM.get('hk', 1)};"])
_hero = re.search(r'HERO_IMG\s*=\s*"([^"]*)"', open(f'{D}/data.js', encoding='utf-8').read())
HERO = _hero.group(1) if _hero else ''

# 1. capturas
if '--capturas' in sys.argv or not os.path.exists(f'{CAP}/antes.png'):
    node()
elif '--despues' in sys.argv or not all(os.path.exists(f'{CAP}/{s}.png') for s in SHOTS):
    node('--despues')
for s in SHOTS:
    im = Image.open(f'{CAP}/{s}.png').convert('RGB')
    if im.size != (780, 1688): im = im.resize((780, 1688), Image.LANCZOS)
    im.save(f'{OUT}/img/{s}.webp', quality=72, method=6)

# 2. imagen para correo y vista previa
TARJETA = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><link href="{C['fonts']}" rel="stylesheet"><style>
:root{{ {ROOT} }}
body{{margin:0; width:1200px; height:630px; overflow:hidden; background:var(--bg); color:var(--ink); font-family:var(--body);
  display:grid; grid-template-columns:380px 1fr; gap:40px; align-items:center; padding:0 56px; box-sizing:border-box; position:relative; isolation:isolate}}
.bgi{{position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:-2; opacity:.35}}
body::before{{content:""; position:absolute; inset:0; z-index:-1; background:linear-gradient(90deg,var(--bg) 35%,color-mix(in srgb,var(--bg) 70%,transparent))}}
.k{{font-size:20px; color:var(--acc); margin:0 0 16px}}
h1{{font-family:var(--head); font-weight:var(--hw); font-size:calc(52px * var(--hk)); line-height:1.1; margin:0; {'text-transform:uppercase;' if TM.get('mayus') else ''}}}
.l{{font-size:21px; line-height:1.4; color:var(--mut); margin:20px 0 0}}
.t{{display:flex; gap:20px; align-items:flex-end; justify-content:center}}
.g{{display:flex; flex-direction:column; gap:12px; align-items:center}}
.g span{{font-size:17px; font-weight:600; padding:4px 14px; border-radius:99px; background:rgba(255,255,255,.14)}}
.g.n span{{background:var(--acc); color:var(--bg)}}
.g div{{display:flex; gap:14px}}
.p{{width:190px; aspect-ratio:390/844; border:7px solid #000; border-radius:30px; overflow:hidden; background:#000;
  box-shadow:0 24px 40px -18px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.16)}}
.p img{{width:100%; height:100%; object-fit:cover; display:block}}
</style></head><body>{f'<img class="bgi" src="{REPO}/web/{slug}/{HERO}">' if HERO else ''}
<div><p class="k">Propuesta de carta digital</p><h1>Una carta nueva para {esc(C['name'])}</h1>
<p class="l">Con vuestros platos y precios, fotos de los platos y los alérgenos por nombre.</p></div>
<div class="t"><div class="g"><span>Hoy</span><div><div class="p"><img src="antes.png"></div></div></div>
<div class="g n"><span>Con la carta nueva</span><div><div class="p"><img src="despues-portada.png"></div><div class="p"><img src="despues-carta.png"></div></div></div></div>
</body></html>'''
open(f'{CAP}/tarjeta.html', 'w', encoding='utf-8').write(TARJETA)
node('--tarjeta')

# 3. página
hoy = datetime.date.today()
qr = segno.make(f'{BASE}/{slug}/', error='m').svg_inline(scale=4, border=2, dark='#111111', light='#ffffff')
qr = qr.replace('<svg ', '<svg role="img" aria-label="Código QR de la carta" ', 1)
cambios = '\n'.join(
    f'    <div class="row2"><div class="hoy"><b>Hoy</b><p>{esc(a)}</p></div>'
    f'<div class="nue"><b>Con la carta nueva</b><p>{esc(b)}</p></div></div>' for a, b in P['cambios'])
pend = '\n'.join(f'      <li>{esc(x)}</li>' for x in P['pendiente'])
fav = C.get('favicon_svg')
fav = 'data:image/svg+xml;base64,' + base64.b64encode(fav.encode()).decode() if fav else ''
ogdesc = f"Propuesta de carta digital para {C['name']}: vuestra carta de hoy junto a la nueva, para probarla en el móvil."
caduca = hoy + datetime.timedelta(days=35)
hola = f"Hola Manuel, somos {C['name']}. Hemos visto la propuesta de la carta."
wa = f"https://wa.me/{WA}?text={quote(hola)}" if WA else f"https://wa.me/?text={quote(hola)}"
mailto = f"mailto:{CORREO}?subject={quote('Propuesta de carta · ' + C['name'])}&body={quote(hola)}"
no = f"mailto:{CORREO}?subject={quote('Ahora no, gracias · ' + C['name'])}&body={quote('Gracias por la propuesta, pero ahora no nos interesa.')}"
video = ''
PLAY = '<span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>'
if os.path.exists(f'{OUT}/video.mp4'):   # vídeo antes/después de este local (herramientas/video/grabar.js <slug>)
    vert = os.path.exists(f'{OUT}/video-vertical.mp4')
    poster = (f'<picture>{"<source media=\"(max-width:820px)\" srcset=\"video-vertical.jpg\">" if vert else ""}<img src="video.jpg" alt=""></picture>')
    video = (f'<section class="band alt"><div class="wrap vid">\n  <div><h2>Vuestra carta, antes y después</h2>'
             f'<blockquote>En menos de un minuto: cómo se ve hoy en el móvil y cómo se vería la nueva.</blockquote></div>\n'
             f'  <button class="vbox{" v9" if vert else ""}" type="button" data-src="video.mp4"{" data-srcv=\"video-vertical.mp4\"" if vert else ""} '
             f'aria-label="Ver el vídeo: vuestra carta de hoy y la nueva">{poster}{PLAY}</button>\n</div></section>\n')
elif os.path.exists(f'{REPO}/web{VIDEO}'):
    video = (f'<section class="band alt"><div class="wrap vid">\n  <div><h2>Os lo cuento en un minuto</h2>'
             f'<blockquote>«Os la he hecho: probadla y, si os gusta, la dejamos lista.»</blockquote></div>\n'
             f'  <button class="vbox" type="button" data-src="{VIDEO}" aria-label="Ver el vídeo de presentación">'
             f'<img src="{VIDEO[:-4]}.jpg" alt="">{PLAY}</button>\n'
             f'</div></section>\n')
t = open(f'{H}/propuesta.html', encoding='utf-8').read()
portada = f'<img src="../{HERO}" alt="" aria-hidden="true">' if HERO else ''
rep = {'__HERO__': TM['bg'], '__NAME__': esc(C['name']), '__OGDESC__': esc(ogdesc), '__OGIMG__': f'{URL}antes-despues.jpg',
       '__URL__': URL, '__FAVICON__': fav, '__FONTS__': C['fonts'], '__ROOT__': ROOT,
       '__SYMBOLS__': C.get('symbols', ''), '__BAR_MARK__': C['noche']['marca'], '__PORTADA__': portada,
       '__MAYUS__': 'mayus' if TM.get('mayus') else '', '__MES__': f'{MESES[hoy.month-1]} de {hoy.year}',
       '__ANTESQUE__': esc(P['antes'].get('que', 'Vuestra carta hoy')), '__QR__': qr, '__CAMBIOS__': cambios,
       '__PENDIENTE__': pend, '__MARCA__': MARCA,
       '__FIRMA__': f'<a href="https://www.instagram.com/{INSTAGRAM}/" target="_blank" rel="noopener">{MARCA}</a>' if INSTAGRAM else MARCA, '__FECHA__': f'{hoy.day} de {MESES[hoy.month-1]} de {hoy.year}',
       '__IDIOMAS__': esc(C.get('idiomas', 'español, gallego e inglés')), '__VIDEO__': video,
       '__WA__': esc(wa), '__MAILTO__': esc(mailto), '__NO__': esc(no),
       '__CADUCA__': f'{caduca.day} de {MESES[caduca.month-1]} de {caduca.year}'}
for k, v in rep.items():
    assert k in t, k; t = t.replace(k, v)
if not fav: t = t.replace('<link rel="icon" href="">\n', '')
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(t)

# 4. correo
extra = P.get('extra', '')
txt = f"""Hola:

Me llamo Manuel y hago cartas digitales para restaurantes de Pontevedra. He visto vuestra carta en la web y, {P['gancho']}.

Os he preparado una versión nueva con vuestros platos y precios. En este enlace veréis el antes y el después, y podéis probarla en el móvil:
{URL}
{chr(10) + extra + chr(10) if extra else ''}
Si os interesa, respondedme a este correo y la ajustamos a lo que necesitéis.

Un saludo,
Manuel
"""
htm = (f'<p>Hola:</p><p>Me llamo Manuel y hago cartas digitales para restaurantes de Pontevedra. He visto vuestra carta en la web y, {esc(P["gancho"])}.</p>'
       f'<p>Os he preparado una versión nueva con vuestros platos y precios. En este enlace veréis el antes y el después, y podéis probarla en el móvil:<br>'
       f'<a href="{URL}">{URL.replace("https://", "").rstrip("/")}</a></p>'
       f'<p><a href="{URL}"><img src="cid:att0" alt="Vuestra carta de hoy y la nueva" width="560" style="max-width:100%;height:auto;border-radius:8px"></a></p>'
       + (f'<p>{esc(extra)}</p>' if extra else '') +
       '<p>Si os interesa, respondedme a este correo y la ajustamos a lo que necesitéis.</p><p>Un saludo,<br>Manuel</p>')
open(f'{CAP}/correo.txt', 'w', encoding='utf-8').write(f"Para: {P.get('correo', '')}\nAsunto: Una carta nueva para {C['name']}\n\n{txt}")
open(f'{CAP}/correo.html', 'w', encoding='utf-8').write(htm)
print(f'{OUT}/index.html', len(t.encode()) // 1024, 'KB')
print(URL)
