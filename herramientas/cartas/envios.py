"""Hoja de envíos: una página con las propuestas listas para mandar por Instagram.

uso: python3 herramientas/cartas/envios.py [slug …]   (sin slugs, todos los locales con dm.json)
  → herramientas/cartas/.envios/  index.html, img/<slug>.jpg y video/<slug>.mp4 (+ .jpg), para publicarla como artefacto

Por cada local: la imagen del DM, el primer mensaje y el de reserva, el segundo (con el enlace), el chat de
Instagram, su carta de hoy para comprobar el aviso, y el vídeo de su propuesta. Antes, dm.py y grabar.js.
"""
import sys, os, re, json, html, glob, shutil, runpy

H = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(os.path.dirname(H)); OUT = f'{H}/.envios'
slugs = sys.argv[1:] or sorted(os.path.basename(os.path.dirname(os.path.dirname(f))) for f in glob.glob(f'{H}/*/.capturas/dm.json'))
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(f'{OUT}/img'); os.makedirs(f'{OUT}/video')
esc = lambda t: html.escape(str(t), quote=True)
COPIA = '<button class="cp" type="button" data-copia="{}">Copiar</button>'
try: ENLACES = json.load(open(f'{H}/.artefactos/enlaces.json', encoding='utf-8'))   # artefacto.py: la propuesta publicada como artefacto
except (OSError, ValueError): ENLACES = {}

locales = []
for s in slugs:
    D = f'{H}/{s}'; C = runpy.run_path(f'{D}/conf.py')['C']
    P = json.load(open(f'{D}/propuesta.json', encoding='utf-8')); M = json.load(open(f'{D}/.capturas/dm.json', encoding='utf-8'))
    if s in ENLACES: M['segundo'] = re.sub(r'https?://\S+', ENLACES[s], M['segundo'], count=1)
    shutil.copy(f'{D}/.capturas/dm.jpg', f'{OUT}/img/{s}.jpg')
    v = f'{REPO}/web/{s}/propuesta/video'
    hay_video = os.path.exists(f'{v}.mp4')
    if hay_video: shutil.copy(f'{v}.mp4', f'{OUT}/video/{s}.mp4'); shutil.copy(f'{v}.jpg', f'{OUT}/video/{s}.jpg')
    locales.append((s, C['name'], P, M, hay_video))

def caja(id_, titulo, texto, nota=''):
    return (f'<div class="msg"><div class="mh"><b>{titulo}</b>{COPIA.format(id_)}</div>'
            f'<p id="{id_}">{esc(texto)}</p>{f"<small>{nota}</small>" if nota else ""}</div>')

def seccion(s, nombre, P, M, hay_video):
    ig = P.get('instagram', '')
    enlaces = ''.join([
        f'<a class="bt" href="https://ig.me/m/{esc(ig)}">Abrir su chat</a><a href="https://www.instagram.com/{esc(ig)}/">@{esc(ig)}</a>' if ig else '<span>Sin Instagram en propuesta.json</span>',
        f'<a href="{esc(P["antes"]["url"])}">Su carta de hoy</a>' if P.get('antes', {}).get('url') else ''])
    comprobar = (f'<p class="ojo"><b>Compruébalo antes de mandarlo:</b> {esc(M["comprobar"])} '
                 f'Ábrela en «Su carta de hoy». Si el aviso falla, usa el mensaje de reserva.</p>') if M.get('comprobar') else ''
    reserva = (f'<details><summary>Mensaje de reserva, sin el aviso</summary>{caja(f"{s}-r", "Primer mensaje (reserva)", M["reserva"])}</details>') if M.get('reserva') else ''
    video = (f'<video controls preload="none" playsinline poster="video/{s}.jpg" src="video/{s}.mp4"></video>'
             '<p class="pie">El vídeo que verán en su propuesta, con su carta de hoy, sus defectos y la nueva.</p>') if hay_video else ''
    return f'''<section class="loc" id="{s}">
  <figure class="dm"><img src="img/{s}.jpg" alt="Imagen para el DM de {esc(nombre)}: su carta de hoy y la nueva" width="1080" height="1350"><figcaption>Mantén pulsada la imagen para guardarla en el móvil.</figcaption></figure>
  <div class="col">
    <div class="cab"><h2>{esc(nombre)}</h2><label class="hecho"><input type="checkbox" data-estado="{s}"> Enviado</label></div>
    <p class="links">{enlaces}</p>
    {comprobar}
    <ol class="pasos">
      <li>{caja(f"{s}-1", "1. Primer mensaje", M["primero"], "Mándalo antes que la imagen: así en la vista previa se lee el aviso y no «Ha enviado una foto».")}{reserva}</li>
      <li class="img-paso"><b>2. La imagen</b> <span>justo después del texto.</span></li>
      <li>{caja(f"{s}-2", "3. Solo si contestan que sí", M["segundo"], "Antes, en el artefacto de la propuesta: Compartir, con enlace público." if s in ENLACES else "El enlace aún no funciona: falta publicar las propuestas.")}</li>
    </ol>
    {video}
  </div>
</section>'''

