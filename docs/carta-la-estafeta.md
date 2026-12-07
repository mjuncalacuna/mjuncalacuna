# Carta digital — La Estafeta

Rediseño de la carta de **La Estafeta** (tapería, Praza Celso García de la
Riega, 4, Pontevedra), como alternativa a la versión servida hoy en
`laestafeta.clickcarta.com`.

Es una única página estática: `web/laestafeta/index.html`. Sin build y sin
dependencias; solo carga las fuentes de Google Fonts.

## Cómo está montada

- **Portada tipográfica** en verde botella con el escudo y el rótulo de la
  casa, vectorizados a partir de su logotipo (nítidos a cualquier tamaño y
  sin peso de imagen).
- **Fondo claro, tipo carta impresa**: se lee bien en terraza y a pleno sol.
- **Barra fija** con las seis secciones (Ensaladas, Raciones, Postres,
  Blancos, Tintos, Espumosos), marca de la sección activa y salto suave.
- **Platos en lista**: nombre, precio con guía de puntos, descripción y
  alérgenos con icono y nombre, todo a la vista sin tocar nada.
- **Filtro de alérgenos**: el cliente marca lo que no puede tomar y la carta
  apaga los platos que lo llevan, marca con un punto verde los aptos y avisa
  de los que no tienen alérgenos declarados (nunca los da por aptos).
- **Vinos agrupados por zona** y ordenados de menor a mayor precio; a dos
  columnas en pantallas anchas.
- **Español, galego e inglés**, incluidas las descripciones de los platos.

## Datos

Todo el contenido está en `const D` (platos) y `const MENU` (secciones,
grupos y vinos), extraído de la carta actual: 27 platos y 181 vinos.

## Fotos

La carta actual no tiene fotos. La página está preparada para llevarlas:

- Plato: añadir `img:"img/pulpo.webp"` a su entrada en `D`. La fila muestra
  la miniatura y al tocarla se abre la ficha con la foto grande.
- Portada: poner la ruta en `HERO_IMG`; el escudo pasa a ir sobre la foto.

Las imágenes pueden ir en `web/laestafeta/img/` (se sirven desde el mismo
dominio).

## Qué corrige respecto a la carta actual

- Entradas vacías o huérfanas del gestor (títulos sin precio, una
  descripción suelta «garnacha tintorera», un precio de 70 € sin vino).
- Alérgenos colgados del plato equivocado: los de la ensalada mixta (huevo,
  pescado, sulfitos) aparecían bajo la ensalada simple.
- El rosado Domine estaba metido dentro del título «Otras D.O.».
- El Barolo estaba en D.O. Toro y el Rioja blanco y el Nelin blanco entre los
  tintos; ahora cada uno está en su sitio.
- Mayúsculas y nombres normalizados («GranBazán», «MALleolus», «Sandro
  Dessi», «Expressoes», «Solomillo de ternera de patatas»…).

## Pendiente (depende del cliente)

- **Alérgenos a confirmar**:
  - Calamares, chipirones y pulpo vienen declarados como *pescado*, no como
    *moluscos* (los cefalópodos son moluscos según el Reglamento 1169/2011).
  - El flan de huevo solo declara *huevo*; lo normal es que lleve leche.
  - Sin declarar: ensalada simple, tarta de queso fría y las cinco carnes.
- **Fotos** del local y de los platos.
- **Horario**: no figura en la carta actual.
