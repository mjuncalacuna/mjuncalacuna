# AI extraction and automated validation of Spanish invoices and tickets (as of 30 Nov 2026)

How these notes were made: in this session the fetch tool could not reach external hosts (DNS blocked by the sandbox), so every finding comes from web-search results and their summaries. No primary page (BOE, AEAT, vendor pricing page, arXiv PDF) was opened directly. Figures marked "secondary" come from a third party describing the original. Before quoting a price or a legal date in a client-facing document, check it on the primary URL given. Dates are in 2026 unless stated otherwise.

---

## 1. Published accuracy figures (2024–2026) for LLM-vision models and specialised invoice OCR

### Takeaway
No independent benchmark tests Spanish invoices or tickets, or WhatsApp phone photos of crumpled thermal tickets. Two kinds of evidence exist:
- Small, mostly English benchmarks. On header fields (number, date, totals) the best LLMs and IDP services reach roughly 90–98% field accuracy on clean documents. Line items and noisy photos fall much lower.
- Vendor self-reports of about 99%. Independent tests do not support these for messy real-world input.

### Cited Findings
**Independent or semi-independent benchmarks (small samples, mostly English)**
- BusinessWare Technologies benchmark, January 2025 (described in a secondary source). Compared AWS Textract, Azure AI Document Intelligence, Google Document AI and GPT-4o on scanned invoices.
  - Header-field accuracy ranged from 78% (Textract) to 98% (GPT-4o with an OCR pre-pass).
  - Line-item accuracy: Azure 87%, Textract 82%, GPT-4o 63% from the image alone and 57% with an OCR layer, Google Document AI 40%.
  - The source notes that header accuracy does not predict line-item performance. [invoicedataextraction.com summary of BusinessWare](https://invoicedataextraction.com/blog/invoice-ocr-api-benchmarks)
- The March 2025 follow-up of that benchmark used only 20 invoices dated 2006–2020 and 16 standardised fields. The sample is very small. [search summary citing BusinessWare follow-up](https://invoicedataextraction.com/blog/invoice-ocr-api-benchmarks)
- An older HackerNoon comparison reports GPT-4o line-item accuracy of 86.5% with OCR input against 85.7% for Azure. Rankings flip depending on test set and setup. [HackerNoon](https://hackernoon.com/the-best-ai-models-for-invoice-processing-benchmark-comparisons). This contradicts the BusinessWare line-item ranking above.
- Fraunhofer IAIS, arXiv 2509.04469 (IEEE BigData 2025), "Multi-Modal Vision vs. Text-Based Parsing":
  - Tested three GPT-5 models (gpt-5-chat, gpt-5-mini, gpt-5-nano), three Gemini 2.5 models (Pro, Flash, Flash-Lite) and Gemma 3, zero-shot, on 3 invoice datasets with 7 fields: invoice number, PO, invoice date, due date, amount due, total, total tax.
  - Finding: native image input generally outperforms OCR-text→LLM pipelines. The gap depends on model and invoice complexity (table density, layout heterogeneity). [arXiv 2509.04469](https://arxiv.org/abs/2509.04469); [Lamarr Institute](https://lamarr-institute.org/publication/multi-modal-vision-vs-text-based-parsing-benchmarking-llm-strategies-for-invoice-processing/)
  - A search summary attributes "Gemini 2.5 Pro most accurate on all three datasets, 87.46% on receipts" to a 2025 invoice benchmark. That attribution to this paper is not confirmed. [arXiv 2509.04469 HTML](https://arxiv.org/html/2509.04469v1)
- "From Pixels to Pairs" (Anvari & Athitsos, arXiv 2609.17538). Benchmarks open LLMs on key-value extraction from FUNSD, SROIE and CORD, using gold text vs Tesseract OCR output.
  - Larger models help on clean text, but the gains shrink on noisy input, where OCR quality is the dominant factor.
  - Recurring failure modes: key-value misalignment, hallucination and numeric corruption. [arXiv 2609.17538](https://arxiv.org/pdf/2609.17538)
- VAREX (IBM Research, CVPR 2026 workshop). 1,777 single-page forms, 20 models.
  - Layout-preserving text gives +3 to +18 pp, more than pixel input.
  - Below 4B parameters, output-format compliance is the bottleneck. Fine-tuning a 2B model gave +81 pp.
  - A third-party leaderboard lists Gemini 2.5 Pro at 98.0% exact match (not verified against the paper).
  - The documents are English, synthetic and digitally rendered, with no scans or handwriting. Above 95%, ground-truth noise limits comparisons. [arXiv 2603.15118](https://arxiv.org/abs/2603.15118); [VAREX project page](https://udibarzi.github.io/varex-bench)
- Receipt key-information extraction (KIE) on SROIE/CORD (Malaysian/Indonesian receipts, not Spanish). A 2026 benchmark guide lists SROIE/CORD scores of GPT-4o 72.55/81.26, Gemini-1.5-Pro 75.00/78.73 and Qwen2-VL-72B 75.50/69.02. The metric is unclear and the models are older. [invoicedataextraction.com OCR benchmarks](https://invoicedataextraction.com/blog/ocr-benchmarks)
- A small open-source project reports Qwen3-VL-2B zero-shot at F1 81.8 on CORD and 89.8 on SROIE, rising to 94.1 on CORD after a LoRA fine-tune on 800 receipts. Not peer-reviewed. [GitHub egkiastas/doc-extraction-vlm](https://github.com/egkiastas/doc-extraction-vlm)
- A Quantiphi blog says GPT-4o had the highest F1 across its KIE datasets and Gemini 1.5 Pro the best cost/speed balance. Its tables could not be read. [Quantiphi](https://quantiphi.com/blog/from-documents-to-insights-how-multimodal-llms-elevate-key-information-extraction-kie/)

**Vendor claims (self-reported, not independently verified)**
- Veryfi claims 98.70% field-level accuracy on invoices and 99.56% line-item accuracy on expense receipts (2025 benchmarks). Elsewhere it claims 97% accuracy vs manual receipt processing. [Veryfi FAQ](https://faq.veryfi.com/en/articles/15232813-how-accurate-is-veryfi-s-ocr); [Veryfi line-item benchmark page](https://veryfi.com/technology/line-item-extraction-accuracy-benchmarks)
- Mindee publishes no headline accuracy figure. Its own method guide recommends at least about 1,000 documents in a test set for a realistic estimate, without mixing unrelated receipt types. [Mindee blog](https://www.mindee.com/blog/how-to-perform-a-meaningful-ocr-benchmark-a-receipt-ocr-case-study)
- No independent test was found of Veryfi, Dext or Mindee on Spanish, handwritten or crumpled receipts. Dext appears only in third-party listings, with no accuracy figure. [Nanonets Veryfi alternatives](https://nanonets.com/blog/veryfi-alternatives/)

### Inferences
- What can be promised on Spanish header fields (emisor, NIF, número, fecha, total): on clean PDFs and good photos, current frontier LLMs (Gemini 2.5/3-class, GPT-5-class, Claude Sonnet/Opus-class) and IDP services are probably in the 95–99% per-field range. On WhatsApp photos of thermal tickets (folded, faded, skewed, glare) expect clearly lower figures. No published number exists for that case, so the project must measure it on its own sample of at least 300–1,000 real documents.
- Fields that are hardest and most consequential for a gestoría:
  - Base imponible, tipo and cuota per rate when an invoice mixes 21/10/4.
  - IRPF retention, recargo de equivalencia, negative amounts on rectificativas.
  - The NIF of the right party. Invoices carry both the issuer's and the recipient's NIF, and models swap them, a direct case of the "key-value misalignment" failure documented in arXiv 2609.17538.
- Numeric corruption and hallucination are documented failure modes. Every extracted figure should therefore pass deterministic arithmetic checks (base × tipo = cuota ± rounding; Σ bases + Σ cuotas + RE − IRPF = total) before it is trusted. An arithmetic mismatch is the cheapest and strongest error detector available.
- Spanish-specific layout differences (comma decimals, "1.234,56" thousands separators, DD/MM dates, "Base imponible / Cuota IVA" tables) are not covered by the English benchmarks. Date-format confusion (DD/MM vs MM/DD) is a classic risk that affects quarter assignment.

### Gaps
- No public benchmark on Spanish-language invoices or tickets, on WhatsApp-compressed photos, or on handwritten Spanish invoices (common with small tradespeople).
- The BusinessWare original report and the full results tables of arXiv 2509.04469 and 2609.17538 could not be opened, so the per-model numbers are as reported by secondary summaries.
- No independent 2026 benchmark covering the newest models (Gemini 3.x, GPT-5.4, Claude 5.x) on invoices was found.

---

## 2. Approximate cost per document in late 2026 (official pricing where available)

### Takeaway
Specialised invoice/receipt APIs cost about **US$0.01 per page** (AWS) to **US$0.10 per document** (Google Document AI, Mindee), and up to about US$0.16 per invoice at Veryfi. Some have monthly minimums. A general multimodal LLM call costs about **US$0.0005–0.003 per document** with cheap models (Claude Haiku 5.5, GPT-5 nano/mini, Gemini Flash) and **US$0.01–0.05** with frontier models (Claude Sonnet/Opus 5.5). Batch modes take about 50% off. API cost is small next to human review cost.

### Cited Findings
**Specialised OCR/IDP (prices in USD; check on the official page)**
- **Google Document AI** Invoice parser and Expense (receipt) parser: US$0.10 per "count", where 1 count is a document of up to 10 pages. A 1–10 page document therefore costs US$0.10 and an 11–20 page one US$0.20. Volume tiers of US$0.09 and US$0.08 are listed, but their thresholds were not visible. [Google Cloud Document AI pricing](https://cloud.google.com/document-ai/pricing)
- **AWS Textract AnalyzeExpense**:
  - The official pricing-page example gives US$0.01 per page for the first 1M pages and US$0.008 after (US West, Oregon). It is ambiguous which API that tier example refers to.
  - A third-party guide lists US$0.008 per page then US$0.004, and another calculator lists US$1.50 per 1,000 pages. These conflict.
  - The AWS snippet shows a free tier of 100 Analyze Expense pages per month.
  - [AWS Textract pricing](https://aws.amazon.com/textract/pricing/); [AWS 2021 pricing note](https://aws.amazon.com/about-aws/whats-new/2021/08/amazon-textract-reduced-pricing-analyzedocument-detectdocumenttext-region-expansion)
- **Azure AI Document Intelligence**: billed per page analysed, with all pages analysed unless a page range is given. Receipt and Invoice fall under the "All prebuilt models" per-1,000-page rate, but the price was masked ("$-") in every snapshot found. Free tier: 500 pages per month. Commitment tiers exist for volume. [Azure pricing page](https://azure.microsoft.com/pricing/details/ai-document-intelligence/)
- **Veryfi** (third-party comparisons): about US$0.08 per receipt and US$0.16 per invoice, with a US$500 monthly minimum. Documents up to 15 pages count as one unit. A free tier of 100 docs/month is mentioned (conflicting terms). [receiptocr.ai Mindee vs Veryfi](https://receiptocr.ai/blog/mindee-vs-veryfi); [docuocr.com](https://docuocr.com/blog/veryfi-vs-mindee)
- **Mindee**: sources conflict. One says 25 free pages per month, then US$0.10 per page. Others describe plans from about US$44/month (Starter) and US$116 (Pro, annual billing), roughly US$0.044 per credit. [receiptocr.ai](https://receiptocr.ai/blog/mindee-vs-veryfi); [Eden AI invoice parser comparison](https://www.edenai.co/post/top-10-ocr-invoice-parser-api)
- **Klippa** (reported as now Doxis): no public rates. Sales-led quotes, one source citing "from €95/month". [receiptocr.ai best receipt OCR API](https://receiptocr.ai/blog/best-receipt-ocr-api)

**General multimodal LLMs (USD per 1M tokens)**
- **Anthropic Claude**, first-party API list prices, Anthropic documentation cached 3 Nov 2026:
  - Haiku 5.5: US$0.10 input / US$0.50 output (prompts up to 100K tokens).
  - Sonnet 5.5: US$2 / US$10.
  - Opus 5.5: US$4 / US$20.
  - The Message Batches API runs asynchronously at 50% of cost.
  - High-resolution vision models (Sonnet 5 and later, Opus 4.7 and later) accept up to 2,576 px on the long edge, at up to about 4,784 image tokens per image. Older models capped at about 1,568–1,600 tokens. Downsampling reduces cost.
  - [Claude pricing docs](https://platform.claude.com/docs/en/about-claude/pricing.md); [Claude batch processing docs](https://platform.claude.com/docs/en/build-with-claude/batch-processing.md)
- **OpenAI**: GPT-5 mini US$0.25 input / US$2 output (marked deprecated; batch US$0.125 / US$1). GPT-5 nano US$0.05 / US$0.40, image input supported. A community table lists GPT-5.4 mini at US$0.75 and GPT-5.4 nano at US$0.20 per 1M input tokens. The image-token multipliers are community-reported, not official. [OpenAI GPT-5 mini model page](https://developers.openai.com/api/docs/models/gpt-5-mini); [OpenAI GPT-5 nano](https://developers.openai.com/api/docs/models/gpt-5-nano); [OpenAI community pricing table](https://community.openai.com/t/introducing-gpt-5-4-mini-and-nano-our-most-capable-small-models-yet/1377015/6)
- **Google Gemini on Vertex AI**: the snapshot shows Gemini 3.x Flash models at an introductory US$0.75 input / US$3.75 output until 31 Dec 2026, then US$1.50 / US$7.50 from January 2027. Image input is billed at the text rate. The search summary flagged the model-to-price mapping as uncertain. Older docs give 258 tokens per image. [Vertex AI generative AI pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing); [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)

### Inferences
- Worked estimate per single-page document. Assumptions: about 1,600–4,800 image tokens + about 1,000 prompt/schema tokens in; 500–1,500 output tokens (JSON plus any reasoning). Results:
  - Claude Haiku 5.5: about US$0.0005–0.0013.
  - Claude Sonnet 5.5: about US$0.01–0.027.
  - Claude Opus 5.5: about US$0.02–0.05.
  - Gemini Flash at the promo price: about US$0.004–0.01.
  - GPT-5 nano: under US$0.001.
  - Batch modes (acceptable for a non-real-time quarterly pipeline) roughly halve these.
  - A second "verifier" pass, or escalation to a stronger model only for documents that fail the checks, adds cost but stays in cents.
- Google Document AI's US$0.10 minimum per document (1–10 pages) makes it comparatively expensive for single-page tickets: 10–100× a cheap LLM call. AWS AnalyzeExpense at about US$0.01 per page is the cheapest specialised option. Veryfi's US$500/month minimum only makes sense at volume.
- For a gestoría-collection SaaS, the dominant cost is human review minutes, not API calls. At, say, €20–30/hour loaded cost, one minute of review costs about €0.33–0.50, i.e. 10–1,000× the extraction cost. Spending more on a stronger model or a second pass to cut review rates is usually economically justified.
- Currency: all list prices are USD. Euro billing is converted by each cloud at its own rate (stated for Google and Azure).

### Gaps
- Current Azure Document Intelligence prebuilt price not verified. It was widely published at US$10 per 1,000 pages for prebuilt models in 2024–2025 (author's prior knowledge, not confirmed in this session).
- The AnalyzeExpense rate conflicts between US$0.01, US$0.008 and US$0.0015 per page.
- Mindee, Klippa and Dext current list prices conflict or are not public. Dext's pricing for accountants (per-client bundles) was not researched.
- Gemini's November 2026 per-model prices and image tokenisation for the newest models could not be confirmed.

---

## 3. Spanish specifics that break extraction or validation

### Takeaway
Most "AI errors" a gestoría will see are tax-semantic, not OCR. The model may read every character correctly and still get the treatment wrong. Typical cases:
- A ticket that is not IVA-deductible.
- An Irish Google/Meta invoice without IVA that requires autorepercusión (reverse charge).
- Mixed rates or recargo de equivalencia.
- A rectificativa with negative amounts.
- An electricity bill whose rate changed mid-2026.
- A photo that is not a legally valid substitute for the paper original.

These need rules plus human judgement, not just better OCR.

### Cited Findings
**Factura simplificada (tickets)**
- A factura simplificada supports IVA deduction only if it is "cualificada". Under art. 7.2 RD 1619/2012 the issuer must add the recipient's NIF and domicilio and show the cuota repercutida separately, when the recipient is an empresario or profesional and asks for it. [AEAT tipos de factura](https://sede.agenciatributaria.gob.es/Sede/iva/facturacion-registro/facturacion-iva/tipos-factura.html); [Iberley art. 7 RD 1619/2012](https://iberley.es/legislacion/articulo-7-reglamento-regulan-obligaciones-facturacion)
- An ordinary ticket without those data does not allow deduction of IVA soportado. Standard practice is to ask the supplier for a factura completa, or for the simplificada to be completed. [Conversoria ECNAE](https://www.conversoriaecnae.es/facturacion/factura-simplificada); [Payhawk](https://payhawk.com/es/blog/deducir-iva-factura-simplificada)
- General limit for facturas simplificadas: €400 IVA included. €3,000 in certain sectors (secondary source, to be checked in the reglamento). Simplificadas are prohibited for some operations, such as exempt intra-EU supplies (art. 4.4). [Conversoria ECNAE](https://www.conversoriaecnae.es/facturacion/factura-simplificada); [Sparkreceipt](https://sparkreceipt.com/es-es/blog/factura-simplificada/); [BOE RD 1619/2012](https://www.boe.es/eli/es/rd/2012/11/30/1619)

**IVA rates 2026 and recargo de equivalencia**
- General rate 21%. Reduced rates 10% and 4%, plus 0% for specific operations. [AEAT Manual IVA 2026, tipos impositivos](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2026/capitulo-01-novedades-destacar-2026/tipos-impositivos.html); [administracion.gob.es, updated 20 Mar 2026](https://administracion.gob.es/pag_Home/Tu-espacio-europeo/derechos-obligaciones/empresas/impuestos/IVA/tipos-exenciones.html)
- Recargo de equivalencia: 5.2% on goods at 21%, 1.4% at 10%, 0.5% at 4%, and 1.75% for tobacco (art. 161 LIVA). [Conversoria ECNAE tipos de IVA](https://www.conversoriaecnae.es/iva/tipos-de-iva)
- **Mid-2026 rate change on electricity.** RDL 7/2026 cut IVA on electricity contracts of 10 kW or less from 21% to 10% from 22 Mar 2026, nominally until 30 Jun 2026, with June conditional on the electricity CPI. Repsol and Madrid City Council report that the cut ended on 31 May 2026 and 21% applied again from 1 Jun. RDL 18/2026 (29 Jun) set IVA reductions for Aug–Sep 2026 on certain supplies; whether electricity is included was not confirmed. [AEAT news RDL 7/2026](https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/marzo/23/medidas-materia-tributacion.html); [Repsol](https://www.repsol.es/particulares/asesoramiento-consumo/bajada-iva-luz-como-me-afecta/); [Madrid June 2026 guide](https://www.madrid.es/UnidadesDescentralizadas/Consumo/Promocionales/Nuevas%20medidas%20suministros%20energ%C3%A9ticos/ficheros/nuevas_medidas_energ%C3%ADa_jun26.pdf)

**IRPF retentions**
- General retention for professional activities in 2026: 15%. New professionals: 7% in the year of registration and the two following years. This is not automatic: without written notice the client applies 15%. [Holded](https://www.holded.com/es/blog/retenciones-irpf-autonomos); [Legálitas](https://www.legalitas.com/actualidad/irpf-nuevos-autonomos); [AEAT cuadro tipos de retención IRPF 2026](https://sede.agenciatributaria.gob.es/static_files/Sede/Programas_ayuda/Retenciones/2026/CUADRO_TIPOS_RETENCION_IRPF_2026.pdf)
- Rent on business premises is subject to retention and declared in modelo 115. The 19% rate was not confirmed by the sources retrieved. [Infoautónomos retenciones](https://www.infoautonomos.com/fiscalidad/las-retenciones-y-los-autonomos/)

**Intra-EU and Irish/foreign platforms (Google, Meta, etc.)**
- Google Ads and Meta Ads invoices come from Google Ireland Ltd and Meta Platforms Ireland. They are intra-EU acquisitions of services, invoiced without IVA under inversión del sujeto pasivo. They are self-assessed in modelo 303 as both IVA devengado and deducible, reported in the informative modelo 349, and require registration in the ROI (registro de operadores intracomunitarios) with a VIES-valid NIF-IVA (Spanish VAT number). These sources are gestoría blogs, not official sources. [Infoautónomos, Facebook Ads](https://www.infoautonomos.com/blog/contabilizar-factura-facebook-ads); [Gestoría 24/7](https://gestoria247.com/blog/impuestos-marketing-digital-freelance-2026); [Supercontable, facturas de Europa sin IVA](https://www.supercontable.com/boletin/G/articulos/facturas_recibidas_desde_europa_sin_iva_error_comun_adquisiciones_intracomunitarias.html)
- Treatment depends on the entity. Twitch pays from Twitch Interactive, Inc. (USA), not Ireland, so it is a different treatment. [Gestoría 24/7](https://gestoria247.com/blog/impuestos-marketing-digital-freelance-2026)

**Facturas rectificativas**
- A rectificativa must identify the rectified invoice and the correction made. The original cannot be altered, so the change is made through a new invoice. Rectificativas go in their own specific series. [Supercontable facturas rectificativas](https://www.supercontable.com/pag/documentos/Comentarios/facturasrectificativas.htm); [Supercontable art. 6 RD 1619/2012](https://www.supercontable.com/informacion/IVA_Impuesto_valor_a%C3%B1adido/Articulo_6_RD_1619-2012-_Reglamento_Obligaciones_.html)

**Photos versus legally valid copies**
- A normal photo or PDF scan is not certified digitisation. Paper invoices can only be destroyed if digitised with AEAT-homologated software (Orden EHA/962/2007 and the AEAT resolution of 24 Oct 2007). The homologated list and procedure (FZ01) are on the AEAT sede. [AEAT FAQ homologación software digitalización](https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/beneficios-fiscales-autorizaciones/facturacion-libros-registros/homologacion-software-digitalizacion-certificado-facturas_/preguntas-frecuentes.html); [Law&Trends](https://www.lawandtrends.com/noticias/tributario/digitalizacion-certificada-de-facturas-cuando-se-puede-destruir-el-papel-ante-la-aeat-1.html); [Orden EHA/962/2007](https://www.hacienda.gob.es/DocLeyes/onlinelt/15339.htm)

**Quarter classification may change (new 2027 option)**
- RDL 43/2026 (BOE-A-2026-24701, published 25 Nov 2026, pending convalidación by Congress) introduces a voluntary annual IVA return from 2027. It applies to individuals, and to entities whose partners are all individuals, with prior-year turnover of €85,000 or less: a single annual return plus three advance payments in April, July and October. The same RDL extends the €250,000 limit for the simplified and agricultural IVA regimes to 2026–2027. [BOE-A-2026-24701](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701); [AEAT news on RDL 43/2026](https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/noviembre/25/medidas-tributarias-introducidas-real-decreto-432026.html); [Iberley](https://www.iberley.es/noticias/rd-ley-43-2026-medidas-fiscales-autonomos-banca-37289)

### Inferences
- "Ticket received, so deductible" is a risky promise. The system should classify each ticket as *simplificada ordinaria* (expense evidence only, no IVA deduction) or *simplificada cualificada* (client's NIF and domicilio present and cuota desglosada). The deterministic check is: is the client's own NIF printed on the document? If not, prompt the client to request a factura completa. This is a high-value automatic check that is easy to do reliably once the NIF is extracted.
- A "IVA miscalculated" rule must not assume one rate per supplier or per year. Electricity bills from 22 Mar to 31 May 2026 could legitimately carry 10% (contracts of 10 kW or less). Mixed-rate supermarket tickets carry 4/10/21 together. Recargo de equivalencia adds a second percentage line. A safe rule checks internal arithmetic consistency (base × rate = cuota per line) and that each rate is in the 2026 legal set {0, 4, 10, 21} plus recargo de equivalencia rates {0.5, 1.4, 1.75, 5.2}. Flag (do not reject) rates that are unusual for the supplier's category. Temporary rates from 2022–2024 (e.g. 5% on some foods and energy) may still appear on late-arriving older documents. That comes from the author's background knowledge, not verified here.
- "Invoice without IVA" from an EU supplier is often correct (reverse charge), not an error. The system needs a known-entity table (Google Ireland, Meta Platforms Ireland, Microsoft Ireland, Adobe Ireland, Amazon EU S.à r.l. and similar) and a VIES check of the supplier's VAT number. It must also check whether the client is registered in ROI, because self-assessment and modelo 349 depend on it. Domestic inversión del sujeto pasivo (e.g. certain construction works) will also appear as "IVA 0 with a legal mention". That is a classification task the LLM can attempt, but a human should confirm it.
- Multi-page PDFs (utility bills with consumption annexes, Amazon order + invoice) and several tickets in one photo need a splitting/segmentation step before extraction. Per-document pricing (Google counts up to 10 pages as one; Veryfi up to 15) and per-page pricing (AWS, Azure) produce different costs on long PDFs.
- Foreign-currency invoices (USD SaaS from US entities) need the amount, the currency, and an exchange rate at the operation date. The LLM can read the currency, but conversion must be done deterministically.
- WhatsApp photos are not legally substitutive copies. The service should tell clients to keep the paper originals (thermal tickets fade), unless it adopts AEAT-homologated digitisation.
- The new optional annual IVA regime (from 2027, turnover of €85,000 or less) means "quarter" is still needed for the advance payments and IRPF pagos fraccionados, but the per-client filing calendar must be configurable.

### Gaps
- The exact €3,000 sector list for simplificadas and the official current text of art. 4 RD 1619/2012 were not opened.
- The 19% retention on rent was not confirmed by the retrieved sources (the AEAT 2026 table is linked).
- Whether RDL 18/2026's Aug–Sep 2026 reductions covered electricity is unconfirmed.
- Amazon's invoicing entities and IVA treatment for Spanish autónomos (Amazon EU S.à r.l. vs the Spanish branch, Amazon Business) were not researched.
- How tickets count as expense evidence for IRPF (as opposed to IVA) was not researched.

---

## 4. NIF/CIF/NIE validation: check-digit algorithms and official verification services

### Takeaway
Check-digit validation is deterministic and 100% reliable at detecting malformed or misread NIFs. Combined with the extraction it also catches most OCR digit errors. It does not prove the NIF exists or belongs to the named company. That needs the AEAT verification web service, which requires an electronic certificate (for intra-EU numbers, VIES). VIES is free but has frequent member-state outages.

### Cited Findings
- **DNI/NIF of individuals**: the 8-digit number mod 23 indexes the control letter in the table T R W A G M Y F P D X B N J Z S Q V H L C K E (remainder 0 → T, 1 → R, …). Example: 12345678 → remainder 14 → Z. [Ministerio del Interior, cálculo del dígito de control del NIF/NIE](https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/dni/calculo-del-digito-de-control-del-nif-nie/)
- **NIE**: replace the initial X/Y/Z with 0/1/2, then apply the same mod-23 algorithm. [Ministerio del Interior](https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/dni/calculo-del-digito-de-control-del-nif-nie/)
- **CIF (NIF of legal entities)**: the search results did not give the step-by-step official algorithm. Open-source implementations exist. One gist comment notes some CIFs fail with the "original" calculation and are fixed by taking mod 10 when computing the control digit. [GitHub gist NIF/NIE/CIF validator](https://gist.github.com/afgomez/5691823); [Holded NIF validator](https://www.holded.com/es/herramientas/validador-nif)
- **AEAT NIF + name verification (bulk web service)**: the request carries the NIF and the surnames-and-name or razón social. It requires a natural-person certificate admitted by the AEAT sede (WSDL "VNifV2"). The TLS client certificate must be authorised by the AEAT. [AEAT Manual Técnico WS Masivo Calidad Datos Identificativos](https://www3.agenciatributaria.gob.es/static_files/Sede/Biblioteca/Manual/Tecnicos/WS/030_036_037/Manual_Tecnico_WS_Masivo_Calidad_Datos_Identificativos.pdf); [AEAT servicios web, descripción](https://sede.agenciatributaria.gob.es/Sede/colaborar-agencia-tributaria/colaboracion-administraciones-publicas/protocolo-guia-procedimientos/descripcion-distintas-vias/servicios-web/descripcion-via-suministro-informacion.html)
- **Manual alternative**: the AEAT sede offers "comprobación de NIF de terceros a efectos censales" with Cl@ve or a certificate/DNIe. It accepts a text file with one NIF and name per line. [AEAT modelo 030, comprobación NIF terceros](https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/presentacion-declaraciones-ayuda-tecnica/modelo-030/comprobacion-nif-terceros-efectos-censales.html)
- **Recargo de equivalencia lookup**: the AEAT web service (consulta R equivalencia) requires a legal-entity certificate. It returns errors such as "NIF incorrecto" and "NIF no identificado". [AEAT Manual WS consulta R equivalencia](https://www3.agenciatributaria.gob.es/static_files/Sede/Biblioteca/Manual/Tecnicos/WS/IVA/Manual_WS_consulta_R_equivalencia.pdf)
- **VIES (intra-EU VAT numbers)**:
  - The European Commission's REST API has `POST /check-vat-number` and `GET /check-status`, which shows per-member-state availability. The terms of use forbid redistributing VIES data beyond your own legitimate activity.
  - Errors include MS_UNAVAILABLE, MS_MAX_CONCURRENT_REQ and TIMEOUT. A member state being down is not the same as an invalid number.
  - A consultation number (proof of the check) is only issued when the requester supplies its own VAT number.
  - Name and address are shown only for some member states.
  - [DEV Community, VIES downtime](https://dev.to/iurii_rogulia/how-to-handle-vies-downtime-in-your-application-afn); [Oracle JD Edwards VIES doc](https://docs.oracle.com/en/applications/jd-edwards/cross-product/9.2/eoatp/using-jd-edwards-enterpriseone-to-validate-eu-vat-id-using-vies.html); [Wikipedia VIES](https://en.wikipedia.org/wiki/VAT_Information_Exchange_System); [Scott Helme on VIES reliability](https://scotthelme.co.uk/how-the-eu-made-our-website-slow/)

### Inferences
- For CIFs (B12345678 etc.), the commonly implemented algorithm is as follows (author's background knowledge, consistent with the linked open-source validators; verify against tests):
  - Over the 7 central digits, sum the digits in even positions.
  - For digits in odd positions, double each and add the digits of the product.
  - Add both sums: control = (10 − sum mod 10) mod 10.
  - Organisation letters P, Q, R, S, W, N (and K, L, M) use a letter control from "JABCDEFGHI". A, B, E, H use a digit. Others accept either.
- What can be promised: "invalid NIF" is reliable when it means *invalid format or check digit*. When the extracted NIF fails the check digit, the most likely cause is an OCR misread. Re-read that crop or ask a human rather than telling the client the supplier's NIF is wrong.
- What is risky: "NIF does not exist or does not match the company". It requires the AEAT web service with a certificate (the gestoría's or the platform's, with the corresponding legal basis), and name matching is fuzzy (razón social vs nombre comercial, S.L. vs SL). A practical design is to verify each *new* supplier NIF once and cache the result, rather than verifying every invoice.
- VIES checks should be asynchronous with retries, and a member-state outage must never be shown as "invalid VAT number".

### Gaps
- Rate limits, maximum batch size and the exact production endpoint of VNifV2 were not found. Who may use it on behalf of third parties (a gestoría as colaborador social, versus a SaaS provider) was not established.
- The official AEAT description of the CIF control-digit algorithm was not retrieved.
- Whether Spain returns name and address in VIES responses was not confirmed.

---

## 5. Missing-document detection: invoice numbering rules (RD 1619/2012) and recurring suppliers

### Takeaway
Spanish law requires correlative numbering *within each series*, and a business may run several series. Gap detection on the client's issued invoices ("012, 014 → missing 013") is therefore a useful *warning*, not proof. It works well only when the system knows each series and sees all of them. Detecting missing recurring supplier invoices (rent, electricity, phone, software) is a heuristic with unavoidable false positives. It should be framed as reminders to the client.

### Cited Findings
- Art. 6.1.a RD 1619/2012: numbering within each series must be correlative, with no skipped or repeated numbers. Separate series are allowed when there are reasons for them. Separate series are required for invoices issued by recipients or third parties (one series each) and for rectificativas. [Supercontable art. 6](https://www.supercontable.com/informacion/IVA_Impuesto_valor_a%C3%B1adido/Articulo_6_RD_1619-2012-_Reglamento_Obligaciones_.html); [BOE RD 1619/2012 consolidado](https://boe.gob.es/buscar/pdf/2012/BOE-A-2012-14696-consolidado.pdf); [Conversoria numeración de facturas](https://www.conversoriaecnae.es/facturacion/numeracion-de-facturas)
- A DGT binding ruling (2020, as cited by AEDAF): a numbering jump caused by changing invoicing software does not break correlatividad if the circumstance is adequately proven and does not hinder verification. This is a case-specific criterion. [AEDAF document](https://www.aedaf.es/es/documentos/descarga/47079/modificar-el-software-puede-justificar-un-cambio-de-numeracion-en-las-facturas)
- The AEAT Verifactu FAQ has a section on invoicing procedures, including series. [AEAT Verifactu FAQ procedimientos de facturación](https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/preguntas-frecuentes/procedimientos-facturacion.html)
- In duplicate-detection practice, recurring and instalment invoices look like duplicates and must be screened out explicitly. The reverse also applies: missing-recurring detection must cope with varying schedules. [Coupa](https://www.coupa.com/blog/technology-innovation/finding-duplicate-invoices-flight-ai); [USPTO patent 11763395](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11763395)

### Inferences
**Expected false positives for gaps in the client's own issued numbering**
1. Multiple series: by year ("2026/013"), by activity or shop, rectificativas ("R-2026-001"), simplificadas or tickets.
2. Invoices issued from other systems the service does not see: marketplace self-billing, Stripe or Shopify invoicing, a second program.
3. Annual resets on 1 January.
4. Cancelled invoices (under Verifactu they generate cancellation records, but the number stays used).
5. Numbers issued in the next quarter with an earlier date, or vice versa.
6. OCR misreads of the number (013 read as 018), creating a false gap and a false duplicate at once.
7. The client simply not uploading an invoice. This is the case the feature is meant to catch.

Mitigation:
- Learn series as (prefix, separator, year token, numeric part) per client.
- Only flag gaps inside a learned series.
- Ask the client to confirm "anulada / no emitida / pendiente de enviar".
- Read numbers from the PDF text layer, where available, rather than OCR.

Reliability: high for clients who issue all invoices from one program in one series. Low for clients mixing tools.

**Recurring supplier invoices**
- A recurring-supplier model (supplier NIF + typical amount band + periodicity learned from previous quarters) is cheap to build. Periodicity varies:
  - Monthly: rent, phone.
  - Monthly or bimonthly: electricity and gas (supplier-dependent).
  - Annual: software subscriptions, insurance.
  - Usage-based: Google Ads, Meta.
- Clients change suppliers, cancel services, or receive bills addressed to a partner or another company. Expect some false "missing" alerts each quarter. Present them as a checklist ("¿Has recibido la factura de Iberdrola de septiembre?") rather than as errors.
- Rent invoices also imply modelo 115 retention checks, which are a useful cross-check.

### Gaps
- The exact wording of art. 6.1.a in the consolidated BOE text was not opened.
- No empirical data was found on false-positive rates of numbering-gap or missing-recurring-invoice detection in Spanish SME bookkeeping.

---

## 6. Duplicate detection approaches and pitfalls

### Takeaway
Exact duplicates (the same file sent by WhatsApp and by email) are trivial to catch with file or perceptual hashes. Semantic duplicates (same invoice as photo + PDF, ticket + later factura completa, OCR-variant numbers) need key-based and fuzzy matching. They should go to human confirmation, not be auto-deleted. Recurring equal amounts (monthly rent) are the main false positive.

### Cited Findings
- OCR confusions (0/O, 1/l/|, 8/B) are the core fuzzy-matching risk. Blind character normalisation creates new collisions: "82B" and "82C" both become "828". [Alteryx community](https://community.alteryx.com/t5/Alteryx-Designer-Discussions/Fuzzy-Matching-letters-and-numbers-e-g-0-and-O-1-and-l-8-and-B/m-p/403413)
- Coupa errs deliberately towards false positives on duplicates and filters them afterwards. It cites prefix/suffix variants (INV2345 vs INV2345a) and explicitly screens out recurring and instalment invoices. [Coupa blog](https://www.coupa.com/blog/technology-innovation/finding-duplicate-invoices-flight-ai)
- Patent filings use signals such as matching alphanumeric character counts and a Levenshtein distance threshold (e.g. 3), plus a check that candidates are not instalments. [USPTO 11763395](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11763395)
- Near-match example: NKE-9921 vs NKE9921 from the same vendor and amount. Exact matching only catches identical copies. [Docsumo](https://www.docsumo.com/blog/duplicate-invoice-detection)
- Marking false duplicates to tune the checker over time is recommended. [Celonis](https://www.celonis.com/blog/5-steps-to-reduce-costs-caused-by-duplicate-invoices)

### Inferences
- A layered approach:
  1. File hash / perceptual image hash, which catches resent files and screenshots of the same photo.
  2. Strong key: (issuer NIF, normalised series+number, issue date).
  3. Weak key: (issuer NIF, total, date ±N days), routed to review.
  4. The Verifactu QR, where present, gives an exact (NIF, numserie, fecha, importe) key (section 8).
- Spanish-specific duplicate traps:
  - A ticket later exchanged for a factura completa for the same purchase. Both must not be booked.
  - Proforma or presupuesto vs final invoice.
  - Rectificativa vs original (not a duplicate, a correction).
  - Monthly rent or SaaS with identical amounts (not duplicates).
  - The same invoice addressed to two related companies of the same client.

### Gaps
- No published false-positive/false-negative rates for duplicate detection on SME document streams were found. Sources are vendor blogs and patents.

---

## 7. Image quality / legibility detection

### Takeaway
Legibility can be pre-screened automatically:
- Google Document AI returns a per-page quality score with defect types.
- Classic blur metrics are an option.
- The most reliable signal is downstream: missing mandatory fields, low confidence, or failed arithmetic checks.

An "illegible photo" alert is a reliable promise when defined as "we could not extract the mandatory fields consistently". It is not reliable as a pure image-quality judgement.

### Cited Findings
- Google Document AI `ImageQualityScores`: a page-level `quality_score` from 0 to 1, plus detected defects (blurry, noisy, dark, faint, text too small, document cutoff, text cutoff, glare), each with confidence 0–1. [Google Document AI reference](https://docs.cloud.google.com/python/docs/reference/documentai/latest/google.cloud.documentai_v1.types.Document.Page.ImageQualityScores)
- Community advice on the Google developer forum recommends using these scores to route poor images to human review. It is not official guidance, and how the scores are computed is not documented. [Google Developer forum](https://discuss.google.dev/t/document-pre-processing/333008)
- OCR quality becomes the dominant factor for LLM extraction accuracy on noisy inputs. [arXiv 2609.17538](https://arxiv.org/pdf/2609.17538)

### Inferences
- A practical gate:
  1. Cheap on-device or server check: resolution, blur (e.g. Laplacian variance), brightness and glare, and whether the document fills the frame.
  2. Reply immediately on WhatsApp ("La foto está borrosa / falta la parte inferior del ticket, ¿puedes repetirla?") while the client still has the ticket in hand.
  3. After extraction, flag as "illegible" any document missing NIF, date or total, or failing arithmetic.
- Immediate feedback at capture time likely reduces review load more than any model upgrade. That is an inference; no study was found.
- WhatsApp recompresses images (lower resolution, JPEG artefacts) unless sent "as document". Asking clients to send as a document or PDF should improve accuracy (inference; not measured in sources).

### Gaps
- No published study quantifying how much a quality gate reduces extraction errors on receipts. No WhatsApp-specific compression study was found.

---

## 8. Verifactu QR and the mandatory B2B e-invoice: how they could simplify extraction

### Takeaway
The Verifactu QR encodes exactly four fields: issuer NIF, series+number, issue date and total amount. It can be decoded deterministically, so it is perfect for identity, deduplication and cross-checking. It does not contain base, tipo, cuota, retención or the recipient's NIF. RDL 43/2026 (BOE 25 Nov 2026) postponed Verifactu to 6 Oct 2028, so in 2026–2028 the QR will appear only on invoices from voluntary adopters. Structured B2B e-invoices (UBL/Facturae/CII/EDIFACT) begin on 6 Oct 2027 for large companies (over €8M) and 6 Oct 2028 for everyone else. Large utilities and telcos are among the first to issue them, and they would give near-perfect structured data if the service can obtain the XML.

### Cited Findings
**What the Verifactu QR contains**
- The QR is a URL to the AEAT cotejo service, e.g. `https://www2.agenciatributaria.gob.es/wlpl/TIKE-CONT/ValidarQR?nif=B88752210&numserie=1%2F25A-321&fecha=05-01-2025&importe=567.00`, with parameters:
  - `nif`: issuer NIF, 9 characters.
  - `numserie`: series+number, up to 60 ASCII characters, URL-encoded.
  - `fecha`: DD-MM-AAAA.
  - `importe`: total, with a dot as decimal separator, up to 12+2 digits.
  - [Fiskaly support](https://support.fiskaly.com/hc/en-001/articles/20463342249756-SIGN-ES-How-to-generate-the-offline-QR-code-for-Verifactu); [verifactu-sdk QR guide, citing AEAT "Detalle Especificaciones Técnicas del Código QR" v0.5.0](https://eloi24.github.io/verifactu-sdk/guide/qr-code)
- QR size 30×30 to 40×40 mm, with the text "Factura verificable en la sede electrónica de la AEAT" or "VERI*FACTU" on Verifactu invoices. Legal basis: art. 21 of the Order. One source cites error-correction level M and a 6 mm quiet zone (secondary). [Orden HAC/1177/2024 (BOE)](https://www.boe.es/eli/es/o/2024/10/17/hac1177); [Quaderno](https://quaderno.io/es/articulos/codigo-qr-factura/)
- The QR does not send the invoice to the AEAT. It lets the recipient check the invoice's essential content against the AEAT from any device with a camera. On structured e-invoices the QR image is replaced by its content, including the cotejo URL, embedded in the data. [AEAT FAQ, remisión de información por el receptor](https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/preguntas-frecuentes/posibilidad-remision-informacion-factura-parte-receptor.html)
- Cotejo responses reported for recipients: "Factura encontrada", "Factura no encontrada", and "Factura no verificable" (invoices from non-VERI*FACTU systems). [invoicedataextraction.com, Verifactu QR receptor](https://invoicedataextraction.com/blog/spain-verifactu-qr-verificacion-receptor)

**Calendar (as of 30 Nov 2026)**
- RDL 43/2026 of 24 Nov, published in the BOE on 25 Nov 2026 (BOE-A-2026-24701), in force 26 Nov. It moves the Verifactu deadline to **6 Oct 2028**, replacing the RDL 15/2025 dates (1 Jan 2027 for corporate-tax payers, 1 Jul 2027 for the rest), aligned with the final e-invoice deadline. It needs convalidación by Congress within 30 days. [BOE-A-2026-24701](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701); [AEAT news](https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/noviembre/25/medidas-tributarias-introducidas-real-decreto-432026.html); [vfactu blog](https://vfactu.com/blog/verifactu-aplazado-octubre-2028/)
- B2B e-invoice regulation **RD 238/2026** (BOE 31 Mar 2026 per secondary sources). Under **Orden HAC/1028/2026** it applies from **6 Oct 2027** for volume of operations over €8M and from **6 Oct 2028** for everyone else. Some sources instead say the start is counted from the entry into force of the public-solution order. [Sage](https://www.sage.com/es-es/blog/factura-electronica-obligatoria-este-es-el-calendario-de-implementacion/); [Interforo Abogados](https://interforoabogados.com/contenido-legal/factura-electronica-obligatoria-calendario-definitivo-2026-2030/); [Contix](https://contix.es/factura-electronica-obligatoria/)
- Formats: EN 16931 semantic model in UBL, UN/CEFACT CII, EDIFACT or Facturae. Most sources say the AEAT public solution uses UBL, and private platforms must send a faithful copy to it. One source says the copy must be Facturae, a conflict. A plain PDF ceases to be a valid B2B invoice. Recipients must report invoice status, with one source citing a 4-day deadline. [Copilot Gestoría on RD 238/2026](https://copilotgestoria.com/blog/rd-238-2026-factura-electronica-b2b-obligatoria-boe-cambios-plazos-gestorias-checklist); [Lealtadis](https://www.lealtadis.es/factura-electronica-b2b-estados-pago-pymes/); [Dokuflex](https://www.dokuflex.com/blog/factura-electronica-obligatoria-b2b.html)

### Inferences
- **Reliable promise**: when a Verifactu QR is visible in the photo or PDF, decoding it gives NIF emisor, número, fecha and total with essentially zero OCR error. These are among the most error-prone fields. They can anchor deduplication, quarter assignment (from `fecha`) and the total cross-check, and the AEAT cotejo can confirm the invoice exists. Base, IVA breakdown, retention and the recipient's NIF still need OCR/LLM, but the total from the QR constrains them arithmetically.
- **Risky promise**: "most invoices will carry a QR by 2027". After RDL 43/2026, QRs will be sparse until Oct 2028. TicketBAI (País Vasco) and Navarra's system use different QR or identifier formats, which were not researched here.
- From Oct 2027, structured e-invoices from large suppliers (electricity, gas, telecoms, big SaaS resellers) should make the recurring-supplier category almost extraction-free. That holds if the recipient (client or gestoría) can download the XML from the public solution or the client's e-invoice platform, rather than receiving a rendered PDF. This is a strong product direction: ingest XML where available, use OCR/LLM only for the remainder (tickets, small suppliers, foreign invoices). Foreign suppliers (Irish platforms, US SaaS) are outside Spain's B2B mandate and will keep arriving as PDFs.
- The recipient's obligation to report invoice status in the B2B system may create a new service opportunity, and a data source, for a gestoría-oriented collector. Inference only.

### Gaps
- The official AEAT QR technical specification PDF (current version, error-correction level, the non-Verifactu URL `ValidarQRNoVerifactu`) was not opened. Parameters come from SDK and vendor docs.
- Whether recipients (or their gestoría) will be able to download received invoices' structured data from the AEAT public solution, and through which API or authorisation, is not established in the sources retrieved.
- Whether Congress convalidates RDL 43/2026 (the 30-day deadline runs to about late December 2026) is pending.

---

## 9. Human-in-the-loop practice and realistic share of documents needing manual review

### Takeaway
Even mature accounts-payable automation in large companies achieves only about 33% (average) to 49% (best-in-class) fully touchless invoices (Ardent Partners 2025, via secondary sources). Vendors claim 85–92% only under strict conditions. For WhatsApp photos from autónomos, a realistic plan is human review of roughly 20–40% of documents at launch, falling over time as supplier templates and recurring patterns are learned. Every document should get automated checks, with review focused on exceptions.

### Cited Findings
- Ardent Partners 2025, cited by Parseur: average touchless rate 32.6%, best-in-class 49.2%. Exception rate 14% on average vs 9.0% for top performers. [Parseur AI invoice processing benchmarks 2026](https://parseur.com/blog/ai-invoice-processing-benchmarks)
- Corpay, citing the same Ardent 2025 report: 49.2% touchless for top performers, 9% exception rate vs a 22% average. This conflicts with Parseur's 14% average. [Corpay AP productivity benchmarks](https://www.corpay.com/en-AU/resources/blog/ap-team-productivity-benchmarks)
- Hypatos (vendor) gives 85–92% achievable touchless in complex environments and 50–65% typical on mixed paper and electronic invoices from diverse suppliers. It warns that counting "extraction automated" as touchless inflates the metric. [Hypatos](https://www.hypatos.ai/knowledge-base/what-is-touchless-rate-ap-automation)
- A vendor press release (MeeruAI; the search summary attributes it to Klarity) says traditional OCR/RPA achieves 40–60% pass-through and claims 92%+ for its own product (self-reported). [MeeruAI press page](https://meeruwebdev.eastus.cloudapp.azure.com/?p=86307)
- IOFM guidance (via StealthAgents): measure exception rate as exception invoices ÷ processed invoices, and track it by exception category. [StealthAgents](https://stealthagents.com/research/ai-invoice-exception-human-review-benchmarks-2026)
- Coupa routes flagged duplicates to reviewers and uses their feedback to tune models. [Coupa](https://www.coupa.com/blog/technology-innovation/finding-duplicate-invoices-flight-ai)

### Inferences
**Recommended HITL design for this service**
1. Automatic checks on every document:
   - Arithmetic consistency.
   - NIF check digit (both parties).
   - Client NIF present on simplificadas.
   - Date inside the open period.
   - Duplicate keys.
   - Known-entity rules (Irish platforms → reverse charge).
   - Legal-rate set.
   - QR decode and comparison where present.
2. Confidence-based routing: auto-accept only when all checks pass and the supplier is known; queue everything else.
3. Review UI showing the image crop next to each field.
4. Feedback loop: corrections update the per-client supplier memory.
5. The gestor signs off before filing (303/130/111/115/349). AI output is a draft, never a filing.

**Realistic review shares (inference, not measured)**
- Clean PDFs from known suppliers: under 10% need review.
- Phone photos of tickets: 30–50% initially.
- Mixed autónomo portfolio at launch: about 20–40%.
- The figure should be measured on the pilot. The Mindee guidance of at least about 1,000 documents gives a sound estimate.

**Reliability scorecard for the promises in the brief**

| Promise | Assessment | Why |
|---|---|---|
| Extract the header fields (emisor, NIF, número, fecha, total) | Reliable with checks | Errors are caught by checksums, arithmetic and the QR. |
| Per-rate base/cuota, retention, RE | Moderately reliable | Needs arithmetic validation and review on failure. |
| Issued vs received | Reliable | Compare both NIFs against the client's NIF. Risk is swapped NIFs. |
| Quarter | Reliable | Once the date is right; watch DD/MM, and the 2027 annual-IVA option. |
| Invalid NIF | Reliable | As a format/check-digit test. The "existence" test needs the AEAT WS with a certificate. |
| IVA miscalculated | Reliable as an arithmetic test | Risky as a "wrong rate" judgement: mixed rates, mid-2026 electricity change, reverse charge, exemptions. |
| Date outside quarter | Reliable | Deterministic once extracted. |
| Duplicates | Reliable for exact copies | Semantic duplicates need review. |
| Illegible photo | Reliable | When defined by extraction failure plus a quality score. |
| Missing invoices from numbering gaps | Risky as an assertion | Useful as a prompt. Multiple series and invoices issued outside the service's view produce false positives. |
| Missing recurring suppliers | Risky as an assertion | Useful as a checklist. Variable periodicity and supplier changes. |
| Ticket deductibility | Reliable | When reduced to "does the ticket carry the client's NIF and domicilio and a separate cuota". The tax conclusion stays with the gestor. |

### Gaps
- No Spain-specific or SME-specific (autónomo) data on touchless rates or review time per document was found. All AP benchmarks concern mid-to-large company accounts payable with mostly PDF/EDI invoices.
- The original Ardent Partners 2025 report was not opened. The average exception rate conflicts between 14% and 22% across secondary sources.