nav = ''.join(f'<a href="#{s}">{esc(n)}</a>' for s, n, *_ in locales)
cuerpo = '\n'.join(seccion(*l) for l in locales)
n = len(locales); cuantas = {1: 'Una propuesta lista', 2: 'Dos propuestas listas', 3: 'Tres propuestas listas'}.get(n, f'{n} propuestas listas')
pagina = f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Propuestas listas para Instagram</title>
<meta name="claude:search" content="Hoja de envíos de propuestas de carta digital para restaurantes, lista para mandar por mensaje directo de Instagram. Por cada restaurante muestra la imagen del antes y el después, los mensajes con botón de copiar, el enlace a su chat y el vídeo de la propuesta. Estilo blanco y negro con acento rojo, como una hoja de pedidos.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap">
<style>
/* VOICE work tool, calm and direct, the user's own brand
   IDEA a dispatch sheet: one row per restaurant, everything needed to send it
   PICTURE each restaurant's own DM image, large, beside its messages
   COLOUR white or near-black ground, ink, brand red #c8412e for what to check
   TYPE Geist 700 for titles + Geist for text
   LAYOUT laptop: image left (sticky), steps right; phone: title, image, steps */
:root{{color-scheme:light dark;--bg:light-dark(#ffffff,#0e0e0e);--ink:light-dark(#0b0b0b,#f2f2f0);--mut:light-dark(#4a4a47,#b9b9b4);--line:light-dark(#e4e4e1,#2a2a28);--box:light-dark(#f6f6f4,#171716);--red:light-dark(#c8412e,#ef6a55)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
html{{scroll-padding-top:70px}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Geist,system-ui,sans-serif;overflow-x:clip}}
.band{{padding:clamp(24px,4vw,56px) max(5vw,16px);max-width:1240px;margin:0 auto}}
h1{{font:700 clamp(32px,4.4vw,48px)/1.05 Geist,system-ui,sans-serif;letter-spacing:-.04em;margin:0 0 14px;text-wrap:balance}}
.falta{{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px 22px;color:var(--mut)}}
.falta li::before{{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--red);margin-right:9px;vertical-align:2px}}
nav{{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line);display:flex;gap:6px;overflow-x:auto;padding:10px max(5vw,16px)}}
nav a{{flex:none;color:var(--ink);text-decoration:none;font-weight:600;padding:8px 14px;border-radius:99px;background:var(--box)}}
.loc{{display:grid;grid-template-columns:minmax(0,400px) minmax(0,1fr);gap:clamp(24px,4vw,56px);padding:clamp(28px,4vw,56px) 0;border-top:1px solid var(--line)}}
.loc:first-child{{border-top:0;padding-top:8px}}
.dm{{margin:0;position:sticky;top:76px;align-self:start}}
.dm img{{width:100%;height:auto;display:block;border-radius:14px;border:1px solid var(--line)}}
figcaption,.pie,small{{font-size:14px;color:var(--mut)}}
figcaption{{margin-top:8px}}
.cab{{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}}
h2{{font:700 clamp(28px,3vw,38px)/1.05 Geist,system-ui,sans-serif;letter-spacing:-.035em;margin:0}}
.hecho{{display:flex;align-items:center;gap:8px;font-weight:600;cursor:pointer;min-height:44px}}
.hecho input{{width:22px;height:22px;accent-color:var(--ink)}}
.links{{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin:10px 0 18px}}
.links a{{color:var(--ink);text-underline-offset:3px}}
.bt{{background:var(--ink);color:var(--bg)!important;text-decoration:none;font-weight:600;padding:11px 18px;border-radius:10px;min-height:44px;display:inline-flex;align-items:center}}
.ojo{{margin:0 0 18px;padding:14px 16px;border-left:3px solid var(--red);background:color-mix(in srgb,var(--red) 8%,var(--bg))}}
.ojo b{{color:var(--red)}}
.pasos{{list-style:none;margin:0;padding:0;display:grid;gap:14px}}
.msg{{background:var(--box);border-radius:12px;padding:14px 16px}}
.mh{{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px}}
.msg p{{margin:0 0 6px;white-space:pre-wrap;overflow-wrap:anywhere}}
.cp{{font:600 15px Geist,system-ui,sans-serif;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:9px;padding:9px 14px;min-height:44px;cursor:pointer}}
.cp:focus-visible,.bt:focus-visible,nav a:focus-visible{{outline:2px solid var(--red);outline-offset:2px}}
.cp.ok{{background:var(--ink);color:var(--bg)}}
details{{margin-top:10px}}summary{{cursor:pointer;color:var(--mut);font-weight:500;min-height:32px}}
details .msg{{margin-top:8px}}
.img-paso{{padding:4px 2px}}.img-paso span{{color:var(--mut)}}
video{{width:100%;aspect-ratio:16/9;border-radius:12px;background:#000;margin-top:22px;display:block}}
.loc.enviado h2::after{{content:" · enviado";color:var(--mut);font-weight:500;font-size:.55em;letter-spacing:0}}
@media(max-width:760px){{.loc{{grid-template-columns:minmax(0,1fr)}}.dm{{position:static;max-width:420px}}}}
</style></head><body>
<header class="band">
  <h1>{cuantas} para mandar por Instagram</h1>
  <ul class="falta"><li>Falta la cuenta de Instagram con la marca</li>{'<li>Comparte cada propuesta con enlace público antes del paso 3</li>' if ENLACES else '<li>Falta publicar las propuestas (el enlace del paso 3)</li>'}<li>Falta tu WhatsApp en la propuesta</li></ul>
</header>
<nav aria-label="Locales">{nav}</nav>
<main class="band">
{cuerpo}
</main>
<script>
{{
  const clave = 'envios-estado';
  let estado = {{}};
  try {{ estado = JSON.parse(localStorage.getItem(clave) || '{{}}'); }} catch (e) {{}}
  const pinta = () => document.querySelectorAll('[data-estado]').forEach(c => {{
    c.checked = !!estado[c.dataset.estado]; c.closest('.loc').classList.toggle('enviado', c.checked); }});
  document.querySelectorAll('[data-estado]').forEach(c => c.addEventListener('change', () => {{
    if (c.checked) estado[c.dataset.estado] = new Date().toLocaleDateString('es-ES'); else delete estado[c.dataset.estado];
    try {{ localStorage.setItem(clave, JSON.stringify(estado)); }} catch (e) {{}}
    pinta(); }}));
  pinta();
  document.querySelectorAll('.cp').forEach(b => b.addEventListener('click', async () => {{
    const t = document.getElementById(b.dataset.copia).textContent;
    try {{ await navigator.clipboard.writeText(t); b.textContent = 'Copiado'; }}
    catch (e) {{ const r = document.createRange(); r.selectNodeContents(document.getElementById(b.dataset.copia));
      const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Seleccionado: cópialo'; }}
    b.classList.add('ok'); setTimeout(() => {{ b.textContent = 'Copiar'; b.classList.remove('ok'); }}, 1800); }}));
}}
</script>
</body></html>'''
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(pagina)
print(OUT, len(locales), 'locales')
