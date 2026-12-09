# Publicar y añadir propuestas

Un solo proyecto de Netlify (`manueljuncal`) sirve todas las propuestas, con el
dominio `tucartanueva.com` (pendiente de comprar y apuntar al proyecto). El
directorio `web/` es la raíz del sitio, así que **cada carpeta es una URL**:

```
web/
  index.html            → tucartanueva.com/          (portada: quién soy y el servicio)
  ejemplo/index.html    → tucartanueva.com/ejemplo   (Taberna Ejemplo, un local inventado)
  osmaristas/index.html → tucartanueva.com/osmaristas
  laestafeta/index.html → tucartanueva.com/laestafeta
  la-pipa-tapas/…       → tucartanueva.com/la-pipa-tapas
  padal-da-santina/…    → tucartanueva.com/padal-da-santina
                          y su propuesta en /padal-da-santina/propuesta/
  hangar-218/…          → tucartanueva.com/hangar-218
  casa-pepe/index.html  → tucartanueva.com/casa-pepe
```

El nombre de la carpeta es la URL: en minúsculas, sin acentos y con guiones.

La portada presenta el servicio con un vídeo demo (`web/video/`, se graba con
`herramientas/video/grabar.js`; los pósters y `web/img/og.jpg` salen de
`herramientas/video/poster.js`) y la carta de ejemplo inventada, y no enlaza
ninguna propuesta a propósito. Cada cliente ve su URL y nada más, y quien llegue a la raíz no se
entera de a quién más le has presentado algo. Netlify no lista directorios, así
que las carpetas tampoco se pueden husmear; una ruta que no exista da 404.

## Añadir un restaurante

1. Crea `web/<slug>/index.html` con la propuesta (con `herramientas/cartas`,
   ver su README).
2. `git push`. Si el repo está enlazado con Netlify, se publica solo; si no,
   arrastra el contenido de `web/` a la pestaña Deploys del proyecto.

## El documento tiene que estar completo

Las propuestas se generan como fragmento para el Artifact de Claude, que ya
aporta el `<head>`. El fichero que se publica en Netlify **no**, así que
`build_site.py` lo envuelve con:

- `<!doctype html>`, o el navegador entra en quirks mode.
- `<meta name="viewport">`, sin el cual el móvil maqueta a 980 px y encoge
  la página hasta dejarla ilegible.
- `<meta charset>`, `theme-color`, favicon y `robots: noindex`.

El `noindex` es deliberado: mientras es una propuesta no interesa que Google
la indexe bajo tu dominio y le haga sombra al restaurante. Cuando el cliente
la compre y pase a su dominio, se quita.
