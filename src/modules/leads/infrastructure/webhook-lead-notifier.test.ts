import { describe, expect, it, vi } from "vitest";
import type { Lead } from "../domain/lead";
import {
  createWebhookLeadNotifier,
  formatLeadText,
} from "./webhook-lead-notifier";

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

  it("neutralises chat markup typed by the visitor", async () => {
    const text = formatLeadText({
      ...lead,
      name: "<!channel> <https://evil.example|Pagar aquí>",
      message: "Hola\nTeléfono: 600000000\n[clic](https://evil.example)",
    });
    expect(text).not.toContain("<!channel>");
    expect(text).not.toContain("<https://");
    expect(text).not.toContain("\nTeléfono: 600000000");
    expect(text).not.toContain("[clic](");
  });

  it("disables Discord mentions", async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 200 }));
    await createWebhookLeadNotifier(
      "https://hooks.example/x",
      fetchMock,
    ).notify(lead);
    const [, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    expect(JSON.parse(String(init.body)).allowed_mentions).toEqual({
      parse: [],
    });
  });
});
