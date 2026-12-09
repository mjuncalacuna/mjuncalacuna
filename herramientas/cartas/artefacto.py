"""Propuesta lista para publicar como artefacto de Claude y mandar su enlace, mientras no esté en el dominio.

uso: python3 herramientas/cartas/artefacto.py [slug …]   (sin slugs, todos los que tengan propuesta en web/)
  → herramientas/cartas/.artefactos/<slug>/  index.html (la propuesta), su vídeo e imágenes, y carta/ (la carta para probar)

Cambia respecto a web/<slug>/propuesta/:
- «Probar la carta» abre carta/index.html, que lleva arriba una franja de «propuesta, aún no es la oficial» y vuelta.
- Sin el QR, que apunta al dominio.
- Sin número de WhatsApp (variable WHATSAPP o contacto.json), el botón se quita y se les pide contestar por Instagram.
- El correo se ve escrito, porque en el visor los mailto: no siempre abren.
"""
import sys, os, re, json, glob, shutil, html

H = os.path.dirname(os.path.abspath(__file__)); WEB = os.path.join(os.path.dirname(os.path.dirname(H)), 'web')
CORREO = re.search(r"^CORREO = '([^']+)'", open(f'{H}/propuesta.py', encoding='utf-8').read(), re.M).group(1)
try: WA = os.environ.get('WHATSAPP') or json.load(open(f'{H}/contacto.json', encoding='utf-8')).get('whatsapp', '')
except (OSError, ValueError): WA = ''

slugs = sys.argv[1:] or sorted(os.path.basename(os.path.dirname(os.path.dirname(f))) for f in glob.glob(f'{WEB}/*/propuesta/index.html'))
for s in slugs:
    W, OUT = f'{WEB}/{s}', f'{H}/.artefactos/{s}'
    shutil.rmtree(OUT, ignore_errors=True)
    shutil.copytree(f'{W}/propuesta/img', f'{OUT}/img'); shutil.copytree(f'{W}/img', f'{OUT}/carta/img')
    for f in ('video.mp4', 'video.jpg', 'video-vertical.mp4', 'video-vertical.jpg'): shutil.copy(f'{W}/propuesta/{f}', OUT)

    p = open(f'{W}/propuesta/index.html', encoding='utf-8').read()
    nombre = html.unescape(re.search(r'<title>Propuesta de carta · (.*?)</title>', p).group(1))
    p = p.replace('href="../"', 'href="carta/index.html"').replace('"../img/', '"carta/img/')
    p, n = re.subn(r'<div class="qr">.*?</div>', '', p, flags=re.S); assert n == 1, 'QR'
    if not WA:
        p, n = re.subn(r'\s*<a class="btn wa".*?</a>', '', p, count=1, flags=re.S); assert n == 1, 'botón WhatsApp'
        p = p.replace('Escribidme y lo vemos juntos.', 'Contestadme en el mismo chat de Instagram y lo vemos juntos.')
    p = p.replace('O por correo</a>', f'O por correo: {CORREO}</a>')
    p = p.replace('</title>', '</title>\n<meta name="claude:search" content="Propuesta de carta digital nueva para un restaurante: '
                  'vídeo con su carta de hoy y sus defectos frente a la nueva, capturas, la carta para probar en el móvil y '
                  'cómo dejarla lista. Diseño oscuro con los colores del local.">', 1)
    open(f'{OUT}/index.html', 'w', encoding='utf-8').write(p)

    c = open(f'{W}/index.html', encoding='utf-8').read()
    franja = ('<div style="background:#fff;color:#111;font:500 14px/1.4 system-ui,sans-serif;padding:10px 16px;'
              'display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;text-align:center">'
              f'<span>Propuesta de carta nueva para {html.escape(nombre)}. Aún no es la oficial.</span>'
              '<a href="../index.html" style="color:#111;font-weight:700;text-underline-offset:3px">Volver a la propuesta</a></div>')
    c, n = re.subn(r'(</head>\s*<body[^>]*>)', r'\1' + franja.replace('\\', r'\\'), c, count=1); assert n == 1, 'body'
    c = c.replace(f'<title>{html.escape(nombre)} · Carta</title>', f'<title>Propuesta · {html.escape(nombre)} · Carta</title>')
    c = c.replace('</title>', '</title>\n<meta name="claude:search" content="Carta digital de ejemplo para un restaurante, '
                  'dentro de una propuesta: platos con foto, alérgenos con su nombre, filtro de alérgenos e idiomas. '
                  'Diseño oscuro para el móvil.">', 1)
    open(f'{OUT}/carta/index.html', 'w', encoding='utf-8').write(c)
    print(OUT)
