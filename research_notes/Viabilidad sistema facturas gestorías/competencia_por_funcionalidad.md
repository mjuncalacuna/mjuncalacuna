# Competencia por funcionalidad: recogida de facturas para gestorías (España, noviembre 2026)

> **Cómo leer estas notas.** Investigación hecha el 30-nov-2026. **Limitación importante:** WebFetch no pudo abrir directamente las webs de proveedores (factuchat.com, getforjia.com, copilotgestoria.com y gestork.com fallaron por la lista de dominios permitidos de la sesión; tras eso, siguiendo las normas, no se intentaron más). Por eso **todos los datos proceden de los extractos del buscador** sobre las páginas citadas. Niveles de verificación usados en todo el documento:
> - **O** = lo dice la página oficial del proveedor (ayuda, precios, producto), visto en el extracto del buscador, sin abrir la página.
> - **T** = tercero (comparador, blog, reseña). **Ojo:** CopilotGestoría, Holded, Billeo, Engrana, Zenia Partners, AutoApunte, etc. publican comparativas sobre sus competidores, así que están **sesgadas**.
> - **P** = nota de prensa o medio de comunicación.
> - **I** = inferencia mía, sin fuente directa.
> - **?** = desconocido o no encontrado. "No hallado" significa que no apareció en las fuentes consultadas, no que esté confirmado que no exista.
>
> Los 6 puntos del servicio planificado: (1) entrada por WhatsApp/email sin app ni portal; (2) extracción con IA, validación y respuesta al cliente por WhatsApp; (3) detección de documentos que FALTAN (proveedores recurrentes aprendidos y huecos en la numeración de emitidas); (4) recordatorios automáticos por WhatsApp con la lista exacta de lo que falta y escalado a la gestoría; (5) panel semáforo por cliente y trimestre; (6) exportación a A3/Sage/ContaSOL.

## P0. Matriz comparativa: ¿qué cubre cada competidor en los 6 puntos?

### Takeaway
Ningún competidor encontrado cubre los 6 puntos a la vez. **Recibir documentos por WhatsApp (punto 1) y exportar a A3/Sage/ContaSOL (punto 6) ya no diferencian**: lo hacen Dext (WhatsApp oficial), Escania, FactuChat y Forjia, y casi todas las herramientas de OCR exportan. **Los puntos 3 y 4 (detectar documentos que faltan por proveedor recurrente o hueco de numeración, y reclamar por WhatsApp con la lista exacta) son la parte más diferencial.** Hay dos amenazas cercanas:
- **Kabilio**: agente de IA en beta que detecta huecos y pide lo que falta por email o WhatsApp; acaba de levantar 10 M€ (nov-2026).
- **Escania**: avisos automáticos por WhatsApp antes del cierre del trimestre a los clientes con facturas pendientes.

### Cited Findings

#### Matriz (abreviaturas: O/T/P/I/? como en la cabecera)

| Competidor (tipo) | 1. Entrada WA / email sin portal | 2. IA, validación y respuesta por WA | 3. Detección de faltantes | 4. Recordatorios WA con lista y escalado | 5. Panel de cartera por trimestre | 6. Export A3/Sage/ContaSOL | Precio (visto nov-2026) |
|---|---|---|---|---|---|---|---|
| **Escania** (startup ES, para asesorías) | WA **y Telegram**: Sí-O. Email: ? | Extrae IVA/IRPF con IA: Sí-O. Respuesta de validación: ? | ? (nada de proveedores recurrentes ni de numeración) | **Avisos automáticos por WA** a cada cliente "con facturas pendientes", activables por cliente y con N días antes del cierre trimestral: Sí-O. Lista exacta: ?. Escalado: ? | "Organiza por trimestre": Sí-O. Semáforo: ? | Excel para a3asesor, Sage y Contaplus: Sí-O. ContaSOL: ? | Gratis hasta 2 clientes; tramos de hasta 10 e ilimitado; "precio fundador" bloqueado 12 meses para los 50 primeros. Importe en €: ? (O) |
| **FactuChat** (Codigoplus) | WA (factuchat.com): Sí-O. La web .es lo describe como agente por **Telegram** | "Recíbelas procesadas al instante" (O). Validación: ? | ? | ? | ? | Excel/CSV "listo para importar" en A3, Sage y ContaPlus: Sí-O | .es: gratis (10 facturas), 7,99 € y 12,99 €/mes; **gestorías multicliente desde 39,99 €/mes** (O). La .com menciona una beta de 3 meses gratis. **Sus términos de servicio contemplan que "ya no se desarrolla activamente"** |
| **Forjia** | El autónomo **emite** facturas y registra gastos por WA: Sí-O | ? | ? | ? | La gestoría recibe un ZIP trimestral clasificado: Sí-O | Sin formato A3/Sage específico (?) | **Gratis para gestorías**; 14 días de prueba para el cliente (O) |
| **Gestork / Nedaxe** (facturar por WA, para autónomos) | WA: solo consta por el título de la web | ? | ? | ? | "Tu gestor solo revisa" (título) | ? | ? |
| **Kabilio** (IA contable para asesorías, unos 500 despachos) | Portal y app para el cliente ("Kabilio Empresas"). **El agente (beta) contacta por email o WA** (P) | Lee facturas, propone asientos y el contable revisa: Sí-P | **El agente detecta huecos y cruza los movimientos bancarios** (P, beta). Proveedores recurrentes o numeración: ? | **Pide documentos que faltan por email o WA**; cada despacho decide por cliente qué puede hacer el agente (P, beta). Lista exacta: ? | ? | **Solo A3ECO/A3CON**; Sage "en preparación"; ContaSOL no (T, cita su ayuda) | Créditos de pago único: 1.548 € (12.000), 2.748 € (24.000) y 4.308 € (48.000). 0,4 créditos por asiento, 14 créditos/mes por cuenta bancaria y 0,20 € por crédito extra (O) |
| **Dext** (internacional) | **WA oficial** (se verifica el número y se envía al chat de Dext), email y app: Sí-O | OCR: Sí-O. Por WA pregunta a qué cuenta subir: Sí-O. Validación: ? | **"Request paperwork"** para movimientos bancarios sin documento: Sí-O, pero **manual** | La solicitud llega a la **app móvil**; no se confirmó un recordatorio automático programado | ? | Xero, QBO y Sage (T). **A3/ContaSOL nativo: no hallado** | De unos 23 a 31,50 US$/mes (T, cifras que no coinciden) |
| **Bilky (Visma)** | Portal y app por cliente; **"smart mail" (buzón de email) en Flowconnect**: Sí-O. WA: no hallado | Escaneo con IA (T) | Conciliación bancaria en Flowconnect (O): permite ver movimientos sin factura (I) | ? (avisa al asesor en tiempo real, T) | ? | "47 integraciones con software contable" (O); cuáles exactamente: ? | 29,99 €/mes hasta 50 clientes y 59,99 €/mes hasta 250 (T); "precio bajo solicitud" (T) |
| **Holded** (plan Asesoría/Partner) | Email, escáner, API y portal de cliente (T). WA: no hallado | "Escanear, validar y contabilizar facturas de la cartera de clientes con IA" (O, página ia-asesorias) | ? | ? | Portal de la asesoría con acciones masivas y presentación de impuestos (T) | Holded es contabilidad propia; export a A3/Sage: ? | 5 €/cliente/mes (T), o 60 €/mes + 5 €/cliente (T); la asesoría partner entra gratis (T) |
| **Quipu** | **Email por cliente en el dominio de Quipu** (O, manual de 2018). Se posiciona en contra de WA/email | OCR (O) | ? | ? | ? | Integración con Sage (folleto de partner, O) | Desde 15 €/mes; otra página da 23-28 € (O) |
| **CopilotGestoría** | **Portal** (hasta 20 archivos de golpe). WA solo como canal de soporte. Entrada por WA: no hallada | Extracción con IA para revisar; chat IA de marca blanca para los clientes (O) | "Pedir documentos que faltan y ver quién no ha respondido" (O); detección automática: ? | Recordatorios automáticos documentados **solo para impagados** (15/30/45 días, O); para documentos: ? | "Panel de control" (O); semáforo: ? | **Sage, A3, ContaSol y ContaPlus (XDIARIO)**: Sí-O (tutoriales) | "Desde 9/15 €/mes"; Profesional 29 €/mes (150 clientes, 3.000 facturas/trimestre); Empresa 79 €/mes. Hay contradicciones entre sus propias páginas (O) |
| **AutoApunte** (auditoría e implantación) | ? | OCR con **validación del NIF (dígito de control), base+IVA=total y duplicados** (O) | ? | ? | ? | Guías para Sage 50/200, Holded, Quipu, Anfix y Odoo (O) | **Auditoría a 97 € + IVA hasta el 30-11-2026 y 297 € desde el 1-12**; implantación a precio cerrado por fases; prueba de 7 días/100 documentos (O) |
| **GestorIA** (Capterra) | ? | Lee la factura y propone el asiento (T) | ? | ? | ? | a3ASESOR, Sage 50, ContaPlus y ContaSol (T) | ? |
| **Inmatic** | Email: ? | OCR y asiento propuesto (T) | ? | ? | ? | A3, a3innuva, ContaSOL y Sage (O y T) | 599 €/año (T), 1.999 €/año (T, Copilot) o 100 €/mes (T, antiguo): no coinciden |
| **Dijit** | ? | Captura documental, cobro por documento (T) | ? | ? | ? | A3 (O) | Por documento; importe: ? |
| **Yooz / getyooz** (cuentas a pagar de empresas) | ? | IA y deep learning; homologación AEAT (T) | ? | ? | ? | Conector **A3ASESOR** y **ContaSol** (O, infografías) | ? |
| **Wolters Kluwer a3** (a3ASESOR, a3innuva, a3innuva Doc, a3doc cloud) | Portal colaborativo y app para subir documentos (O). **WA nativo: no**, según Engrana (T, sesgado). Buzón de email nativo: no documentado | "Entrada de facturas inteligente" (O); OCR con IA de terceros vía a3Marketplace (Klik AI Review) (T) | ? | ? | ? | Nativo A3 | a3ASESOR de 100 a 300 €/mes según distribuidor (T) |
| **Sage** (Despachos Connected / for Accountants, AutoEntry, Sage Active) | Portal del cliente para subir documentos, ver estados y aprobar trámites (O). AutoEntry: email, app y escritorio (O). WA: no hallado | AutoEntry aprende de las entradas anteriores (O) | ? | ? | ? | Nativo Sage | AutoEntry desde 12 US$ y créditos (T/O-US). Sage Despachos desde 100 €/mes por usuario (T) |
| **Cegid** (Diez ERP Despacho, Portal del Asesor, Diez SCAN) | Portal del Asesor **gratis con el ERP** y app Shine (subida de PDF desde 2023) (O). WA: no hallado | SCAN: OCR con **supervisión manual** (T) | ? | ? | ? | Nativo Cegid | ERPDespacho desde 160 €/mes (T); Pack Emprende 92,74 €/mes el primer año y 162,28 € después (T) |
| **TaxDome** (gestión de despacho) | Portal y app; organizers. **WA solo como soporte de TaxDome al despacho** (O) | ? | ? | **Recordatorios automáticos por email** de tareas pendientes (O) y **SMS vía Twilio** (O). WA: no | Gestión de trabajos (I) | Sin exportación contable española (I) | **800 €/año por asiento** (1 año), 750 € (2), 700 € (3), o 90 €/mes (O) |
| **Anfix / Contasimple** | Portales de cliente (T) | ? | ? | ? | ? | ? | Anfix PRO a medida; Shine Contasimple Despachos sin precio publicado (T) |
| **Engrana** (capa de WA para asesorías) | **API oficial de WA Business** encima de A3, Sage, Holded o Cegid (O) | No consta que extraiga facturas (I) | No consta: avisos según calendario (I) | **Ciclo de 4 avisos (días 1, 8, 14 y 18 del mes de cierre), personalizados con nombre y contexto del cliente** (O); lista por documento: ? | Ficha por cliente con historial (O) | No exporta, convive con esos programas (O) | Desde 89 €/mes, plan "Tranqui" (T, producto genérico para citas) |
| **Gestorías online** (Billeo, Gestoria247, Declarando, TaxDown) | **Un gestor humano por WA** (O y T) | Humana | Humana | Humana | n/a | n/a | Billeo 65 €/mes (hasta 15 facturas); Gestoria247 desde 79 €/mes; Declarando 29,90-49,90 € (T) |
| **Agencias a medida** (QAmezIA, Zenia Partners, Brainy, Flowmatic…) | WA con agente: Sí (O) | Clasifica y sube al gestor documental (O) | Zenia: "pide a cada cliente los documentos que faltan" (O, sin detalle del método) | Sí, a medida (O) | A medida | A medida | Puesta en marcha de 590 a 3.500 € y cuota de 60 a 497 €/mes (O, detalle en P8) |

