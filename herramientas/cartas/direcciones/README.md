# Tres direcciones de carta (prototipos)

Prototipos con los datos de Padal da Santiña para elegir el nuevo diseño de las cartas:

- `a/` Escaparate de noche: fondo oscuro, portada con la foto del local, fotos a sangre (una grande, dos en pareja).
- `b/` Carta a dos tintas: azul petróleo y amarillo sobre papel con grano, índice, láminas y cabecera con la sección en curso.
- `c/` App del local: ficha del sitio, filtros rápidos, buscador y lista para apuntar platos con el total.

Se abren directamente desde el repo (`file://`). Estados para capturas por hash:
`#plato-pulpo`, `#alergenos`, `#filtro-crustaceos-moluscos`, y en C `#lista-pulpo-taco-abrir` y `#buscar-gamba`.

## `noche/`: variantes del Escaparate de noche (la elegida)

Un solo motor (`locales.js`, `core.js`, `noche.js`, `noche.css`) y una página por combinación. Cada página fija
`CFG = { local, layout }`:

- `local`: `padal`, `pipa` o `hangar`. Datos, colores, letras, marca y pie salen de `locales.js`.
- `layout`: `noche` (una foto grande y dos en pareja), `pantalla` (cada foto a pantalla completa, con contador)
  o `estante` (fotos en una fila que se desliza de lado y el resto en lista).

Páginas: `noche-padal`, `pantalla-padal`, `estante-padal`, `noche-pipa`, `estante-pipa`, `noche-hangar`.
Hashes: los de arriba y `#indice` (índice de secciones con miniaturas, que también abre la cabecera de cada sección).
Los platos con tamaños (`p` como lista, en Hangar) enseñan los tres precios en fichas y «desde» en las vistas cortas.
