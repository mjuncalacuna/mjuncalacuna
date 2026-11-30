# Legal, data-protection and regulatory framework for an invoice-intake service for gestorías (Spain/EU, as of 30 Nov 2026)

*Research method note: WebFetch was blocked for most hosts in this session, so the 2026 facts below come from search-engine summaries of the cited pages (law firms, AEAT/BOE listings, vendors) and were not read in full. Citations to statute articles (RGPD, LOPDGDD, LGT, LIVA, Código Civil, Código de Comercio, AI Act) point to the official EUR-Lex/BOE consolidated texts. I did not re-read those texts in this session. This is not legal advice. Anything marked "lawyer to confirm" or listed under Gaps should be checked by a Spanish data-protection/tax lawyer before selling.*

---

## 1. RGPD/LOPDGDD roles, sub-processors, contract, records, security, DPIA

### Takeaway
The usual Spanish view is that a gestoría doing accounting/tax work for clients is an *encargado del tratamiento* (art. 28 RGPD) for the personal data in those clients' documents. That would make the provider a *sub-encargado* (a processor of a processor). It needs the clients' prior written authorisation, passed through the gestoría, plus an art. 28.3 contract that flows the same terms down to Meta, the AI/OCR and the hosting providers. The provider must keep an art. 30.2 record of processing. If it uses invoice data for its own purposes, such as training models or benchmarking, it becomes a *responsable* and loses processor status.

