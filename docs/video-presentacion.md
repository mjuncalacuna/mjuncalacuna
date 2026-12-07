# Vídeo de presentación para la portada

La portada lleva ahora un vídeo demo sin voz (`web/video/demo.mp4` y
`demo-vertical.mp4`, grabados con `herramientas/video/grabar.js`). La idea es
sumarle tu presentación: tú hablando a cámara unos segundos y, mientras
explicas, la demo.

## Guion (unos 45 segundos)

> Hola, soy Manuel Juncal y hago cartas digitales para restaurantes.
>
> Seguro que te ha pasado: entras en la web de un restaurante, abres la carta y
> es una foto o un PDF. Tienes que ampliar, moverte de un lado a otro, y los
> alérgenos son unos iconos diminutos que nadie entiende.
>
> Lo que hago es pasar tu carta a una página pensada para el móvil: se lee sin
> ampliar, cada plato lleva sus alérgenos escritos y el cliente marca lo que no
> puede comer para ver al momento qué puede pedir. En varios idiomas y con la
> imagen de tu local.
>
> Y sin arriesgar nada: me pasas tu carta, te preparo una propuesta con tus
> platos y la pruebas en el móvil antes de decidir.
>
> Si te interesa, escríbeme. Tienes mi correo aquí abajo.

## Cómo grabarlo

- Con el móvil en **vertical**, a la altura de los ojos y apoyado (trípode o
  una pila de libros). Si quieres también la versión de ordenador, graba otra
  toma en horizontal.
- Luz de frente o de lado: una ventana delante de ti, nunca detrás.
- Un sitio sin eco. Si tienes un micro de solapa, mejor; si no, habla cerca
  del móvil.
- Varias tomas cortas, una por párrafo, valen más que una larga.

Con el vídeo grabado, se monta con `ffmpeg`: tu presentación al principio, la
demo mientras hablas de la carta y el cierre con el correo, con subtítulos
incrustados (el vídeo arranca sin sonido en la portada).
