# IA para gestorías y asesorías más allá de la recogida de facturas: casos de uso, competencia, gasto y formación (España, 30-nov-2026)

> **Método y fiabilidad.** Investigación hecha el 30-nov-2026. **WebFetch no pudo abrir ninguna página**: copilotgestoria.com, wolterskluwer.com, ituser.es y lawandtrends.com fallaron por la lista de dominios permitidos de la sesión, y después no se intentaron más hosts. Por eso **todo procede de extractos y resúmenes del buscador** sobre las URL citadas. Antes de usar un precio o un porcentaje en material de venta, hay que comprobarlo en la página original.
>
> **Etiquetas de verificación** (van al final de cada hallazgo):
> - **[V]** = lo confirman 2 o más fuentes independientes, o la página oficial del emisor (vista en extracto).
> - **[F1]** = una sola fuente, sin contrastar.
> - **[I]** = inferencia mía.
> - **[?]** = desconocido o no encontrado.
>
> **Tipo de fuente:** *fab* = fabricante o proveedor (sesgado); *comp* = competidor que habla de otro (muy sesgado); *prensa*; *oficial* = organismo público o colegio; *agencia* = vende servicios de automatización (sesgada).
>
> **Contexto de notas anteriores** (carpeta `Viabilidad sistema facturas gestorías/`): el 77 % de las asesorías tiene menos de 10 empleados (WK) y el 71 % tiene 3 o menos (Cegid). Su software principal cuesta desde unos 25–150 €/mes. Las herramientas SaaS de recogida de facturas cuestan 0–150 €/mes.

---

## 1. ¿Qué otras tareas recurrentes de las gestorías admiten IA, y qué pruebas hay de que duelen?

### Takeaway
Hay seis tareas con dolor documentado, además de las facturas:
- Consultas de clientes por WhatsApp, teléfono o email.
- Notificaciones y requerimientos de AEAT y DEHú.
- Recogida de documentación de la campaña de la renta.
- Altas de clientes nuevos.
- Explicar a los clientes los cambios normativos (Verifactu y factura electrónica B2B, con fechas que cambian).
- Incidencias de nómina.

Casi todas las pruebas del dolor vienen de fabricantes o agencias, no de estudios independientes. La señal macro más sólida es el Barómetro WK 2026: el 94,9 % dice que las novedades normativas aumentan su carga y el 74 % no encuentra perfiles cualificados. Hay dos casos con poca competencia visible: **explicar notificaciones o requerimientos y preparar el borrador de respuesta** para despachos pequeños, y **preparar propuestas de honorarios**. No encontré ningún producto específico con precio público para ninguno de los dos.

### Cited Findings

