# Generador de cartas

Monta una carta digital con el mismo sistema que la de La Estafeta (barra de
secciones, fichas con foto, filtro de alérgenos y tres idiomas), con la marca
de cada local.

- `base.html`: la plantilla común, sacada de la de La Estafeta, con huecos
  `__X__` para colores, tipografías, logo, textos y carta.
- `icons.svgfrag`: los 14 iconos de alérgenos.
- `<slug>/conf.py`: marca del local (colores, fuentes, logo, portada,
  contacto, textos de la intro y qué foto va con cada plato).
- `<slug>/data.js`: la carta (`D` con los platos y `MENU` con las secciones).
- `<slug>/*.d`: el logo vectorizado, si lo hay.
- `ejemplo/`: la carta de Taberna Ejemplo, un local inventado que sale en la
  portada y en el vídeo demo. `carta_imagen.py` maqueta su «antes» como imagen.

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
  `--capturas`) y la imagen de 1200×630 `antes-despues.jpg`, que sirve para el
  correo y para la vista previa del enlace.
- El texto del correo queda en `<slug>/.capturas/correo.txt` y `.html` (fuera
  del repositorio). La imagen va dentro del correo, enlazada a la propuesta.
- Requiere Pillow y segno (`pip install pillow segno`).
