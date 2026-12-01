import { z } from "zod";

const DEFAULT_SITE_URL = "http://localhost:3000";

function emptyToUndefined(value: unknown) {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}

const optionalText = z.preprocess(emptyToUndefined, z.string().optional()).catch(undefined);

const optionalHttpsUrl = z
  .preprocess(
    emptyToUndefined,
    z.url({ protocol: /^https$/, hostname: z.regexes.domain }).optional(),
  )
  .catch(undefined);

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z
    .preprocess(emptyToUndefined, z.url({ protocol: /^https?$/ }).default(DEFAULT_SITE_URL))
    .catch(DEFAULT_SITE_URL),
  NEXT_PUBLIC_SITE_INDEXABLE: z
    .preprocess(emptyToUndefined, z.string().optional())
    .transform((value) => value?.toLowerCase() === "true")
    .catch(false),
  CONTACT_EMAIL: z.preprocess(emptyToUndefined, z.email().optional()).catch(undefined),
  COMPANY_NAME: optionalText,
  COMPANY_ADDRESS: optionalText,
  COMPANY_NIP: optionalText,
  SOCIAL_INSTAGRAM_URL: optionalHttpsUrl,
  SOCIAL_TIKTOK_URL: optionalHttpsUrl,
  SOCIAL_FACEBOOK_URL: optionalHttpsUrl,
});

export type Env = z.infer<typeof envSchema>;
export type EnvSource = Partial<Record<keyof Env, string | undefined>>;

export function parseEnv(source: EnvSource): Env {
  return envSchema.parse(source);
}

export const env = parseEnv({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SITE_INDEXABLE: process.env.NEXT_PUBLIC_SITE_INDEXABLE,
  CONTACT_EMAIL: process.env.CONTACT_EMAIL,
  COMPANY_NAME: process.env.COMPANY_NAME,
  COMPANY_ADDRESS: process.env.COMPANY_ADDRESS,
  COMPANY_NIP: process.env.COMPANY_NIP,
  SOCIAL_INSTAGRAM_URL: process.env.SOCIAL_INSTAGRAM_URL,
  SOCIAL_TIKTOK_URL: process.env.SOCIAL_TIKTOK_URL,
  SOCIAL_FACEBOOK_URL: process.env.SOCIAL_FACEBOOK_URL,
});
