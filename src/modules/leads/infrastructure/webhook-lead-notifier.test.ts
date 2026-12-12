import { describe, expect, it, vi } from "vitest";
import type { Lead } from "../domain/lead";
import { createWebhookLeadNotifier } from "./webhook-lead-notifier";

const lead: Lead = {
  id: "1",
  name: "Ana",
  email: "ana@example.com",
  company: "Talleres Ana",
  phone: null,
  service: "custom-software",
  message: "Necesito un portal de clientes",
  source: null,
  consentAt: new Date(),
  createdAt: new Date(),
};

describe("webhook lead notifier", () => {
  it("posts a readable text and the lead", async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 200 }));
    await createWebhookLeadNotifier(
      "https://hooks.example/x",
      fetchMock,
    ).notify(lead);
    const [, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    const body = JSON.parse(String(init.body));
    expect(body.text).toContain("Software a medida");
    expect(body.lead.email).toBe("ana@example.com");
  });

  it("fails when the webhook answers with an error", async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 500 }));
    await expect(
      createWebhookLeadNotifier("https://hooks.example/x", fetchMock).notify(
        lead,
      ),
    ).rejects.toThrow(/500/);
  });
});
