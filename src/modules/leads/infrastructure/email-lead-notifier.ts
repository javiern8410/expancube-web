import type { LeadNotifier } from "../application/ports";
import { SERVICE_LABEL } from "./service-label";

const RESEND_URL = "https://api.resend.com/emails";

export type EmailNotifierConfig = {
  apiKey: string;
  to: string;
  from: string;
  /** Where Javier reads the full request. */
  adminUrl?: string;
};

/**
 * Emails Javier through Resend when a request arrives. Resend stores its data
 * in the US, so the email deliberately carries no personal data: only the
 * service requested and a link to the database hosted in the EU.
 */
export function createEmailLeadNotifier(
  config: EmailNotifierConfig,
  fetchImpl: typeof fetch = fetch,
): LeadNotifier {
  return {
    async notify(lead) {
      const service = SERVICE_LABEL[lead.service];
      const response = await fetchImpl(RESEND_URL, {
        method: "POST",
        headers: {
          authorization: `Bearer ${config.apiKey}`,
          "content-type": "application/json",
          // Same request, same email: a retry never sends it twice.
          "idempotency-key": `lead-${lead.id}`,
        },
        body: JSON.stringify({
          from: config.from,
          to: config.to,
          subject: `Nuevo contacto en la web: ${service}`,
          text: [
            "Ha llegado una nueva solicitud desde la web de Expancube.",
            `Servicio: ${service}`,
            `Referencia: ${lead.id}`,
            config.adminUrl ? `Ver los datos: ${config.adminUrl}` : null,
            "Recuerda: la web promete respuesta en menos de 24 horas laborables.",
          ]
            .filter(Boolean)
            .join("\n\n"),
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        throw new Error(`Resend answered ${response.status}`);
      }
    },
  };
}
