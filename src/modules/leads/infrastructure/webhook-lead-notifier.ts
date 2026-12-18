import type { LeadNotifier } from "../application/ports";
import type { Lead } from "../domain/lead";
import { SERVICE_LABEL } from "./service-label";

/**
 * Visitor text is shown as markup by Slack and Discord: neutralise links,
 * Slack mentions (<!channel>) and line breaks that could forge extra "field"
 * lines. Discord mentions are disabled with `allowed_mentions` in the payload.
 */
export function escapeChatText(value: string, keepNewlines = false): string {
  const escaped = value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/[[\]()*_~`|]/g, "\\$&");
  return keepNewlines
    ? escaped.replace(/\r?\n/g, "\n> ")
    : escaped.replace(/\s+/g, " ");
}

export function formatLeadText(lead: Lead): string {
  const t = escapeChatText;
  return [
    `Nueva solicitud de ${t(lead.name)} (${t(lead.email)})`,
    lead.company ? `Empresa: ${t(lead.company)}` : null,
    lead.phone ? `Teléfono: ${t(lead.phone)}` : null,
    `Servicio: ${SERVICE_LABEL[lead.service]}`,
    `Mensaje:\n> ${t(lead.message, true)}`,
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
        body: JSON.stringify({
          text,
          content: text,
          allowed_mentions: { parse: [] },
          lead,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        throw new Error(`Lead webhook answered ${response.status}`);
      }
    },
  };
}
