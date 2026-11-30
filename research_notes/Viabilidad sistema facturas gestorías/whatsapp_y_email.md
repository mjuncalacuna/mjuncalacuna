# Canal de entrada: WhatsApp Business Platform (Cloud API) y email para un servicio de recogida de facturas de gestorías (España, nov. 2026)

> Nota de método (leer primero): investigación hecha el 30-nov-2026. Desde esta sesión NO se pudo abrir directamente developers.facebook.com ni la mayoría de webs (bloqueo de red del entorno); todo procede de resultados de búsqueda web que citan esas páginas. Las cifras de Meta para España (EUR) proceden de blogs/vendors que dicen reproducir el rate card oficial; no se ha podido leer el rate card de Meta. Donde una cifra solo aparece en fuentes de terceros se indica "(tercero)". Antes de fijar precios al cliente hay que verificar en: developers.facebook.com/documentation/business-messaging/whatsapp/pricing y en el rate card CSV/XLS de Meta.

## 1. Recepción de mensajes y ficheros por Cloud API (tipos, tamaños, varios ficheros, descarga y retención)

### Takeaway
La Cloud API recibe automáticamente por webhook fotos (JPEG/PNG, máx. 5 MB) y documentos (PDF, Office, txt; máx. 100 MB); cada fichero llega como un mensaje/webhook independiente (un "álbum" de 5 fotos = 5 eventos), y el fichero hay que descargarlo uno mismo con el media ID (URL temporal ~5 min; Meta lo guarda ~30 días). La promesa (a) "recibir mensajes y ficheros automáticamente" es técnicamente cierta.

