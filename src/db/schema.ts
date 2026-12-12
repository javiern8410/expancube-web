import { index, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// Contact requests sent from the landing page (module: src/modules/leads).
export const leads = pgTable(
  "leads",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    company: text("company"),
    phone: text("phone"),
    service: text("service").notNull(),
    message: text("message").notNull(),
    source: text("source"),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
  },
  (table) => [
    index("leads_email_created_at_idx").on(table.email, table.createdAt),
  ],
);
