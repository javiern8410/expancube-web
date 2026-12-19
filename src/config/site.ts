// Vercel exposes the production domain at build time; an explicit URL wins.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/**
 * Datos de la empresa que aparecen en la web y en los textos legales.
 * Todo lo marcado con PENDIENTE hay que rellenarlo antes de publicar
 * (ver "Antes de publicar" en el README).
 */
export const site = {
  name: "Expancube",
  tagline: "Automatización y software a medida para pymes",
  url: siteUrl,
  founder: "Javier",
  // Ciudad desde la que se trabaja (en remoto para toda España).
  city: "Valencia",
  country: "España",
  since: 2026,

  contact: {
    email: "hola@expancube.es", // PENDIENTE: crear el buzón al registrar el dominio
    // WhatsApp en formato internacional, sin "+" ni espacios (34 y el número).
    // Vacío: no se muestra ningún botón de WhatsApp.
    whatsapp: "34629137442" as string,
    // Enlace de reserva (Cal.com, Calendly, Google Calendar...). Vacío: el botón
    // lleva al formulario con "Llamada" ya elegida.
    bookingUrl: "",
    linkedin: "", // PENDIENTE: https://www.linkedin.com/in/...
    responseTime: "menos de 24 horas laborables",
    hours: "De lunes a viernes, de 9:00 a 18:00 (hora peninsular)",
  },

  legal: {
    // Datos que exige el artículo 10 de la LSSI-CE.
    holder: "Javier Nieve Izaguirre",
    // Vacíos: no se muestran. PENDIENTE: rellenarlos al darse de alta.
    taxId: "" as string,
    address: "" as string,
    // Solo si es una sociedad: "Inscrita en el Registro Mercantil de ..., tomo, folio, hoja".
    registry: "",
    lastUpdated: "19 de diciembre de 2026",
  },
} as const;

export const whatsappUrl = (
  text = "Hola, Javier. Quiero contarte qué nos quita tiempo en la empresa.",
) => `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
