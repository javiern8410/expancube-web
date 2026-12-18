import { and, count, eq, gte } from "drizzle-orm";
import { db } from "@/db";
import { leads } from "@/db/schema";
import type { LeadRepository } from "../application/ports";

// Driven adapter: the only place this module touches the database.
export const drizzleLeadRepository: LeadRepository = {
  async save(lead) {
    await db().insert(leads).values(lead);
  },
  async countByEmailSince(email, since) {
    const [row] = await db()
      .select({ value: count() })
      .from(leads)
      .where(and(eq(leads.email, email), gte(leads.createdAt, since)));
    return row?.value ?? 0;
  },
  async countSince(since) {
    const [row] = await db()
      .select({ value: count() })
      .from(leads)
      .where(gte(leads.createdAt, since));
    return row?.value ?? 0;
  },
};