### Cited Findings
- Spanish practitioner guidance: a gestoría is an encargado when it processes data on behalf of its clients (nóminas, contabilidad, fiscalidad). It is also a responsable for its own files (its client relationship, its staff). This is a "doble rol". — [Legiscope, RGPD asesorías y gestorías 2026](https://www.legiscope.com/blog/rgpd-asesorias-gestorias.html)
- The AEPD says the art. 28 contract must set the subject matter, duration, purpose, type of data and categories of data subjects, among other points. The processor must offer sufficient guarantees of appropriate technical and organisational measures, and a provider without those guarantees should not be chosen. Pre-May-2018 contracts must be adapted, and generic references are not valid. — [AEPD FAQ 2.8 Responsable y encargado](https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/8-responsable-y-encargado-del-tratamiento); [AEPD model clauses for encargado contracts](https://www.aepd.es/documento/clausulas-contratos-encargado-tratamiento.pdf)
- A processor may not engage another processor without the controller's prior written authorisation, which may be specific or general. Under a general authorisation, the processor must inform the controller of any intended change and give it the chance to object (art. 28.2 RGPD). The same data-protection obligations must be imposed on the sub-processor by contract. The initial processor stays fully liable to the controller for the sub-processor's performance (art. 28.4). — [RGPD, EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj); AEPD restates the prior-authorisation rule in its [FAQ](https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/8-responsable-y-encargado-del-tratamiento)
- Art. 28.3 RGPD lists the mandatory contract content:
  - processing only on documented instructions, including on international transfers;
  - confidentiality commitments from personnel;
  - art. 32 security measures;
  - the sub-processor conditions;
  - assistance with data-subject rights;
  - assistance with arts. 32–36 (security, breach notification, DPIA, prior consultation);
  - deletion or return of data at the end of the service;
  - making information available and allowing audits and inspections. — [RGPD art. 28.3](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- A processor that determines purposes and means in breach of the RGPD is treated as a controller for that processing (art. 28.10 RGPD). LOPDGDD art. 33 makes the same point: whoever deals with the data subjects in its own name, without stating it acts for someone else, is a responsable. — [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj); [LOPDGDD (BOE-A-2018-16673)](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
- The EDPB Guidelines 07/2020 on controller/processor give the authoritative criteria, including an "accountants" example where the role depends on context. Under that example, an accountant working from very general instructions, or under its own professional/legal obligations, can be a controller rather than a processor. — [EDPB Guidelines 07/2020 (ES)](https://www.edpb.europa.eu/system/files/documents/2023-10/edpb_guidelines_202007_controllerprocessor_final_es.pdf) (example recalled from the guidelines, not re-read in this session)
- Processors must keep a record of all categories of processing carried out on behalf of each controller (art. 30.2 RGPD). The record covers the controllers, the categories of processing, transfers and a general description of security measures. The under-250-employee exemption (art. 30.5) does not apply where processing is not occasional. LOPDGDD art. 31 covers the registro de actividades. — [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj); [LOPDGDD](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
- Security (art. 32 RGPD) covers pseudonymisation and encryption, ongoing confidentiality, integrity, availability and resilience, timely restoration of access after an incident, and regular testing. A processor must notify the controller of a personal data breach "without undue delay" (art. 33.2). — [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- DPIA (EIPD): the AEPD's risk guide says an EIPD is required when a processing meets two or more criteria from the AEPD's art. 35.4 lists of processing types requiring an EIPD. The AEPD's AI guidance points to those lists as the reference for AI processing. Legal reports from the AEPD's Gabinete Jurídico say the controller must decide whether processing is high-risk, and that the EIPD must be passed before processing starts. — [AEPD, Gestión del riesgo y EIPD](https://www.aepd.es/guias/gestion-riesgo-y-evaluacion-impacto-en-tratamientos-datos-personales.pdf); [AEPD, Adecuación al RGPD de tratamientos que incorporan IA](https://www.aepd.es/sites/default/files/2020-02/adecuacion-rgpd-ia.pdf); [AEPD Gabinete Jurídico 0059/2023](https://www.aepd.es/documento/2023-0059.pdf)
- Fine ceilings: processor obligations (arts. 28–39) up to €10M / 2% of turnover; transfer breaches (arts. 44–49) up to €20M / 4% (art. 83.4–83.5 RGPD). — [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj)

### Inferences
- **Most likely chain for invoice content:**
  - The client (autónomo/pyme) is the responsable for its business records, including third parties' personal data on invoices: supplier autónomos' names, NIF, addresses, phones and IBANs.
  - The gestoría is its encargado.
  - The provider is the gestoría's sub-encargado.
  - Meta, the LLM/OCR vendor, hosting and email providers are sub-sub-processors.
  - Each client therefore has to authorise sub-processing. In practice this works through a *general written authorisation* in the gestoría's own encargo contract with each client, with a published sub-processor list and a notice/objection mechanism. Many gestorías' existing client contracts will not have this. The provider should supply a template annex.
- **Second chain, for client contact and messaging:** the gestoría is the *responsable* for its relationship with its own clients (phone numbers, WhatsApp conversations, reminder logs). The provider is a plain encargado here. For the WhatsApp reminders, the gestoría needs a legal basis: the client contract (art. 6.1.b), with transparency about the channel.
- **Alternative characterisation:** following the EDPB accountant example, some gestorías may be independent controllers, for example for their own AML duties (Ley 10/2010 lists external accountants and tax advisers as obligated entities) or where they decide largely on their own. In that case the provider is a direct encargado of the gestoría, and client authorisation of sub-processors is not formally needed. The provider's DPA should be drafted to work under both characterisations. *Lawyer to confirm.*
- **No training on client data.** Use of invoice data to train or fine-tune models, build cross-gestoría benchmarks, or improve the provider's product with identifiable data would likely make the provider a responsable (art. 28.10 RGPD / art. 33 LOPDGDD). That needs its own legal basis and transparency. Configure AI vendors with "no training" / zero-data-retention settings where available.
- **What must exist before go-live (data protection):**
  1. A DPA (contrato de encargo) between provider and gestoría following AEPD model clauses, with a sub-processor annex: Meta Platforms Ireland, the AI/OCR vendor and region, hosting and region, email/SMTP provider, monitoring/logging providers.
  2. Back-to-back DPAs with each sub-processor, usually by accepting their standard DPAs.
  3. An art. 30.2 processor record per gestoría.
  4. A documented security baseline: encryption at rest and in transit, access control per gestoría (multi-tenant isolation), MFA, logging, backups and restore tests, retention/deletion jobs, breach procedure with a notification SLA such as 24–48h to the gestoría.
  5. An EIPD support pack for the gestoría as controller/processor-assistant.
- **EIPD likely advisable.** The processing combines new technology (LLM extraction), large volume, financial/solvency-type information on natural persons (autónomos) and possibly international transfers. This plausibly meets two AEPD criteria, but that depends on the exact AEPD list items, which I did not re-read. Even if not strictly mandatory, a light EIPD or risk analysis is a strong sales asset for gestorías.
- A DPO is likely not mandatory for a small provider. LOPDGDD art. 34 does not list gestorías or SaaS providers, and core activity is not large-scale systematic monitoring. A lawyer should confirm this if volume becomes large.
- Special categories can appear incidentally: medical or pharmacy invoices, union dues, invoices revealing religion, and so on. The system should not specifically classify such data, and the EIPD should address it.

### Gaps
- I could not open the AEPD art. 35.4 list itself to confirm which criteria apply, such as "situación financiera/solvencia patrimonial" or "nuevas tecnologías".
- No AEPD resolution specifically classifying gestorías as encargado vs responsable was retrieved. The Legiscope article is commercial.
- The exact wording of the EDPB accountant example was not re-read in this session.

---

## 2. International transfers (DPF, SCCs) and EU data-residency options

### Takeaway
The EU-US Data Privacy Framework remains valid in Nov 2026. The General Court upheld it in *Latombe* (T-553/23). An appeal (C-703/25 P) is pending, with no judgment reported as of Oct 2026. Transfers to DPF-certified US providers are lawful today, but the framework is legally fragile. The safest design for a gestoría pitch:
- EU-resident processing for AI/OCR: Mistral EU endpoint; OpenAI EU residency; Claude via AWS Bedrock/Google Cloud EU regions; hyperscaler OCR in EU regions.
- EU hosting.
- Meta Cloud API "Local Storage" set to an EU region.
- SCCs plus a transfer impact assessment as a fallback.

### Cited Findings
- The adequacy decision for the EU-US DPF is Commission Implementing Decision (EU) 2023/1795. — [EUR-Lex 2023/1795](https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj)
- The General Court upheld the DPF at first instance in *Latombe v Commission*, the first direct challenge. — [EDPL, "The EU–US DPF Upheld at First Instance"](https://edpl.lexxion.eu/article/EDPL/2026/1/15); [WilmerHale (Dec 2025)](https://www.wilmerhale.com/en/insights/blogs/wilmerhale-privacy-and-cybersecurity-law/20251201-european-court-of-justice-to-review-challenge-to-eu-us-data-privacy-framework)
- Latombe appealed on 31 Oct 2025 (Case C-703/25 P, four grounds). Secondary sources report no hearing as of mid-2026, a likely ruling in 2027–2028, and no judgment on EUR-Lex as of Oct 2026. The appeal does not suspend the adequacy decision. — [WilmerHale](https://www.wilmerhale.com/en/insights/blogs/wilmerhale-privacy-and-cybersecurity-law/20251201-european-court-of-justice-to-review-challenge-to-eu-us-data-privacy-framework); [Captain Compliance status page](https://captaincompliance.com/education/eu-us-data-privacy-framework-litigation-status-2026/); [Continental Brief](https://continentalbrief.org/eu-us-data-privacy-framework-status) (secondary; curia.europa.eu not checked)
- Some commentators argue the first-instance win made the DPF more fragile. — [Cabo Advisory, "The Latombe Paradox"](https://caboadvisory.com/blog/latombe-paradox-dpf-fragility)
- Fallback transfer tool: Standard Contractual Clauses, Commission Implementing Decision (EU) 2021/914 (art. 46.2.c RGPD). — [EUR-Lex 2021/914](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj)
- **Meta WhatsApp Cloud API:**
  - Meta's GDPR page says Cloud API runs in Meta's data centres unless the business opts into **Local Storage**, and that Meta Platforms Ireland is the contracting entity for EU customers. — [Meta, WhatsApp Business GDPR for Cloud API](https://www.facebook.com/business/business-messaging/compliance/whatsapp-gdpr)
  - Local Storage is set **per business phone number**. It defaults to US data centres if not enabled. Germany is listed as an EU region. Enabling it may require deregistering the number. — [Dualhook docs](https://dualhook.com/docs/architecture-security); [360dialog, EU-hosted WhatsApp 2026](https://360dialog.com/blog/eu-hosted-whatsapp-what-gdpr-actually-means-for-your-bsp-in-2026/)
  - Even with Local Storage, message content may be processed outside the region for up to 60 minutes (90 for the Marketing Messages API). Sub-processors include US entities. — [Nybero](https://nybero.com/blog/where-does-whatsapp-business-data-go/)
  - Messages are retained up to 30 days, mainly for retransmission. — [360dialog](https://360dialog.com/blog/eu-hosted-whatsapp-what-gdpr-actually-means-for-your-bsp-in-2026/)
- **LLM/OCR data residency (2026 vendor guides; verify with vendors):**
  - **OpenAI:** EU residency through eu.api.openai.com, configured per project. It reportedly needs abuse-monitoring approval and a Modified Retention amendment, goes through sales, and costs +10% on models released from 5 Mar 2026. — [wavect.io guide](https://wavect.io/blog/eu-data-residency-ai-apps-2026/); [evy.so comparison](https://evy.so/compare/eu-ai-data-residency/)
  - **Anthropic direct API:** sources conflict. One says inference_geo supports only "us"/"global". The consistent route to EU processing is AWS Bedrock or Google Cloud (Vertex/Gemini Enterprise Agent Platform) EU endpoints. — [nucleolabs comparison](https://nucleolabs.ai/blog/eu-data-residency-claude-openai-gemini-mistral/); [ilmtec buyer's guide](https://ilmtec.ai/blog/eu-hosted-llm-data-residency-2026/)
  - **Mistral:** EU endpoint api.eu.mistral.ai across EU/EFTA data centres, alongside global and US endpoints. Some stateful features are not on the EU endpoint. — [verticalapi](https://verticalapi.com/vs/eu-sovereign-llms-mistral-vs-others/); [wavect.io](https://wavect.io/blog/eu-data-residency-ai-apps-2026/)
  - US providers with EU residency still face US CLOUD Act exposure, a separate legal-exposure point. — [mateit.de](https://www.mateit.de/en/blog/dsgvo-ki-eu-hosting/)

### Inferences
- **Recommended architecture:**
  - EU hosting (EU region of an EU or US cloud).
  - Meta Cloud API with Local Storage set to an EU region on every gestoría number, configured before registering the number to avoid deregistration.
  - AI extraction through an EU-region endpoint with zero-retention / no-training terms.
  - SCCs (module 3, processor-to-processor) and a short transfer impact assessment documented for any residual US access: Meta's transient processing, US support access, US parent companies.
  - Relying solely on the DPF is lawful now. Because the CJEU appeal is pending, the DPA should promise prompt migration if the DPF is invalidated.
- Remote access from the US to EU-stored data (support staff, US parent) can still be a transfer in EDPB doctrine, so "EU residency" reduces but does not remove Chapter V analysis. *Lawyer to confirm.*
- Tax-law overlay: if the provider stores the **originals** of electronic invoices, conservation outside Spain must allow AEAT online access and may need prior communication (see §4). This reinforces EU or Spanish storage.
- **Commercial point:** "data never leaves the EU, no AI training on your clients' invoices" is a strong differentiator for risk-averse gestorías. Meta's 60-minute out-of-region processing window should be disclosed honestly rather than claiming 100% EU processing.

### Gaps
- The CJEU docket status of C-703/25 P (hearing, Advocate General opinion) was not verified on curia.europa.eu.
- US-side developments affecting the DPF in 2025–2026 (PCLOB quorum, EO 14086 implementation) were not researched here.
- Mistral OCR, AWS Textract, Azure Document Intelligence and Google Document AI regional availability and retention were not verified in this session.
- Meta's own Local Storage documentation (list of regions, the 60-minute figure) was not read directly. The figures come from BSP and third-party pages.

---

## 3. AEPD guidance and sanctions on WhatsApp for professional communication; gestorías/asesorías

### Takeaway
I found no AEPD prohibition on using WhatsApp for business. The sanctions I found target three things: staff using **personal** WhatsApp/devices, adding people to groups without a basis, and sending personal data to the wrong person. These are typically arts. 6.1, 5.1.f and 32 RGPD breaches, with fines from about €1,200 to €70,000. A service built on the official WhatsApp Business Platform (Cloud API) on a company-controlled number, with a Meta processor DPA, avoids the main sanctioned pattern. It must still handle security, misdirected messages and transparency.

### Cited Findings
- **AEPD PS/00303/2023** (as reported by secondary sources):
  - The employer repeatedly sent customer personal data to a worker's private WhatsApp despite his objections.
  - Fines: €2,500 for lack of legal basis (art. 6.1 RGPD) plus €2,500 for inadequate security (art. 32), the latter for sending client data through an app the company does not control.
  - Order to stop, within 3 months, and to put systems in place so customer data does not go to private devices. — [Prodat](https://www.prodat.es/blog/la-aepd-sanciona-uso-whatsapp-personal-para-tratar-datos-de-cliente/); [World Compliance Association](https://www.worldcomplianceassociation.com/5006/noticia-una-practica-arraigada-por-una-empresa-que-vulnera-el-rgpd-la-aepd-sanciona-el-uso-de-whatsapp-personal-para-tratar-datos-de-clientes.html); [Espacio Asesoría](https://espacioasesoria.com/multa-a-empresa-por-enviar-datos-de-clientes-al-whatsapp-personal-de-un-trabajador)
- A gestoría-focused blog cites **PS/00505/2023** as a €5,000 fine on a small asesoría, calling it "the most applicable precedent". The docket number and facts could not be verified against aepd.es. — [copilotgestoria.com](https://copilotgestoria.com/blog/whatsapp-business-gestorias-2026-rgpd-compliance-atencion-clientes-guia-completa) (unverified)
- Notifying a payroll garnishment (embargo de nómina) by WhatsApp to a worker's relative was sanctioned with €5,000. — [Confilegal (17 Jan 2023)](https://confilegal.com/20230117-notificar-el-embargo-de-una-nomina-por-whatsapp-al-familiar-de-un-trabajador-vulnera-el-rgpd-5-000-euros-de-multa/)
- Commentary puts the range of AEPD WhatsApp-related fines at €4,000 (a lawyer who sent a judgment containing personal data via WhatsApp) up to €42,000. — [Portal Ártico](https://www.portalartico.es/whatsapp-empresa-rgpd-sanciones-aepd/); [tusalumnos.com](https://tusalumnos.com/blog/whatsapp-clientes-rgpd) (secondary)
- Other WhatsApp-group cases: €1,200 for adding a worker to a group (arts. 5.1.f and 32); €70,000 in a case involving an ex-employee's number in a company group (art. 6.1.a); €1,500 for including a worker's personal number in a group. — [Tirant](https://tirant.com/actualidad-juridica/noticia-multa-por-incluir-a-una-trabajadora-en-un-grupo-de-whatsapp/); [Baylos](https://baylos.com/en/blog/2025/sancion-por-incluir-el-numero-de-telefono-personal-de-una-trabajadora-en-el-grupo-de-whatsapp-de-la-empresa-sin-consentimiento); [Sindicato Libre de Transporte](https://sindicatolibredetransporte.com/1-500-de-multa-por-incluir-el-numero-personal-de-un-trabajador-en-un-grupo-de-whatsapp/)
- AEPD reminder (via press) that creating WhatsApp groups with clients without permission can lead to fines. — [Moncloa.com (29 Jul 2025)](https://www.moncloa.com/2025/07/29/aepd-grupo-whatsapp-clientes-3251298/)
- Historical: the AEPD fined WhatsApp (€300,000 total with Facebook) in 2018 for sharing data with Facebook without valid consent. — [AEPD press release](https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-sanciona-whatsapp-y-facebook-por-ceder-y-tratar)
- **Platform/antitrust context:**
  - Meta changed its WhatsApp Business Solution terms in Oct 2025 to bar AI providers whose primary service is a general-purpose AI assistant. From 15 Jan 2026 only Meta AI was available.
  - The European Commission opened an antitrust case in Dec 2025 and sent a Statement of Objections in Feb 2026. Meta's March 2026 change replaced the ban with fees.
  - The Commission then imposed **interim measures** requiring Meta to restore access on pre-15 Oct 2025 terms; the date is reported as June 2026. — [EC press release IP/26/1276](https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1276/IP_26_1276_EN.pdf); [dig.watch](https://dig.watch/updates/eu-meta-whatsapp-ai-assistants); [PPC Land](https://ppc.land/eu-pushes-meta-toward-interim-measures-over-whatsapp-ai-lockout/)

### Inferences
- The sanctioned pattern is uncontrolled personal WhatsApp: personal devices, staff numbers, groups, data sent to the wrong person. A gestoría currently receiving invoices on staff's personal WhatsApp is **more exposed today** than one using a provider-operated official Business Platform number with DPAs, access control and retention rules. This is a legitimate compliance selling point, provided it is not overclaimed.
- **Residual risks to design for:**
  1. Misdirected outbound messages. Verify the phone-to-client mapping. Never put sensitive content such as amounts, NIFs or tax results in reminder templates.
  2. Transparency. The gestoría's privacy notice to clients must name WhatsApp/Meta and AI processing.
  3. Third parties' data inside images.
  4. Retention. Delete media from the provider side after extraction plus the agreed period.
  5. Group chats. Avoid them.
- WhatsApp platform rules (from general knowledge of Meta's Business Messaging Policy; verify):
  - Business-initiated messages outside the 24-hour customer-service window must use pre-approved templates.
  - They require the user's opt-in to receive WhatsApp messages from that business.
  - Automated reminders therefore need a recorded opt-in, typically captured at onboarding.
- An invoice-intake bot is a task-specific business use, not a "general-purpose AI assistant", so the 2025–26 Meta AI-provider restriction probably does not bite. It shows platform-policy risk, though: Meta can change terms unilaterally. Email intake is a useful fallback channel.

### Gaps
- No AEPD guide specifically on the WhatsApp Business Platform/Cloud API, or AEPD resolution specifically sanctioning a gestoría for WhatsApp use, was verified on aepd.es. PS/00505/2023 is unverified.
- The primary text of PS/00303/2023 was not read. Amounts come from secondary sources.
- Meta's current opt-in/template policy text was not retrieved in this session.

---

## 4. Retention obligations, originals vs. WhatsApp photos, digitalización certificada

### Takeaway
The **client (taxpayer/empresario)** is the one obliged to keep received invoices:
- for the tax prescription period (4 years, LGT; longer where they support carried-forward credits);
- for the commercial 6 years (Código de Comercio art. 30).

A third party may keep them on its behalf. A WhatsApp photo of a paper invoice is a **copy, not the original**. Only *digitalización certificada* with AEAT-homologated software (Orden EHA/962/2007 art. 7) lets the paper be destroyed. A plain photo/OCR service must not tell clients they can throw away paper. PDFs received by email are different: these can be original electronic invoices, and the system should preserve the original file unaltered.

### Cited Findings
- RD 1619/2012 (Reglamento de facturación):
  - art. 19 sets the obligation to keep invoices (including received ones) for the period in the LGT, generally 4 years from the end of the filing deadline.
  - Conservation may be done by third parties.
  - Conservation **outside Spain** is valid only by electronic means guaranteeing online access, remote download and use by the AEAT.
  - For a third party established outside the EU (except countries with mutual assistance), conservation needs prior communication to the AEAT.
  - Arts. 20–23 regulate electronic conservation: authenticity of origin, integrity, legibility and online access. — [RD 1619/2012 consolidated (BOE PDF)](https://www.boe.es/buscar/pdf/2012/BOE-A-2012-14696-consolidado.pdf); [Hacienda text](https://www.hacienda.gob.es/DocLeyes/onlinelt/C01.07.01.2012.11.30.rd.1619.facturacion_te_32776.htm); [TeamSystem](https://teamsystem.es/magazine/cuanto-hay-que-conservar-originales-facturas/)
- LGT:
  - art. 66: 4-year prescription;
  - art. 66 bis: right to verify credits/losses to be offset, 10 years;
  - art. 70.3: the duty to justify data from prescribed periods lasts while they affect non-prescribed debts. — [LGT (BOE-A-2003-23186)](https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186)
- Código de Comercio art. 30: entrepreneurs must keep books, correspondence, documentation and supporting documents for **six years** from the last book entry. — [Código de Comercio (BOE)](https://www.boe.es/buscar/act.php?id=BOE-A-1885-6627)
- LIVA art. 97.1: the VAT deduction right requires possession of the **original invoice** issued by the supplier. — [Ley 37/1992 IVA (BOE-A-1992-28740)](https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740)
- Orden EHA/962/2007 art. 7, digitalización certificada (plus AEAT Resolución de 24 octubre 2007):
  - Only scanning with **AEAT-homologated software** lets paper originals be destroyed. The AEAT homologates the software, not the company.
  - The image must be electronically signed and linked to a database of the invoice's tax data.
  - The process needs a "Plan de calidad".
  - An ordinary app or multifunction scan is a copy, and the paper remains the original that must be kept.
  - The order remains in force insofar as it does not conflict with RD 1619/2012, and conservation outside Spain on paper is not admissible. — [Orden EHA/962/2007 (BOE-A-2007-7866)](https://www.boe.es/buscar/doc.php?id=BOE-A-2007-7866); [Dokuflex](https://www.dokuflex.com/blog/digitalizacion-certificada-facturas-aeat.html); [Cruasan](https://cruasan.com/blog/factura-escaneada-valida-hacienda/); [Kimobox](https://www.kimobox.com/academia/factura-electronica/digitalizacion-certificada) (vendor blogs; consistent with the Order)
- The 4/6-year periods are not a universal rule, and their expiry does not automatically authorise destroying every document. — [Copicanarias](https://copicanarias.com/soluciones-tecnologia/digital/conservar-documentos-originales-papel/)

### Inferences
- **Who keeps what:** the legal duty stays with each client. The gestoría and the provider can be "third parties" keeping copies, or originals in the case of e-invoices, by contract. The service should offer an export/return of all originals at contract end, ideally to the client too, and must align retention with the 4/6/10-year logic. That conflicts with RGPD storage limitation unless documented as the client's legal obligation (art. 6.1.c and LOPDGDD art. 32 blocking).
- **WhatsApp photos:** they are useful as working copies for bookkeeping and deadlines but legally just copies. WhatsApp also compresses images when sent as "photo". Ask clients to send as "document" or as a PDF scan for legibility. The client must keep the paper ticket/invoice. Marketing must avoid "papel cero / olvídate del papel" claims unless the provider obtains AEAT homologation for certified digitisation, which is a significant project (software homologation, signature, quality plan).
- **Email PDFs:** an invoice received electronically, as a PDF or e-invoice, is the original electronic invoice. The system should store the **unaltered original file**, with hash and timestamp, not only extracted data, so the gestoría and client can show integrity and legibility. If those originals sit outside Spain, check the art. 19.2 conditions on AEAT online access and prior communication. EU storage simplifies this.
- **Deductibility:** courts and EU case law have sometimes admitted proof of deduction by other means when substantive requirements are met. Do not rely on that: a photo does not replace the original for VAT deduction. *Lawyer/tax adviser to confirm.*

### Gaps
- The exact article text of RD 1619/2012 arts. 19–23 (and how a third-country conservation communication is made, e.g. via the census form) was not re-read.
- I did not check whether AEAT's current list of homologated software includes mobile/WhatsApp-capture solutions, or what homologation costs.
- Whether RD 238/2026 changes conservation rules for structured e-invoices (e.g. AEAT's public solution copy) was not confirmed.

---

## 5. Liability if an invoice is missed or mis-extracted; contract clauses; insurance

### Takeaway
Liability runs along a chain:
- Towards the AEAT, the **taxpayer (client)** is liable for wrong returns: quota, recargos, interest and sanctions.
- Towards the client, the **gestoría** is contractually liable for its professional negligence. It can then claim against the provider under their contract.
- The **provider** is liable only to the extent its contract with the gestoría allows, so the contract should position the system as a support tool under the gestoría's professional review and cap liability.

The provider should carry *RC profesional (errores y omisiones/tecnológica)* plus *ciberriesgos* insurance.

### Cited Findings
- If a gestoría's error leads to an AEAT penalty, the client can claim the damage from the gestoría. This typically includes the sanction and recargo a correct filing would have avoided. The client must prove error, damage and causal link. — [Viola Pérez](https://violaperez.com/blog/2024/01/12/gestoria-error/); [Vidan Asesores (22 May 2026)](https://www.vidanasesores.com/blog/2026/05/22/mi-gestoria-cometio-un-error-y-hacienda-me-ha-multado-que-hago/); [copilotgestoria (RC asesor fiscal 2026)](https://copilotgestoria.com/blog/responsabilidad-civil-asesor-fiscal-2026-seguro-rc-sentencias-proteger-despacho-guia-gestorias)
- The gestoría is not liable where the error comes from incorrect or misleading information supplied by the client. The client may share responsibility if documentation was not delivered on time. — [Vidan Asesores](https://www.vidanasesores.com/blog/2026/05/22/mi-gestoria-cometio-un-error-y-hacienda-me-ha-multado-que-hago/); [porlibre.es](https://porlibre.es/blog/que-hace-gestor-autonomo-servicios-limites/)
- Gestoría RC profesional policies typically cover errors and omissions. One insurer says cover may extend to errors caused by an IT failure in an accounting/management program, if the damage is attributable to the professional activity. — [Tecnología21](https://tecnologia21.com/claves-contratar-seguro-responsabilidad-civil-gestorias); [Century Seguros](https://centurysegurosrc.es/responsabilidad-civil-asesoria-y-gestion/); [riesgoempresas](https://riesgoempresas.com/seguro-rc-asesoria-fiscal/)
- Sources disagree on whether RC insurance is mandatory: one ties it to the Estatuto Orgánico del Gestor Administrativo (Decreto 424/1963); another says it is voluntary for non-colegiado tax advisers. The Consejo General's note covers the legal and liability regime of gestores administrativos. — [Consejo General de Gestores, Nota explicativa régimen legal y de responsabilidad](https://www.consejogestores.org/wp-content/uploads/2023/02/2-Nota-explicativa-sobre-el-Regimen-Legal-y-de-Responsabilidad-de-los-Gestores-Administrativos.pdf); [Caruncho-Tomé](https://caruncho-tome.com/responsabilidad-de-los-gestores-administrativos/)
- LGT art. 179.2.d: no sanction liability where the taxpayer acted with the necessary diligence. — [LGT](https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186)
- Código Civil: contractual liability for negligence (arts. 1101 ff.). Liability for **dolo** cannot be waived in advance (art. 1102). — [Código Civil (BOE)](https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763)
- RGPD art. 82: data subjects can claim from controller or processor. A processor is liable where it breached processor-specific obligations or acted outside instructions. Joint and several liability applies towards the data subject (82.4), with internal recourse (82.5). — [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj)

### Inferences
- **Typical clauses for the provider–gestoría contract** (market practice; *lawyer to draft*):
  1. The service is a document-intake and data-extraction **tool**. Extracted data are proposals subject to the gestoría's professional review. The provider gives no tax/accounting advice and has no duty to detect missing invoices beyond the documented features.
  2. Accuracy metrics as non-binding targets. Availability SLA with service credits as the sole remedy for downtime.
  3. Cap on aggregate liability, typically the fees paid in the previous 12 months.
  4. Exclusion of indirect/consequential loss, lost profit, and tax sanctions, recargos and interest arising from returns the gestoría filed.
  5. Carve-outs from the cap for dolo/culpa grave (non-waivable or likely unenforceable anyway), confidentiality and data-protection breaches. Gestorías will push for a higher separate cap for those.
  6. Gestoría obligations: client onboarding and opt-ins, its own client contracts authorising sub-processors, review before filing.
  7. Audit trail. The system should log every received item, so disputes over "was it sent?" can be resolved; this is valuable evidence both ways.
- **Liability limits in B2B Spain:** clauses are generally valid between businesses, subject to good faith (art. 1258 CC) and incorporation/transparency rules for standard terms (Ley 7/1998). Courts tend to refuse caps covering dolo and often culpa grave. *Lawyer to confirm.*
- **Commercial risk asymmetry:** the system's "missed invoice" alerts can create an expectation that it guarantees completeness. Wording in UI and marketing matters. Frame them as "pending documents detected" rather than "all invoices captured".
- **Insurance for the provider:**
  - RC profesional / tecnológica (E&O), covering financial loss caused to clients by software errors;
  - ciberriesgos (breach response, notification, extortion, business interruption);
  - general RC.
  Gestorías may also ask to be named or informed. Also check that the gestoría's own RC policy does not exclude damages caused by third-party software.

### Gaps
- No Spanish case law on SaaS/OCR providers' liability to gestorías was found.
- No market data on typical insured sums or premiums for a small Spanish SaaS E&O + cyber policy.
- Whether gestorías' RC policies typically exclude losses from outsourced IT services was not researched.

---

## 6. EU AI Act: obligations for invoice extraction/classification and a WhatsApp chatbot

### Takeaway
Invoice OCR/extraction and expense classification are not in Annex III, so they are **minimal-risk** with no specific AI Act obligations, apart from the softened AI-literacy duty (art. 4 as amended). If the system **converses** with clients on WhatsApp through an AI-generated chatbot, **art. 50(1)** applies from **2 Aug 2026**: people must be told they are interacting with an AI system unless obvious. The Digital Omnibus (Reg. (EU) 2026/1744) did **not** postpone art. 50, except for a grace period to 2 Dec 2026 on the art. 50(2) marking duty for systems already on the market.

### Cited Findings
- AI Act, Regulation (EU) 2024/1689:
  - art. 50(1): providers must design AI systems intended to interact directly with natural persons so those persons are informed they are interacting with AI, unless obvious;
  - art. 3(3)–(4): provider vs deployer roles;
  - Annex III: high-risk uses, including creditworthiness assessment of natural persons. — [AI Act, EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- Digital Omnibus on AI: Regulation (EU) 2026/1744, published in the OJ 24 July 2026, in force 27 July 2026. — [EUR-Lex 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng); [cypheron.cz](https://cypheron.cz/en/resources/ai-act/omnibus-2026)
  - It moved high-risk deadlines (Annex III to 2 Dec 2027, Annex I to 2 Aug 2028) but **left art. 50 applying from 2 Aug 2026**.
  - Only the art. 50(2) machine-readable marking duty got a grace period to **2 Dec 2026** for systems already on the market.
  - Commission art. 50 guidelines were adopted 20 July 2026, and a code of practice on marking AI-generated content was published 10 June 2026.
  - National authorities enforce art. 50 from 2 Aug 2026. — [Usercentrics](https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/); [Jones Walker](https://www.joneswalker.com/en/insights/blogs/ai-law-blog/yes-august-2-still-matters-the-eu-approved-a-high-risk-ai-delay-but-most-trans.html); [Praxikon](https://www.praxikon.com/en/posts/article-50-transparency-deadline-2-august-2026); [CSA research note](https://labs.cloudsecurityalliance.org/research/csa-research-note-eu-ai-act-article-50-transparency-20260729/)
  - An older Gibson Dunn piece describes the grace period as only proposed. It predates adoption. — [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- Art. 4 (AI literacy) was replaced by the Omnibus. The new text refers to measures that *support* AI literacy and does not require providers or deployers to guarantee a specific level for any individual. Commentators say the duty was softened, not removed. The original art. 4 had applied since 2 Feb 2025. — [EUR-Lex 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng); [lawandtechnology.eu](https://lawandtechnology.eu/en/ai-literacy-digital-omnibus-article-4-ai-act/); [casys.ai](https://casys.ai/blog/digital-omnibus-article-4-what-changed)

### Inferences
- The provider is most likely the AI Act **provider** of the system it puts into service under its own name, even if it uses a third-party GPAI model. The gestoría is a **deployer**.
- Practical art. 50 compliance:
  - The first WhatsApp message and the bot profile should state that replies are automated and AI-assisted ("Asistente automático con IA de [Gestoría]").
  - Offer a route to a human.
  - Template reminders that are not generated by AI conversation are arguably outside art. 50(1), but adding the disclosure is cheap.
- **Avoid scope creep into high-risk:**
  - Do not use extracted data to score clients' creditworthiness (Annex III 5(b)).
  - Do not use them to profile individuals in ways that produce legal effects, which would also engage art. 22 RGPD.
- **AI literacy:** document basic training and usage guidelines for provider staff and the gestoría's users. This is low cost and aligns with AEPD expectations.
- The RGPD remains the binding constraint for AI processing (legal basis, transparency, minimisation, transfers). The AI Act adds little for this use case.

### Gaps
- The text of the Commission's 20 July 2026 art. 50 guidelines was not read.
- Status of Spain's national AI law (anteproyecto de ley de buen uso y gobernanza de la IA, AESIA powers, Spanish sanctions for art. 50) as of Nov 2026 was not researched.
- Whether the national authority for art. 50 in Spain is AESIA or another body was not confirmed.

---

## 7. Spanish e-invoicing (RD 238/2026, Orden HAC/1028/2026) and Verifactu timeline; effect on the value proposition

### Takeaway
Status as of 30 Nov 2026:
- **B2B e-invoicing** is legally fixed. RD 238/2026 (BOE 31 Mar 2026) and Orden HAC/1028/2026 (BOE 5 Oct 2026, in force 6 Oct 2026) start the clock:
  - companies with turnover > €8M must issue structured e-invoices from **6 Oct 2027**;
  - everyone else from **6 Oct 2028**.
  - Payment-status reporting for autónomos may come later (a source says 36 months).
- **Verifactu** was postponed by **Real Decreto-ley 43/2026** (BOE 25 Nov 2026, in force 26 Nov) to a single date, **6 Oct 2028**. It is **pending convalidation** by the Congreso (or Diputación Permanente). If not convalidated, the RDL 15/2025 dates (1 Jan 2027 / 1 Jul 2027) would apply again.

Domestic B2B invoices will progressively arrive structured and be copied to the AEAT's public solution, which erodes photo/OCR intake for that segment from late 2027–2028. Photos/PDFs will remain for:
- tickets/facturas simplificadas;
- foreign suppliers;
- pre-deadline small issuers;
- non-invoice documents.

### Cited Findings
- **RD 238/2026, de 25 de marzo** was published in the BOE on 31 March 2026. It develops mandatory B2B e-invoicing (art. 12 Ley 18/2022 "Crea y Crece", which amended Ley 56/2007 art. 2 bis) and modifies RD 1619/2012. Required content:
  - EN 16931 semantic model;
  - an invoice-status lifecycle, with recipients reporting acceptance/rejection and **pago efectivo**;
  - rules for exchange platforms.
  It concerns only B2B e-invoicing; Verifactu has its own regulation. — [Iberley](https://www.iberley.es/noticias/publicado-boe-rd-factura-electronica-obligatoria-b2b-36274); [Cuatrecasas](https://www.cuatrecasas.com/es/spain/fiscalidad/art/reglamento-facturacion-electronica-obligatorio-operaciones); [Forvis Mazars](https://www.forvismazars.com/es/es/insights/alertas/alertas-fiscales/rd-238-2026-facturacion-electronica); [Ley 18/2022 (BOE)](https://www.boe.es/buscar/act.php?id=BOE-A-2022-15818)
- **Scope:**
  - The obligation covers all empresarios/profesionales issuing invoices to recipients who are empresarios/profesionales with seat, permanent establishment or domicile in Spain.
  - **Facturas simplificadas are excluded**, except "cualificadas" under art. 7.2 Reglamento de facturación.
  - B2C (invoices to individuals) is outside.
  - Specific exclusions cover electricity market operator, organised gas market and certain IATA clearing operations, and a ministerial order may exclude further sectors. — [Forvis Mazars](https://www.forvismazars.com/es/es/insights/alertas/alertas-fiscales/rd-238-2026-facturacion-electronica); [Consejo General de Gestores Administrativos](https://www.consejogestores.org/noticias/factura-electronica-obligatoria-empresas/); [JDA](https://www.jda.es/noticias/facturacion-electronica-obligatoria-2026/); [Grupo AFHA](https://grupoafha.com/2026/04/08/publicada-la-norma-que-desarrolla-el-sistema-de-facturacion-electronica-obligatoria-entre-empresarios-y-profesionales/)
- **Orden HAC/1028/2026, de 2 de octubre** (BOE-A-2026-20587) regulates the AEAT's **solución pública de facturación electrónica**:
  - 11 articles and 2 annexes;
  - EN 16931 + UBL syntax;
  - minimum fields and a unique invoice code (issuer NIF + series/number + date);
  - systems not using the public solution must send it a **faithful electronic copy in UBL** at the time of issue;
  - access via web form or web services;
  - regulation of invoice-status and payment communications, with **4 natural days** from payment to report full payment.
  - AEAT dates: **6 Oct 2027** for volume of operations > €8M; **6 Oct 2028** for the rest.
  - Iberley gives entry into force as 6 Oct 2026 (published 5 Oct 2026). — [BOE consolidated](https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587); [BOE text](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20587); [AEAT novedades](https://sede.agenciatributaria.gob.es/Sede/iva/novedades-iva/novedades-normativa-2026/orden-hac-1028-2026-2-electronica.html); [AEAT "Comienza la cuenta atrás" (29 Oct 2026)](https://sede.agenciatributaria.gob.es/Sede/informacion-institucional/puede-interesar/analisis/2026/octubre/29/facturacion-electronica-solucion-publica-facturacion-atras.html); [Iberley](https://www.iberley.es/noticias/publicada-boe-orden-que-marca-inicio-plazo-obligatoriedad-factura-electronica-b2b-37054)
- **Transitional and reporting details (secondary sources; some conflict):**
  - During the first 12 months, > €8M issuers must attach a readable PDF to their e-invoices unless the recipient expressly accepts structured-only (DT 2ª). The PDF is not sent to the public solution.
  - The 4-day reporting window is described by one source as excluding weekends and national holidays. That conflicts with the "4 natural days" in other summaries.
  - One source gives a 36-month deadline for **autónomos** to report payment status (stated as 1 Oct 2029, computed from the draft order's expected date; if computed from 6 Oct 2026 it would be ~6 Oct 2029). — [Lealtadis](https://www.lealtadis.es/factura-electronica-b2b-estados-pago-pymes/); [Afilco](https://www.afilcoasesores.com/rd-238-2026-reglamento-facturacion-electronica-empresarios/); [Contix](https://contix.es/factura-electronica-obligatoria/); [inbox2drive](https://inbox2drive.com/guias/factura-electronica-obligatoria-espana-facturas-recibidas/); [kosmalabs](https://kosmalabs.com/blog/facturacion-electronica-obligatoria-2026-2027/)
- **Access to received invoices in the public solution:**
  - One specialised source says downloading **received** invoices from the AEAT public solution (SPFE) requires **apoderamiento**; colaboración social does not suffice.
  - Sending invoices may use apoderamiento or colaboración social, and status communications (payment/rejection) can go through colaboración social.
  - A multi-client ERP should use its own colaborador-social certificate backed by apoderamientos.
  - Details of the relevant convenios are still to be defined. — [LRB, FAQ SPFE](https://lrb.es/lrb/preguntas-frecuentes-factura-electronica-spfe-aeat/) (not confirmed on AEAT site)
  - AEAT already offers a Sede section to consult invoices reported by clients and suppliers (SII context), and Verifactu services let recipients download records their suppliers sent. — [AEAT FAQ SII](https://sede.agenciatributaria.gob.es/Sede/impuestos-tasas/iva/iva-libros-registro-iva-traves-aeat/preguntas-frecuentes/2-registro-cuestiones-comunes.html); [AEAT FAQ Verifactu](https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/preguntas-frecuentes/sistemas-verifactu.html)
- **Verifactu:**
  - RDL 15/2025 had set 1 Jan 2027 (corporate-tax payers) and 1 Jul 2027 (others).
  - **Real Decreto-ley 43/2026, de 24 de noviembre** (BOE 25 Nov 2026, BOE-A-2026-24701, in force 26 Nov 2026) sets a single date. It does so by reference to the 24-month deadline in DF 4ª.1.b) of RD 238/2026, i.e. **6 Oct 2028**.
  - It also introduces an optional annual VAT regime for autónomos from 2027.
  - It is **pending convalidation**. It was approved shortly before elections, so the Diputación Permanente is expected to handle it. If not convalidated, the 2027 dates would return.
  - An erpia.es article saying the delay was only in a Hacienda informative note of 5 Oct 2026 predates the RDL and is outdated. — [Rigol&Co](https://rigolco.com/noticias/verifactu-aplazado-2028-factura-electronica-rdl-43-2026/); [TeamSystem](https://teamsystem.es/magazine/verifactu-se-aplaza-2028/); [verifactu.co](https://verifactu.co/calendario-verifactu/); [Flesip](https://flesip.com/blog/verifactu-aplazamiento-octubre-2028); [CEPYME Aragón](https://cepymearagon.es/verifactu-se-aplaza-a-2028-y-los-autonomos-podran-optar-por-el-iva-anual-desde-2027/); [Asesoría Danalo](https://www.asesoriadanalo.es/rdl-43-2026-iva-anual-irpf-autonomos-verifactu-2028/); [erpia.es (outdated)](https://erpia.es/verifactu-aplazamiento)
- Constitution art. 86.2: a decreto-ley must be submitted to the Congreso for convalidation or derogation within 30 days of promulgation. — [Constitución Española (BOE)](https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229)
- **EU ViDA** (Council Directive (EU) 2025/516) introduces mandatory e-invoicing/digital reporting for intra-EU B2B transactions from 1 July 2030. — [EUR-Lex Directive 2025/516](https://eur-lex.europa.eu/eli/dir/2025/516/oj)

### Inferences
- **Timeline for a gestoría's client base:**
  - Until Oct 2027, intake stays as today: paper, PDF, email and photos.
  - Oct 2027–Oct 2028: invoices from large (> €8M) Spanish suppliers (utilities, telcos, big retailers' full invoices, fuel-card issuers, large wholesalers) arrive structured, with PDF companions for 12 months. Small suppliers still send PDFs or paper.
  - From Oct 2028: all Spanish B2B full invoices are structured, and a copy sits in the AEAT public solution, downloadable by the gestoría with the client's apoderamiento (per the LRB source).
  - Verifactu (if the RDL is convalidated) also converges on Oct 2028.
- **What erodes:** chasing clients for domestic B2B supplier invoices and OCR-ing them. From Oct 2028 a gestoría could pull them directly from the SPFE or the client's e-invoicing inbox. Accounting software vendors (A3, Sage, Holded, etc.) will very likely build this pull, which will compete directly.
- **What remains, so photo/PDF intake keeps value:**
  1. **Tickets / facturas simplificadas** (fuel, restaurants, parking, taxis, small retail, tolls), excluded from the mandate and a large share of autónomos' expense documents.
  2. **Foreign suppliers not established in Spain** (Google/Meta/Amazon EU entities, AWS, Adobe, Airbnb, intra-EU purchases, non-EU purchases, import documents/DUAs). They are outside the Spanish mandate as issuers until ViDA in 2030, and ViDA covers intra-EU only.
  3. **Spanish issuers not yet obliged**, i.e. until Oct 2028.
  4. **Non-invoice documents**: bank statements, loan/leasing schedules, insurance policies, rental contracts, payroll/Seguridad Social documents, AEAT/TGSS notifications, receipts for exempt services that may not come as structured invoices, donation certificates.
  5. **B2C/consumer-type purchases** where the client did not ask for a full invoice.
  6. **Autónomos in módulos** (estimación objetiva): they still receive invoices and, as issuers, fall under the B2B mandate when invoicing businesses. Their tickets and simplified invoices remain photo-based.
- **Repositioning the value proposition (for the business-case writer):**
  - Shift from "OCR every invoice" to an **"exceptions and completeness" layer**:
    - pull structured e-invoices from the SPFE or ERPs via apoderamiento/colaboración social integration;
    - capture the rest (tickets, foreign, non-invoice docs) via WhatsApp/email;
    - reconcile against bank movements;
    - chase missing documents.
  - Possibly also help clients meet the **new status-reporting duty** (acceptance/rejection/payment within 4 days), which gestorías may offer as a service through colaboración social. That is a new recurring compliance task the product could automate.
- **Regulatory uncertainty to flag in sales materials:** Verifactu's 2028 date depends on convalidation of RDL 43/2026, expected by around 25 Dec 2026 (30 days from 25 Nov). The B2B e-invoicing dates are settled law (RD + Orden in BOE).

### Gaps
- The BOE text of RD 238/2026 was not read directly. Confirm:
  - the exact scope wording for non-established issuers;
  - treatment of recipients in recargo de equivalencia and módulos;
  - whether art. 9 RD 1619/2012 recipient-consent for e-invoices is removed;
  - the exact DT 2ª PDF rule;
  - the autónomo status-reporting date.
- The 4-day computation (natural vs business days) conflicts between sources.
- The AEAT's official position on gestoría access to received invoices in the SPFE (apoderamiento vs colaboración social, Convenio terms) is unconfirmed; only a secondary source was found.
- The convalidation vote on RDL 43/2026 had not been reported as of the search date (30 Nov 2026).

---

## 8. Professional/regulatory restrictions on outsourcing parts of a gestoría's work

### Takeaway
I found no rule forbidding gestorías from using external technology providers. The constraints are:
- the **secreto profesional** duty of gestores administrativos (Estatuto Orgánico art. 24.13; Código Deontológico 2020), which the gestor must make collaborators respect;
- prohibitions in some colegio statutes on exercising the profession "through an interposed person";
- RGPD processor rules (§1).

An intake/extraction tool that does not perform professional acts in the client's name fits comfortably if confidentiality is contractually imposed.

### Cited Findings
- **Estatuto Orgánico:** secreto profesional is expressly mentioned in art. 24.13 of the Estatuto Orgánico de la profesión de Gestor Administrativo (Decreto 424/1963, amended by RD 2532/1998, BOE 12 Dec 1998). — [BOE RD 2532/1998](https://www.boe.es/eli/es/rd/1998/11/27/2532/dof/spa/pdf); [Estatuto Orgánico (Colegio Albacete)](https://gestoresalbacete.org/wp-content/uploads/2016/12/estatuto_organico_profesion_gestor.pdf)
- **Código Deontológico** (Consejo General, 25 Sep 2020): the gestor must make **its personnel and any other person collaborating in its professional activity** respect professional secrecy. The duty survives the end of the client relationship and, in associative practice, extends to the other professionals. — [Código Deontológico 2020](https://www.consejogestores.org/wp-content/uploads/2024/12/CODIGO-DEONTOLOGICO-2020.pdf)
- **Colegio statutes:** the Toledo colegio lists "ejercicio no personal de la profesión o por medio de persona interpuesta" as a disciplinary offence. The Catalonia colegio statutes (Resolución JUS/334/2026, 3 Feb 2026) list breach of professional secrecy as an offence. — [Estatutos Colegio Toledo](https://www.gestorestoledo.org/wp-content/uploads/2019/07/estatuto-colegio-toledo.pdf); [Resolución JUS/334/2026 (Noticias Jurídicas)](https://noticias.juridicas.com/base_datos/CCAA/988435-r-jus-334-2026-de-3-feb-ca-cataluna-estatutos-del-colegio-oficial-de-gestores.html)
- **AML:** external accountants and tax advisers are obligated entities under Ley 10/2010 (art. 2.1). — [Ley 10/2010 (BOE)](https://www.boe.es/buscar/act.php?id=BOE-A-2010-6737)

### Inferences
- **Contract and positioning:**
  - The provider contract should include a professional-secrecy/confidentiality clause binding the provider and its staff, surviving termination. That lets the gestor show compliance with the Código Deontológico.
  - Keep the provider's role technical: receive, extract, store, remind. Do not send messages that look like professional advice or act before the AEAT in clients' names. That avoids any "persona interpuesta" issue.
  - Reminders should be sent **in the gestoría's name** and from its WhatsApp Business number.
- Many "gestorías" are not colegiados gestores administrativos. They are asesores fiscales/contables in an unregulated profession or members of voluntary associations (AEDAF, etc.), so the deontological rules bind only colegiados. RGPD confidentiality applies to all.
- The AML obligations remain the gestoría's. The tool must not be used to bypass KYC, and it may incidentally hold documents relevant to AML record-keeping (retention again).
- Tax data held by private advisers is not covered by the AEAT's art. 95 LGT reserve. Confidentiality comes from the contract, professional rules and the RGPD, so it must be expressly contracted.

### Gaps
- The full text of art. 24.13 Estatuto Orgánico and the Código Deontológico article on collaborators was not read. The findings come from search summaries.
- No Consejo General or colegio guidance specifically on cloud/AI tools or outsourcing of document intake was found.
- Rules for AEDAF and other voluntary tax-adviser associations were not researched.

---

## 9. What must be in place before selling (synthesis checklist)

### Takeaway
Before the first contract, the provider needs the legal paperwork, an EU-centred technical setup, a contractual liability framework, insurance and honest marketing claims, set out in the inferences below. None of this needs a licence or registration with the AEPD or AEAT. Lawyer review of the contract pack is the main one-off cost.

### Cited Findings
- **Contract and records:** art. 28 contract content, sub-processor authorisation and flow-down; art. 30.2 records; art. 32 security; art. 33.2 breach notification by processors. — [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj); [AEPD model clauses](https://www.aepd.es/documento/clausulas-contratos-encargado-tratamiento.pdf)
- **Transfers:** DPF valid but under appeal; SCCs as fallback. — [EUR-Lex 2023/1795](https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj); [WilmerHale](https://www.wilmerhale.com/en/insights/blogs/wilmerhale-privacy-and-cybersecurity-law/20251201-european-court-of-justice-to-review-challenge-to-eu-us-data-privacy-framework); [EUR-Lex 2021/914](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj)
- **Meta Local Storage:** per phone number; may need deregistration to change. — [Dualhook](https://dualhook.com/docs/architecture-security)
- **AI Act art. 50:** applicable from 2 Aug 2026. — [Usercentrics](https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/)
- **Photos and paper:** a photo does not allow destroying paper without certified digitisation. — [Orden EHA/962/2007](https://www.boe.es/buscar/doc.php?id=BOE-A-2007-7866)

### Inferences
1. **Legal paperwork:**
   - provider–gestoría master services agreement with SLA, liability cap and exclusions, confidentiality/professional secrecy, IP, termination and data return;
   - DPA (art. 28) with sub-processor list and change-notice mechanism;
   - SCCs where any US sub-processor is used;
   - template clauses for the gestoría's own client contracts authorising sub-processing and informing about WhatsApp/AI;
   - template privacy notice text and WhatsApp opt-in wording;
   - art. 30.2 processor record;
   - EIPD/risk-analysis support pack;
   - internal security policy and breach procedure.
2. **Technical setup:**
   - EU hosting;
   - Meta Cloud API with EU Local Storage configured before number registration;
   - AI/OCR via EU endpoints with no-training/zero-retention;
   - encryption, per-gestoría tenant isolation, MFA, audit logs;
   - immutable storage of original files with hashes;
   - configurable retention aligned with 4/6/10-year duties, plus deletion/return on exit;
   - human review step before data feed the accounting export.
3. **AI Act:** AI disclosure in the WhatsApp bot (art. 50(1)), human-handoff route, basic AI-literacy documentation (art. 4 as amended).
4. **Insurance:** RC profesional/tecnológica (E&O) plus cyber.
5. **Marketing hygiene:**
   - no "throw away your paper" claims;
   - no "100% EU" claim if Meta processes transiently outside the EU;
   - no "guaranteed completeness" claim;
   - flag that e-invoicing (Oct 2027/2028) changes intake, and present the roadmap: SPFE/e-invoice pull, tickets/foreign/non-invoice capture, status-reporting help.
6. **Lawyer confirmation items:**
   - gestoría role (encargado vs responsable) and resulting authorisation chain;
   - EIPD necessity;
   - enforceability of caps;
   - conservation-outside-Spain rules if any original is stored outside Spain;
   - RD 238/2026 scope details for non-established issuers and módulos;
   - convalidation of RDL 43/2026.

### Gaps
- No cost estimates (lawyer fees for the contract pack, insurance premiums, AEAT homologation cost) were researched.
- No sector-specific certification expectations (ISO 27001, ENS) from gestorías were researched. ENS applies only to public-sector suppliers.
