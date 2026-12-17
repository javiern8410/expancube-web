import { describe, expect, it, vi } from "vitest";
import type { Lead } from "../domain/lead";
import { combineNotifiers } from "./combine-notifiers";
import { createEmailLeadNotifier } from "./email-lead-notifier";

const lead: Lead = {
  id: "abc",
  name: "Ana Pérez",
  email: "ana@example.com",
  company: "Talleres Ana",
  phone: "600111222",
  service: "custom-software",
  message: "Necesito un portal de clientes",
  source: null,
  consentAt: new Date(),
  createdAt: new Date(),
};

const config = {
  apiKey: "test-key",
  to: "owner@example.com",
  from: "Web <web@example.com>",
  adminUrl: "https://admin.example/leads",
};

describe("email lead notifier", () => {
  it("emails the owner without personal data", async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 200 }));
    await createEmailLeadNotifier(config, fetchMock).notify(lead);
    const [, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    const raw = String(init.body);
    const body = JSON.parse(raw);
    expect(body.to).toBe("owner@example.com");
    expect(body.subject).toContain("Software a medida");
    expect(body.text).toContain("https://admin.example/leads");
    for (const value of [
      lead.name,
      lead.email,
      lead.company,
      lead.phone,
      lead.message,
    ]) {
      expect(raw).not.toContain(value);
    }
  });

  it("fails when Resend answers with an error", async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 403 }));
    await expect(
      createEmailLeadNotifier(config, fetchMock).notify(lead),
    ).rejects.toThrow(/403/);
  });
});

describe("combineNotifiers", () => {
  it("runs the rest when one fails, and reports the failure", async () => {
    const ok = { notify: vi.fn(async () => {}) };
    const broken = {
      notify: async () => {
        throw new Error("down");
      },
    };
    await expect(combineNotifiers([broken, ok]).notify(lead)).rejects.toThrow();
    expect(ok.notify).toHaveBeenCalledOnce();
  });

  it("does nothing without notifiers", async () => {
    await expect(combineNotifiers([]).notify(lead)).resolves.toBeUndefined();
  });
});
