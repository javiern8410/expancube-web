import { z } from "zod";

export const envSchema = z.object({
  DATABASE_URL: z.url(),
  LEAD_WEBHOOK_URL: z
    .union([z.url(), z.literal("")])
    .optional()
    .transform((value) => value || undefined),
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
