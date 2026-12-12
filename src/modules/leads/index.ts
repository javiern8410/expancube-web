import "server-only";
import { env } from "@/lib/env";
import { makeSubmitLead } from "./application/submit-lead";
import { drizzleLeadRepository } from "./infrastructure/drizzle-lead-repository";
import {
  createWebhookLeadNotifier,
  noopLeadNotifier,
} from "./infrastructure/webhook-lead-notifier";

// Composition root: the module's public API. Import from "@/modules/leads" only.
// To change database engine, swap drizzleLeadRepository for another adapter
// that passes application/lead-repository.contract.ts.
export function submitLead(
  ...args: Parameters<ReturnType<typeof makeSubmitLead>>
) {
  const webhook = env().LEAD_WEBHOOK_URL;
  return makeSubmitLead({
    repository: drizzleLeadRepository,
    notifier: webhook ? createWebhookLeadNotifier(webhook) : noopLeadNotifier,
    clock: { now: () => new Date() },
    ids: { next: () => crypto.randomUUID() },
    onNotifyError: (error) =>
      console.error("[leads] notification failed", error),
  })(...args);
}

export {
  InvalidLeadError,
  type LeadField,
  type LeadInput,
  SERVICES,
  type Service,
  TooManyLeadsError,
} from "./domain/lead";
