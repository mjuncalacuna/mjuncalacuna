# Generador de cartas

Monta una carta digital con el diseño «Noche»: portada con la foto del local,
platos con foto grande, filtro de alérgenos e idiomas, con el color y las
tipografías de cada local.

- `carta.html`: la plantilla, con huecos `__X__` (título, fuentes, CSS, iconos,
  carta y motor). `carta.py` lo junta todo en un único `index.html`.
- `noche/`: el motor (`core.js` con idiomas, filtro y hojas; `noche.js` con el
  pintado) y su CSS (`noche.css`). Lo usan también los prototipos de
  `direcciones/noche/`.
- `icons.svgfrag`: los 14 iconos de alérgenos.
- `<slug>/conf.py`: nombre, fuentes, favicon, CSS extra y `noche=dict(...)`
  con idiomas, calle, dirección, lema, marca, pie, notas y `tema` (colores,
  tipografías, mayúsculas, `hk` para escalar titulares muy anchos). También
  qué foto va con cada plato y cuál es la portada. Los textos en tres idiomas
  van como tupla `(es, gl, en)`.
- `<slug>/data.js`: la carta (`D` con los platos, `MENU` con las secciones y
  `HERO_IMG` con la portada).
- `<slug>/*.d`: el logo vectorizado, si lo hay.
- `ejemplo/`: la carta de Taberna Ejemplo, un local inventado que sale en la
  portada y en el vídeo demo, en español e inglés. Sus fotos son de Wikimedia
  Commons con licencia libre (CC BY, CC BY-SA o dominio público) y los
  créditos van en el pie (`conf.py`). `carta_imagen.py` maqueta su «antes».

## Uso

```
python3 herramientas/cartas/carta.py <slug>                    # → web/<slug>/index.html
python3 herramientas/cartas/fotos.py <slug> <carpeta de fotos>  # → web/<slug>/img/
```

Las fotos se bajan antes de la ficha del local en Google Maps, numeradas
`01.jpg`, `02.jpg`…; `conf.py` dice cuál va con cada plato y cuál es la portada.

## Datos de un plato

```js
id:{ img:"img/id.webp", n:L(es,gl,en), u:L("8 uds.",…), p:12.5, d:L(…), al:["gluten","lacteos"] }
```

- `p`: número, `null` (según mercado) o `[[etiqueta, precio], …]` para
  varios tamaños.
- `al`: alérgenos declarados por el local; `null` si no declara ninguno (la
  carta lo marca como «sin declarar» y el filtro nunca lo da por apto).

## Propuesta para el local

Con la carta ya generada, la propuesta es la página que se manda al local:
cortinilla entre su carta de hoy y la nueva, qué cambia, qué falta por
confirmar, botón y QR para probarla, y aviso de que no es su web oficial.

```
python3 herramientas/cartas/propuesta.py <slug> [--capturas]   # → web/<slug>/propuesta/
```

- `<slug>/propuesta.json`: dirección de su carta actual (`antes.url`, y
  `antes.sel` o `antes.clic` si hay que bajar o pulsar para verla), correo,
  Instagram, la frase del problema para el correo (`gancho`), una nota
  opcional (`extra`), los cambios (`[hoy, nueva]`) y lo pendiente.
- `capturas.js` hace las capturas de móvil con Playwright (las repite con
  `--capturas`; con `--despues` solo las de la carta nueva) y la imagen de
  1200×630 `antes-despues.jpg`, que sirve para el correo y para la vista previa
  del enlace en WhatsApp.
- La página es oscura, con los colores, fuentes y foto del local; el botón
  principal es WhatsApp y no lleva precio.
- Vídeo antes/después del local: `node herramientas/video/grabar.js <slug>` y
  `… <slug> vertical` graban su carta de hoy (`.capturas/antes.png`) frente a la
  nueva, con su nombre, en `web/<slug>/propuesta/video(-vertical).mp4`. Si
  existe, `propuesta.py` lo pone debajo del inicio de la página.
- `defectos` en `propuesta.json`: los de su carta de hoy que salen en el vídeo,
  cada uno con una cruz roja, ordenados de más a menos grave. Los importantes
  llevan una explicación (`["Faltan alérgenos", "El pulpo no marca moluscos."]`)
  y se quedan más rato en pantalla; los menores van solos (`["Solo en español"]`).
  Solo defectos reales y que importen al cliente: no hay que rellenar.
- El texto del correo queda en `<slug>/.capturas/correo.txt` y `.html` (fuera
  del repositorio). La imagen va dentro del correo, enlazada a la propuesta.
- Requiere Pillow y segno (`pip install pillow segno`).

## Entrega: enlace y QR para las mesas

La carta queda en `https://tucartanueva.com/<slug>/` (la dirección está en
`sitio.py`). Esa dirección no cambia: si un local lo deja, se redirige a donde
diga y sus QR impresos siguen valiendo.

```
python3 herramientas/cartas/qr.py <slug>   # → <slug>/.capturas/qr-mesas.pdf
```

A4 de dos páginas, en negro sobre blanco con el logo y las fuentes del local:
doce pegatinas de 6 × 6 cm y dos carteles de mesa A5. Se manda al local junto
con el enlace, para que lo pegue en su ficha de Google, en Instagram y en su
web. Los cambios de la carta (platos, precios, fotos) los piden por WhatsApp y
se publican regenerando la carta con `carta.py`.

## Mandarla por Instagram

```
python3 herramientas/cartas/dm.py <slug>   # → <slug>/.capturas/dm.jpg y dm.txt
```

- `dm.jpg` (1080×1350): «Vuestra carta, antes y después», con su carta de hoy y
  sus tres defectos principales (los de `defectos` que llevan explicación) frente
  a la nueva.
- `dm.txt`: el primer mensaje, que va con la imagen y sin enlace, y el segundo,
  con el enlace a la propuesta, que solo se manda si contestan que sí.
- Un mensaje por local y ninguno de recuerdo; como mucho 15–20 al día para que
  Instagram no limite la cuenta.

```
python3 herramientas/cartas/envios.py [slug …]   # → .envios/ (todos los que tengan dm.json)
```

Hoja de envíos para publicar como artefacto: por cada local, la imagen del DM, los
mensajes con botón de copiar, su chat de Instagram, su carta de hoy para comprobar
el aviso, una casilla de «Enviado» y el vídeo de la propuesta.

```
python3 herramientas/cartas/artefacto.py [slug …]   # → .artefactos/<slug>/
```

Mientras no haya dominio, cada propuesta se publica como artefacto de Claude (con su
carta para probar en `carta/`, marcada como propuesta) y se comparte con enlace
público. Los enlaces van en `.artefactos/enlaces.json` ({"slug": "url"}) y
`envios.py` los pone en el segundo mensaje.
- Si se rellena `INSTAGRAM` en `sitio.py`, la firma de la propuesta enlaza a esa
  cuenta; si no, va sin enlace (ya no enlaza a la portada del sitio).
