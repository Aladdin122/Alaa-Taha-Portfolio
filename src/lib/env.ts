import { z } from "zod";

const FoundationEnvSchema = z.object({
  SITE_URL: z
    .string()
    .url()
    .transform((url) => url.replace(/\/+$/, ""))
    .default("http://localhost:3000"),
  AI_MODE: z.enum(["disabled", "mock", "live"]).default("disabled"),
  AI_PUBLIC_ENABLED: z
    .enum(["true", "false"])
    .default("false")
    .transform((value) => value === "true"),
});

export type FoundationEnv = z.infer<typeof FoundationEnvSchema>;

/**
 * Parses non-secret Phase 1 configuration with fail-closed defaults.
 * Static builds and page renders do not depend on live AI credentials.
 */
export function parseFoundationEnv(
  raw: Record<string, string | undefined> = process.env,
): FoundationEnv {
  return FoundationEnvSchema.parse({
    SITE_URL: raw.SITE_URL || undefined,
    AI_MODE: raw.AI_MODE || undefined,
    AI_PUBLIC_ENABLED: raw.AI_PUBLIC_ENABLED || undefined,
  });
}
