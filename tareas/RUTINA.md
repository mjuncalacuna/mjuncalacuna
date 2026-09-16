# Rutina del correo diario (8:00)

Instrucciones para la sesión que dispara la Routine "Correo diario de tareas (8:00)"
todos los días a las 06:00 UTC (8:00 en España, horario de verano).

## Qué hacer

1. Leer `tareas/tareas.md` de este repositorio (rama `main`; si no está ahí, rama
   `claude/daily-tasks-email-r3025v`).
2. Componer el correo (formato abajo) y enviarlo con Gmail a **manueljuncalacuna@gmail.com**.
   Asunto: `Tareas — <día de la semana> <D de mes>` (ej. `Tareas — martes 16 de septiembre`).
3. No hace falta responder nada en la sesión ni abrir PRs. Si el fichero de tareas no se
   puede leer, enviar igualmente un correo corto avisando de ello.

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
como hecho, editar el fichero, mover la tarea a "Hechas" con la fecha y hacer commit.