### Cited Findings
- Límites de media en Cloud API: imágenes JPEG/PNG máx. 5 MB; vídeo 16 MB; documentos 100 MB; "el tamaño máximo soportado para un mensaje multimedia en Cloud API es 100 MB" — [Meta, Media reference (vía snippet de búsqueda)](https://developers.facebook.com/docs/whatsapp/cloud-api/reference/media/); [Meta, business-phone-numbers/media](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/media); [Ziync (tercero)](https://www.ziync.com/blogs/whatsapp-business-api-media-limits)
- Formatos de documento soportados: .pdf (application/pdf), .doc, .docx, .xls, .xlsx, .ppt, .pptx, .txt, máx. 100 MB — [Ziync (tercero)](https://www.ziync.com/blogs/whatsapp-business-api-media-limits); [dmly (tercero)](https://dmly.io/whatsapp-file-size-guide/)
- Un fichero que supera el límite genera un webhook con código de error 131052 — [Meta, business-phone-numbers/media (vía snippet)](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/media)
- La URL de descarga de un media tiene validez de 5 minutos (hay que pedirla con el media ID y descargar enseguida) — [WaChamp (tercero)](https://wachamp.com/blogs/whatsapp-api-media-handling-storage)
- Retención: "todos los ficheros enviados por esta API están cifrados y persisten 30 días"; media ID válido 30 días para IDs devueltos por la API y 7 días para IDs recibidos en webhooks (tercero citando a Meta) — [WaChamp (tercero)](https://wachamp.com/blogs/whatsapp-api-media-handling-storage)
- Varios ficheros a la vez: cuando el usuario manda 2-3 imágenes juntas llegan como webhooks separados — [Comunidad n8n](https://community.n8n.io/t/how-to-handle-multiple-whatsapp-images-in-one-workflow-execution/271976); Twilio también separa cada fichero en un mensaje individual — [Twilio Support](https://support.twilio.com/hc/en-us/articles/50592895951387-Missing-Media-Attachments-in-onMessageAdd-and-onMessageAdded-Webhooks)
- Discrepancia menor: límites de stickers WebP contradictorios entre fuentes (100 KB/500 KB) — irrelevante para facturas — [Ziync](https://www.ziync.com/blogs/whatsapp-business-api-media-limits) vs [dmly](https://dmly.io/whatsapp-file-size-guide/)
- Herramientas no-code: el nodo WhatsApp Business Cloud de n8n tiene operaciones de media Upload/Download/Delete; el nodo WhatsApp Trigger recibe eventos y registra el webhook en la app de Meta al publicar el flujo — [n8n docs nodo](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp); [n8n docs trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.whatsapptrigger/). En Make se reportan errores (code 100, subcode 33) al descargar media con número de test en modo desarrollo — [Comunidad Make](https://community.make.com/t/whatsapp-cloud-api-media-download-fails-code-100-subcode-33-despite-correct-token-and-permissions/113293)

### Inferences
- 5 MB por imagen basta para fotos de tickets (WhatsApp comprime las fotos enviadas como "foto"); PDFs de facturas (<1 MB típicamente) quedan muy lejos de 100 MB.
- El sistema debe: (1) agrupar eventos que llegan juntos (ventana de unos segundos por remitente) para responder con un único acuse ("Recibidas 3 facturas") y no gastar un mensaje por foto; (2) descargar y copiar a almacenamiento propio en el momento (no depender de los 30 días de Meta); (3) tratar los formatos no listados (p. ej. HEIC enviado como documento, ZIP, XML de factura electrónica) como posible error/rechazo — no verificado.
- La calidad de la foto ("borrosa") NO la evalúa WhatsApp; la promesa "la foto está borrosa" depende de un modelo propio de visión/OCR, no de la API.

### Gaps
- No se pudo leer la página oficial de Meta para confirmar qué ocurre con documentos de tipos no listados (p. ej. .xml de Facturae, .heic, .zip) en mensajes entrantes (¿llegan como `document` con su mime_type o como `unsupported`?).
- No se confirmó el campo `filename`/`caption` en documentos entrantes ni el comportamiento exacto de "álbumes" en Cloud API (la fuente Whapi describe álbumes con mensaje padre, pero Whapi es una API no oficial, no Cloud API).

## 2. ¿Puede la gestoría usar su número de WhatsApp EXISTENTE? Coexistencia (App Business + Cloud API) en España/UE

### Takeaway
Sí, probablemente: la "coexistencia" permite conectar a la Cloud API un número que ya se usa en la app WhatsApp Business (v2.24.17+) sin perder la app; fuentes de 2025 decían que la UE estaba excluida, pero fuentes posteriores afirman que desde oct-2025 los 27 Estados de la UE están soportados (no confirmado con fuente primaria de Meta). Tiene limitaciones (grupos no sincronizados, hay que abrir la app cada ~2 semanas, rendimiento limitado) y riesgos de convivencia bot/humano en el mismo chat; un número nuevo dedicado es la opción más limpia.

### Cited Findings
- Meta documenta el onboarding de usuarios de la app WhatsApp Business vía Embedded Signup: la cuenta se convierte en cuenta compatible, conserva su ID, se omite el paso de registro del número; requiere app Business v2.24.17 o superior — [Meta, Onboard WhatsApp Business app users (vía snippet)](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users/)
- Disponibilidad UE contradictoria: a 13-sep-2025 UE/EEE/UK no soportados en el flujo de coexistencia; una guía posterior afirma que en octubre de 2025 se añadieron los 27 Estados de la UE y que la coexistencia está habilitada por defecto en países soportados — [ChakraHQ (tercero)](https://chakrahq.com/article/whatsapp-coexistence-live-eu-uk-europe-whatsapp-business-for-api-live); en contra, la guía de YCloud lista la UE como región no habilitable — [YCloud (tercero)](https://www.ycloud.com/blog/whatsapp-business-app-coexistence-meta-update)
- Requisitos/limitaciones (vendors): el número debe estar ya activo en la app (una fuente: ≥7 días de uso); sincronización del historial en 24 h durante el onboarding (si no, se desconecta y hay que repetir); historial sincronizado ~6 meses y media de más de 14 días no se sincroniza; grupos, llamadas, catálogo y estados no funcionan vía API; las plantillas (marketing/utility) solo salen por la API — [8x8 Developer](https://developer.8x8.com/connect/docs/whatsapp/whatsapp-business-app-coexistence/); [Chatarmin](https://chatarmin.com/en/blog/whatsapp-coexistence); [Dualhook](https://dualhook.com/whatsapp-coexistence-limitations); [SalesHiker](https://saleshiker.com/kb/whatsapp-coexistence-connect-whatsapp-business-apps-to-whatsapp-api/limitations-of-whatsapp-co-existence-business-app-cloud-api/)
- Hay que abrir la app Business periódicamente: "al menos una vez cada 13 días" según una guía; otras dicen 14 días o 10-12 días — [Chatarmin](https://chatarmin.com/en/blog/whatsapp-coexistence); [TimelinesAI](https://timelines.ai/whatsapp-coexistence-account-setup-guide)
- Throughput: 20 mensajes/s en Cloud API para números en coexistencia (incluye entrantes y salientes) — [Telnyx docs](https://developers.telnyx.com/docs/messaging/whatsapp/coexistence); [HighLevel](https://help.gohighlevel.com/support/solutions/articles/155000003417-whatsapp-coexistence-feature-for-dual-platform-messaging); YCloud dice 5 mps — [YCloud](https://www.ycloud.com/blog/whatsapp-business-app-coexistence-meta-update)
- Precio en coexistencia: los mensajes enviados desde la app Business siguen siendo gratis; los enviados por Cloud API se facturan con la tarifa de la API; app y API comparten número pero no facturación ni estado de ventana de 24 h — [360dialog docs](https://docs.360dialog.com/docs/resources/phone-numbers/coexistence); [ChakraHQ pricing coexistencia](https://chakrahq.com/article/whatsapp-coexistence-all-about-coexistence-mode-pricing-and-how-to-optimize-cost/)
- La API de deregistro no puede desregistrar un número en coexistencia; para salir se usa la app (Ajustes > Cuenta > Business Platform > Desconectar) — [Telnyx docs](https://developers.telnyx.com/docs/messaging/whatsapp/coexistence)
- Un número que empezó en Cloud API no puede pasar a coexistencia; el onboarding de coexistencia solo funciona con números registrados en la app — [360dialog docs](https://docs.360dialog.com/docs/resources/phone-numbers/coexistence)
- Coexistencia se hace a través de un BSP/Solution Partner o Tech Provider (Embedded Signup) — [Chatarmin](https://chatarmin.com/en/blog/whatsapp-coexistence)
- Para números nuevos vía Embedded Signup (no coexistencia): el número no debe estar ya registrado en WhatsApp y debe poder recibir SMS o llamada para el OTP — [Twilio ISV register senders](https://www.twilio.com/docs/whatsapp/isv/register-senders)

### Inferences
- En coexistencia el bot recibirá TODOS los mensajes que entren a ese número (consultas de IVA, citas, etc.), no solo facturas: hace falta lógica para no contestar automáticamente a mensajes que no son documentos y para no pisar respuestas del personal. Riesgo reputacional real para la gestoría.
- Opciones: (A) coexistencia en el número actual — sin fricción para el cliente final, pero con las limitaciones anteriores y dependencia de que un empleado abra la app cada <2 semanas; (B) migrar el número actual 100 % a API — la gestoría pierde la app en ese número (salvo usar un inbox de terceros); (C) número nuevo dedicado "Facturas – Gestoría X" — más limpio técnica y contractualmente, pero los clientes deben guardar otro contacto.
- Dado el conflicto de fuentes sobre la UE, la única comprobación fiable es intentar el flujo de Embedded Signup con un número +34 real.

### Gaps
- No se pudo verificar en fuente primaria de Meta que la coexistencia esté disponible para números +34 a nov-2026, ni la cadencia oficial de apertura de la app.
- No se confirmó si los mensajes que el personal escribe desde la app llegan a la API como "echo" (necesario para que el sistema sepa qué contestó un humano).

## 3. Ventana de 24 h, plantillas y categorías (utility vs marketing vs authentication)

### Takeaway
Dentro de las 24 h desde el último mensaje del cliente se puede responder con texto libre (acuses "Recibida: Leroy Merlin, 124,30 €", "la foto está borrosa"); fuera de esa ventana (recordatorios días después) solo se puede enviar una plantilla preaprobada. Un recordatorio neutro y específico de la cuenta del cliente ("te faltan estas facturas del T4") encaja en "utility", pero Meta reclasifica automáticamente a "marketing" cualquier plantilla con tono promocional, y lo hace con solo 1 día de aviso.

### Cited Findings
- Fuera de la ventana de 24 h no se pueden enviar mensajes libres; se requieren plantillas aprobadas para reabrir conversación; las respuestas dentro de la ventana no requieren plantilla — [AuditSocials (tercero)](https://www.auditsocials.com/blog/whatsapp-business-api-click-to-whatsapp-ads-compliance-guide-2026); [SocialIntents (tercero)](https://www.socialintents.com/blog/how-to-set-up-whatsapp-business-api/); [YCloud oct-2026](https://www.ycloud.com/blog/whatsapp-api-message-pricing-update-effective-october-1-2026)
- Meta define "utility" como no promocional y específico de/solicitado por el usuario o esencial para él; desde abril de 2025 las plantillas utility con contenido promocional se reclasifican automáticamente como marketing (no se rechazan) y se cobran a tarifa marketing; contenido mixto cuenta como marketing; desencadenantes: lenguaje persuasivo, recordatorios de renovación con incentivos, encuestas genéricas sin contexto de usuario — [Helo.ai](https://helo.ai/resources/blog/whatsapp-template-category-changed-from-utility-to-marketing); [eGrow Help Center](https://help.egrow.com/en/article/whatsapp-template-category-guide-how-to-keep-your-templates-in-the-utility-category); [Infiq](https://www.infiq.in/blog/whatsapp-template-categories-guide)
- Aviso de 1 día antes del cambio de categoría; en cuentas marcadas por abuso el cambio es instantáneo; la mala categorización repetida puede llevar a restricciones temporales para crear plantillas utility — [Helo.ai](https://helo.ai/resources/blog/whatsapp-template-category-changed-from-utility-to-marketing); [WabaCRM](https://wabacrm.com/index.php/blog/whatsapp-template-utility-to-marketing)
- Meta monitoriza las plantillas por tasa de bloqueos, reportes de spam y engagement — [Infobip template compliance](https://www.infobip.com/docs/whatsapp/compliance/template-compliance)
- Plantillas de baja calidad (rojo) se pausan automáticamente; escalado (según Infobip/AWS) 3 h, luego 6 h, y a la tercera se desactiva — [Meta template pausing (vía snippet)](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-pausing); [AWS End User Messaging Social](https://docs.aws.amazon.com/social-messaging/latest/userguide/managing-templates_status.html)
- Ventana de entrada gratuita de 72 h (Free Entry Point) solo si la conversación empieza desde anuncio Click-to-WhatsApp o botón CTA de página — [YCloud oct-2026](https://www.ycloud.com/blog/whatsapp-api-message-pricing-update-effective-october-1-2026)
- Envío de marketing por Cloud API se "apaga" el 13-oct-2027; a partir de entonces marketing solo vía Marketing Messages API — [Braze docs](https://braze.com/docs/user_guide/channels/whatsapp/meta_resources/)

### Inferences
- "Te faltan estas facturas del trimestre: Repsol (oct), Endesa (nov). Mándalas por aquí" es una actualización de cuenta/servicio contratado: encaja en utility si es neutra, sin ofertas, sin "contrata", sin enlaces comerciales. Riesgo de reclasificación: bajo si se respeta; medio si se añaden mensajes tipo "recuerda que ofrecemos asesoría de renta", "no te pierdas", emojis promocionales.
- Diseño recomendado: una plantilla utility por tipo de recordatorio con variables (nombre, trimestre, lista de pendientes, fecha límite) + botón de respuesta rápida ("Ya las envío"/"No tengo más"). Cuando el cliente responde se abre la ventana de 24 h y las siguientes respuestas son libres.
- Las respuestas inmediatas (b) son legales y técnicamente triviales siempre que el cliente haya escrito en las últimas 24 h, que es exactamente el caso del acuse de recibo.

### Gaps
- No se pudo verificar en la documentación oficial los límites de las variables de plantilla (longitud del cuerpo, si los parámetros admiten saltos de línea). Por memoria (no verificado en esta sesión) Meta no permite saltos de línea/tabulaciones en parámetros, lo que complicaría listar varias facturas en líneas separadas: verificar.
- No se encontró un ejemplo oficial de Meta que clasifique "recordatorio de documentación pendiente" como utility; la clasificación es inferencia sobre la definición general.

## 4. Precios Meta (modelo por mensaje, cambios 2026) y coste estimado para España

### Takeaway
Desde 1-jul-2025 Meta cobra por mensaje (no por conversación); desde 1-oct-2026 también cobra las respuestas de servicio dentro de la ventana tras 1.000 gratis al mes por número, y las plantillas utility enviadas dentro de la ventana dejan de ser gratis. Tarifas España (terceros, nov-2026): utility €0,0166, marketing €0,0585 (subió el 1-jul-2026), servicio €0,0166 tras las 1.000 gratis. Para una gestoría de 150 clientes el coste Meta es de pocos euros al mes; el coste de la plataforma/BSP (si se usa) pesa más que los mensajes.

### Cited Findings
- Meta cobra por mensaje desde el 1-jul-2025 (sustituye el modelo por conversación); los descuentos por volumen solo aplican a utility y authentication — [Meta, Pricing on the WhatsApp Business Platform (vía snippet)](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- Tramos por volumen: por país y categoría, se reinician cada mes, no retroactivos; descuentos 5-20 % según fuentes (no verificado en rate card) — [ChakraHQ](https://chakrahq.com/article/pricing-updates-for-whatsapp-business-platform-effective-july-2025-onwards); [CleverTap](https://clevertap.com/blog/whatsapp-business-pricing-changes-in-july-2025/)
- Desde 1-jul-2025 las plantillas utility enviadas dentro de una ventana de servicio abierta eran gratis y no contaban para tramos — [YCloud jul-2025](https://www.ycloud.com/blog/whatsapp-api-pricing-update); [ControlHippo](https://controlhippo.com/blog/whatsapp/whatsapp-business-api-pricing-update/)
- Cambio 1-oct-2026 (aviso oficial de Twilio): "Meta empezará a cobrar todos los mensajes de servicio tras 1.000 mensajes de servicio gratis al mes por número de empresa"; el modelo de precios propio de Twilio no cambia — [Twilio Help Center, aviso oct-2026](https://help.twilio.com/articles/53100480177819); [Twilio Help Center (2)](https://help.twilio.com/articles/53100462475931)
- Desde 1-oct-2026 las utility enviadas dentro de la ventana también se cobran por mensaje entregado (eran gratis desde 1-jul-2025) — [YCloud oct-2026](https://www.ycloud.com/blog/whatsapp-api-message-pricing-update-effective-october-1-2026); [SendPulse](https://sendpulse.com/blog/whatsapp-service-message-pricing)
- España (EUR, sin IVA, terceros que dicen reproducir el rate card de Meta): marketing €0,0585 (subida efectiva 1-jul-2026; no cambió en octubre); utility y authentication €0,0166; servicio desde 1-oct-2026 a tarifa utility (€0,0166) tras 1.000 gratis por número y mes; utility sin franquicia gratuita — [Whautomate](https://whautomate.com/whatsapp-business-api-pricing-spain); [ChatMaxima](https://chatmaxima.com/whatsapp-api-pricing/spain/); [ManyContacts](https://www.manycontacts.com/en/blog/whatsapp-business-api-pricing/); [Engrana](https://engrana.es/en/blog/whatsapp-message-charges-october-2026)
- Discrepancias: una fuente da marketing €0,0509 (probablemente tarifa anterior a jul-2026); en USD se citan marketing $0,0707 y utility $0,0200 para España — [Engrana (comparativa)](https://engrana.es/en/blog/whatsapp-business-api-pricing-spain); [Visito](https://www.visitoai.com/blog/whatsapp-business-api-pricing)
- Varias fuentes añaden 21 % IVA sobre estas tarifas — [Whautomate](https://whautomate.com/whatsapp-business-api-pricing-spain)
- Twilio añade $0,005 por mensaje, tanto saliente como entrante, sobre la tarifa de Meta — [Getkanal (tercero)](https://getkanal.com/blog/twilio-whatsapp-pricing); [Landbot](https://landbot.io/blog/twilio-whatsapp-pricing)

### Inferences
Estimación (precios terceros nov-2026, sin IVA; supuestos explícitos) para una gestoría con 150 clientes y un número propio:
- Recordatorios: 150 × 3/trimestre = 450 plantillas utility/trimestre × €0,0166 = **€7,47/trimestre (~€2,50/mes de media)**. Si Meta las reclasifica como marketing: 450 × €0,0585 = €26,33/trimestre (~€8,80/mes).
- Respuestas de servicio: supuesto 10 documentos/cliente/trimestre = 1.500 acuses/trimestre (+ ~10-20 % de "repite la foto"). Media ~550/mes → dentro de las 1.000 gratis. En el mes pico (antes del 20 de abril/julio/octubre/enero) podrían ser ~1.200-1.500 → 200-500 por encima × €0,0166 = **€3-8 en el mes pico**. Agrupar acuses (un mensaje por lote de fotos) reduce mucho la cifra.
- Total Meta: **~€3-6/mes de media; €10-20 en el mes pico**; <€100/año por gestoría incluso con reclasificación a marketing. Los mensajes entrantes del cliente no los cobra Meta (sí Twilio).
- Con Twilio: (1.500 entrantes + ~1.800 respuestas + 450 plantillas) × $0,005 ≈ $19/trimestre extra (~$6/mes). Con 360dialog: €49/mes/número fijo (≈ €588/año), es decir 5-10× el coste de mensajes Meta.
- Conclusión económica: el coste de mensajería es irrelevante frente al precio que se cobraría a la gestoría; lo que importa es el coste fijo de plataforma por número y el trabajo de operación.
- IVA: para una empresa española con NIF-IVA, la facturación de Meta (Irlanda) probablemente va por inversión del sujeto pasivo (deducible), no como coste del 21 % — no verificado.

### Gaps
- No se pudo leer el rate card oficial de Meta en EUR; €0,0166/€0,0585 y la franquicia de 1.000 servicios proceden de terceros + aviso de Twilio. Una fuente secundaria (no identificable con URL concreta en los resultados) indicaba que a 13-oct-2026 partes de la web de precios de Meta aún decían que los mensajes dentro de la ventana eran gratis: inconsistencia a verificar.
- No se confirmó si la franquicia de 1.000 servicios es por número o por WABA/portfolio en todos los casos (las fuentes dicen "por número de empresa").
- Porcentajes exactos de descuento por volumen para España: no encontrados (irrelevantes a este volumen).

## 5. Requisitos: verificación de empresa, nombre visible, opt-in, calidad, límites, riesgo de bloqueo y políticas sobre documentos fiscales

### Takeaway
Para empezar basta con una cuenta de Meta Business, un número que reciba SMS/llamada y un nombre visible aprobado; la verificación de empresa no es imprescindible para arrancar pero sube el límite de 250 a 2.000 destinatarios/24 h de mensajes iniciados por la empresa y el tope de números de 2 a 20. Hace falta opt-in documentado antes de enviar recordatorios. El riesgo de bloqueo con la API oficial es bajo si los recordatorios son pocos, esperados y neutros; la política prohíbe pedir números completos de tarjeta, cuentas o DNI.

### Cited Findings
- Límites de mensajería: portfolios nuevos/no verificados empiezan en 250 destinatarios únicos por 24 h móviles; se sube a 2.000 verificando la empresa o enviando 2.000 plantillas entregadas de alta calidad en 30 días (algunas fuentes dicen 1.000; 2.000 es lo mejor soportado) — [Chatarmin](https://chatarmin.com/en/blog/whats-app-messaging-limits); [Nimblebiz](https://nimblebiz.ai/blog/whatsapp-api-messaging-tiers-portfolio-limits-2026); [Conferbot](https://www.conferbot.com/limits/whatsapp)
- Desde octubre de 2025 los límites se aplican al business portfolio (no por número): todos los números del portfolio comparten el límite más alto alcanzado — [Nimblebiz](https://nimblebiz.ai/blog/whatsapp-api-messaging-tiers-portfolio-limits-2026); [Chatarmin](https://chatarmin.com/en/blog/whats-app-messaging-limits)
- Un portfolio nuevo puede registrar 2 números; 20 tras verificación o al alcanzar el límite de 2.000 — [Chatarmin](https://chatarmin.com/en/blog/whats-app-messaging-limits)
- Se anunciaron cambios 2026 en ritmo ("portfolio pacing") y límites (hasta 100K) — [Woztell](https://woztell.com/whatsapp-api-2026-updates-pacing-limits-usernames/) (solo título/resumen; detalle no verificado)
- Opt-in: debe identificar a la empresa y dejar claro que el usuario acepta recibir mensajes por WhatsApp; puede recogerse por web, SMS, teléfono o formulario en papel; hay que respetar las bajas — [Impinge Solutions](https://www.impingesolutions.com/whatsapp-business-api-guide/); [AuditSocials](https://www.auditsocials.com/blog/whatsapp-business-api-click-to-whatsapp-ads-compliance-guide-2026); [Notify.africa](https://notify.africa/blogs/whatsapp-business-api-requirements)
- Nombre visible: se revisa y puede rechazarse; debe estar relacionado con la empresa; se puede cambiar hasta 10 veces en 30 días (cada cambio se revisa) — [CommLeap](https://commleap.com/blog/whatsapp-business-api-guide/); [Impinge Solutions](https://www.impingesolutions.com/whatsapp-business-api-guide/); [iimagined](https://iimagined.ai/blog/whatsapp-business-api-guide-2026)
- Verificación de empresa: algunas fuentes la listan como requisito base; otras dicen que en producción solo hace falta número propio y nombre aprobado, y la verificación sirve para subir límites — [iimagined](https://iimagined.ai/blog/whatsapp-business-api-guide-2026); [Notify.africa](https://notify.africa/blogs/whatsapp-business-api-requirements)
- Calidad del número: basada en feedback de usuarios de los últimos 7 días (bloqueos, reportes); estados "Flagged" y "Restricted" (en restringido solo se puede responder, no iniciar, 24 h según vendor); rojo persistente puede llevar a suspensión del número (vendor) — [Alibaba Cloud guía suspensión WABA](https://www.alibabacloud.com/help/en/chatapp/use-cases/waba-account-suspension-recovery-guide); [Getkanal](https://getkanal.com/es/blog/whatsapp-business-quality-rating-explained); Meta envía webhooks `phone_number_quality_update` y `message_template_quality_update` — [Exotel](https://developer.exotel.com/docs/whatsapp-support/quality-rating)
- Política de mensajería de WhatsApp Business (última actualización indicada: 23-sep-2026): "No compartas ni pidas que se compartan números completos de tarjetas de pago, números de cuentas financieras, números de documentos de identidad u otros identificadores sensibles" — [WhatsApp Business Messaging Policy](https://business.whatsapp.com/policy); [whatsappbusiness.com/es/policy](https://whatsappbusiness.com/es/policy/)
- Términos de Business Solution desde 15-ene-2026: prohibidos los asistentes de IA de propósito general (LLM genéricos tipo ChatGPT) en la API; siguen permitidos bots de IA con función de negocio concreta (soporte, ventas, notificaciones) — [TechCrunch](https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/); [respond.io](https://respond.io/blog/whatsapp-general-purpose-chatbots-ban)

### Inferences
- 150 clientes < 250 → incluso sin verificar, una gestoría cabe en el límite inicial para recordatorios (el límite cuenta destinatarios únicos de mensajes iniciados por la empresa en 24 h; las respuestas dentro de la ventana no deberían contar — verificar). Si el operador agrupa varias gestorías bajo SU portfolio, el límite y el tope de números se comparten → mejor un portfolio/WABA por gestoría.
- Opt-in: incluirlo en la hoja de encargo/contrato de la gestoría o en un formulario de alta ("Acepto recibir por WhatsApp avisos sobre documentación pendiente de [Gestoría X]"), y guardar evidencia. Ofrecer "BAJA".
- Documentos fiscales: recibir facturas no está prohibido; las facturas contienen NIF/CIF del cliente y a veces IBAN; el bot no debe PEDIR "envíanos tu DNI/IBAN/tarjeta" por WhatsApp (choca con la política). Pedir "facturas" es aceptable pero conviene no solicitar explícitamente números de cuenta en las plantillas.
- Un bot de extracción con LLM orientado a facturas es una "función de negocio concreta" y no debería caer en la prohibición de IA de propósito general, siempre que no se ofrezca como chat genérico (no responder "pregúntame lo que quieras").
- Riesgo de bloqueo: los recordatorios a clientes de la propia gestoría, esperados, 3 por trimestre, deberían tener tasas de bloqueo bajas. El riesgo sube si se envían a números sin relación previa o con frecuencia excesiva.

### Gaps
- No se encontró la tabla oficial vigente (2026) de escalado de restricciones ni proceso de apelación.
- No se verificó si Meta exige verificación de empresa para Tech Providers/clientes onboarded (sí para el Tech Provider; ver §6).
- No se encontró política específica de Meta sobre documentos fiscales/financieros más allá de la cláusula de identificadores sensibles. RGPD (encargo de tratamiento con Meta, ubicación de datos, "local storage" de Cloud API en UE) no se investigó en esta sesión.

## 6. API directa vs BSPs (Twilio, 360dialog…) vs n8n/Make; multi-gestoría (Tech Provider / Embedded Signup)

### Takeaway
Para un pequeño operador que da servicio a varias gestorías, el modelo correcto es un número y una WABA por gestoría (nombre visible = gestoría), dada de alta mediante Embedded Signup, con el operador como Tech Provider de Meta (API directa, sin markup) o apoyándose en un BSP con programa de partners. La API directa cuesta 0 € de plataforma; 360dialog cuesta €49/número/mes; Twilio $0,005/mensaje en ambos sentidos. n8n/Make sirven para prototipo, pero la lógica (agrupación, OCR, conciliación, recordatorios) pide código propio.

### Cited Findings
- 360dialog (oficial): planes desde €49/mes por número, sin markup sobre tarifas de Meta; Regular €49, Premium €99, High Throughput €249 por número/mes (otras fuentes citan €500 para el plan alto, probablemente desactualizado); Partner Platform Starter €250/mes, Growth €500, Premium €1.000 (+€49 por canal según una fuente) — [360dialog pricing](https://360dialog.com/pricing); [ChatMitra (tercero)](https://chatmitra.com/chatmitra-vs-360dialog/)
- Twilio: $0,005 por mensaje (entrante y saliente) además de Meta; su modelo no cambia con el cambio de oct-2026 — [Getkanal](https://getkanal.com/blog/twilio-whatsapp-pricing); [Twilio Help Center](https://help.twilio.com/articles/53100480177819)
- Embedded Signup: v2 deprecada el 15-oct-2026, usar v4; los clientes onboarded no pueden enviar hasta configurar la facturación, cuyos requisitos dependen del tipo de partner — [Meta Embedded Signup overview (vía snippet)](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/overview.md)
- En Embedded Signup el cliente crea su propia WABA en el flujo — [Twilio ISV register senders](https://www.twilio.com/docs/whatsapp/isv/register-senders)
- Un Tech Provider puede dar de alta hasta 200 clientes nuevos en 7 días móviles tras completar verificación de empresa, App Review y Access Verification; se necesita acceso avanzado a `whatsapp_business_messaging` y `whatsapp_business_management` — [Twilio Tech Provider FAQ](https://www.twilio.com/docs/whatsapp/isv/tech-provider-program/faq); [Telnyx Tech Provider](https://developers.telnyx.com/docs/messaging/whatsapp/embedded-signup/tech-provider)
- n8n: nodos oficiales de WhatsApp Business Cloud (envío, media) y WhatsApp Trigger (webhooks) — [n8n docs](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp); [n8n trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.whatsapptrigger/)

### Inferences
- Comparativa para N gestorías (costes de plataforma, sin mensajes Meta):
  - API directa como Tech Provider: €0 de Meta por plataforma; requiere verificar la empresa del operador, App Review, gestionar tokens por cliente y webhooks; cada gestoría paga a Meta con su tarjeta en su WABA (o el operador como Solution Partner con línea de crédito — más exigente). Mejor margen, más trabajo inicial.
  - 360dialog: €49 × N/mes (10 gestorías = €490/mes) o Partner Platform €250+/mes; simplifica onboarding y coexistencia.
  - Twilio: sin cuota fija; ~$6/mes por gestoría con el volumen estimado; buena documentación ISV; menos atractivo en UE si se quiere facturación en EUR (no verificado).
  - n8n autoalojado / Make: útil para MVP con 1-2 gestorías; para multi-tenant (token y número por cliente, agrupación de fotos, colas) se queda corto.
- Alternativa "un solo número del servicio" para todas las gestorías: más barato y sin onboarding por gestoría, pero el nombre visible sería el del operador (no el de la gestoría), el límite de 250/2.000 y la calidad se comparten, y la identificación del cliente depende solo del teléfono (un mismo autónomo podría ser cliente de… solo una gestoría normalmente, pero el riesgo de cruce existe). Desaconsejable si la propuesta de valor es "escribe a tu gestoría".

### Gaps
- No se verificó el detalle de facturación en el modelo Tech Provider (quién paga a Meta y cómo) ni el coste/requisitos de convertirse en Solution Partner.
- Precios de Gupshup, WATI, Respond.io para España no investigados.

## 7. Librerías no oficiales (whatsapp-web.js, Baileys)

### Takeaway
Automatizan la app de consumo/WhatsApp Web, violan los Términos de WhatsApp y pueden acabar en bloqueo del número sin aviso ni apelación; para una gestoría que maneja documentación fiscal de terceros es inaceptable (riesgo de perder el número principal del despacho, sin contrato con Meta, y riesgo de cadena de suministro).

### Cited Findings
- Los Términos de WhatsApp prohíben mensajería no personal, masiva y automatizada en la app de consumo y el uso de clientes no oficiales o modificados; estas librerías manejan WhatsApp Web o el protocolo multidispositivo — [checkleaked (vendor pro-API oficial)](https://whatsapp.checkleaked.cc/blog/whatsapp-cloud-api-vs-unofficial)
- Ambos proyectos avisan de que no están afiliados a WhatsApp y de que puedes ser bloqueado — [checkleaked](https://whatsapp.checkleaked.cc/blog/whatsapp-cloud-api-vs-unofficial)
- Los bloqueos son impredecibles (detección heurística/ML): una cuenta funciona meses y otra cae en una semana con el mismo uso — [checkleaked](https://whatsapp.checkleaked.cc/blog/avoid-whatsapp-ban)
- Se reportó un fork malicioso de Baileys en npm que robaba tokens de autenticación — [checkleaked](https://whatsapp.checkleaked.cc/blog/whatsapp-cloud-api-vs-unofficial)
- La única vía de automatización sancionada por Meta es la WhatsApp Business Platform (Cloud API), directa o vía BSP — [checkleaked](https://whatsapp.checkleaked.cc/blog/whatsapp-cloud-api-vs-unofficial)

### Inferences
- Además del ban, con librerías no oficiales no hay plantillas ni ventana de 24 h "oficial", pero tampoco garantías contractuales, ni webhooks fiables, ni base para un encargo de tratamiento RGPD con Meta. El único "atractivo" (usar el número existente sin coste) ya lo cubre la coexistencia oficial.

### Gaps
- Las fuentes encontradas son de un único vendor; no se encontró comunicado oficial de WhatsApp de 2026 sobre bloqueos de estas librerías ni estadísticas fiables (la cifra "68 % de empresas bloqueadas" circula pero no es fiable).

## 8. Ingesta por email (direcciones por cliente, plus-addressing, adjuntos, costes)

### Takeaway
Es la parte fácil y barata: Cloudflare Email Routing (gratis, con subaddressing desde jul-2025, catch-all, Email Workers; límite 25 MiB) o un proveedor inbound-a-webhook (Postmark ~$16,50/mes con inbound y 35 MB; Mailgun $15-35/mes; SendGrid Inbound Parse incluido en planes de pago desde $19,95/mes, ~30 MB). Patrón recomendado: un subdominio por gestoría y una dirección por cliente (o facturas+CODIGO@).

### Cited Findings
- Cloudflare Email Routing soporta subaddressing RFC 5233 ("+"), activable en Email > Email Routing > Settings; funciona con cualquier dirección personalizada; añadido el 21-jul-2025 — [Cloudflare docs](https://developers.cloudflare.com/email-routing/setup/email-routing-addresses/); [Cloudflare changelog](https://developers.cloudflare.com/changelog/2025-07-21-subaddressing)
- Regla catch-all para direcciones no listadas del dominio — [Cloudflare docs](https://developers.cloudflare.com/email-routing/get-started/email-addresses)
- Email Routing disponible en Workers Free y Paid; reenvío a destinos verificados gratis; Email Workers se facturan con tarifa estándar de Workers; el plan gratuito puede dar errores de asignación con emails grandes; no admite mensajes > 25 MiB — [Cloudflare Email Service pricing](https://developers.cloudflare.com/email-service/platform/pricing/)
- Postmark: límite inbound ~35 MB incluidos adjuntos; solo almacena mensajes de hasta 1 MB en total (el webhook sí entrega más) — [Postmark support](https://postmarkapp.com/support/article/1056-what-are-the-attachment-and-email-size-limits); [Postmark migration guide](https://postmarkapp.com/migration-guides/sendgrid)
- Postmark Pro $16,50/mes (10 dominios, procesamiento inbound, retención configurable hasta 365 días); Platform $18 — [Mailtrap comparativa (tercero)](https://mailtrap.io/blog/best-inbound-email-api/); [BuildMVPFast](https://www.buildmvpfast.com/api-costs/email)
- Mailgun: Free $0 (100/día, 1 ruta inbound), Basic $15 (10.000/mes, 5 rutas), Foundation $35 (50.000/mes, rutas completas); límite general de mensaje 25 MB (no confirmado como límite inbound) — [Mailtrap](https://mailtrap.io/blog/best-inbound-email-api/); [DocSpring](https://docspring.com/docs/guides/email-attachment-size-limits/)
- SendGrid Inbound Parse: incluido en planes de pago (Essentials $19,95/mes); el plan gratuito permanente se sustituyó por una prueba de 60 días en 2025 (fuentes discrepan); límite 30 MB (Postmark dice 20 MB) — [Mailtrap](https://mailtrap.io/blog/best-inbound-email-api/); [Markrelay](https://markrelay.com/research/inbound-email-to-webhook-compared); [Postmark migration guide](https://postmarkapp.com/migration-guides/sendgrid)

### Inferences
- Diseño: `facturas@clienteX.gestoria-y.<dominio-servicio>` o `facturas+X7Q2@gestoria-y.<dominio>`; el código en la dirección identifica al cliente aunque reenvíe desde otro buzón (empleado, gestor de compras). Preferir códigos no adivinables para evitar que terceros "cuelen" documentos.
- El reenvío ("forward") conserva adjuntos, pero muchas facturas de grandes proveedores (eléctricas, telcos, Amazon, Leroy Merlin online) llegan como enlace a un portal y no como PDF adjunto → el sistema no recibirá la factura, solo el email; habrá que detectarlo y responder pidiendo el PDF. Gran fuente de fricción.
- Para volumen de una gestoría (cientos-miles de emails/trimestre) cualquier opción cuesta €0-20/mes; Cloudflare + Worker (parseo MIME propio) es la más barata; Postmark la más cómoda (entrega JSON con adjuntos en base64).
- Validar SPF/DKIM/DMARC del remitente en el webhook para mitigar suplantación.

### Gaps
- No se encontró documentación sobre cómo parsear adjuntos en Cloudflare Email Workers (requiere librería MIME propia, p. ej. postal-mime — no verificado en esta sesión).
- Precios de Postmark/Mailgun/SendGrid tomados de comparativas de terceros 2026, no de las páginas oficiales.

## 9. Identificación del cliente que envía (teléfono/email) y casos límite

### Takeaway
Identificar por número de teléfono funciona en el caso típico, pero desde 2026 Meta introduce usernames y el "business-scoped user ID" (BSUID): los webhooks llevan siempre `user_id` (BSUID) y el teléfono (`wa_id`/`from`) puede no venir si el usuario usa username. El modelo de datos debe usar BSUID + teléfono como claves y soportar N:M entre remitentes y empresas cliente.

### Cited Findings
- BSUID: identificador que Meta genera por par usuario–business portfolio (p. ej. `IN.13491208655302741918`); cambia solo si el usuario cambia de número; cualquier número del mismo portfolio puede escribir al usuario por BSUID — [Meta, Business-scoped user IDs (vía snippet)](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids/); [Medium](https://medium.com/@matthias_20536/meta-bsuid-is-live-in-whatsapp-cloud-api-what-to-change-in-your-webhooks-and-crm-9b6dc69058dd)
- `user_id` (BSUID) se incluye siempre en webhooks; campos como `wa_id` y `from` pueden omitirse cuando el usuario usa username; el teléfono se incluye solo en ciertas condiciones (p. ej. si el usuario está en la agenda del negocio) — [DEV Community](https://dev.to/wapgrowai_org/whatsapp-usernames-will-break-your-phone-keyed-contacts-migrating-to-business-scoped-user-ids-11cp); [InstantReply](https://www.instantreply.co/blog/whatsapp-usernames-business-scoped-user-ids-2026)
- Fechas (discrepan): `user_id` en webhooks desde 31-mar-2026 o abril-2026; reserva de usernames de empresa desde 29-jun-2026; despliegue gradual por países; Twilio: BSUID en `to`/`from` y nuevo campo `ExternalUserId`, requerido desde junio 2026 — [Twilio changelog](https://www.twilio.com/en-us/changelog/whatsapp-usernames--new-business-scoped-user-id--bsuid--field-re); [ChatMitra](https://chatmitra.com/blog/whatsapp-username/); [Woztell](https://woztell.com/whatsapp-api-2026-updates-pacing-limits-usernames/)
- Soportar BSUID sería obligatorio para todos los partners e integraciones directas (cita secundaria de Meta) — [Meseji](https://meseji.app/blog/whatsapp-usernames-for-business-2026-discovery-bsuids-the-crm-checklist)
- Como el BSUID es por portfolio, el mismo usuario tiene distinto BSUID en cada gestoría (si cada gestoría tiene su portfolio) — [Meta (vía snippet)](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids/)

### Inferences
- Casos límite y tratamiento sugerido:
  - Empleado/administrativo del cliente escribe desde su móvil: alta de "remitentes autorizados" por empresa cliente (varios teléfonos → una empresa).
  - Un teléfono con varias empresas (autónomo + SL, o administrador de varias SL): relación N:M; si el remitente tiene >1 empresa, el bot pregunta "¿Para qué empresa es? 1) Juan Pérez autónomo 2) Pérez Reformas SL" (respuesta libre, dentro de ventana) o se deduce del NIF del receptor que aparece en la factura (OCR) — la segunda es más fiable y sin fricción.
  - Teléfono compartido (familia, centralita): mismo enfoque; el NIF del destinatario en la factura es la clave real de asignación.
  - Número desconocido: no procesar automáticamente; responder pidiendo identificación o derivar a la gestoría (y no enviar plantillas a quien no dio opt-in).
  - Cambio de número del cliente: el BSUID cambia; prever re-vinculación.
  - Email: identificar por dirección de destino (código por cliente) mejor que por remitente (reenvíos desde buzones distintos).
- La regla de oro: el remitente sugiere el cliente; el NIF/CIF del destinatario impreso en la factura lo confirma.

### Gaps
- No se pudo confirmar en qué condiciones exactas Meta omite el teléfono en webhooks para clientes españoles a nov-2026, ni el estado del despliegue de usernames en España.
