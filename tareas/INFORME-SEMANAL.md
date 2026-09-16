# Informe semanal del proyecto (lunes)

Instrucciones para la sesión que dispara la Routine "Informe semanal del proyecto (lunes)"
todos los lunes a las 07:00 UTC (9:00 en España en verano, 8:00 en invierno).

El proyecto es **Corre con Julia**: `mjuncalacuna/correconjulia`, rama por defecto
`master`, base de datos Supabase `uolzsnyufxwerztiwpqd`. Destinatario del correo:
**dev@correconjulia.com**. Asunto: `Proyecto — semana del <D de mes>`.

## Las dos reglas que ordenan todo lo demás

**1. La base y el repositorio mandan sobre los documentos, este incluido.** Es la regla de
`CLAUDE.md` del proyecto y aquí vale igual. Las tablas, columnas y consultas de abajo son
un punto de partida comprobado el 2026-09-16, no la verdad de hoy. Si una columna ya no
existe, míralo en `information_schema` y dilo en el informe; no lo rellenes de memoria.

**2. Separa lo comprobado de lo supuesto.** Cada afirmación del informe sale de una
consulta, de un fichero o de un comando. Lo que no hayas podido comprobar va etiquetado
como tal, o no va. Un informe de cinco líneas ciertas vale más que uno de treinta con
relleno. Si una sección no tiene nada que decir esta semana, se escribe "sin cambios" y se
pasa a la siguiente.

## Datos de salud: qué no sale nunca en el correo

El cuestionario recoge lesiones y diagnósticos, y la responsable del tratamiento es Julia.
En el informe van **nombres de pila y números agregados**. Nunca: contenido del
cuestionario, texto de un check-in, lesiones, diagnósticos, emails, teléfonos. "Tres
corredoras sin marcar desde el martes" sí; qué le pasa a cada una, no.

## Acceso

- **Supabase**: conector MCP, pasando el ref a pelo —`list_projects` no lo devuelve, está
  en la organización de Julia—. Entra como `supabase_read_only_user`:
  **solo lectura, y solo el proyecto `uolzsnyufxwerztiwpqd`**. Nada de `apply_migration`,
  nada de escribir, nada de tocar los otros proyectos.
- **Repositorios**: `mjuncalacuna/correconjulia` (rama `master`) y
  `mjuncalacuna/mjuncalacuna` (rama `main`, donde vive este fichero). Se clonan al empezar
  el disparo. Si alguno no está, dilo en el informe y sigue con lo que sí tengas.
- **No se escribe en ninguno de los dos.** Ni commits, ni ramas, ni PRs. En
  `correconjulia`, además, empujar a `master` es desplegar a producción.

## Qué lleva el correo

Bloques en este orden. Se omite el que no tenga nada.

### Titulares
Tres a cinco líneas: qué ha cambiado de verdad esta semana y qué es lo siguiente que
pesa. Se escribe al final, cuando ya sabes lo que has encontrado.

### Seguridad
`git log --since='7 days ago'` en `correconjulia` y el estado de lo que ya se sabe que
está abierto. Fijo cada semana, hasta que dejen de ser ciertos:
- La migración **v206** (cierra a `anon` las RPC abiertas por el defecto de Postgres):
  ¿sigue escrita y sin aplicar?
- `ccj-reloj-estado` y `ccj-reloj-mio`: desplegadas y sin código en el repo. ¿Rescatadas?
- Funciones con `verify_jwt` en false por diseño: ¿sigue coincidiendo la lista con
  `supabase functions list`, si puedes ejecutarlo?
- El secreto compartido `x-ccj-cron`: si `CRON_SECRET` y `ccj_cron_secreto` del Vault
  dejan de coincidir, los avisos responden 401 y **nadie se entera**. Señal indirecta y
  comprobable: `cron.job_run_details`.
- Hallazgos nuevos de `docs/auditoria/`.

### Cumplimiento legal
- LSSI art. 10: `terminos.html` y `privacidad.html` siguen sin NIF ni domicilio del
  titular. Mientras falte, sale cada semana en una línea.
- RGPD: ¿el tratamiento que describe `privacidad.html` sigue coincidiendo con lo que hace
  el código? Si en la semana se ha tocado qué se recoge, dónde se guarda o quién lo ve,
  esa línea se revisa.
- Cualquier dato personal que se haya colado en el repositorio.

### Dinero y fiscalidad
- Pagos de los últimos 7 y 30 días: `ccj_pagos` (`importe_eur`, `canal`, `fecha`).
- Cobros vencidos: `ccj_corredoras` con `pagada_hasta < current_date` y `not es_prueba`.
- Gasto de IA: la vista `ccj_saldo_ia` (`restante_usd`, `pct_restante`, `dias_autonomia`,
  `nivel`) y `ccj_uso_ia` de la semana, por `funcion` y `modelo`. Si `dias_autonomia` baja
  de 30, sale en Titulares.
- Lo que haya que guardar para la declaración: facturas de proveedores (Vercel, Supabase,
  OpenAI, Anthropic, Resend), gasto en euros del mes.

