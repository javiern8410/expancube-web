import type { Lead } from "../domain/lead";

// Driven ports: implemented in infrastructure/, injected in index.ts.
export interface LeadRepository {
  save(lead: Lead): Promise<void>;
  countByEmailSince(email: string, since: Date): Promise<number>;
  /** All leads created since the date, from anyone. */
  countSince(since: Date): Promise<number>;
}

/** Tells Javier there is a new request (webhook, email...). Best effort. */
export interface LeadNotifier {
  notify(lead: Lead): Promise<void>;
}

export interface Clock {
  now(): Date;
}

export interface IdGenerator {
  next(): string;
}