#### Fuentes por fila
- **Escania:** WA/Telegram, IA de IVA/IRPF, organización por trimestre, Excel para a3asesor/Sage/Contaplus, plan gratis hasta 2 clientes y precio fundador para los 50 primeros. "Escania avisa por WhatsApp a cada cliente con facturas pendientes. Puedes activarlos por cliente y elegir cuántos días antes del cierre trimestral se envía el aviso". Las conversaciones que inician los clientes por WhatsApp son gratuitas — [Escania](https://escania.es/)
- **FactuChat:** WA y Excel/CSV importable en A3/Sage/ContaPlus — [factuchat.com](https://factuchat.com/); planes de 0, 7,99 y 12,99 €, gestorías multicliente desde 39,99 €/mes y canal Telegram — [factuchat.es](https://factuchat.es/); cláusula de que "ya no se desarrolla activamente" — [Términos FactuChat](https://factuchat.com/terminos-del-servicio); la empresa detrás es Codigoplus — [Codigoplus](https://codigoplus.es/)
- **Forjia:** gratis para gestorías, el cliente factura y registra gastos por WA, ZIP trimestral y 14 días de prueba — [Forjia gestorías](https://getforjia.com/advisors/); [Forjia](https://getforjia.com/)
- **Gestork/Nedaxe:** solo títulos de las páginas — [Gestork](https://gestork.com/); [Nedaxe](https://nedaxe.com/features/whatsapp)
- **Kabilio:** precios por créditos — [Kabilio precios asesores](https://www.kabilio.es/asesores/precios); planes para clientes — [Kabilio empresas](https://www.kabilio.es/empresas/precios); agente que busca huecos y contacta por email/WA, beta y unos 500 despachos — [DiarioBitcoin](https://www.diariobitcoin.com/startups-verticales/kabilio-recauda-e-10-millones-para-llevar-agentes-de-ia-a-las-asesorias-contables/), [Tech.eu, 05-11-2026](https://tech.eu/2026/11/05/kabilio-raises-eur10m-to-expand-ai-accounting-platform-and-introduce-ai-agents), [quasa.io](https://quasa.io/es/media/kabilio-capta-10-millones-y-prepara-un-agente-contable-supervisado), [RuntimeWire](https://runtimewire.com/article/kabilio-raises-10m-ai-accounting-agent); solo A3ECO/A3CON, sin ContaSOL y Sage en preparación — [CopilotGestoría sobre Kabilio (sesgado)](https://copilotgestoria.com/blog/kabilio-opiniones-precios-2026-modelo-creditos-alternativas)
- **Dext:** WA oficial — [Dext Help: adding documents via WhatsApp](https://help.dext.com/en/articles/402584-adding-documents-via-whatsapp), [Dext UserVoice](https://dext.uservoice.com/forums/965900-join-our-feedback-community/suggestions/50165355-whatsapp-based-submission-method), [Xero App Store](https://apps.xero.com/global/app/dext); petición de documentos para movimientos bancarios — [Dext Help: requesting paperwork for bank transactions](https://help.dext.com/en/articles/416736-requesting-paperwork-for-bank-transactions); precio — [Capterra ES](https://www.capterra.es/software/160189/dext), [Joinsecret](https://www.joinsecret.com/es/dext/pricing)
- **Bilky:** integración en Visma — [Bilky–Visma](https://bilky.es/en/bilky-visma/); portal por cliente y Flowconnect (bancos, smart mail, escaneo, conciliación) y 47 integraciones — [Bilky](https://bilky.es/en/), [Bilky consultancies](https://bilky.es/en/consultancies/); precios — [CopilotGestoría sobre Bilky (sesgado)](https://copilotgestoria.com/blog/bilky-opiniones-precios-2026-que-incluye-de-verdad-alternativas-asesorias), [Appvizer](https://www.appvizer.es/colaboracion/gestion-documental/bilky); escaneo con IA — [bstackradar](https://bstackradar.com/tools/bilky)
- **Holded:** [Holded IA asesorías](https://www.holded.com/es/ia-asesorias); email/escáner/API y portal — [Javadex](https://www.javadex.es/blog/automatizar-facturas-proveedores-ia-asesorias-a3-sage-holded-2026); 5 €/cliente — [Zenia Partners](https://zeniapartners.com/blog/software-para-asesorias-contables.html), [hackceleration](https://hackceleration.com/es/labs/mejor/software-asesoria-contable); 60 € + 5 €/cliente — [numio](https://numio.es/blog/software-contabilidad-asesorias/); partner gratis — [Rankia Business](https://rankiabusiness.com/opiniones-holded/)
- **Quipu:** [Manual QuipuPro Asesorías (2018)](https://getquipu.com/blog/wp-content/uploads/2018/05/QuipuPro-Manual-Asesorias.pdf); [Quipu](https://getquipu.com/); [Quipu despachos](https://getquipu.com/es/despachos); [Folleto Quipu–Sage](https://marketplacepartners.sage.com/wp-content/uploads/2022/04/Folleto_Quipu_Sage-1.pdf)
- **CopilotGestoría:** [Precios](https://copilotgestoria.com/precios), [FAQs](https://copilotgestoria.com/faqs), [Planes y límites](https://copilotgestoria.com/tutoriales/planes-y-limites), [Features](https://copilotgestoria.com/features), [Cómo funciona](https://copilotgestoria.com/como-funciona), [Impagados (aging)](https://copilotgestoria.com/tutoriales/facturas-impagadas-aging), [Exportar a Sage/A3/ContaSol](https://copilotgestoria.com/tutoriales/exportar-facturas-sage-a3-contasol), [Panel de control](https://copilotgestoria.com/tutoriales/primer-vistazo-panel-control), [Client agent](https://copilotgestoria.com/client-agent)
- **AutoApunte:** [AutoApunte](https://autoapunte.com/), [OCR para asesorías](https://autoapunte.com/blog/ocr-facturas-asesorias-que-funciona-2026), [Sage 50](https://autoapunte.com/blog/automatizar-facturas-sage-50)
- **GestorIA:** [Capterra ES – GestorIA](https://www.capterra.es/software/1104050/Gestoia)
- **Inmatic:** [Inmatic a3innuva](https://inmatic.ai/compatibilidad/wolters-kluwer-a3innuva/); precios — [aikount](https://aikount.com/mejor-ia-para-contabilidad), [CopilotGestoría sobre Inmatic (sesgado)](https://copilotgestoria.com/blog/inmatic-precios-opiniones-2026-cuanto-cuesta-contabilizar-cada-factura-alternativas), [creaciondempresas (antiguo)](https://www.creaciondempresas.es/espacio-asesores-empresa/5-ventajas-para-las-asesorias-de-contabilizar-facturas-mediante-inteligencia-artificial/)
- **Dijit:** [Dijit A3](https://www.dijit.app/software-de-lectura-de-facturas-para-a3/); [Copilot vs Dijit (sesgado)](https://copilotgestoria.com/blog/copilotgestoria-vs-dijit-comparativa-gestorias)
- **Yooz:** [Infografía A3ASESOR](https://www.getyooz.com/hubfs/Infographie%20%20MVR/Infographie%20SP/Yooz%20-%20Infografia%20-%20Integraci%C3%B3n%20A3ASESOR%20-%20SP.pdf), [Infografía ContaSol](https://www.getyooz.com/wp-content/uploads/Yooz-Infografia-Integracion-Contasol-SP.pdf), [PortalERP](https://portalerp.com/es/noticia/yooz-amplia-su-cobertura-europea-en-facturacion-electronica), [Yooz y Sage en España](https://ecosistemastartup.com/?p=133145)
- **Wolters Kluwer:** [Ficha a3innuva Doc](https://a3sides.es/wp-content/uploads/2025/08/ficha-producto-a3innuva-doc.pdf), [Ficha a3doc cloud](https://assets.contenthub.wolterskluwer.com/api/public/content/2458301-ficha-producto-a3doc-cloud-despacho-241420a5e2), [a3 contabilidad online](https://www.wolterskluwer.com/es-es/solutions/a3/contabilidad-online), [Engrana: sin WA nativo (sesgado)](https://engrana.es/blog/integraciones-asesoria-holded-a3-sage), [Javadex: Klik AI Review](https://www.javadex.es/blog/automatizar-facturas-proveedores-ia-asesorias-a3-sage-holded-2026); precio de a3ASESOR: el rango de 100 a 300 €/mes "según el partner" sale de una comparativa de terceros (atribución exacta incierta; probablemente [Zenia Partners](https://zeniapartners.com/blog/software-para-asesorias-contables.html)); "desde 150 €/mes" — [Upliora](https://www.upliora.es/blog/ia-para-asesorias-gestorias-contabilidad-2026)
- **Sage:** [Sage asesorías y despachos](https://www.sage.com/es-es/asesorias-y-despachos/), [Sage Despachos](https://www.sage.com/es-es/productos/sage-despachos/), [Guía Portal del cliente (2023)](https://descargas.sage.es/sage50/documentacion/20230412_Sage50%20Guia%20%20Portal%20del%20cliente%20Sage%20Despachos.pdf), [AutoEntry + Sage](https://www.autoentry.com/integrations/sage), [AutoEntry US (créditos)](https://www.sage.com/en-us/accountants/products/autoentry/), [Capterra AutoEntry](https://www.capterra.es/software/177320/autoentry), [Sage Active](https://www.sage.com/es-es/productos/sage-active/), [Upliora (precio)](https://www.upliora.es/blog/ia-para-asesorias-gestorias-contabilidad-2026)
- **Cegid:** [Portal del Asesor](https://www.cegid.com/ib/es/productos/software-programa-erp-asesorias-gestorias/portal-asesor/), [Cegid Diez SCAN](https://marketplace.innovaciondespachos.com/en/products/cegid-diez-scan), [App Shine Portal del Asesor](https://apps.apple.com/es/app/cegid-diez-asesor/id6449466509), [Derecho Práctico](https://derechopractico.es/guialegaltech/erpdiez-despacho/), [Club del Asesor – Pack Emprende](https://clubdelasesor.com/cegid-pack-emprende/)
- **TaxDome:** [Precios para la UE](https://help.taxdome.com/article/926-eu-br-taxdome-pricing-faq?lang=es), [Recordatorios automáticos](https://help.taxdome.com/article/119-automatic-reminders?lang=es), [Chats](https://help.taxdome.com/article/38-messages), [SMS](https://taxdome.com/sms), [Client care (WA de soporte)](https://taxdome.com/en-ca/client-care)
- **Anfix/Contasimple:** [Copilot sobre Anfix (sesgado)](https://copilotgestoria.com/blog/anfix-precios-opiniones-2026-gestorias-alternativas), [Ninded](https://www.ninded.com/comparativa-software-facturacion)
- **Engrana:** [Reclamar documentación](https://engrana.es/blog/reclamar-documentacion-clientes-asesoria), [Asesorías fiscales](https://engrana.es/sectores/asesorias-fiscales), [API de WA para asesorías](https://engrana.es/blog/whatsapp-business-api-asesorias), [Software Advice (precio)](https://www.softwareadvice.com/product/535512-Engrana)
- **Gestorías online:** [Billeo gestor por WhatsApp](https://www.billeo.es/gestor-autonomo-whatsapp), [Gestoria247](https://www.gestoria247.com/), [Finanzas Autónomo](https://finanzasautonomo.es/contabilidad/mejores-gestorias-online-autonomos-2026/), [Porlibre](https://porlibre.es/blog/mejores-gestorias-online-autonomos-comparativa/)
- **Agencias:** ver P8.

### Inferences
- Hay dos grupos de competidores:
  - **Startups con WhatsApp** (Escania, FactuChat, Forjia, Gestork y Nedaxe): resuelven la entrada sin portal, pero en lo encontrado **no detectan faltantes por proveedor recurrente ni por numeración**.
  - **Software de las propias gestorías** (A3, Sage, Cegid, Holded, Bilky, Quipu y TaxDome): portal o app y email, sin WhatsApp nativo.

  El hueco está en la intersección: canal WhatsApp más inteligencia de "qué falta".
- **Kabilio es el competidor más peligroso a medio plazo** para los puntos 3 y 4: tiene un agente que detecta huecos y reclama por email o WhatsApp, 10 M€ de financiación y unos 500 despachos. Hoy está en beta y solo trabaja con A3ECO/A3CON, así que de momento deja fuera a los despachos con Sage o ContaSOL.
- **Escania es el competidor directo más parecido en producto** (WhatsApp, IA, trimestre, avisos automáticos por WhatsApp y Excel para a3asesor). No se pudo comprobar si su aviso incluye la lista exacta de lo que falta ni cómo sabe que falta algo. Probablemente "facturas pendientes" se refiere a facturas sin procesar o sin enviar en el trimestre, no a una deducción por proveedores recurrentes (I).

### Gaps
- No se pudo abrir ninguna web de proveedor (bloqueo de red). Las capacidades marcadas "?" pueden existir sin estar en los extractos.
- No se encontraron en ninguna fuente **Previoo**, **Devenga** ni **Kontora**. **Getyooz** resultó ser Yooz, una herramienta de cuentas a pagar para empresas, no específica de gestorías. **Docuten** y **Lido** no son competidores de recogida de facturas para asesorías (ver P7).
- Importe exacto de los planes de Escania y precio de Forjia para el cliente final: no publicados en los extractos.

## P1. ¿Quién acepta documentos por WhatsApp (API oficial o número compartido) y por email?

### Takeaway
La entrada por **WhatsApp ya existe en el mercado**:
- **Dext**, con una función oficial documentada en su centro de ayuda.
- Startups españolas: **Escania** (WhatsApp y Telegram), **FactuChat**, **Forjia** y Gestork/Nedaxe.
- **Kabilio** (agente en beta).
- Agencias a medida (QAmezIA, Zenia Partners, IAhoy).

**No se encontró WhatsApp nativo** en el software habitual de las gestorías (A3/Wolters Kluwer, Sage, Cegid, Holded, Bilky, Quipu, TaxDome, CopilotGestoría). La **entrada por email es algo que ya tiene todo el mundo** (Holded, Quipu, Bilky, AutoEntry, Adaral, Contextual Docs). La mayoría de las startups usan **su propio número** (el del proveedor), no el de la gestoría.

### Cited Findings
- **Dext (WA oficial):** lo activa un administrador o el contable en el perfil del usuario y Dext envía un mensaje de verificación a ese número. Después, "any file you send to the Dext WhatsApp chat is automatically processed" y Dext pregunta a qué cuenta subirlo antes de procesarlo — [Dext Help](https://help.dext.com/en/articles/402584-adding-documents-via-whatsapp). Nació como petición de usuarios y luego se lanzó — [Dext UserVoice](https://dext.uservoice.com/forums/965900-join-our-feedback-community/suggestions/50165355-whatsapp-based-submission-method). El listado de Xero dice "upload receipts and invoices via the Mobile app, email, WhatsApp, or from your desktop" — [Xero App Store](https://apps.xero.com/global/app/dext)
- **Escania:** "Tus clientes mandan foto o PDF por WhatsApp o Telegram"; las conversaciones que inician los clientes por WhatsApp son gratuitas — [Escania](https://escania.es/)
- **FactuChat:** "Sube tus facturas por WhatsApp y recíbelas procesadas al instante" — [factuchat.com](https://factuchat.com/). La web .es lo presenta como agente fiscal por **Telegram** — [factuchat.es](https://factuchat.es/)
- **Forjia:** el cliente de la gestoría factura y registra gastos desde WhatsApp. La web avisa de que **desde octubre de 2026 se cobra a las empresas "por cada mensaje que te enviamos, también por contestarte"** (lo atribuye a las políticas de Meta) y por eso ofrece también una app — [Forjia](https://getforjia.com/advisors/). **Contradicción** con Escania, que dice que las conversaciones iniciadas por el cliente son gratis — [Escania](https://escania.es/)
- **Kabilio:** el nuevo agente "podrá contactar a los clientes por correo o WhatsApp para pedir la información que falta" — [DiarioBitcoin](https://www.diariobitcoin.com/startups-verticales/kabilio-recauda-e-10-millones-para-llevar-agentes-de-ia-a-las-asesorias-contables/)
- **Engrana:** con la API de WhatsApp Business "el cliente no nota nada: sigue escribiendo al mismo WhatsApp de siempre". Es una capa sobre el software contable — [Engrana](https://engrana.es/blog/whatsapp-business-api-asesorias)
- **A3:** "ni a3ASESOR ni a3innuva tienen WhatsApp nativo, y A3 no ofrece API pública abierta" — [Engrana (sesgado)](https://engrana.es/blog/integraciones-asesoria-holded-a3-sage). a3innuva Doc y a3doc cloud funcionan como portal y app para que el cliente suba documentos — [a3innuva Doc](https://a3sides.es/wp-content/uploads/2025/08/ficha-producto-a3innuva-doc.pdf), [a3doc cloud](https://assets.contenthub.wolterskluwer.com/api/public/content/2458301-ficha-producto-a3doc-cloud-despacho-241420a5e2). (a3factura sí permite *enviar* facturas emitidas por email o WhatsApp, pero eso es salida, no entrada — [a3factura](https://www.wolterskluwer.com/es-es/solutions/a3factura))
- **Cegid y Sage:** no se encontró WhatsApp en el Portal del Asesor ni en el Portal del cliente; ambos funcionan como portal y app — [Cegid Portal del Asesor](https://www.cegid.com/ib/es/productos/software-programa-erp-asesorias-gestorias/portal-asesor/), [Sage asesorías](https://www.sage.com/es-es/asesorias-y-despachos/)
- **TaxDome:** WhatsApp solo como canal de soporte de TaxDome a sus clientes (los despachos). Los recordatorios a los clientes del despacho van por email o por SMS con Twilio — [TaxDome Client care](https://taxdome.com/en-ca/client-care), [TaxDome SMS](https://taxdome.com/sms)
- **CopilotGestoría:** la subida es por portal (hasta 20 archivos a la vez); WhatsApp aparece solo como soporte prioritario — [Copilot FAQs](https://copilotgestoria.com/faqs), [Planes](https://copilotgestoria.com/tutoriales/planes-y-limites)
- **Quipu:** cada cliente tiene un email propio en el dominio de Quipu para enviar facturas (manual de 2018). La web se presenta como alternativa a compartir por correo o WhatsApp — [Manual QuipuPro](https://getquipu.com/blog/wp-content/uploads/2018/05/QuipuPro-Manual-Asesorias.pdf), [Quipu](https://getquipu.com/es/despachos)
- **Email en otros productos:**
  - Holded acepta facturas "por email, escaneo o API" y basta con reenviar el email del proveedor — [Javadex](https://www.javadex.es/blog/automatizar-facturas-proveedores-ia-asesorias-a3-sage-holded-2026)
  - Bilky Flowconnect incluye "smart mail" — [Bilky](https://bilky.es/en/)
  - AutoEntry admite app, email y escritorio — [AutoEntry](https://www.autoentry.com/integrations/sage)
  - Adaral recibe por email, Dropbox o web y sincroniza con a3innuva — [Adaral](https://www.adaral.com/)
  - Contextual Docs usa un buzón propio — [Contextual Docs](https://www.contextualdocs.com/contabilizar-facturas)
- **Gestorías online con WhatsApp humano:** Billeo "envíale las facturas con una simple foto" a tu gestor por WhatsApp — [Billeo](https://www.billeo.es/gestor-autonomo-whatsapp); Gestoria247 ofrece asesor por WhatsApp desde 79 €/mes — [Gestoria247](https://www.gestoria247.com/)
- **RGPD:** solo la API de WhatsApp Business incluye un DPA que se acerca a lo que exige el art. 28 RGPD; el WhatsApp personal no debería usarse para datos de clientes — [CopilotGestoría (sesgado)](https://copilotgestoria.com/blog/whatsapp-business-gestorias-2026-rgpd-compliance-atencion-clientes-guia-completa)

### Inferences
- **API oficial o número compartido:**
  - Dext usa un **número propio de Dext**: el cliente "añade Dext como contacto" (I, por la descripción).
  - Escania y Forjia hablan del coste de conversaciones de Meta, lo que encaja con la **API oficial** sobre un número del proveedor (I).
  - Engrana migra el **número de la gestoría** a la API (O).
  - IAhoy promete recogida "con la marca del despacho" (sin precios).

  Un buen ángulo es usar el número y la marca de la gestoría (API sobre su propio número), pero no es exclusivo: lo hacen Engrana y las agencias.
- "Sin app ni portal" deja de ser diferencial frente a las startups, pero **sí lo es frente al software habitual de las gestorías**, que obliga a portal o app.

### Gaps
- No se pudo confirmar si Escania, FactuChat, Forjia o Kabilio usan la API oficial (Cloud API o un BSP) o un número compartido, ni si permiten usar el número de la gestoría.
- Hay que aclarar el coste real por mensaje de Meta en España en noviembre de 2026: Forjia y Escania se contradicen.

## P2. ¿Quién detecta documentos que FALTAN (proveedores recurrentes, huecos de numeración, movimientos bancarios sin factura)?

### Takeaway
**No se encontró ningún competidor que afirme detectar faltantes por "proveedores recurrentes aprendidos por cliente" ni por "huecos en la numeración de facturas emitidas"**. Esta es la afirmación más diferencial del servicio planificado. La detección por **movimientos bancarios sin documento** sí existe:
- Dext, de forma manual con "Request paperwork".
- Bilky, mediante la conciliación de Flowconnect.
- Kabilio, con su agente en beta que "detecta huecos" y cruza movimientos.

Algunas agencias venden "comparar lo esperado con lo recibido" a medida.

### Cited Findings
- **Dext:** en Bank > Transactions se filtran los movimientos "Without Requested Paperwork", se seleccionan y se pulsa "Request paperwork". El destinatario recibe la petición en su app móvil. Requiere rol de administrador en la cuenta de partner y no está disponible para los clientes de partners de Dext Prepare. Las peticiones se pueden exportar en CSV o PDF — [Dext Help](https://help.dext.com/en/articles/416736-requesting-paperwork-for-bank-transactions)
- **Kabilio:** el agente puede "recuperar facturas, conciliar transacciones, validar asientos y pedir documentos que faltan". Cuando encuentre huecos, podrá contactar a los clientes. "Cada despacho decide, cliente por cliente, qué puede hacer por su cuenta" — [DiarioBitcoin](https://www.diariobitcoin.com/startups-verticales/kabilio-recauda-e-10-millones-para-llevar-agentes-de-ia-a-las-asesorias-contables/), [quasa.io](https://quasa.io/es/media/kabilio-capta-10-millones-y-prepara-un-agente-contable-supervisado). Un medio en inglés lo titula "to put an AI agent on invoice-chasing duty" — [RuntimeWire](https://runtimewire.com/article/kabilio-raises-10m-ai-accounting-agent)
- **Bilky:** Flowconnect gestiona "banking connection, smart mail, automatic scanning and reconciliation of invoices" — [Bilky](https://bilky.es/en/)
- **CopilotGestoría:** permite "pedir a los clientes los documentos que faltan y ver quién no ha respondido". No se ve cómo determina qué falta — [Copilot features](https://copilotgestoria.com/features)
- **Zenia Partners (agencia):** describe un agente que "pide a cada cliente los documentos que faltan" (facturas emitidas, recibidas y extractos) — [Zenia Partners](https://zeniapartners.com/blog/agente-ia-para-despachos-contables.html)
- **Guías de agencias** describen el flujo "comparar lo que cada cliente debe entregar en el periodo con lo que ya ha llegado" y un checklist de quién ha entregado y qué falta — [Flownexion](https://flownexion.com/automatizacion-recogida-documentacion-fiscal-asesorias/), [ScriptFinance](https://scriptfinance.es/guias/recordar-clientes-documentacion-pendiente-ejido). Otra recomienda "no activar envíos automáticos hasta confirmar que la lista de pendientes se mantiene al día" — [Osix](https://osix.tech/guias/automatizar-gestoria-asesoria-galicia/)
- **Numeración:** la normativa exige numeración correlativa dentro de cada serie y no admite saltos — [SumUp](https://www.sumup.com/es-es/facturas/esenciales-de-facturacion/salto-numeracion-de-facturas-que-hacer/). La búsqueda de productos que detecten saltos en la numeración **de los clientes de una asesoría** no devolvió ninguno.
- **Fuera de España:** Reveal (Reino Unido) busca la documentación que falta directamente en los buzones y portales del cliente — [AccountingWEB](https://www.accountingweb.co.uk/reviews/data-and-expense-management/dext)

### Inferences
- **"Proveedores recurrentes aprendidos" y "huecos de numeración" siguen siendo diferenciales reales a fecha de nov-2026**. Aun así:
  - Kabilio (detección de huecos con datos bancarios), Dext y Bilky (movimientos sin justificante) atacan el mismo problema por otra vía.
  - Un despacho puede ver el método bancario como "suficiente".
  - Conviene que el servicio también cruce el banco, o que explique por qué no lo necesita (sin acceso al banco del cliente, sin PSD2).
- El valor de detectar huecos de numeración baja para los clientes que emiten con software conforme a VeriFactu, porque esos programas imponen la numeración correlativa (I; no se verificó aquí el calendario de entrada en vigor de VeriFactu). Lo mantiene para los clientes que facturan con Word/Excel o con varias series.

### Gaps
- No se confirmó si Kabilio, Escania o Bilky aprenden patrones de proveedores recurrentes, por ejemplo "este cliente siempre tiene factura de luz, alquiler y gestoría".
- No se encontró documentación de ningún producto que analice la serie de facturas **emitidas** del cliente para detectar huecos.

## P3. ¿Quién envía recordatorios automáticos a los clientes, por qué canal y con lista personalizada de lo que falta?

### Takeaway
Hay recordatorios automáticos por WhatsApp en:
- **Escania**: al acercarse el cierre del trimestre, a los clientes "con facturas pendientes".
- **Engrana**: 4 avisos por calendario, personalizados con nombre y contexto.
- **Kabilio**: agente en beta, por email o WhatsApp.
- **Agencias a medida.**

TaxDome hace recordatorios automáticos por **email y SMS**. Lo que **no se encontró documentado en ningún producto** es la combinación de **lista exacta, documento a documento, de lo que falta, más escalado automático a la gestoría** cuando el cliente no responde. Esa es la parte defendible del punto 4.

### Cited Findings
- **Escania:** "avisa por WhatsApp a cada cliente con facturas pendientes. Puedes activarlos por cliente y elegir cuántos días antes del cierre trimestral se envía el aviso". Todos sus tramos incluyen recordatorios automáticos — [Escania](https://escania.es/)
- **Engrana:** ciclo de 4 avisos ligado al calendario fiscal (días 1, 8, 14 y 18 del mes de cierre). Cada mensaje lleva el nombre y el contexto del cliente. Para la campaña de Renta y el modelo 303 "solo necesita saber quién es cada cliente, qué presenta y su teléfono" — [Engrana: reclamar documentación](https://engrana.es/blog/reclamar-documentacion-clientes-asesoria), [Engrana asesorías fiscales](https://engrana.es/sectores/asesorias-fiscales), [Engrana integraciones](https://engrana.es/blog/integraciones-asesoria-holded-a3-sage)
- **Kabilio:** pide los documentos que faltan por email o WhatsApp (beta) — [DiarioBitcoin](https://www.diariobitcoin.com/startups-verticales/kabilio-recauda-e-10-millones-para-llevar-agentes-de-ia-a-las-asesorias-contables/)
- **TaxDome:** los recordatorios son correos de seguimiento a los clientes que no completan una acción pendiente (organizer sin enviar, firma, factura sin pagar), programables — [TaxDome Help](https://help.taxdome.com/article/119-automatic-reminders?lang=es). En los chats se puede activar un recordatorio por email si el cliente no responde — [TaxDome Chats](https://help.taxdome.com/article/38-messages). Hay SMS vía Twilio — [TaxDome SMS](https://taxdome.com/sms)
- **CopilotGestoría:** sus recordatorios automáticos documentados son de **impagados**, a 15, 30 y 45 días y solo si se activan — [Copilot impagados](https://copilotgestoria.com/tutoriales/facturas-impagadas-aging). Su blog propone "recordatorios ligados a lo que falta, no circulares genéricas", pero es una guía, no una especificación de producto — [Copilot blog](https://copilotgestoria.com/blog/clientes-no-envian-facturas-a-tiempo-protocolo-gestoria-2026)
- **Dext:** las peticiones llegan a la app móvil; no se confirmó un recordatorio automático programado — [Dext Help](https://help.dext.com/en/articles/416736-requesting-paperwork-for-bank-transactions)
- **Guías genéricas:** recordatorios escalonados (primer aviso 15 días antes del cierre, otro a la semana y otro 2 días antes) — [ScriptFinance](https://scriptfinance.es/guias/recordar-clientes-documentacion-pendiente-ejido), [Flownexion](https://flownexion.com/automatizacion-recogida-documentacion-fiscal-asesorias/)
- **Dato comercial:** sin automatizar, "dos empleados dedican 3-4 días al mes" a perseguir documentación. Es una afirmación de proveedor, sin verificar, y no se sabe exactamente de cuál de estas páginas de agencias sale: [Agentzia](https://agentzia.es/ia-asesorias-gestorias-automatizacion-documentos/), [cpgestudioia](https://cpgestudioia.tech/atencion-conversacional-tramites-documentacion) o [TuAgenciaIA](https://tuagenciaia.net/inteligencia-artificial-para-asesorias-y-gestorias/)

### Inferences
- El "recordatorio automático por WhatsApp" **por sí solo no diferencia** (Escania y Engrana ya lo hacen). Sí diferencian:
  - el contenido: la **lista exacta**, generada a partir de la detección del punto 3;
  - la **escalada** a la gestoría.

  En el material público de los competidores esto no aparece.

### Gaps
- No se pudo ver un ejemplo de mensaje de Escania para saber si enumera las facturas concretas.
- Ningún competidor documenta el escalado a la gestoría tras N avisos sin respuesta. Podría existir sin publicarse.

## P4. ¿Quién ofrece un panel de cartera por trimestre con el estado de cada cliente?

### Takeaway
**No se encontró ningún "semáforo" de completitud documental por cliente y trimestre** documentado públicamente. Hay piezas parecidas:
- el portal de la asesoría de Holded, con acciones masivas e impuestos;
- el "panel de control" de CopilotGestoría y su función de ver quién no ha respondido;
- la organización por trimestre de Escania;
- las fichas por cliente de Engrana;
- los checklists que proponen las agencias.

Es un diferencial menor y fácil de copiar.

### Cited Findings
- **Holded, plan Asesoría:** "un portal para gestionar a todos los clientes con acciones masivas y la presentación de impuestos" — [hackceleration](https://hackceleration.com/es/labs/mejor/software-asesoria-contable)
- **CopilotGestoría:** tutorial "Tu primer vistazo al panel de control" y "ver quién no ha respondido" — [Panel](https://copilotgestoria.com/tutoriales/primer-vistazo-panel-control), [Features](https://copilotgestoria.com/features)
- **Escania:** "organiza por trimestre" — [Escania](https://escania.es/)
- **Engrana:** ficha con el historial de cada cliente — [Engrana](https://engrana.es/blog/reclamar-documentacion-clientes-asesoria)
- **Guía de agencia:** "checklist o informe donde puedes ver de un vistazo qué clientes han entregado toda su documentación, quién falta y qué documentos concretos están pendientes" — [Flownexion](https://flownexion.com/automatizacion-recogida-documentacion-fiscal-asesorias/)

### Inferences
- La combinación de semáforo por cliente y trimestre con motivo (qué falta y desde cuándo) es una buena **experiencia de demo**, pero no es una barrera de entrada: cualquier competidor con datos de faltantes la construye en semanas (I).

### Gaps
- No se pudieron ver capturas de los paneles de Holded, Bilky, Kabilio o Escania.

## P5. ¿Quién exporta a A3/Sage/ContaSOL y cómo?

### Takeaway
La **exportación a A3/Sage/ContaSOL es lo mínimo que se espera**, no un diferencial. Lo hacen CopilotGestoría, Escania, FactuChat, Inmatic, GestorIA, Yooz y Dijit. El formato suele ser un fichero de importación:
- A3: SUENLACE.DAT o Excel.
- ContaSOL: Excel en ZIP o XDIARIO.TXT.
- ContaPlus: XDIARIO.
- Excel/CSV genérico.

Kabilio es la excepción restrictiva (solo A3ECO/A3CON). Dext no muestra integración nativa con A3.

### Cited Findings
- **CopilotGestoría:** tutoriales de exportación a Sage, A3 y ContaSol, y XDIARIO para ContaPlus — [Copilot exportar](https://copilotgestoria.com/tutoriales/exportar-facturas-sage-a3-contasol), [ContaPlus XDIARIO](https://copilotgestoria.com/blog/contabilizar-facturas-contaplus-sin-teclear-exportacion-xdiario-automatica)
- **Formatos de importación (según una guía de un tercero):**
  - ContaSOL importa un ZIP de Excel (diario, plan de cuentas, libros de IVA) o el XDIARIO.TXT (solo diario), con un **límite de 500 facturas por fichero**.
  - A3 usa **SUENLACE.DAT**.
  - Tanto en A3 como en ContaSOL va **una empresa por fichero**.

  — [Copilot tutoriales (extracto del buscador)](https://copilotgestoria.com/tutoriales/exportar-a-contasol); guía oficial de importación Excel de ContaSOL — [sdelsol.com PDF](https://sdelsol.com/pub/programas/adjuntos/1/GIP.C.01.10._CONTASOL_-_Importacion_Excel_-_Calc_1.pdf)
- **Otros productos:**
  - Escania: Excel para a3asesor, Sage y Contaplus — [Escania](https://escania.es/)
  - FactuChat: Excel/CSV — [FactuChat](https://factuchat.com/)
  - GestorIA: a3ASESOR, Sage 50, ContaPlus y ContaSol — [Capterra](https://www.capterra.es/software/1104050/Gestoia)
  - Inmatic: A3/ContaSOL/Sage — [Inmatic](https://inmatic.ai/compatibilidad/wolters-kluwer-a3innuva/), [Copilot (sesgado)](https://copilotgestoria.com/blog/inmatic-precios-opiniones-2026-cuanto-cuesta-contabilizar-cada-factura-alternativas)
  - Yooz: A3ASESOR y ContaSol — [Yooz A3ASESOR](https://www.getyooz.com/hubfs/Infographie%20%20MVR/Infographie%20SP/Yooz%20-%20Infografia%20-%20Integraci%C3%B3n%20A3ASESOR%20-%20SP.pdf), [Yooz ContaSol](https://www.getyooz.com/wp-content/uploads/Yooz-Infografia-Integracion-Contasol-SP.pdf)
  - Dijit: A3 — [Dijit](https://www.dijit.app/software-de-lectura-de-facturas-para-a3/)
- **Kabilio:** "por el momento Kabilio dispone de integración únicamente con los programas A3ECO y A3CON"; "si tienes otro software contable, no podemos trabajar contigo por ahora"; Sage en preparación — [Copilot sobre Kabilio (sesgado, cita la ayuda de Kabilio)](https://copilotgestoria.com/blog/kabilio-opiniones-precios-2026-modelo-creditos-alternativas)
- **Dext:** conectado con Sage, Xero y QuickBooks; la integración con A3 se atribuye a otras herramientas — [Upliora](https://www.upliora.es/blog/ia-para-asesorias-gestorias-contabilidad-2026)
- **A3 y Sage** no tienen API pública abierta y se conectan por exportaciones o ficheros. Holded sí tiene API — [Engrana (sesgado)](https://engrana.es/blog/integraciones-asesoria-holded-a3-sage)

### Inferences
- El punto 6 debe presentarse como "requisito cumplido", no como diferencial. El límite de una empresa y 500 facturas por fichero de ContaSOL obliga a generar un fichero por cliente (I, a partir del límite citado).
- La limitación de Kabilio (solo A3) es una **ventana** para captar despachos que usan Sage o ContaSOL.

### Gaps
- No se verificó qué 47 integraciones tiene Bilky ni si Holded exporta a A3/Sage.

## P6. Precios (con fecha), tamaño objetivo y servicios de implantación/onboarding

### Takeaway
Hay tres franjas de precio (observadas el 30-nov-2026):
1. **SaaS ligero para gestorías**: de 0 a 80 €/mes (Escania con plan gratis hasta 2 clientes; CopilotGestoría de 29 a 79 €; Bilky de 29,99 a 59,99 €; FactuChat desde 39,99 €).
2. **IA contable con créditos o por documento**: de unos 600 a 4.300 €/año (Kabilio de 1.548 a 4.308 € por paquete; Inmatic de 599 a 1.999 €/año).
3. **Software integral del despacho**: de 100 a 300 €/mes o más (A3, Sage, Cegid) y TaxDome a 800 €/año por usuario.

El modelo de implantación con cuota mensual **ya lo venden** AutoApunte (auditoría de 97/297 € más implantación por fases) y varias agencias (de 590 a 3.500 € de puesta en marcha y de 60 a 497 €/mes).

### Cited Findings

**Por proveedor:**
- **Escania:** gratis hasta 2 clientes; tramos de hasta 10 e ilimitado; precio fundador bloqueado 12 meses para los primeros 50 clientes; importe no visible — [Escania](https://escania.es/)
- **CopilotGestoría:**
  - "Desde 15 €/mes, 30 días gratis"; Profesional 29 €/mes (150 clientes, 3.000 facturas/trimestre); Empresa 79 €/mes; sin IVA.
  - Starter: "hasta 50 clientes y 500 facturas/mes" (FAQ) frente a "50 clientes y 1.500 facturas/trimestre" (tutorial). **Contradicciones internas.**
  - Otra búsqueda muestra "desde 9 €/mes".

  — [Copilot precios](https://copilotgestoria.com/precios), [FAQs](https://copilotgestoria.com/faqs), [Planes](https://copilotgestoria.com/tutoriales/planes-y-limites)
- **Bilky:** 29,99 €/mes hasta 50 clientes y 59,99 €/mes hasta 250, más IVA (T). Appvizer dice "precio bajo solicitud". Visma entró en el capital en abril de 2026, según Copilot — [Copilot sobre Bilky](https://copilotgestoria.com/blog/bilky-opiniones-precios-2026-que-incluye-de-verdad-alternativas-asesorias), [Appvizer](https://www.appvizer.es/colaboracion/gestion-documental/bilky), [Bilky–Visma](https://bilky.es/en/bilky-visma/)
- **Kabilio:**
  - Despacho: Básico 12.000 créditos por 1.548 €; Avanzado 24.000 por 2.748 €; Pro 48.000 por 4.308 €. Pago único, los créditos caducan al año y el crédito extra cuesta 0,20 €. Un asiento consume 0,4 créditos y cada cuenta conectada 14 créditos/mes — [Kabilio precios](https://www.kabilio.es/asesores/precios)
  - Cliente (Kabilio Empresas): Inicia gratis; Impulsa 7 €/mes; Avanza 14 €/mes — [Kabilio empresas](https://www.kabilio.es/empresas/precios). Otra fuente habla de 14 y 28 €/mes pagados por el cliente — [Copilot (sesgado)](https://copilotgestoria.com/blog/kabilio-opiniones-precios-2026-modelo-creditos-alternativas)
  - Ronda de 10 M€ liderada por Picus Capital y Visionaries; casi 500 despachos, frente a unos 100 el año anterior — [Tech.eu](https://tech.eu/2026/11/05/kabilio-raises-eur10m-to-expand-ai-accounting-platform-and-introduce-ai-agents), [DiarioBitcoin](https://www.diariobitcoin.com/startups-verticales/kabilio-recauda-e-10-millones-para-llevar-agentes-de-ia-a-las-asesorias-contables/)
- **FactuChat:** gratis (10 facturas), 7,99 € y 12,99 €/mes; gestorías multicliente desde 39,99 €/mes — [factuchat.es](https://factuchat.es/)
- **Forjia:** gratis para la gestoría — [Forjia](https://getforjia.com/advisors/)
- **Holded:**
  - Plan Asesoría a 5 €/cliente/mes — [Zenia](https://zeniapartners.com/blog/software-para-asesorias-contables.html); o 60 €/mes + 5 €/cliente con contabilidad — [numio](https://numio.es/blog/software-contabilidad-asesorias/); precio no publicado, hay que pedirlo — [Clientify](https://clientify.com/blog/crm/mejores-crm-asesorias-despachos)
  - Nueva estructura en noviembre de 2026 para empresas: Light gratis y Starter 19 €, Basic 34 €, Standard 69 €, Advanced 115 € y Premium 229 € — [SingularityEdge](https://www.singularityedge.com/blog/holded-precio)
  - "Funciona bien hasta unos 300 clientes" (opinión) — [Zenia](https://zeniapartners.com/blog/software-para-asesorias-contables.html)
- **Quipu:** Solution a 15 €/mes; otra página da 23 €/mes en anual y 28 € en mensual — [Quipu](https://getquipu.com/)
- **Dext:** de unos 23 a 31,50 US$/mes (fuentes que no coinciden) — [Joinsecret](https://www.joinsecret.com/es/dext/pricing), [Capterra ES](https://www.capterra.es/software/160189/dext)
- **Inmatic:** 599 €/año — [aikount](https://aikount.com/mejor-ia-para-contabilidad); 1.999 €/año con renovación automática — [Copilot (sesgado)](https://copilotgestoria.com/blog/inmatic-precios-opiniones-2026-cuanto-cuesta-contabilizar-cada-factura-alternativas)
- **TaxDome (España, EUR):** 800 €/año por asiento con 1 año, 750 € con 2, 700 € con 3, o 90 €/mes en mensual — [TaxDome Help](https://help.taxdome.com/article/926-eu-br-taxdome-pricing-faq?lang=es)
- **Cegid:** ERPDespacho desde 160 €/mes — [Derecho Práctico](https://derechopractico.es/guialegaltech/erpdiez-despacho/); Pack Emprende 92,74 €/mes el primer año y 162,28 €/mes desde el segundo, con escaneo de facturas — [Club del Asesor](https://clubdelasesor.com/cegid-pack-emprende/)
- **A3ASESOR:** de 100 a 300 €/mes según el partner (comparativa de terceros, atribución incierta, probablemente [Zenia](https://zeniapartners.com/blog/software-para-asesorias-contables.html)); "desde 150 €/mes" — [Upliora](https://www.upliora.es/blog/ia-para-asesorias-gestorias-contabilidad-2026); "desde 220 €/mes" en otra comparativa sin identificar. Puesta en marcha de 2.000 a 5.000 € más 150-300 €/mes — [Copilot (sesgado)](https://copilotgestoria.com/blog/alternativas-sage-gestorias-asesorias-2026)
- **Anfix PRO:** precio a medida según el número de clientes; el portal es gratis para el cliente — [Copilot (sesgado)](https://copilotgestoria.com/blog/anfix-precios-opiniones-2026-gestorias-alternativas)

**Implantación:**
- **AutoApunte:** auditoría de procesos a 97 € + IVA hasta el 30-11-2026 y 297 € + IVA desde el 1-12-2026. La implantación se cobra a precio cerrado por fase, en tres pagos. Si se contrata en los 30 días siguientes, se descuenta la auditoría — [AutoApunte](https://autoapunte.com/)
- **TaxDome:** soporte exclusivo y formación incluidos (nota de prensa, 2023) — [que.es](https://www.que.es/2023/03/16/soporte-exclusivo-y-sesiones-de-capacitacion-incluidas-en-taxdome/)
- **Bilky:** "me llaman a menudo para ver cómo voy con la aplicación" (reseña) — [Trustpilot Bilky](https://es.trustpilot.com/review/bilky.es)
- **Agencias:** ver P8.

### Inferences
- El precio de referencia para "SaaS de recogida para gestorías" es bajo (de 30 a 80 €/mes por despacho). Un servicio llave en mano tendrá que justificar su precio con implantación, ajuste por cliente y la parte de faltantes y escalado, comparándose con las agencias (de 150 a 500 €/mes), no con el SaaS.
- AutoApunte es el competidor más parecido **en modelo de negocio** (auditoría, implantación y automatización a medida para asesorías). No hay evidencia de que use WhatsApp.

### Gaps
- No hay precio oficial de Escania, Forjia (para el cliente final), Yooz, Dijit, Sage Despachos ni Docuten.
- Los precios de Holded, Inmatic, Dext y CopilotGestoría tienen contradicciones entre fuentes.

## P7. Reseñas y quejas públicas (adopción de portales y apps, errores de OCR, soporte)

### Takeaway
Hay pocas reseñas independientes en español. Lo más sólido:
- **Dext**: Capterra 4,3/5 con 176 opiniones; soporte 3,8 y calidad-precio 3,9. Quejas por errores ocasionales de OCR, duplicados y precio.
- **Bilky**: Trustpilot 4,7/5 con 56 reseñas, pero alguna crítica dura ("muy básica") y sin reseñas en Capterra.
- **Adopción de portales**: el argumento de que los clientes no usan los portales y siguen en WhatsApp lo hacen sobre todo proveedores interesados (Engrana, Invoo, Vertebra, Bitrix24). Es coherente con la tesis del servicio, pero está sesgado.

### Cited Findings
- **Dext:** 4,3/5 (176 opiniones); asistencia 3,8/5 y calidad-precio 3,9/5. "Algunos usuarios informan de errores ocasionales de OCR o problemas de detección de duplicados que requieren revisión manual"; "complicado de configurar y costoso" — [Capterra ES](https://www.capterra.es/software/160189/dext). "Puede volverse caro a medida que crece el uso" — [G2](https://www.g2.com/products/dext/reviews)
- **Bilky:**
  - 4,7/5 sobre 56 reseñas — [Trustpilot](https://es.trustpilot.com/review/bilky.es)
  - Una reseña de una estrella la califica de "muy básica", con "gestión de incidencias mala" — [Trustpilot](https://es.trustpilot.com/review/bilky.es?page=2)
  - "En Capterra la ficha de Bilky no tiene ni una sola reseña" — [Copilot (sesgado)](https://copilotgestoria.com/blog/bilky-opiniones-precios-2026-que-incluye-de-verdad-alternativas-asesorias)
  - Algunas opiniones negativas en GoWork son de empleados — [GoWork](https://es.gowork.com/bilky-rincon-de-la-victoria,1)
- **Declarando:** "a veces el gestor tarda en responder en picos de presentación trimestral". Sale de una de estas comparativas, sin poder precisar cuál: [Porlibre](https://porlibre.es/blog/mejores-gestorias-online-autonomos-comparativa/), [Finanzas Autónomo](https://finanzasautonomo.es/contabilidad/mejores-gestorias-online-autonomos-2026/) o [Finlai](https://www.finlai.es/comparativas/mejores-gestorias-con-verifactu). Otra de ellas afirma lo contrario: "sin soporte de WhatsApp directo".
- **Adopción de portales:**
  - "Si el cliente sabe que por WhatsApp también vale, seguirá usando WhatsApp" — [Vertebra Gestión](https://vertebragestion.com/portal-para-clientes-de-asesoria/)
  - "El cliente que solo usa WhatsApp no es una excepción, sino la norma" — [Bitrix24](https://www.bitrix24.es/articles/clientes-solo-usan-whatsapp-mantener-registros.php)
  - "El 69% de autónomos gestiona su contabilidad por WhatsApp" (cifra comercial sin metodología) — [Invoo](https://invoo.es/es/blog/consejos/del-caos-whatsapp-colaboracion-gestoria-cliente/)
  - Un portal es mejor para despachos de más de 30 clientes (opinión de un proveedor de portal) — [CopilotGestoría](https://copilotgestoria.com/blog/whatsapp-business-gestorias-2026-rgpd-compliance-atencion-clientes-guia-completa)
- **Precisión del OCR:** los proveedores anuncian entre un 95 y un 98 % en facturas claras y entre un 85 y un 92 % en borrosas o manuscritas (afirmación comercial de un proveedor cuya identidad exacta no queda clara en el extracto; aparece junto a [Upliora](https://www.upliora.es/blog/ia-para-asesorias-gestorias-contabilidad-2026) y a [CopilotGestoría](https://copilotgestoria.com/blog/automatizar-procesamiento-facturas-ocr-ia-gestoria)). Cegid SCAN y Kabilio incluyen supervisión o revisión manual — [Cegid SCAN](https://marketplace.innovaciondespachos.com/en/products/cegid-diez-scan), [DiarioBitcoin](https://www.diariobitcoin.com/startups-verticales/kabilio-recauda-e-10-millones-para-llevar-agentes-de-ia-a-las-asesorias-contables/)
- **Riesgo de continuidad:** los términos de FactuChat contemplan que "ya no se desarrolla activamente como un producto viable" — [FactuChat Términos](https://factuchat.com/terminos-del-servicio)
- **Yooz en Trustpilot España:** 0 reseñas — [Trustpilot](https://www.trustpilot.com/review/getyooz.com/location/spain)

### Inferences
- Las quejas típicas del sector (OCR que hay que corregir, precio que crece con el volumen, soporte irregular y clientes que no adoptan el portal) apoyan el valor de un servicio llave en mano con revisión humana. Pero no hay datos independientes sobre la adopción de portales en España.

### Gaps
- No se encontraron reseñas en Capterra, G2 o Trustpilot de Escania, Kabilio, CopilotGestoría, Forjia, Engrana ni AutoApunte.
- No se hallaron hilos de foros de gestores (por ejemplo, grupos profesionales) con quejas concretas.

## P8. Agencias y consultores en España que venden automatizaciones a medida (n8n, Make o IA) a gestorías, y cuánto cobran

### Takeaway
**Hay un mercado activo de agencias** que venden a gestorías agentes de WhatsApp y automatizaciones de recogida de documentación. Precios observados:
- **Agentes de WhatsApp**: de unos 590 a 997 € de puesta en marcha y de 79 a 497 €/mes, más las tarifas de Meta.
- **Proyectos n8n**: de 1.500 a 3.500 € de implantación y de 60 a 120 €/mes de mantenimiento.

El modelo de "implantación más cuota" del servicio planificado **compite directamente con ellas**, no solo con el SaaS.

### Cited Findings
- **QAmezIA (gestorías):** "desde 890 € de puesta en marcha y 149 €/mes", o un pago único desde 590 € más 79 €/mes, IVA aparte. Flujo: el cliente envía facturas por WhatsApp y el agente las clasifica, las sube al gestor documental y avisa al asesor. Plazo de 7 a 14 días. Lo que cobra Meta por conversación se paga aparte — [QAmezIA](https://www.qamezia.com/gestorias)
- **Zenia Partners (despachos contables):** implantación desde 297 €/mes; agente personalizado con CRM a 997 € de puesta en marcha y de 297 a 497 €/mes. Describe un agente que pide a cada cliente los documentos que faltan e integración con A3, Sage o Holded y la API de WhatsApp Business — [Zenia Partners](https://zeniapartners.com/blog/agente-ia-para-despachos-contables.html)
- **Brainy:** "desde 200 € al mes para gestorías pequeñas" — [Brainy](https://www.brainy.solutions/blog/agentes-ia-para-gestorias-automatiza-clientes-declaraciones-y-tramites-2026)
- **Flowmatic (asesorías):** implantación de 1.500 a 3.500 € y mantenimiento de 60 a 120 €/mes. Un VPS para n8n cuesta de 5 a 30 €/mes — [Flowmatic asesorías](https://flowmatic.es/automatizacion/asesorias-gestorias/), [Flowmatic precios](https://flowmatic.es/automatizacion/cuanto-cuesta-automatizar/)
- **Meridian Data (n8n general):** desde 1.500 € y en producción en 2-3 semanas — [Meridian](https://meridiandata.es/automatizacion-n8n)
- **Chronomatic (WhatsApp genérico):** de 80 a 400 €/mes y puesta en marcha desde 1.497 €; agentes operativos de 4.000 a 12.000 €. El coste de Meta en España se estima entre 0,03 y 0,08 € por conversación — [Chronomatic](https://chronomatic.es/blog/agente-ia-whatsapp-business/)
- **IAhoy (gestorías):** recogida de documentación y facturas por WhatsApp "con la marca del despacho"; sin precios visibles — [IAhoy](https://iahoy.es/agencies/)
- **AutoApunte:** auditoría a 97/297 € más implantación por fases — [AutoApunte](https://autoapunte.com/)
- **Otras agencias o consultores con oferta específica para asesorías** (sin precios encontrados): [Agentzia](https://agentzia.es/ia-asesorias-gestorias-automatizacion-documentos/), [cpgestudioia](https://cpgestudioia.tech/atencion-conversacional-tramites-documentacion), [TuAgenciaIA](https://tuagenciaia.net/inteligencia-artificial-para-asesorias-y-gestorias/), [Riallab](https://riallab.com/recursos/ia-asesoria-tareas-automatizar), [Flownexion](https://flownexion.com/automatizacion-recogida-documentacion-fiscal-asesorias/), [ScriptFinance](https://scriptfinance.es/guias/recordar-clientes-documentacion-pendiente-ejido), [Osix](https://osix.tech/guias/automatizar-gestoria-asesoria-galicia/), [Fluxit](https://www.fluxit.es/blog-automatizacion-despachos-asesorias), [Upliora](https://www.upliora.es/guias/automatizacion-asesorias-gestorias-espana), [Javadex](https://www.javadex.es/blog/automatizar-asesoria-gestoria-ia-backoffice-2026), [TuAsesoríaIA](https://tuasesoriaia.com/)

### Inferences
- Varias agencias ya prometen lo mismo que el servicio planificado en cuanto a entrada por WhatsApp, clasificación y petición de lo que falta. La diferencia tendrá que venir de un **producto replicable**: detección por proveedores recurrentes y numeración, lista exacta, escalado, panel y exportadores probados con A3, Sage y ContaSOL. Eso permite cobrar menos puesta en marcha que una agencia que construye desde cero, o entregar más rápido (I).
- La horquilla de mercado (puesta en marcha de 590 a 3.500 € y cuota de 79 a 497 €/mes) sirve como **referencia de precio** para el servicio llave en mano.

### Gaps
- Precios de Agentzia, cpgestudioia, IAhoy, TuAgenciaIA y Riallab no encontrados.
- No se encontraron casos verificables (con nombre del despacho) de agencias implantadas en gestorías.

## P9. Veredicto: ¿qué afirmaciones son diferenciadores reales?

### Takeaway

| # | Afirmación del servicio | ¿Diferencial real? (nov-2026) | Quién ya lo hace o se acerca |
|---|---|---|---|
| 1 | Entrada por WhatsApp y email sin app ni portal | **No frente a startups y agencias; sí frente al software de las gestorías** | Dext (WA oficial); Escania; FactuChat; Forjia; Kabilio (beta); agencias. Email: Holded, Quipu, Bilky, AutoEntry |
| 2 | IA más validación más respuesta al cliente por WA | **Parcial**: la extracción ya la tiene todo el mundo; la conversación de validación por WA está poco documentada | Dext pregunta a qué cuenta subir; AutoApunte valida NIF, totales y duplicados (canal desconocido) |
| 3 | Detección de faltantes por proveedores recurrentes y huecos de numeración | **Sí, el más fuerte.** No se halló nadie con estos dos métodos | Vía bancaria: Dext (manual), Bilky (conciliación), Kabilio (agente beta). Agencias "esperado frente a recibido" a medida |
| 4 | Recordatorios WA automáticos con lista exacta y escalado | **Parcial**: el recordatorio por WA ya existe; la lista exacta y el escalado no están documentados | Escania (WA antes del cierre); Engrana (4 avisos personalizados); Kabilio (beta, email/WA); TaxDome (email/SMS) |
| 5 | Panel semáforo por cliente y trimestre | **Débil**: no se encontró como tal, pero es fácil de copiar | Holded (portal de asesoría), CopilotGestoría (panel, quién no responde), Escania (por trimestre) |
| 6 | Exportación a A3/Sage/ContaSOL | **No: es lo mínimo exigible** | CopilotGestoría, Escania, FactuChat, Inmatic, GestorIA, Yooz y Dijit. Kabilio solo A3 |
| – | Modelo de implantación más cuota | **No exclusivo** | AutoApunte, QAmezIA, Zenia Partners, Flowmatic, IAhoy |

### Cited Findings
- Ver las fuentes de P0 a P8. Las piezas clave son:
  - [Dext WhatsApp](https://help.dext.com/en/articles/402584-adding-documents-via-whatsapp)
  - [Escania](https://escania.es/)
  - [Kabilio en DiarioBitcoin](https://www.diariobitcoin.com/startups-verticales/kabilio-recauda-e-10-millones-para-llevar-agentes-de-ia-a-las-asesorias-contables/)
  - [Engrana](https://engrana.es/blog/reclamar-documentacion-clientes-asesoria)
  - [Dext Request paperwork](https://help.dext.com/en/articles/416736-requesting-paperwork-for-bank-transactions)
  - [CopilotGestoría exportar](https://copilotgestoria.com/tutoriales/exportar-facturas-sage-a3-contasol)
  - [QAmezIA](https://www.qamezia.com/gestorias)
  - [AutoApunte](https://autoapunte.com/)

### Inferences
- El posicionamiento defendible es: **"sabemos qué le falta a cada cliente antes de que tú lo preguntes, y se lo pedimos por WhatsApp con la lista exacta"** (puntos 3 y 4 juntos), y **no** "recibe facturas por WhatsApp".
- Hay que vigilar a Kabilio, que tiene capital y un agente con un enfoque parecido, aunque hoy solo con A3, y a Escania, que tiene el producto más parecido y un plan gratuito.
- Como ventaja de entrada, compatibilidad con Sage y ContaSOL (donde Kabilio no llega) y uso del número y la marca de la propia gestoría (donde Dext y la mayoría de startups usan su propio número) (I).

### Gaps
- Para confirmar los "?" de Escania, Kabilio y CopilotGestoría sobre la lista exacta, el escalado y el panel haría falta pedir una demo o abrir sus webs, que esta sesión tenía bloqueadas.
