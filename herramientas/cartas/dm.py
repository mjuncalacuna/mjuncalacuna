"""Kit para mandar la propuesta de un local por mensaje directo de Instagram.

uso: python3 herramientas/cartas/dm.py <slug>
  → <slug>/.capturas/dm.jpg   imagen 1080×1350: su carta de hoy, con sus defectos, junto a la nueva
  → <slug>/.capturas/dm.txt   el primer mensaje (sin enlace) y el segundo (con el enlace, solo si contestan que sí)
  → <slug>/.capturas/dm.json  lo mismo, para envios.py

Usa las capturas de capturas.js (antes.png y despues-portada.png) y los «defectos» de propuesta.json.
"""
import sys, os, json, html, runpy, subprocess
from sitio import BASE

H = os.path.dirname(os.path.abspath(__file__))
slug = sys.argv[1]; D = f'{H}/{slug}'; CAP = f'{D}/.capturas'
C = runpy.run_path(f'{D}/conf.py')['C']; N = C['noche']
P = json.load(open(f'{D}/propuesta.json', encoding='utf-8'))
for f in ('antes.png', 'despues-portada.png'):
    if not os.path.exists(f'{CAP}/{f}'): sys.exit(f'Falta {CAP}/{f}: node herramientas/cartas/capturas.js {slug}')
esc = html.escape
langs = N.get('langs', ['es', 'gl', 'en'])
# los defectos importantes (los que llevan explicación) van con cruz; enfrente, lo que cambia con la carta nueva
malos = [d[0] for d in P.get('defectos', []) if len(d) > 1][:3]
buenos = ['Se lee sin ampliar', 'Alérgenos con su nombre', 'Con fotos' + (f' y en {len(langs)} idiomas' if len(langs) > 1 else '')]
X = '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#c8412e"/><path d="M11 11l10 10M21 11 11 21" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></svg>'
V = '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#0b0b0b"/><path d="M10 16.5l4 4 8-9" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
lista = lambda xs, ic: ''.join(f'<li>{ic}<span>{esc(x)}</span></li>' for x in xs)
pag = f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@500;600;700&display=swap">
<style>
*{{box-sizing:border-box}} html,body{{margin:0;width:1080px;height:1350px;background:#fff;color:#0b0b0b;font-family:Geist,sans-serif;overflow:hidden}}
.top{{padding:64px 64px 0}} .para{{font:500 30px/1.2 Geist;margin:0 0 10px}}
h1{{font:700 64px/1 Geist;letter-spacing:-.045em;margin:0}} h1 em{{font-style:normal;color:#c8412e}}
.cols{{display:grid;grid-template-columns:1fr 1fr;gap:44px;padding:52px 64px 0}}
.lab{{font:700 30px/1 Geist;letter-spacing:-.03em;margin:0 0 18px}} .nueva .lab{{color:#c8412e}}
.ph{{height:760px;border:11px solid #0b0b0b;border-radius:48px;overflow:hidden;background:#0b0b0b;box-shadow:0 30px 60px -36px rgba(0,0,0,.5)}}
.ph img{{width:100%;height:100%;object-fit:cover;object-position:top;display:block}}
ul{{list-style:none;margin:30px 0 0;padding:0;display:flex;flex-direction:column;gap:14px}}
li{{display:flex;align-items:center;gap:13px;font:600 27px/1.15 Geist;letter-spacing:-.025em}} li svg{{flex:none;width:32px;height:32px}}
</style></head><body>
<div class="top"><p class="para">Para el equipo de {esc(C['name'])}</p><h1>Vuestra carta, <em>antes y después</em></h1></div>
<div class="cols">
  <div><p class="lab">Hoy</p><div class="ph"><img src="antes.png" alt=""></div><ul>{lista(malos, X)}</ul></div>
  <div class="nueva"><p class="lab">Con la carta nueva</p><div class="ph"><img src="despues-portada.png" alt=""></div><ul>{lista(buenos, V)}</ul></div>
</div></body></html>'''
open(f'{CAP}/dm.html', 'w', encoding='utf-8').write(pag)
subprocess.run(['node', f'{H}/foto.js', f'{CAP}/dm.html', f'{CAP}/dm.jpg', '1080', '1350'], check=True)
# El primer mensaje empieza por algo concreto de su carta, para que no lo ignoren: lo que se lee en
# «Solicitudes de mensajes» es la primera línea. Si les falta algún alérgeno (el defecto «Faltan alérgenos»),
# ese es el gancho: les avisas de un fallo real antes de ofrecer nada. Si no, lo que ve un cliente en el móvil.
falta = next((d[1] for d in P.get('defectos', []) if len(d) > 1 and d[0].lower().startswith('faltan alérgenos')), '')
cierre = 'Soy Manuel, de Pontevedra. Si no os interesa, decídmelo y no os escribo más.'
cliente = (f"Hola, equipo de {C['name']}. He intentado leer vuestra carta desde el móvil y hay que ampliar mucho para ver "
           f"los platos y los alérgenos. Os he preparado cómo quedaría bien hecha, con fotos y los alérgenos claros "
           f"(la de la derecha). ¿Os la paso para que la probéis?\n\n{cierre}")
aviso = (f"Hola, equipo de {C['name']}. Un aviso sobre vuestra carta: {falta[0].lower() + falta[1:]} Es fácil de arreglar, "
         f"pero con los alérgenos mejor no arriesgar.\n\nRevisándola, os he preparado una versión nueva para el móvil, con fotos "
         f"y los alérgenos claros (la de la derecha). ¿Os la paso para que la veáis?\n\n{cierre}") if falta else ''
txt = (f"Manda primero el texto y después la imagen dm.jpg: así lo primero que leen es el texto, no «ha enviado una foto».\n\n"
       f"1) Primer mensaje{' (con el aviso de alérgenos; el otro, de reserva)' if aviso else ''}:\n\n{aviso or cliente}\n\n"
       + (f"   De reserva:\n\n{cliente}\n\n" if aviso else '')
       + f"2) Solo si contestan que sí:\n\nAquí la tenéis: {BASE}/{slug}/propuesta/\n"
         f"Tocad un plato para ver sus alérgenos y probad el filtro. Si os gusta, me decís y la dejamos lista.\n")
open(f'{CAP}/dm.txt', 'w', encoding='utf-8').write(txt)
segundo = (f'Aquí la tenéis: {BASE}/{slug}/propuesta/\n'
           'Tocad un plato para ver sus alérgenos y probad el filtro. Si os gusta, me decís y la dejamos lista.')
json.dump({'primero': aviso or cliente, 'reserva': cliente if aviso else '', 'segundo': segundo, 'comprobar': falta},
          open(f'{CAP}/dm.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'{CAP}/dm.jpg\n{CAP}/dm.txt')
