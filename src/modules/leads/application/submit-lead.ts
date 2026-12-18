import {
  createLead,
  type LeadInput,
  LeadsOverloadedError,
  TooManyLeadsError,
} from "../domain/lead";
import type { Clock, IdGenerator, LeadNotifier, LeadRepository } from "./ports";

export const MAX_LEADS_PER_EMAIL_PER_HOUR = 3;
/** Far above real traffic for a small business: only a flood reaches it. */
export const MAX_LEADS_PER_HOUR = 30;
const HOUR_MS = 60 * 60 * 1000;

export type SubmitLeadDeps = {
  repository: LeadRepository;
  notifier: LeadNotifier;
  clock: Clock;
  ids: IdGenerator;
  onNotifyError?: (error: unknown) => void;
};

export function makeSubmitLead(deps: SubmitLeadDeps) {
  return async function submitLead(input: LeadInput): Promise<{ id: string }> {
    const now = deps.clock.now();
    const lead = createLead(input, deps.ids.next(), now);

    const hourAgo = new Date(now.getTime() - HOUR_MS);
    const [recentFromEmail, recentFromAnyone] = await Promise.all([
      deps.repository.countByEmailSince(lead.email, hourAgo),
      deps.repository.countSince(hourAgo),
    ]);
    if (recentFromEmail >= MAX_LEADS_PER_EMAIL_PER_HOUR) {
      throw new TooManyLeadsError();
    }
    if (recentFromAnyone >= MAX_LEADS_PER_HOUR) {
      throw new LeadsOverloadedError();
    }

    await deps.repository.save(lead);

    // The request is already stored: a failed notification must not lose it.
    try {
      await deps.notifier.notify(lead);
    } catch (error) {
      deps.onNotifyError?.(error);
    }

    return { id: lead.id };
  };
}
