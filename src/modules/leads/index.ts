import "server-only";
import { env } from "@/lib/env";
import { makeSubmitLead } from "./application/submit-lead";
import { combineNotifiers } from "./infrastructure/combine-notifiers";
import { drizzleLeadRepository } from "./infrastructure/drizzle-lead-repository";
import { createEmailLeadNotifier } from "./infrastructure/email-lead-notifier";
import { createWebhookLeadNotifier } from "./infrastructure/webhook-lead-notifier";

function leadNotifier() {
  const {
    LEAD_WEBHOOK_URL: webhook,
    RESEND_API_KEY: apiKey,
    LEAD_NOTIFY_EMAIL: to,
    LEAD_NOTIFY_FROM: from,
    LEAD_ADMIN_URL: adminUrl,
  } = env();
  // Half-configured email must be visible in the logs, not silently off.
  if (Boolean(apiKey) !== Boolean(to)) {
    console.warn(
      "[leads] email off: set both RESEND_API_KEY (or EXPAND_CUBE_RESEND) and LEAD_NOTIFY_EMAIL",
    );
  }
  return combineNotifiers([
    ...(webhook ? [createWebhookLeadNotifier(webhook)] : []),
    ...(apiKey && to
      ? [createEmailLeadNotifier({ apiKey, to, from, adminUrl })]
      : []),
  ]);
}

// Composition root: the module's public API. Import from "@/modules/leads" only.
// To change database engine, swap drizzleLeadRepository for another adapter
// that passes application/lead-repository.contract.ts.
export function submitLead(
  ...args: Parameters<ReturnType<typeof makeSubmitLead>>
) {
  return makeSubmitLead({
    repository: drizzleLeadRepository,
    notifier: leadNotifier(),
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
  LeadsOverloadedError,
  SERVICES,
  type Service,
  TooManyLeadsError,
} from "./domain/lead";
