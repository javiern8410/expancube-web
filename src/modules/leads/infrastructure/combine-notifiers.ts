import type { LeadNotifier } from "../application/ports";

/** Runs every notifier; one failing does not stop the others. */
export function combineNotifiers(notifiers: LeadNotifier[]): LeadNotifier {
  return {
    async notify(lead) {
      const results = await Promise.allSettled(
        notifiers.map((notifier) => notifier.notify(lead)),
      );
      const errors = results.flatMap((r) =>
        r.status === "rejected" ? [r.reason] : [],
      );
      if (errors.length > 0) {
        throw new AggregateError(errors, "Some lead notifications failed");
      }
    },
  };
}
