import { describe, expect, it } from "vitest";
import type { Lead } from "../domain/lead";
import type { LeadRepository } from "./ports";

/**
 * Behaviour every LeadRepository adapter must honour.
 * A new database engine is accepted when its adapter passes this contract.
 */
export function leadRepositoryContract(
  name: string,
  create: () => LeadRepository | Promise<LeadRepository>,
) {
  describe(`LeadRepository contract: ${name}`, () => {
    const unique = () =>
      `contract-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const lead = (email: string, createdAt: Date): Lead => ({
      id: unique(),
      name: "Ana",
      email,
      company: null,
      phone: null,
      service: "automation",
      message: "Quiero automatizar las facturas",
      source: null,
      consentAt: createdAt,
      createdAt,
    });

    it("counts nothing for an unknown email", async () => {
      const repository = await create();
      expect(
        await repository.countByEmailSince(
          `${unique()}@example.com`,
          new Date(0),
        ),
      ).toBe(0);
    });

    it("counts only the leads created since the given date", async () => {
      const repository = await create();
      const email = `${unique()}@example.com`;
      await repository.save(lead(email, new Date("2026-01-01T10:00:00Z")));
      await repository.save(lead(email, new Date("2026-01-01T12:00:00Z")));
      expect(
        await repository.countByEmailSince(
          email,
          new Date("2026-01-01T11:00:00Z"),
        ),
      ).toBe(1);
      expect(await repository.countByEmailSince(email, new Date(0))).toBe(2);
    });

    it("counts the leads of every email since the given date", async () => {
      const repository = await create();
      // A random instant far in the future, so other data never interferes.
      const start = Date.UTC(3000, 0, 1) + Math.floor(Math.random() * 1e12);
      await repository.save(lead(`${unique()}@example.com`, new Date(start)));
      await repository.save(
        lead(`${unique()}@example.com`, new Date(start + 1000)),
      );
      expect(await repository.countSince(new Date(start))).toBe(2);
      expect(await repository.countSince(new Date(start + 1))).toBe(1);
    });
  });
}
