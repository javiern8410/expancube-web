import { z } from "zod";

const optional = <T extends z.ZodType>(schema: T) =>
  z
    .union([schema, z.literal("")])
    .optional()
    .transform((value) => value || undefined);

export const envSchema = z.object({
  DATABASE_URL: z.url(),
  LEAD_WEBHOOK_URL: optional(z.url()),
  RESEND_API_KEY: optional(z.string()),
  LEAD_NOTIFY_EMAIL: optional(z.email()),
  LEAD_NOTIFY_FROM: z
    .string()
    .optional()
    .transform((value) => value || "Expancube <onboarding@resend.dev>"),
  LEAD_ADMIN_URL: optional(z.url()),
});

export type Env = z.infer<typeof envSchema>;

export function parseEnv(source: Record<string, string | undefined>): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    throw new Error(
      `Invalid environment variables:\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

let cached: Env | undefined;

/** Validated server env. Read lazily so `next build` works without secrets. */
export function env(): Env {
  cached ??= parseEnv(process.env);
  return cached;
}
