import type { LeadNotifier } from "../application/ports";
import type { Lead } from "../domain/lead";

const SERVICE_LABEL: Record<Lead["service"], string> = {
  automation: "Automatización",
  "custom-software": "Software a medida",
  call: "Llamada",
  other: "Otro",
};

export function formatLeadText(lead: Lead): string {
  return [
    `Nueva solicitud de ${lead.name} (${lead.email})`,
    lead.company ? `Empresa: ${lead.company}` : null,
    lead.phone ? `Teléfono: ${lead.phone}` : null,
    `Servicio: ${SERVICE_LABEL[lead.service]}`,
    `Mensaje: ${lead.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * POSTs `{ text, lead }` to any webhook (Slack and Discord read `text`/`content`;
 * Make or n8n can use the full `lead`).
 */
export function createWebhookLeadNotifier(
  url: string,
  fetchImpl: typeof fetch = fetch,
): LeadNotifier {
  return {
    async notify(lead) {
      const text = formatLeadText(lead);
      const response = await fetchImpl(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text, content: text, lead }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        throw new Error(`Lead webhook answered ${response.status}`);
      }
    },
  };
}

export const noopLeadNotifier: LeadNotifier = { notify: async () => {} };
