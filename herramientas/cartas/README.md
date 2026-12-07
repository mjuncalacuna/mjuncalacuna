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
