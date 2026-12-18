import { describe, expect, it, vi } from "vitest";
import {
  InvalidLeadError,
  type Lead,
  LeadsOverloadedError,
  TooManyLeadsError,
} from "../domain/lead";
import { createInMemoryLeadRepository } from "../infrastructure/in-memory-lead-repository";
import {
  MAX_LEADS_PER_HOUR,
  makeSubmitLead,
  type SubmitLeadDeps,
} from "./submit-lead";

const now = new Date("2026-12-12T10:00:00Z");
let seq = 0;

function setup(overrides: Partial<SubmitLeadDeps> = {}) {
  const repository = createInMemoryLeadRepository();
  const notified: Lead[] = [];
  const deps: SubmitLeadDeps = {
    repository,
    notifier: { notify: async (lead) => void notified.push(lead) },
    clock: { now: () => now },
    ids: { next: () => `lead-${++seq}` },
    ...overrides,
  };
  return { submit: makeSubmitLead(deps), repository, notified };
}

const valid = {
  name: "  Ana   García ",
  email: " Ana@Example.com ",
  company: "Talleres Ana",
  phone: "",
  service: "automation",
  message: "Pasamos los pedidos a mano del email al ERP.",
  consent: true,
};

describe("submitLead", () => {
  it("stores a normalised lead and notifies it", async () => {
    const { submit, repository, notified } = setup();
    await submit(valid);
    expect(repository.leads).toHaveLength(1);
    expect(repository.leads[0]).toMatchObject({
      name: "Ana García",
      email: "ana@example.com",
      company: "Talleres Ana",
      phone: null,
      service: "automation",
      consentAt: now,
    });
    expect(notified).toHaveLength(1);
  });

  it("reports every invalid field at once", async () => {
    const { submit } = setup();
    const error = await submit({
      ...valid,
      name: "",
      email: "nope",
      service: "x",
      message: "hola",
      consent: false,
    }).catch((e) => e);
    expect(error).toBeInstanceOf(InvalidLeadError);
    expect(Object.keys(error.fields).sort()).toEqual(
      ["consent", "email", "message", "name", "service"].sort(),
    );
  });

  it("limits repeated requests from the same email", async () => {
    const { submit } = setup();
    for (let i = 0; i < 3; i++) await submit(valid);
    await expect(submit(valid)).rejects.toBeInstanceOf(TooManyLeadsError);
  });

  it("keeps the lead when the notification fails", async () => {
    const onNotifyError = vi.fn();
    const { submit, repository } = setup({
      notifier: {
        notify: async () => {
          throw new Error("webhook down");
        },
      },
      onNotifyError,
    });
    await expect(submit(valid)).resolves.toHaveProperty("id");
    expect(repository.leads).toHaveLength(1);
    expect(onNotifyError).toHaveBeenCalledOnce();
  });
  it("stops accepting requests when the whole form is flooded", async () => {
    const { submit, repository } = setup();
    for (let i = 0; i < MAX_LEADS_PER_HOUR; i++) {
      await submit({ ...valid, email: `flood-${i}@example.com` });
    }
    await expect(submit(valid)).rejects.toBeInstanceOf(LeadsOverloadedError);
    expect(repository.leads).toHaveLength(MAX_LEADS_PER_HOUR);
  });
});
