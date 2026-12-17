import { describe, expect, it } from "vitest";
import { parseEnv } from "./env";

const valid = { DATABASE_URL: "postgres://app:app@localhost:5432/app" };

describe("parseEnv", () => {
  it("accepts a minimal environment", () => {
    expect(parseEnv(valid)).toEqual({
      ...valid,
      LEAD_NOTIFY_FROM: "Expancube <onboarding@resend.dev>",
    });
  });

  it("treats an empty webhook url as not configured", () => {
    expect(parseEnv({ ...valid, LEAD_WEBHOOK_URL: "" }).LEAD_WEBHOOK_URL).toBe(
      undefined,
    );
  });

  it("rejects an invalid webhook url", () => {
    expect(() => parseEnv({ ...valid, LEAD_WEBHOOK_URL: "nope" })).toThrow(
      /LEAD_WEBHOOK_URL/,
    );
  });

  it("rejects a missing database url", () => {
    expect(() => parseEnv({})).toThrow(/DATABASE_URL/);
  });
});