**Señales generales de sobrecarga (fabricantes)**
- El 94,9 % de los asesores dice que las novedades normativas aumentan su carga de trabajo; otra fuente da «más del 77 %» (Barómetro WK 2026) [F1 por cifra, fab] — [Sage blog citando el Barómetro](https://www.sage.com/es-es/blog/rol-asesor-era-digital-ia-e-factura-sage/); [AECEM](https://aecem.es/noticias/informe-del-sector-de-la-asesoria-evolucion-retos/)
- El 74 % señala falta de perfiles cualificados, 10 puntos más que en 2025 (WK 2026) [V, fab] — [ITUser](https://www.ituser.es/en-cifras/2026/07/siete-de-cada-diez-asesorias-usan-la-inteligencia-artificial-a-diario); [AECEM](https://aecem.es/noticias/informe-del-sector-de-la-asesoria-evolucion-retos/)
- El 71 % de los despachos reconoce una fuerte saturación por acumulación de obligaciones normativas (Cegid, «Fotografía de la Pequeña Asesoría») [F1, fab] — [Digital Inside](https://digitalinside.es/seis-meses-para-verifactu-y-el-63-de-las-asesorias-aun-factura-con-excel/)
- El 92 % dedica demasiado tiempo a tareas administrativas y de cumplimiento manuales (Sage, «El Despacho de Hoy», fecha no confirmada) [F1, fab] — [Sage](https://www.sage.com/es-es/asesorias-y-despachos/recursos/despacho-de-hoy/)

**a) Consultas de clientes (WhatsApp, teléfono, email)**
- El 69 % de los autónomos gestiona su contabilidad por WhatsApp. Se pierden unas 3,7 h al mes por autónomo, según estimación propia del fabricante [F1, fab: Invoo vende facturación] — [Invoo](https://invoo.es/es/blog/consejos/del-caos-whatsapp-colaboracion-gestoria-cliente/)
- CopilotGestoría vende un «chat 24/7 para los clientes de tu gestoría»:
  - Lleva la marca de la gestoría y responde dudas fiscales y administrativas, por ejemplo «qué papeles necesitan de ellos este mes».
  - Si la consulta necesita criterio profesional, la pasa a la gestoría con la conversación completa.
  - Dice tener «+100 gestorías» usándolo.
  [F1, fab] — [CopilotGestoría client agent](https://copilotgestoria.com/client-agent)
- Fonio tiene una página para asesorías y gestorías con un agente telefónico 24 h. Atiende llamadas rutinarias, reserva primeras consultas, responde preguntas frecuentes, filtra, se conecta al CRM y al calendario, y deriva o programa una devolución de llamada en los casos complejos [V: página oficial, fab] — [Fonio asesorías](https://www.fonio.ai/es/asistente-telefonico-ia/asistente-telefonico-ia-asesorias-y-gestorias/)
- Según una agencia, lo más rentable de automatizar en una asesoría es: entrada de facturas, conciliación, clasificación documental y **respuestas repetitivas a clientes**. Promete recuperar 20–40 h al mes [F1, agencia] — [Javadex](https://www.javadex.es/blog/automatizar-asesoria-gestoria-ia-backoffice-2026)

**b) Notificaciones AEAT/DEHú y requerimientos**
- La DEHú reúne en un buzón las notificaciones de la AEAT, la Seguridad Social y «unos 8.000 organismos». El apoderamiento para gestores es el trámite GENERALNOT. La autorización de Sistema RED no da acceso a la DEHú [F1, fab; contrastar con la sede de la AEAT] — [CopilotGestoría, guía DEHú 2026](https://copilotgestoria.com/blog/dehu-2026-guia-apoderamiento-protocolo-gestion-notificaciones-electronicas-gestorias); [AEAT, acceso DEHú](https://sede.agenciatributaria.gob.es/Sede/en_gb/ayuda/consultas-informaticas/notificaciones-electronicas-ayuda-tecnica/acceso-notificaciones-electronicas-dehu.html)
- Iberley IA se vende a asesores fiscales para analizar notificaciones, liquidaciones y requerimientos de Hacienda, e identificar plazos, obligaciones, riesgos y posibles respuestas [F1, fab] — [Iberley IA fiscal](https://www.iberley.es/ia-fiscal)
- Varios artículos jurídicos dicen que la IA ayuda a ordenar documentación, recordar plazos y hacer borradores. También advierten que puede dar información inexacta y que la respuesta debe revisarla un profesional [V, prensa y fab] — [Law&Trends](https://www.lawandtrends.com/noticias/tributario/recibir-una-carta-de-hacienda-como-evitar-errores-al-contestar-un-requerimiento-de-la-aeat-1.html); [Sage, cómo contestar un requerimiento](https://www.sage.com/es-es/blog/como-contestar-a-un-requerimiento-de-la-agencia-tributaria/); [Holded](https://www.holded.com/es/blog/debo-contestar-requerimiento-hacienda)
- Asesor Excelente (TeamSystem) da como casos de uso de la IA la clasificación y extracción de datos de facturas, nóminas y **notificaciones de la Agencia Tributaria** [F1, fab] — [Asesor Excelente](https://asesorexcelente.com/automatizacion-procesos-inteligencia-artificial/)

**c) Campaña de la renta**
- Caso que cuenta una agencia:
  - Una gestoría valenciana recibía la documentación desordenada por varios canales.
  - Montó WhatsApp Cloud API, n8n, OpenAI y Google Drive con clasificación automática.
  - Según la agencia, el tiempo de la campaña de la renta bajó un 65 %. No hay verificación externa.
  [F1, agencia] — [Upliora](https://www.upliora.es/guias/automatizacion-asesorias-gestorias-espana)

**d) Alta de clientes nuevos**
- CopilotGestoría publica «Alta de clientes en gestorías: de 3 semanas a 15 minutos» con OCR, KYC y firma. Solo vi el titular [F1, fab] — [CopilotGestoría](https://copilotgestoria.com/blog/onboarding-digital-clientes-gestorias-2025-automatizar-alta-ia-ocr-kyc-firma)
- TaxDome ofrece portal del cliente con formularios, firma, aprobación de propuestas, mensajería y pagos. Caso propio: Asesoría ZPM, en Madrid, con unos 200 clientes, lo adoptó en diciembre de 2023 [F1, fab] — [TaxDome portal](https://taxdome.com/es-es/client-portal); [caso ZPM](https://taxdome.com/es-es/blog/asesoria-zpm-asesoria-contable-especializada-en-ofrecer-una-experiencia-excepcional-a-sus-clientes-y-asi-impulsar-su-crecimiento)

**e) Explicar cambios normativos a los clientes (Verifactu, factura electrónica B2B, novedades de 2027)**
- El calendario es confuso a finales de 2026:
  - CMS (6-oct-2026) titula que la factura electrónica B2B «arranca la cuenta atrás» y que Veri\*factu «se aplaza a 2028» [F1, prensa jurídica] — [CMS](https://cms.law/en/esp/publication/factura-electronica-b2b-arranca-la-cuenta-atras-y-veri-factu-se-aplaza-a-2028)
  - B2Brouter: Hacienda ha anunciado el aplazamiento de VeriFactu a octubre de 2028 [F1, fab] — [B2Brouter](https://www.b2brouter.net/es/verifactu-octubre-2028/)
  - Ecosistema Startup lo resume como «el BOE dice 2027, Hacienda dice 2028» [F1, prensa] — [Ecosistema Startup](https://ecosistemastartup.com/?p=122083)
- Factura electrónica B2B: el primer hito, para empresas con más de 8 M€ de volumen, se sitúa en el **1-oct-2027**, aunque en una fuente aparece «pendiente de orden». La obligación general sería en **octubre de 2028** [V, varias fuentes comerciales] — [Meetergo](https://meetergo.com/es/blog/factura-electronica); [Billin](https://www.billin.net/blog/calendario-final-factura-electronica-b2b/); [Grupo2000](https://www.grupo2000.es/category/verifactu/)
- CopilotGestoría publica una **plantilla de email** para que la gestoría explique el aplazamiento de Verifactu a sus clientes. Con las fechas de 2028 ya podría estar desfasada [F1, fab] — [CopilotGestoría](https://copilotgestoria.com/blog/verifactu-aplazado-2027-fechas-oficiales-comunicar-clientes-gestorias)
- Holded encuestó a 194 despachos entre abril y julio de 2026 sobre la normativa de 2027:
  - Ve **cinco frentes normativos** que se solapan en 2027.
  - En la pregunta abierta sobre retos futuros, la **IA es el tema más citado (41 %)**.
  - El Reglamento europeo de IA aplica sus primeras obligaciones desde agosto de 2026.
  [F1, fab] — [Holded](https://www.holded.com/es/blog/impacto-cambios-normativos-2027)
- El 85 % de los asesores conoce Verifactu. El 61 % de las empresas no está preparado para los cambios de facturación. El 58 % de los asesores cita la resistencia al cambio de sus clientes (WK, nov-2026) [F1, fab] — [WK](https://www.wolterskluwer.com/es-es/news/barometro-asesoria-wolters-kluwer-2026)
- El 40 % de las pymes considera a los despachos su mejor fuente de apoyo sobre la factura electrónica (Sage, nov-2025) [F1, fab] — [Lawyerpress](https://www.lawyerpress.com/2025/11/06/el-40-de-las-pymes-espanolas-confian-en-los-despachos-profesionales-como-la-mejor-fuente-de-apoyo-y-asesoria-sobre-la-factura-electronica-segun-sage/)

**f) Nóminas e incidencias laborales**
- Wolters Kluwer lanzó **a3innuva Nómina Expert AI** (nota del 10-jun-2026). Lo presenta como la primera solución en la nube con un agente de IA dentro del programa de nóminas, para gestionar más clientes y automatizar tareas [V, oficial fab] — [WK nota](https://www.wolterskluwer.com/es-es/news/lanzamiento-a3innuva-nomina-expert-ai); [a3innuva Nómina](https://www.wolterskluwer.com/es-es/solutions/a3innuva-nomina)
- Cegid publica sobre cómo reducir las consultas de nómina con IA [F1, fab] — [Cegid](https://www.cegid.com/ib/es/blog/reducir-consultas-nomina-ia/)
- Factorial ofrece una plataforma donde el cliente comunica incidencias, complementos y ausencias que afectan a la nómina [F1, fab] — [Factorial](https://factorial.es/blog/programa-rrhh-asesorias)
- PayFit tiene un asistente de IA que «resuelve dudas laborales al instante». Es una amenaza de sustitución para la gestoría laboral [F1, fab] — [PayFit AI](https://payfit.com/es/payfit-ai/)
- Un trabajo académico de Comillas («Hergos») propone una herramienta RAG para gestorías laborales [F1, académico] — [Comillas](https://repositorio.comillas.edu/xmlui/handle/11531/88293)

**g) Propuestas de honorarios y precios**
- CopilotGestoría dice haber analizado las tarifas de más de 150 gestorías en 20 ciudades (pricing 2026). En otro artículo sitúa el coste de personal en el 70–80 % de los costes operativos. Metodología no verificable [F1, fab] — [Pricing gestorías 2026](https://copilotgestoria.com/blog/pricing-gestorias-2026-tarifas-servicio-margenes-rentabilidad-estudio-despachos); [Subir tarifas](https://copilotgestoria.com/blog/subir-tarifas-clientes-gestoria-2026)
- Las gestorías online cuestan **15–65 €/mes** sin IVA, según el comparador Guiafiscal. Es la presión de precio sobre la gestoría tradicional [F1, tercero] — [Guiafiscal](https://guiafiscal.es/comparativas/cuanto-cuesta-una-gestoria-online/)

**h) Otros casos citados por fabricantes**
- Comparar automáticamente ingresos y gastos con declaraciones anteriores para detectar desviaciones o duplicados [F1, fab] — [Cegid blog IA despachos](https://www.cegid.com/ib/es/blog/inteligencia-artificial-despachos-asesorias/)

### Inferences
**Mapa de casos de uso [I].** La valoración de la competencia sale de los hallazgos de la sección 2.

| Caso de uso | Dolor (prueba) | Competencia visible | Encaje para un servicio «hecho por ti» de un fundador solo |
|---|---|---|---|
| Agente de consultas de clientes (WhatsApp, web, teléfono) | Medio-alto (cifras de fabricante) | **Alta**: CopilotGestoría (con plan), Fonio (desde 99 €/mes), agentes genéricos (GuruSup, Trengo) | Medio. Lo diferencial es conectarlo con la base de conocimiento propia del despacho y con su calendario fiscal |
| Notificaciones y requerimientos: resumen para el cliente, plazo y borrador de respuesta | Alto (regulatorio, con plazos) | Media: recepción y centralización sí (a3, IvNeos, Signaturit). La **explicación y el borrador con IA** solo aparecen en bases fiscales (Iberley) | **Alto**. Encaja como flujo a medida sobre el buzón que ya usa el despacho. Es el hueco más claro |
| Documentación de la renta (petición, recordatorio y clasificación) | Alto y estacional (abril–junio) | Media. Es una extensión natural de las herramientas de facturas (Kabilio, Escania, CopilotGestoría) | Medio-alto. Proyecto estacional fácil de vender en febrero y marzo |
| Comunicación normativa (circulares y emails segmentados por tipo de cliente) | Alto en 2026–2028 por el calendario cambiante | Baja-media: plantillas gratuitas de fabricantes | Alto como **lead magnet**. Medio como servicio recurrente |
| Alta de clientes (formularios, KYC, firma, solicitud de documentos) | Medio | Alta: TaxDome, portales de A3, Sage y Cegid | Bajo-medio |
| Incidencias de nómina (recogida estructurada desde el cliente) | Medio-alto en despachos laborales | Media-alta: a3innuva Nómina Expert AI, Factorial, PayFit | Medio. Solo para despachos laborales |
| Propuestas de honorarios y presupuestos | Bajo-medio | **No se encontró** herramienta específica | Medio, como pieza pequeña dentro de un paquete |

- Los casos donde **el valor es reducir un riesgo** (que venza un plazo de un requerimiento, una sanción) son más fáciles de cobrar que los de **ahorro de tiempo**. En un despacho de 3 personas, el tiempo ahorrado se valora poco en euros (cálculo en las notas anteriores).

### Gaps
- **Modelo 347** (recogida de operaciones con terceros) y **IVA anual 2027**: no encontré pruebas específicas de dolor ni herramientas dedicadas. No vi los cinco frentes de 2027 que enumera Holded (solo el titular y el 41 % de IA).
- No hay estudio independiente de cuántas horas dedica una gestoría a consultas de clientes, notificaciones o renta. Todas las horas citadas son de fabricantes o agencias.
- No pude confirmar en fuente oficial (AEAT/BOE) el plazo habitual para contestar requerimientos. Las fuentes comerciales dicen «10 a 30 días hábiles según el tipo».
- No pude confirmar si Verifactu queda en 2027 o en octubre de 2028 (BOE frente a anuncio de Hacienda).

---

## 2. ¿Quién vende ya estos servicios y a qué precio?

### Takeaway
La competencia tiene tres capas:
1. **Incumbentes** que añaden IA a su software: Wolters Kluwer a3 (agente de nóminas, portal de notificaciones), Cegid (Pulse, Scan) y Sage (Copilot, pensado para pymes). No publican precios de las funciones de IA y venden por partners.
2. **Startups verticales financiadas**: Kabilio, con 10 M€ en nov-2026, unos 500 despachos y un agente que contacta a clientes por WhatsApp. CopilotGestoría, de 15 a 99 €/mes, con agente de clientes.
3. **Bases jurídico-fiscales con IA** para consultas: vLex de 1.992 a 6.780 €/año, Iberley con la IA incluida en la suscripción, Asesor Excelente desde 15 €/mes, Lefebvre GenIA-L sin precio público.

Las **agencias** de automatización generalistas o «para asesorías» (Javadex desde 5.000 €, Upliora, Flowmatic, Zenia) compiten en el modelo «hecho por ti». La referencia de precio del comprador queda en **decenas de euros al mes** para software y **cientos o pocos miles de euros al año** para bases de datos.

### Cited Findings

**Startups verticales**
- **Kabilio**
  - Ronda de 10 M€ en noviembre de 2026, liderada por Picus Capital y Visionaries Club con participación del CDTI. Suma 14 M€ en total [V, prensa] — [Tech.eu](https://tech.eu/2026/11/05/kabilio-raises-eur10m-to-expand-ai-accounting-platform-and-introduce-ai-agents/); [El Referente](https://elreferente.es/inversiones/kabilio-cierra-una-ronda-de-diez-millones-de-euros-liderada-por-picus-capital-y-visionaries-club/); [Emprendedores](https://emprendedores.es/startups/kabilio-ronda-financiacion/)
  - Pasó de unos 100 despachos clientes a casi 500 en un año y tiene un equipo de unas 80 personas. Funciona como capa sobre el software contable que ya usa el despacho, sin migrar [F1-V, prensa] — [Ecosistema Startup](https://ecosistemastartup.com/?p=128724); [DiarioBitcoin](https://diariobitcoin.com/startups-verticales/kabilio-recauda-e-10-millones-para-llevar-agentes-de-ia-a-las-asesorias-contables)
  - Su agente, en beta (algunas fuentes dicen «prevista»), recopilará documentos, conciliará cuentas y contactará a los clientes por email o WhatsApp, con límites que fija cada asesoría [F1, prensa] — [DiarioBitcoin](https://diariobitcoin.com/startups-verticales/kabilio-recauda-e-10-millones-para-llevar-agentes-de-ia-a-las-asesorias-contables)
  - Precio por créditos, con bolsas de pago único:
    - Esencial: 3.000 créditos a 0,18 € = 540 € (unos 45 €/mes equivalentes).
    - Pro: 48.000 créditos = 4.308 €.
    - El exceso se cobra a 0,20 €/crédito y lo que no se gasta en el año se pierde.
    - Lo cuenta un **competidor** (CopilotGestoría), que lo atribuye a kabilio.es con fecha 21-10-2026.
    [F1, comp] — [CopilotGestoría sobre Kabilio](https://copilotgestoria.com/blog/kabilio-opiniones-precios-2026-modelo-creditos-alternativas)
- **CopilotGestoría**
  - Planes: Starter 15 €/mes (50 clientes, 1.500 facturas/trimestre, 15 modelos AEAT), Profesional 49 €/mes (150 clientes) y Empresa 99 €/mes (500 clientes).
  - Hay datos contradictorios: «desde 9 €/mes» en otra versión de la página y «Starter desde 49 €/mes» según GoodFirms.
  - No consta si el agente de clientes 24/7 está incluido en todos los planes.
  [F1, fab] — [Precios CopilotGestoría](https://copilotgestoria.com/precios); [GoodFirms](https://www.goodfirms.co/software/copilot-gestoria); [Client agent](https://copilotgestoria.com/client-agent)
- **TaxDome** (portal del cliente, peticiones de documentos con recordatorios, flujo de trabajo, CRM): un plan único «todo incluido». La FAQ menciona una suscripción anual de 800 € (Capterra y GetApp dicen 800 US$). No confirmé si es por usuario. En empresas medianas, el portal aparece como complemento de pago [F1, fab] — [TaxDome pricing](https://taxdome.com/es-es/pricing); [TaxDome mid-size](https://taxdome.com/es-es/mid-size-and-large-firms); [Capterra](https://www.capterra.es/software/186749/taxdome)

**Incumbentes**
- **Wolters Kluwer (a3)**
  - a3innuva Nómina Expert AI (junio de 2026) dentro de su estrategia «Expert AI». Precio solo bajo petición [V, fab] — [WK nota](https://www.wolterskluwer.com/es-es/news/lanzamiento-a3innuva-nomina-expert-ai)
  - Portal de notificaciones electrónicas (AEAT, Seguridad Social, DGT, Lexnet) desde un único punto. Sin precio público [F1, fab] — [a3 notificaciones](https://www.wolterskluwer.com/es-es/solutions/a3/software-notificaciones-electronicas)
  - En el Foro Asesores 2026 (8-oct, Madrid) la IA tuvo protagonismo [F1, prensa] — [Interempresas](https://www.interempresas.net/TIC/665740-Sergio-Liscia-No-se-trata-solo-cumplir-norma-sino-ganar-eficiencia-productividad.html)
- **Sage**: Sage Copilot se lanzó en España en octubre de 2024 para **Sage Active (pymes)**, a la vez que en Francia y Alemania. No es un producto para despachos. Para despachos, Sage ofrece Sage for Accountants y Sage Despachos Connected, sin precio de IA publicado [V, fab] — [Sage nota 2024](https://www.sage.com/es-es/sala-de-prensa/notas-de-prensa/2024/10/sage-lanza-primer-asistente-contabilidad-basado-en-ia-de-europa/); [Sage asesores](https://www.sage.com/es-es/cp/inicio-asesores/)
- **Cegid**: «Cegid Pulse» es su capa de IA integrada para el asesoramiento proactivo, y «Cegid Scan» hace OCR con IA de facturas y tickets. No encontré precios ni una fecha de lanzamiento clara para Cegid Diez [F1, fab] — [Cegid IA despachos](https://www.cegid.com/ib/es/ia-despachos/); [Cegid automatización](https://www.cegid.com/ib/es/productos/software-programa-erp-asesorias-gestorias/automatizacion/)
- **Precios de entrada del software principal** (guía de agencia, sin verificar): A3 desde 150 €/mes, Sage Despachos desde 100 €/mes, Holded desde 40 €/mes, Anfix desde 25 €/mes [F1, agencia] — [Upliora](https://www.upliora.es/guias/automatizacion-asesorias-gestorias-espana)

**Bases jurídico-fiscales con IA (consultas)**
- **vLex/Vincent**, precios anuales de la página de planes en España:
  - Premium: 1.992 €/año.
  - Plus + Prácticos: 2.116 €/año.
  - Premium Prácticos: 3.500 €/año.
  - **Full Tech AI**, con Vincent AI completo: **6.780 €/año**.
  - Tiene acuerdos con más de 80 colegios de **abogados**.
  [V: página oficial y listado de terceros] — [vLex planes](https://vlex.es/es-plans); [Fitgap](https://us.fitgap.com/products/vlex-vincent)
- **Iberley IA** (modelo «Uxía 5.4»), con versiones fiscal y laboral: «todas las suscripciones de Iberley incluyen IA». No encontré el precio y la página de límites no mostraba cifras [F1, fab] — [Iberley suscripción](https://www.iberley.es/suscripcion-iberley); [Iberley IA fiscal](https://www.iberley.es/ia-fiscal); [Iberley IA laboral](https://www.iberley.es/ia-laboral)
- **Asesor Excelente (TeamSystem)**: IA para consultas fiscales y laborales «supervisada por expertos», con respuesta en menos de 1 minuto. Los casos complejos pasan a un gabinete de expertos con presupuesto. Plan de entrada a **15 €/mes**, gratis con pago anual según el extracto [F1, fab] — [Asesor Excelente IA](https://asesorexcelente.com/servicios/inteligencia-artificial-asesorias/); [Precios](https://asesorexcelente.com/precios/); [TeamSystem](https://teamsystem.es/asesor-excelente/)
- **Lefebvre GenIA-L**: plataforma de IA jurídica para abogados y asesores que responde solo con fondos de Lefebvre. Sin precio público [F1, prensa] — [El Derecho](https://elderecho.com/lefebvre-incorpora-nuevas-funcionalidades-de-ia-en-genia-l-que-transforman-el-trabajo-juridico)
- **Tirant** y **Aranzadi**: un comparador no encontró una página oficial con sus funciones de IA y su precio [F1, tercero] — [Hackceleration](https://hackceleration.com/es/labs/mejor/ia-juridica)
- «AsesorIA, el primer ChatGPT fiscal de España de acceso abierto y gratuito». Fecha y estado actual desconocidos [F1, prensa] — [Estrategias de Inversión](https://www.estrategiasdeinversion.com/analista/comunicacion-de)

**Notificaciones (recepción y centralización, sin IA explicativa visible)**
- **eNotum no es una herramienta para gestorías**: es el servicio del Consorci AOC para que las administraciones *catalanas* envíen notificaciones, y no tiene coste para el organismo emisor. La premisa del encargo era errónea [V, oficial] — [AOC e-NOTUM](https://www.aoc.cat/en/serveis-aoc/e-notum/)
- **Ivnosys IvNeos**: monitoriza y recoge en tiempo real, en un único buzón, notificaciones de miles de organismos, y las filtra por departamento. Precio bajo consulta [F1, prensa]. Que Ivnosys esté hoy integrada en Signaturit/Namirial es inferencia: su certificado ENS está alojado en signaturit.com y Signaturit anuncia que pasa a llamarse Namirial [I] — [El Derecho](https://elderecho.com/ivnosys-facilita-cumplimiento-la-ley-39-2015-nueva-plataforma-ivneos); [Signaturit e-notifications](https://www.signaturit.com/products/egovernment/e-notifications/)
- No encontré ninguna herramienta con precio público que **explique con IA** una notificación al cliente final y prepare la respuesta, salvo la función de análisis de Iberley IA [?]

**Agentes de voz y WhatsApp genéricos**
- **Fonio**: Solo 99 €/mes, Team 299 €/mes (3 usuarios, 20–100 llamadas/día), Scale desde 499 €/mes. El complemento de WhatsApp cuesta 79 €/mes. El número adicional cuesta 7 o 19 €/mes según la versión de la web. Un competidor dice que cobra por minuto [F1, fab] — [Fonio precios](https://www.fonio.ai/es/precios); [CloudTalk sobre Fonio](https://www.cloudtalk.io/es/blog/mejores-alternativas-fonio-ai-analizadas-precios/)
- GuruSup y Trengo ofrecen agentes de WhatsApp 24/7. Trengo dice resolver el 80 % de las consultas (dato propio) [F1, fab] — [GuruSup WhatsApp](https://gurusup.com/es/soluciones-agentes-ia-empresas/whatsapp); [Trengo](https://trengo.com/es/productos/automatizacion-ai/ai-agent-new)

**Nóminas**
- a3innuva Nómina Expert AI (ya citado), Cegid DiezNOM, Factorial y PayFit AI [F1, fab] — [Cegid DiezNOM](https://www.cegid.com/ib/es/productos/software-gestion-nominas-asesorias/); [PayFit gestoría laboral](https://payfit.com/es/lp-gestoria-laboral)

**Agencias y consultores de automatización «hechos por ti»**
- **Javadex (Cortex)**: back-office de asesorías sobre el software existente, con datos en Europa, **desde 5.000 €** [F1, agencia] — [Javadex](https://www.javadex.es/blog/automatizar-asesoria-gestoria-ia-backoffice-2026)
- **Upliora**: guía de automatización para asesorías y gestorías. Promete reducir un 70 % el trabajo manual y recomienda Holded + n8n [F1, agencia] — [Upliora](https://www.upliora.es/guias/automatizacion-asesorias-gestorias-espana)
- **Aizora**: agencia de IA española centrada en clínicas, **inmobiliarias** y pymes. Dice tener más de 120 proyectos y un mínimo de 1.000 US$ por proyecto en Clutch [F1] — [Clutch Aizora](https://clutch.co/profile/aizora)
- FlowPyme (n8n, UiPath, IA para pymes) y n8n Lab, sin foco en asesorías [F1] — [Fiverr FlowPyme](https://www.fiverr.com/flowpyme); [n8n Lab](https://n8nlab.io/es/ai-practice-management-automation)
- De las notas anteriores: QAmezIA, Zenia Partners (297–597 €/mes), Flowmatic (mantenimiento 50–150 €/mes) y AutoApunte — ver `Viabilidad sistema facturas gestorías/mercado_comprador_y_precios.md`

### Inferences
- **Anclas de precio del comprador [I]:**
  - Software de IA para la gestoría: **15–100 €/mes** (CopilotGestoría, Asesor Excelente, Kabilio Esencial unos 45 €/mes equivalentes).
  - Bases de consulta con IA: **2.000–6.800 €/año** (vLex).
  - Agente telefónico genérico: **99–299 €/mes**.
  - Un servicio «hecho por ti» con implantación de 1.000–3.000 € y cuota de 150–300 €/mes estaría **por encima** del software vertical. Solo se justifica si integra varios casos (consultas, notificaciones, renta) sobre las herramientas que el despacho ya tiene, o si se vende como reducción de riesgo y capacidad para aceptar más clientes.
- **Riesgo competitivo [I]:**
  - Kabilio, con 14 M€ y un agente de WhatsApp, y los incumbentes, que meten agentes en el software que el despacho ya paga, pueden convertir en una función más lo que hoy vendería una agencia.
  - Por ahora hay poca presión en lo que es **a medida y con mucho contexto**: base de conocimiento del despacho, tono, flujos con DEHú y Drive, circulares segmentadas.
- **Hueco relativo [I]**: un flujo que convierta cada notificación o requerimiento en resumen para el cliente, plazo en el calendario, lista de documentos pedida por WhatsApp y borrador para revisar. No apareció como producto empaquetado con precio en ninguna fuente.

### Gaps
- No pude confirmar que exista un producto llamado «a3 asistente IA». «Kleos» no apareció en los resultados para asesorías. Por conocimiento previo, no verificado en esta sesión, es el software de gestión de despachos de **abogados** de WK, no un asistente fiscal [?].
- No encontré precios públicos de las funciones de IA de WK, Cegid o Sage para despachos, ni de Iberley, GenIA-L o Tirant.
- No investigué las funciones de IA de Holded para asesores. De notas anteriores solo consta el módulo de asesor a 5 €/cliente/mes.
- No se sabe si el agente de clientes de CopilotGestoría tiene coste aparte ni cuántas gestorías lo usan de verdad («+100» es dato propio).
- No vi el precio oficial de Kabilio en su web; solo la versión de un competidor.

---

## 3. ¿Cuánto usan y gastan las gestorías en IA, y cuánto estarían dispuestas a gastar?

### Takeaway
El **71 % de WK (2026) y el «casi 10 %» de Cegid no se contradicen tanto como parece**:
- La cifra de Cegid es de **2024**, con una muestra de microasesorías clientes de Cegid.
- La de WK es de **marzo de 2026**, mide uso personal diario («los asesores utilizan IA»), que en la práctica es sobre todo ChatGPT y herramientas parecidas.

Lo razonable es pensar que **la mayoría ya prueba IA generativa a título individual, pero pocas tienen procesos automatizados con IA integrados**. La desconfianza es alta: el **63 %** duda de la calidad del dato y el **53 %** dice que le falta experiencia y formación interna. **No existe ningún dato de presupuesto de IA específico de gestorías**. Las únicas anclas son lo que pagan por software (decenas de euros al mes) y por bases de datos.

### Cited Findings
**Wolters Kluwer, Barómetro de la Asesoría 2026** (encuesta de marzo de 2026, publicada el 30-jun-2026; fabricante de A3)
- El 71 % de los asesores usa IA a diario, frente al 42 % del año anterior. El 71 % cita la automatización y la eficiencia como principal beneficio. El **63 % muestra preocupación por la calidad del dato** y el **53 % por la falta de experiencia y formación interna** [V, fab] — [WK nota IA](https://www.wolterskluwer.com/es-es/news/seven-out-of-ten-professional-firms-in-spain-already-use-artificial-intelligence); [Business Wire](https://www.businesswire.com/news/home/20260630038650/es); [Estrategias de Inversión](https://www.estrategiasdeinversion.com/actualidad/noticias/otras/siete-de-cada-diez-despachos-profesionales-en-n-930727)
- Un contenido patrocinado da «70,5 %… un 66,3 % más que en 2025». Pasar del 42 % al 70,5 % sería un +68 % relativo, así que hay un pequeño desajuste de redondeo o de base [F1, patrocinado] — [Ara (patrocinado)](https://es.ara.cat/especiales/ia-realidad-auge-despachos-profesionales_1_5789578.html)
- Un análisis de terceros advierte que se comparan dos ediciones con muestras distintas, y que el 63 % es una opinión, no una tasa de error medida [F1, tercero] — [Tailride](https://tailride.so/es/blog/estadisticas-ia-contabilidad-2026)
- Otra página de WK («Future Ready Accountant») dice que el 72 % de los despachos usa IA cada semana y que el **77 % prevé aumentar la inversión**. Probablemente es una encuesta global, no solo de España [F1, fab; ámbito sin confirmar] — [WK Future Ready Accountant](https://www.wolterskluwer.com/es-es/know/future-ready-accountant)

**Cegid** (fabricante de Cegid Diez; clientes muy pequeños)
- «Casi el 10 %» de las asesorías ya aplica IA en su trabajo diario; otra cobertura dice el 9 %. Además, 3 de cada 10 usan ERP y 4 de cada 10 tienen software de factura electrónica (20 % en 2023). Es la **segunda edición (2024)**, con una encuesta a 5.000 asesores [V, fab] — [Law&Trends](https://www.lawandtrends.com/noticias/derecho-de-las-tics/casi-el-10-de-las-asesorias-espanolas-ya-aplican-inteligencia-artificial-en-su-trabajo-diario-1.html); [Nota de prensa Cegid 2024 (PDF)](https://www.cegid.com/ib/wp-content/uploads/sites/3/2024/07/NdP-Cegid-Informe-Asesoria-2024.pdf)
- La edición de 2023 se hizo sobre 8.000 clientes de Cegid (Diez, Club del Asesor, Profiture, GSE). No es una muestra general [V, fab] — [Cegid Fotografía Asesoría 2023 (PDF)](https://cegid.com/ib/wp-content/uploads/sites/3/2023/08/CEG-SP-INF-Fotografia-Asesoria-definitvo.pdf)
- CopilotGestoría repite que «en 2024 solo el 9 %» de las asesorías usaba IA [F1, fab] — [CopilotGestoría plan de formación](https://copilotgestoria.com/blog/plan-formacion-ia-despacho-gestorias-30-dias-2026)
- Contexto general: según Cegid (sept-2026), el 82 % de los empleados en España ya usa IA y el mismo porcentaje lo hace sin informar a su empresa («IA en la sombra») [F1, fab] — [Cegid IA en la sombra](https://www.cegid.com/ib/es/prensa/la-ia-en-la-sombra-el-82-de-los-empleados-en-espana-ya-la-utiliza-y-el-mismo-porcentaje-lo-hace-sin-informar-a-su-empresa/)

**Holded** (fabricante)
- Encuesta a 194 despachos (abril–julio de 2026) con preguntas abiertas: la IA es el reto futuro más citado (41 %) [F1, fab] — [Holded](https://www.holded.com/es/blog/impacto-cambios-normativos-2027)

**Presupuesto e inversión (solo cifras indirectas)**
- Despachos **legales** (no asesorías): la IA se lleva el 2–5 % de la inversión tecnológica, hasta el 8 % en los más maduros (Foqum Legal AI Views 2026) [F1, consultora] — [Foqum (PDF)](https://elderecho.com/wp-content/uploads/2026/04/FOQUM-LEGAL-AI-VIEWS-2026.pdf)
- «Uno de cada tres bufetes y asesorías cuenta con un plan para implantar nuevas tecnologías» (febrero de 2025) [F1, prensa] — [Legal Today](https://www.legaltoday.com/actualidad-juridica/noticias-de-derecho/uno-de-cada-tres-bufetes-y-asesorias-cuentan-con-un-plan-para-implementar-nuevas-tecnologias-en-la-practica-2025-02-28/)
- CopilotGestoría publica «Cuánto gastar en software por cliente al mes (2026)» y un plan para digitalizar una gestoría en 90 días «con 5.000 € de presupuesto real». Solo vi los titulares [F1, fab] — [Gasto por cliente](https://copilotgestoria.com/blog/cuanto-gastar-gestoria-software-por-cliente-mes-2026); [Digitalizar en 90 días](https://copilotgestoria.com/blog/como-digitalizar-gestoria-90-dias-plan-completo)
- El 67,3 % aumentó su facturación en 2025 y el 63 % prevé crecer en 2026 (WK) [F1, fab] — [AECEM](https://aecem.es/noticias/informe-del-sector-de-la-asesoria-evolucion-retos/)

**Desconfianza y frenos**
- El Consejo General de Gestores enlaza en su web las 10 recomendaciones de la AEPD para usar asistentes de IA [F1, oficial] — [Consejo, noticias](https://www.consejogestores.org/council-news)
- Cegid señala la protección de datos y la formación del equipo como retos principales de la IA en despachos [F1, fab] — [Cegid blog](https://www.cegid.com/ib/es/blog/inteligencia-artificial-despachos-asesorias/)
- El 90,3 % considera el trato personal y la cercanía su mayor ventaja competitiva (WK 2026) [F1, fab] — [AECEM](https://aecem.es/noticias/informe-del-sector-de-la-asesoria-evolucion-retos/)

### Inferences
- **Cómo reconciliar las cifras [I]**: «usar IA a diario» (WK 2026) no es lo mismo que «tener IA en el trabajo del despacho» (Cegid 2024). Entre 2024 y 2026 se generalizó el uso individual de ChatGPT y herramientas similares, lo que encaja con el 82 % de «IA en la sombra» de Cegid. Además, WK encuesta sobre todo a su base de clientes, más digitalizada, y Cegid a microdespachos. **Para un mensaje comercial**, lo prudente es decir que la mayoría de los asesores ya usa IA generativa por su cuenta, pero muy pocos tienen procesos automatizados y seguros.
- **Disposición a pagar [I]**: con 63 % de dudas sobre el dato, 53 % de falta de formación y 90 % que valora la cercanía, el comprador típico de 1 a 3 personas pagará con más facilidad por:
  1. **Formación y método** (bajo riesgo, bonificable).
  2. **Automatizaciones pequeñas con una persona revisando** antes de enviar nada al cliente.
  
  Le costará más pagar por agentes autónomos que hablen con sus clientes.
- El presupuesto anual realista de un microdespacho para una novedad de IA parece estar en **cientos a pocos miles de euros al año** [I, por las anclas: software de 15–150 €/mes, vLex desde 1.992 €/año, «plan de 5.000 €» como techo de una digitalización completa].

### Gaps
- No hay ninguna encuesta independiente de presupuesto ni disposición a pagar por IA en gestorías españolas (cuánto, a quién, con qué partida).
- No pude abrir el informe completo del Barómetro WK 2026 (tamaño de muestra, qué herramientas, qué tareas).
- No encontré una edición 2025 o 2026 del informe de Cegid con cifras de IA.

---

## 4. ¿Compran las gestorías formación y consultoría en IA? Proveedores y precios

### Takeaway
Sí hay oferta, y está muy estandarizada:
- **Academias de formación bonificada** (Grupo2000: cursos de 40 h online sobre IA para asesoría fiscal y contable o para asesoría laboral, a **279 €, o 330 € en modalidad bonificada por FUNDAE**).
- Webinars de fabricantes (WK «Talk Claude para asesores», Cegid, Sage).
- Asociaciones (AEDAF, colegios de economistas).

**No encontré cursos de IA de los colegios de gestores administrativos.** El Consejo General cita la IA como reto en su Memoria 2025, pero sin acciones formativas concretas. Hay un hueco para formación práctica *específica para gestorías*, más allá de cursos genéricos, que sirva de entrada a una venta posterior de automatizaciones. La demanda latente la indica el 53 % que admite falta de formación interna.

### Cited Findings
**Formación bonificada (FUNDAE)**
- Grupo2000:
  - «Curso de IA en la Asesoría Fiscal y Contable»: 40 h online, **279 € (330 € bonificado)**, con masterclass en diferido.
  - «IA aplicada a Asesorías Laborales y RR. HH.»: 40 h, **279 € / 330 € bonificado**.
  - «GPTs personalizados y automatización con IA»: 30 h, 199 € / 247 €.
  - «IA para pymes»: 50 h, 349 € / 412 €.
  - El precio bonificado incluye la gestión con FUNDAE.
  [V: fichas oficiales, fab] — [Curso IA asesoría fiscal y contable](https://grupo2000.es/cursos/inteligencia-artificial/curso-de-introduccion-a-la-inteligencia-artificial-en-la-asesoria-fiscal-y-contable/); [Curso IA asesorías laborales](https://grupo2000.es/cursos/inteligencia-artificial/curso-de-inteligencia-artificial-aplicada-a-asesorias-laborales-y-recursos-humanos/); [Curso GPTs](https://grupo2000.es/cursos/inteligencia-artificial/curso-de-gpts-personalizados-y-automatizacion-con-ia-crea-tu-asistente-inteligente/)
- Grupo2000 también organiza webinars de IA para despachos (por ejemplo, «IA imprescindible para despachos en 2026») y uno con colegios de **graduados sociales** [F1, fab] — [Webinar IA despachos 2026](https://www.grupo2000.es/webinar-ia-imprescindible-para-despachos-en-2026/); [Webinar IA para despachos](https://www.grupo2000.es/webinar-inteligencia-artificial-para-despachos/); [Categoría IA para despachos](https://www.grupo2000.es/category/ia-para-despachos/)
- Mecánica de FUNDAE:
  - Se bonifica a través de las cuotas de la Seguridad Social, en la formación programada por la empresa.
  - El crédito que no se usa antes del 31 de diciembre se pierde, salvo que se haya pedido acumularlo antes del 30 de junio.
  - Que un curso sea bonificable no significa que sea gratis.
  [V, terceros] — [Factorial, guía FUNDAE](https://factorial.es/blog/guia-completa-de-cursos-fundae); [G-Talent](https://www.g-talent.net/blogs/recursos-humanos/formacion-bonificada-fundae-espana-2026)
- Avanforma imparte Excel e IA bonificados y gestiona la bonificación (octubre de 2026) [F1, prensa] — [Wwwhatsnew](https://wwwhatsnew.com/2026/10/25/cursos-bonificados-para-empresas-avanforma-imparte-excel-e-inteligencia-artificial-para-trabajar-mejor/)

**Colegios y asociaciones**
- Consejo General de Gestores Administrativos: la Memoria 2025 (marzo de 2026) sitúa la «IA aplicada a la gestión administrativa» entre los retos clave, sin detallar acciones formativas. El presidente dice que la profesión «está incorporando la tecnología y la inteligencia artificial» [V, oficial] — [Memoria 2025 (PDF)](https://www.consejogestores.org/wp-content/uploads/2026/03/Memoria-2025.pdf); [Consejo, noticia](https://www.consejogestores.org/noticias/gestor-administrativo-una-profesion-para-emprender-innovar-y-crecer/)
- **No encontré** cursos de IA de colegios territoriales de gestores ni sus precios para colegiados. Hice dos búsquedas específicas. No es prueba de que no existan; no revisé una por una las webs de los colegios [?]
- AEDAF (asesores fiscales) celebró una jornada online «Cómo utilizar ChatGPT en tu día a día como asesor fiscal» con su Grupo de Transformación Digital, y un «curs bàsic IA» (12–13 de marzo de 2025) [F1, oficial asociación] — [AEDAF jornada (PDF)](https://aedaf.es/activities/PRO_250318_Jornada_SC.pdf); [AEDAF curso básico IA (PDF)](https://aedaf.es/activities/Programa%20curs%20b%C3%A0sic%20IA%2012-13-03-2025%20conv%206250.pdf)
- El Colegio de Economistas de Valencia (COEV) programa actividades sobre ChatGPT, Gemini y Claude aplicados a la asesoría fiscal [F1, oficial] — [COEV (PDF)](https://multimedia2.coev.com/pdfs/actividades_IA_COEV.pdf)
- Referencias de precio de otros colegios: Ingenieros de Caminos de Madrid, curso de IA a 225 € para colegiados y 260 € para otros profesionales (bonificable por FUNDAE en otra edición). CITOP: 130 € colegiados y 280 € no colegiados [F1, oficial] — [Caminos Madrid (PDF)](https://caminosmadrid.es/wp-content/uploads/2024/11/464CM-IA.pdf); [Caminos Madrid 2024 (PDF)](https://www.caminosmadrid.es/wp-content/uploads/2024/03/450CM-FolletoIA.pdf)
- Caso cercano al mundo inmobiliario: la Universidad de Valladolid y el Colegio de Administradores de Fincas de Valladolid ofrecieron una microcredencial de IA generativa para administradores de fincas (2.ª edición, abril–mayo de 2026) [F1, oficial] — [UVa (PDF)](https://microcredenciales.uva.es/wp-content/uploads/2026/03/Ficha-de-difusion_MC_IA-para-administradores-de-fincas-2a-ed-.pdf)

**Fabricantes como formadores**
- Wolters Kluwer organiza «**Talk Claude para asesores**» con Pedro Toledo (Asesoría Toledo, red iusTime), que se define como «asesor de asesores» y tiene un canal de YouTube con más de 43.000 seguidores [F1, fab] — [WK evento](https://www.wolterskluwer.com/es-es/events/talk-claude-para-asesores)
- Cegid propone programas de formación específicos como parte de la implantación de IA [F1, fab] — [Cegid blog](https://www.cegid.com/ib/es/blog/inteligencia-artificial-despachos-asesorias/)
- CopilotGestoría publica gratis un «Plan de formación en IA para un despacho de menos de 10 empleados: de cero a operativo en 30 días» [F1, fab] — [CopilotGestoría](https://copilotgestoria.com/blog/plan-formacion-ia-despacho-gestorias-30-dias-2026)
- Universidad de León: microcredencial de IA aplicada a la gestión administrativa empresarial (online, 2 semanas, septiembre de 2026). Es genérica, no para gestorías [F1, oficial] — [ULE (PDF)](https://www.unileon.es/files/2026-07/microcredencial_ia_aplicada_gestion_administrativa_empresarial_triptico.pdf)

### Inferences
- **Precio de referencia de la formación [I]**:
  - Curso online genérico bonificable: 200–400 € por persona.
  - Taller de colegio: 130–260 €.
  - Para competir, una oferta de «formación + kit de *skills*/prompts para gestoría + 1–2 automatizaciones pequeñas» tendría que ser **mucho más práctica y específica** que los cursos de 40 h de catálogo: casos reales de notificaciones, renta, circulares de Verifactu, consultas por WhatsApp.
  - Rango plausible a validar: **taller de despacho de 490–1.500 €**, con opción de pasar a un servicio mensual.
- **Vía FUNDAE [I]**: para que la bonificación funcione hace falta una entidad organizadora o impartidora y cumplir requisitos formales. Un fundador solo podría asociarse con una academia que ya gestiona la bonificación (tipo Grupo2000 o Avanforma) en lugar de tramitarla él. No verifiqué los requisitos.
- **Canal de colegios [I]**: los colegios territoriales de gestores no parecen tener todavía oferta práctica de IA. Proponerles una charla o taller gratuito o barato puede ser un buen canal de captación. AEDAF y los colegios de economistas y graduados sociales sí la tienen, lo que confirma que existe demanda.

### Gaps
- No revisé uno por uno los catálogos de los colegios territoriales de gestores (Madrid, Cataluña, Valencia, Andalucía…) por falta de acceso a las páginas. La afirmación «no hay cursos de IA» se basa solo en lo que devolvió el buscador.
- No hay datos de cuántas gestorías compran formación en IA ni de cuánto crédito FUNDAE tiene un despacho de 3 personas (depende de su masa salarial; no se calculó).
- No encontré precios de consultoría de IA *para gestorías* por horas o por proyecto, salvo Javadex desde 5.000 €. Un formador genérico de IA para equipos cobra 900 € + IVA según un documento sin verificar, sin foco en asesorías ([Google Doc](https://docs.google.com/document/d/11vFl8OlCYhSlhGko7Nw-vVC333NF0M30Fs8_NlUDvfc/export?format=pdf)).

---

## 5. ¿Quién crea contenido sobre IA para gestorías en LinkedIn y YouTube? ¿Hay saturación o hueco?

### Takeaway
El contenido escrito y SEO sobre «IA y automatización para gestorías» está **saturado por fabricantes y agencias**:
- CopilotGestoría publica decenas de páginas de blog con comparativas de cada competidor, plantillas de Verifactu, planes de formación y guías DEHú.
- También Grupo2000, Asesor Excelente, Upliora, Javadex, Invoo, Billeo, Holded, Sage y Cegid.

En cambio, **no encontré ningún creador independiente en LinkedIn o YouTube centrado en «IA práctica para gestorías»**. La referencia más visible es Pedro Toledo, «asesor de asesores» con más de 43.000 seguidores en YouTube, que hace formación sobre Claude con WK. El buscador apenas indexa LinkedIn, así que esto es una señal débil, no una prueba. El hueco probable es una **voz personal, práctica y neutral** frente a los fabricantes.

### Cited Findings
- CopilotGestoría publica un blog muy extenso, con paginación de al menos 18 páginas. Incluye comparativas de competidores (Kabilio, Bilky, Quantum Economics, Inmatic, A3, Quipu), plantillas para clientes y guías de DEHú, onboarding y pricing [V, fab] — [Blog página 18](https://copilotgestoria.com/blogs?page=18); [Kabilio](https://copilotgestoria.com/blog/kabilio-opiniones-precios-2026-modelo-creditos-alternativas); [Bilky](https://copilotgestoria.com/blog/bilky-opiniones-precios-2026-que-incluye-de-verdad-alternativas-asesorias); [vs A3](https://copilotgestoria.com/blog/copilot-gestoria-vs-a3-wolters-kluwer-alternativa-a3asesor-2026)
- Pedro Toledo, «asesor de asesores», con canal de YouTube de más de 43.000 seguidores, es ponente de WK sobre Claude para asesores [F1, fab] — [WK evento](https://www.wolterskluwer.com/es-es/events/talk-claude-para-asesores)
- Grupo2000 mantiene una categoría de blog «IA para despachos» y webinars recurrentes [F1, fab] — [Grupo2000](https://www.grupo2000.es/category/ia-para-despachos/)
- Asesor Excelente (TeamSystem) publica guías sobre cómo empezar con automatización e IA en la asesoría [F1, fab] — [Asesor Excelente](https://asesorexcelente.com/automatizacion-procesos-inteligencia-artificial/)
- Agencias con guías SEO dirigidas a gestorías: Upliora, Javadex, y de notas anteriores Flowmatic y Zenia Partners [F1, agencia] — [Upliora](https://www.upliora.es/guias/automatizacion-asesorias-gestorias-espana); [Javadex](https://www.javadex.es/blog/automatizar-asesoria-gestoria-ia-backoffice-2026)
- Productos tipo lead magnet ya a la venta: «IA para gestión fiscal – kit profesional» (G-Talent) y la guía «IA para asesores fiscales y contadores: la guía honesta (2026)» (FindSkill) [F1] — [G-Talent kit](https://www.g-talent.net/products/ia-para-gestion-fiscal-kit-profesional); [FindSkill](https://findskill.ai/es/ia-para-asesores-fiscales/)
- La búsqueda de consultores de IA para gestorías en LinkedIn devolvió perfiles genéricos (ITfluence, Iván Pinar, Javier Santos Criado de Javadex), ninguno especializado de forma visible en gestorías [F1] — [ITfluence](https://www.linkedin.com/company/itfluence); [Malt Iván Pinar](https://www.malt.fr/profile/ivanpinar)
- En el ámbito fiscal y contable latinoamericano hay mucho contenido de IA para contadores (por ejemplo, elconta.mx). Compite por la atención en español, pero no por el contexto normativo español [F1] — [El Conta](https://elconta.mx/contador-ia-redefiniendo-rol-despacho-contable/)

### Inferences
- **Saturación [I]**: las piezas genéricas («5 usos de ChatGPT en tu gestoría», «guía Verifactu», «plantilla de email para clientes») ya las regalan los fabricantes con mucho presupuesto SEO. Como lead magnet, valen poco.
- **Hueco [I]**: piezas *demostrativas y concretas*, mejor en vídeo corto o carrusel en LinkedIn:
  - «Así convierto un requerimiento de la AEAT en un resumen para el cliente y un borrador en 3 minutos, con datos anonimizados».
  - «El agente de WhatsApp que responde “qué te falta este trimestre”».
  - «Skill o prompt para redactar la circular de Verifactu por tipo de cliente».
  
  Todo ello con una postura neutral frente a los fabricantes y atención explícita al RGPD y al secreto profesional, que responde al 63 % de desconfianza.
- **Gestorías frente a inmobiliarias [I, para el informe comparativo]**:
  - **A favor de las gestorías**: dolor recurrente con calendario fijo (trimestres, renta, cambios normativos 2027–2028), uso individual de IA ya extendido, falta de formación reconocida (53 %), colegios sin oferta práctica de IA y ningún creador independiente visible.
  - **En contra**: microdespachos sensibles al precio con referencias de 15–100 €/mes; mucha competencia financiada (Kabilio, 14 M€) e incumbentes que integran IA en el software que ya pagan; mucha desconfianza por los datos de clientes (RGPD, AEPD); y un comprador que valora la cercanía por encima de la automatización.
  - Conclusión provisional: **formación + kit + 1–2 automatizaciones de riesgo** (notificaciones y renta) parece más vendible que un SaaS o un agente autónomo. Hay que compararlo con la nota del nicho inmobiliario.

### Gaps
- El buscador no indexa bien LinkedIn ni YouTube. No pude medir audiencias, frecuencia de publicación ni interacción de creadores en este nicho. Haría falta una revisión manual en LinkedIn («IA gestorías», «IA asesorías», «automatización asesoría») y en YouTube.
- No encontré podcasts ni newsletters independientes sobre IA para gestorías. No sé si existen.
