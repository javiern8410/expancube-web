# Landing de Expancube: decisiones

_Equipo: analista-mercado (estructura), copywriter (textos), diseñador (UI), desarrollo (código), legal (textos legales). Fecha: 2026-12-12. Estado: propuesta pendiente de Javier._

## Objetivo

Una sola conversión principal: **pedir el diagnóstico gratuito de 30 minutos**. WhatsApp, correo y reserva son vías alternativas para quien no quiere rellenar un formulario.

## Estructura (orden de las preguntas del comprador)

| #   | Sección            | Pregunta que responde                 | Técnica                                                                                                                                                         |
| --- | ------------------ | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hero               | ¿Qué es y es para mí?                 | Titular de resultado, subtítulo con el mecanismo y el diferencial, CTA principal + WhatsApp, microgarantías bajo el botón, ejemplo visual de una automatización |
| 2   | Compromisos        | ¿Me puedo fiar?                       | Inversión del riesgo con promesas cumplibles desde el día 1 (en lugar de logos o cifras que no tenemos)                                                         |
| 3   | ¿Te suena?         | ¿Tengo este problema?                 | Agitación del dolor con situaciones reconocibles + CTA intermedio                                                                                               |
| 4   | Servicios          | ¿Qué hacéis?                          | Dos ofertas con beneficio, entregables y "para ti si...". Cada botón preselecciona el servicio en el formulario                                                 |
| 5   | Ejemplos           | ¿Qué se puede automatizar en mi caso? | Casos concretos por área, presentados como ejemplos, no como clientes                                                                                           |
| 6   | Cómo trabajamos    | ¿Qué pasa si contacto?                | Proceso en 4 pasos para quitar incertidumbre                                                                                                                    |
| 7   | Quién está detrás  | ¿Quién eres?                          | Fundador con nombre + equipo de agentes (honestidad de marca) y tabla comparativa                                                                               |
| 8   | Formas de trabajar | ¿Cuánto cuesta?                       | Escalera de valor: gratis → precio cerrado → cuota. Sin tarifas inventadas                                                                                      |
| 9   | Preguntas          | Objeciones                            | FAQ con datos estructurados para buscadores                                                                                                                     |
| 10  | Contacto           | ¿Cómo empiezo?                        | Formulario corto (2 campos opcionales), canales alternativos, promesa de respuesta, primera capa RGPD                                                           |

Además: barra fija en móvil con "Diagnóstico gratis" + WhatsApp, botón en la cabecera, enlace "Saltar al contenido", metadatos, Open Graph, sitemap y JSON-LD (ProfessionalService y FAQPage).

## Lo que no hemos puesto, a propósito

- Testimonios, logos de clientes, cifras de horas ahorradas o precios: no los tenemos y no se inventan (`PRODUCT.md`). Cuando haya los primeros casos reales, añadir una sección de casos entre Ejemplos y Proceso.
- Analítica: Vercel Web Analytics, sin cookies y dentro de la exención de la AEPD para medición de audiencia, así que no hay banner. Si se añade algo que no cumpla la exención (Google Analytics, píxeles, vídeos de YouTube, chats de terceros), poner banner de consentimiento.

## Variantes de titular para probar (copywriter)

1. **Quita a tu empresa el trabajo que no debería hacer nadie** (en uso)
2. Tu empresa, sin tareas repetitivas. Tu software, a tu medida.
3. Deja de copiar datos de un programa a otro

## Notas legales (agente legal: borrador, no es asesoramiento profesional)

- Aviso legal con los datos del art. 10 LSSI-CE: [Ley 34/2002 (BOE-A-2002-13758)](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758).
- Privacidad conforme a los arts. 13 y 6 del [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj) y la [LOPDGDD (BOE-A-2018-16673)](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673). Primera capa informativa junto al formulario, consentimiento con casilla no premarcada.
- Cookies: solo técnicas, exentas según el art. 22.2 LSSI-CE y la [Guía sobre el uso de las cookies de la AEPD](https://www.aepd.es/guias/guia-cookies.pdf). Las fuentes se sirven desde el propio dominio (next/font), sin conexión a Google Fonts.
- Fuentes consultadas a 2026-12-12 sin comprobación nueva en esta tarea; revisar vigencia antes de publicar.
- **Revisar con un profesional:** plazos de conservación, transferencias internacionales (Vercel y Neon son empresas de EE. UU. con datos en Fráncfort) y los datos del titular según la forma jurídica (autónomo o SL).
