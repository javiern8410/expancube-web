/**
 * Datos de la empresa que aparecen en la web y en los textos legales.
 * Todo lo marcado con PENDIENTE hay que rellenarlo antes de publicar
 * (ver "Antes de publicar" en el README).
 */
export const site = {
  name: "Expancube",
  tagline: "Automatización y software a medida para pymes",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  founder: "Javier",
  since: 2026,

  contact: {
    email: "hola@expancube.es", // PENDIENTE: crear el buzón al registrar el dominio
    // WhatsApp y teléfono en formato internacional, sin "+" ni espacios.
    whatsapp: "34600000000", // PENDIENTE: número real
    phoneDisplay: "+34 600 000 000", // PENDIENTE: número real
    // Enlace de reserva (Cal.com, Calendly, Google Calendar...). Vacío: el botón
    // lleva al formulario con "Llamada" ya elegida.
    bookingUrl: "",
    linkedin: "", // PENDIENTE: https://www.linkedin.com/in/...
    responseTime: "menos de 24 horas laborables",
    hours: "De lunes a viernes, de 9:00 a 18:00 (hora peninsular)",
  },

  legal: {
    // Datos que exige el artículo 10 de la LSSI-CE.
    holder: "PENDIENTE: nombre y apellidos o razón social",
    taxId: "PENDIENTE: NIF",
    address: "PENDIENTE: domicilio fiscal completo",
    // Solo si es una sociedad: "Inscrita en el Registro Mercantil de ..., tomo, folio, hoja".
    registry: "",
    lastUpdated: "12 de diciembre de 2026",
  },
} as const;

export const whatsappUrl = (
  text = "Hola, Javier. Quiero contarte qué nos quita tiempo en la empresa.",
) => `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