### Las corredoras
Con `not es_prueba` siempre.
- Altas y bajas de la semana (`creada_en`, `estado`), y el total por `estado`.
- **En quién hay que hacer foco**: semanas aprobadas solas sin que Julia las revisara,
  check-ins sin responder (`ccj_checkins.revisado`, `respondido_en`), días pautados sin
  marcar, borradores fallidos (`ccj_borradores.motivo_fallo`, `estado`), corredoras sin
  abrir la app. Tres nombres como mucho, con el motivo en media línea.
- **En quién no**: si alguien lleva semanas saliendo en la lista y va bien, se dice y se
  saca. La lista que siempre crece deja de leerse.
- Embudo: `ccj_leads` por `estado`, llamadas agendadas de la semana que viene
  (`llamada_agendada_en`), descartadas y por qué.

### Seguimientos pendientes
- `ccj_seguimiento` con `volver_el <= current_date`: a quién toca volver y desde cuándo.
- `ccj_leads` con `recordatorio_en` vencido y sin `descartada_en`.
- `ccj_tareas` de Julia: abiertas, y las que tienen `vence_el` pasado.

### Pendiente de lanzar
Lo escrito y no desplegado, que es donde se pierde el trabajo:
- Migraciones en `supabase/migrations/` aplicadas a mano o no —la base manda, y
  `supabase_migrations.schema_migrations` miente por omisión—.
- Edge Functions con carpeta en el repo y cambios sin desplegar.
- Diferencias entre `origin/master` y lo que sirve la web (comparar hashes).
- Ramas `app-*` y demás sin fusionar, con cuántos días llevan abiertas.

### Lo que falta por medir
Decisiones que se están tomando a ojo porque no hay dato: retención semana a semana,
cuántas llegan a la semana 8, cuánto tarda el generador, cuántos borradores fallan al
primer intento, coste de IA por corredora y mes, de dónde vienen las altas. Una o dos por
semana, con la consulta o el evento que haría falta, no una lista de deseos.

### Diseño y herramientas
- Qué se ha tocado de diseño esta semana y qué quedó a medias.
- **Una** herramienta o técnica concreta que encaje, con el porqué en dos líneas y qué
  costaría probarla. La restricción es dura y no se negocia sola: **estáticos sin build,
  cinco HTML con el CSS y el JS dentro, sin bundler y sin una sola dependencia de npm**.
  Lo que quepa ahí (una API del navegador, CSS moderno, algo que se sirva desde un CDN
  como un fichero) vale; lo que exija un paso de compilación se propone diciendo
  claramente que rompe la regla, o no se propone. Nada de listas de frameworks de moda.

### Una cosa que nadie está mirando
Cierra con una: algo que lleva semanas en el mismo sitio, un supuesto que ya no se
sostiene, una tabla que crece sin que nadie la lea, un riesgo que se ha normalizado.
Distinta cada semana. Concreta, con lo que la respalda.

## Consultas de partida

Comprobadas el 2026-09-16 contra `uolzsnyufxwerztiwpqd`. Punto de partida, no evangelio.

```sql
-- pulso general
select (select count(*) from ccj_corredoras where not es_prueba)                     as corredoras,
       (select count(*) from ccj_seguimiento where volver_el <= current_date)        as seguim_vencidos,
       (select count(*) from ccj_tareas where estado <> 'hecha')                     as tareas_abiertas,
       (select count(*) from cron.job)                                               as crons,
       (select count(*) from cron.job_run_details
         where status <> 'succeeded' and start_time >= now() - interval '7 days')    as crons_fallidos_7d;

-- corredoras por estado, y altas de la semana
select estado, count(*) from ccj_corredoras where not es_prueba group by 1 order by 2 desc;
select nombre, estado, creada_en from ccj_corredoras
 where not es_prueba and creada_en >= now() - interval '7 days' order by creada_en;

-- cobros vencidos
select nombre, pagada_hasta, producto from ccj_corredoras
 where not es_prueba and pagada_hasta < current_date order by pagada_hasta;

-- gasto de IA
select * from ccj_saldo_ia;
select funcion, modelo, count(*) llamadas, round(sum(coste_usd)::numeric, 2) usd
  from ccj_uso_ia where creada_en >= now() - interval '7 days' group by 1,2 order by usd desc;

-- seguimientos y recordatorios vencidos
select s.volver_el, s.nota, c.nombre from ccj_seguimiento s
  left join ccj_corredoras c on c.id = s.corredora_id
 where s.volver_el <= current_date order by s.volver_el;

-- check-ins sin responder
select count(*) from ccj_checkins where revisado is not true and creada_en >= now() - interval '30 days';

-- borradores fallidos
select estado, motivo_fallo, count(*) from ccj_borradores
 where generado_en >= now() - interval '7 days' group by 1,2;
```

## Cómo se envía

Igual que el correo diario: ver la sección "Cómo se envía" de `RUTINA.md`. Resend primero
(`hola@correconjulia.com` → `dev@correconjulia.com`), conector de Gmail de respaldo, y si
no sale por ninguna vía, `NO ENVIADO: <motivo>` en claro. La clave no se imprime nunca.
