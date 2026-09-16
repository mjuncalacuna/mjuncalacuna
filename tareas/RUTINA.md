# Rutina del correo diario (8:00)

> El otro correo automático, el informe semanal del proyecto Corre con Julia de los
> lunes, tiene su propio fichero: `INFORME-SEMANAL.md`. Comparte con este la forma de
> enviar y la regla de que todo vive en `main`.

Instrucciones para la sesión que dispara la Routine "Correo diario de tareas (8:00)"
todos los días a las 06:00 UTC (8:00 en España, horario de verano).

## Dónde viven los ficheros

**Una sola casa: la rama `main`.** `tareas/tareas.md` y `tareas/RUTINA.md` se leen y se
escriben en `main`, y en ningún otro sitio. Sin ramas de respaldo ni "si no está ahí,
mira en...". Si el fichero no está en `main`, es un fallo que hay que avisar, no un caso
que apañar por otro lado.

## Qué hacer

1. Leer `tareas/tareas.md` y este fichero de `main`. La Routine clona el repositorio al
   empezar cada disparo; si no estuviera clonado, leerlos de `main` por la API de GitHub.
2. Componer el correo (formato abajo) y enviarlo a **dev@correconjulia.com**.
   Asunto: `Tareas — <día de la semana> <D de mes>` (ej. `Tareas — martes 16 de septiembre`).
3. No hace falta responder nada en la sesión ni abrir PRs. Si los ficheros no se pueden
   leer, enviar igualmente un correo corto avisando de ello.

## Cómo se envía

Por orden. La primera vía que funcione.

1. **Resend** (vía principal). `POST https://api.resend.com/emails`, remitente
   `hola@correconjulia.com`, destinatario `dev@correconjulia.com`. El dominio
   correconjulia.com ya está verificado en Resend con SPF y DKIM.
   - Si existe la variable de entorno `RESEND_API_KEY`, va en la cabecera
     `Authorization: Bearer $RESEND_API_KEY`, **referenciando la variable, nunca su valor**.
   - Si no existe, el POST va sin cabecera `Authorization`: la credencial de API del
     entorno se la añade el proxy al salir de la sesión.
   - La clave no se imprime nunca: ni en la respuesta de la sesión, ni en un log, ni en un
     commit. Nada de `echo $RESEND_API_KEY`, `env`, `set -x` ni `curl -v`.
2. **Conector de Gmail** (respaldo). Solo si la Routine lo tiene adjunto y Resend ha fallado.
3. Si no sale por ninguna vía, dejarlo dicho en claro en la sesión (`NO ENVIADO: <motivo>`).
   Nunca fallar en silencio.

### Lo que la Routine necesita tener configurado

Esto se edita en claude.ai → Routines → la Routine → lápiz (**Edit routine**). No se puede
cambiar desde una sesión:

- **Repositorio**: `mjuncalacuna/mjuncalacuna`. Sin él, la sesión no clona nada y no hay
  tareas que leer.
- **Vía de envío**: o una credencial de API para `api.resend.com` en el entorno, o el
  conector de **Gmail** adjunto a la Routine. Sin una de las dos, no hay correo: las
  sesiones de una Routine no heredan los conectores de la sesión que la creó.

## Formato del correo

Texto plano o HTML sencillo, en español de España, escueto. Sin relleno ni ánimos vacíos.

```
Hoy: <3 tareas concretas, las que más pesan o más caducan>

Esta semana
  - Post de LinkedIn: <pendiente / hecho esta semana>
  - <lo que venza o esté esperando respuesta de alguien>

Pendientes
  Trabajo y clientes
    - ...
  Dinero y papeleo
    - ...
  (resto de bloques con tareas pendientes; omitir los bloques vacíos)

Reflexión
  <2-4 líneas>
```

## Cómo elegir el "Hoy"

Tres tareas, no más. Criterio, en este orden:
1. Lo que tiene fecha o depende de terceros (Hacienda, notario, bancos, clientes).
2. Lo que desbloquea dinero (reports Randulfe, cobro de La City).
3. Una tarea pequeña de casa o personal, para cerrar algo cada día.
Rotar: no repetir tres días seguidos la misma tarea pequeña si hay otras equivalentes.

## Post de LinkedIn

Es semanal. Lunes: recordar que toca elegir tema y proponer 2 ideas cortas a partir de lo
que haya en el repositorio o del trabajo de la semana. Viernes: si sigue sin publicarse,
sale en "Hoy" como atrasado.

## Reflexión

Una reflexión corta, distinta cada día. Puede ser una pregunta ("¿qué llevas tres semanas
arrastrando y no quieres mirar?"), una observación sobre la propia lista (tareas que llevan
meses ahí, bloques que crecen) o una idea sobre trabajo, dinero, tiempo o costumbres.
Concreta y con algo que morder. Nada de frases de calendario motivacional.

## Actualizar tareas

Manuel responde al correo o edita `tareas/tareas.md` directamente. Cuando pida marcar algo
como hecho, editar el fichero **en `main`**, mover la tarea a "Hechas" con la fecha y hacer
commit.
