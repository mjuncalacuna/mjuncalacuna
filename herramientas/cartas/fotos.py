"""Recorta las fotos de un local (bajadas de su ficha de Google Maps) y las deja en web/<slug>/img.

uso: python3 herramientas/cartas/fotos.py <slug> <carpeta con 01.jpg, 02.jpg...>
Usa C['fotos'] = {plato: (nº foto, centro x, centro y)} y C['portada'] = (nº foto, _) de conf.py.
"""
import sys, os, runpy
from PIL import Image, ImageOps
H = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(os.path.dirname(H))
slug, SRC = sys.argv[1], sys.argv[2]
C = runpy.run_path(f'{H}/{slug}/conf.py')['C']
OUT = f'{REPO}/web/{slug}/img'; os.makedirs(OUT, exist_ok=True)
def crop(im, ratio, cx, cy):
    w, h = im.size
    cw, ch = (int(h*ratio), h) if w/h > ratio else (w, int(w/ratio))
    x = min(max(0, int(cx*w - cw/2)), w - cw); y = min(max(0, int(cy*h - ch/2)), h - ch)
    return im.crop((x, y, x+cw, y+ch))
load = lambda n: ImageOps.exif_transpose(Image.open(f'{SRC}/{n}.jpg')).convert('RGB')
for k, (n, cx, cy) in C['fotos'].items():
    im = crop(load(n), 4/3, cx, cy)
    big = im.resize((1120, 840), Image.LANCZOS) if im.width >= 1120 else im.resize((im.width, int(im.width*3/4)), Image.LANCZOS)
    big.save(f'{OUT}/{k}.webp', 'WEBP', quality=68, method=6)
    crop(im, 1, .5, .5).resize((480, 480), Image.LANCZOS).save(f'{OUT}/{k}-m.webp', 'WEBP', quality=72, method=6)
if C.get('portada'):
    im = load(C['portada'][0])
    if C.get('portada_top'): w, h = im.size; im = im.crop((0, int(h*C['portada_top']), w, h))
    im.thumbnail((1600, 1600)); im.save(f'{OUT}/portada.webp', 'WEBP', quality=66, method=6)
print('ok', len(C['fotos']), 'fotos')
