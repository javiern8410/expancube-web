import type { LeadRepository } from "../application/ports";
import type { Lead } from "../domain/lead";

// Test and local adapter. Same behaviour as the database one (see contract).
export function createInMemoryLeadRepository() {
  const leads: Lead[] = [];
  const repository: LeadRepository & { leads: Lead[] } = {
    leads,
    async save(lead) {
      leads.push(lead);
    },
    async countByEmailSince(email, since) {
      return leads.filter(
        (lead) => lead.email === email && lead.createdAt >= since,
      ).length;
    },
    async countSince(since) {
      return leads.filter((lead) => lead.createdAt >= since).length;
    },
  };
  return repository;
}
