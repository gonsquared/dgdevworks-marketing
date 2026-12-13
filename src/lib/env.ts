/**
 * Typed, defensive accessors for NEXT_PUBLIC_* environment variables.
 *
 * This project is a fully static export with no backend, so every env var
 * consumed here is intentionally public (baked into the client bundle at
 * build time). Nothing in this file should ever hold a real secret.
 *
 * The one required var ships with a safe placeholder default so `next build`
 * never fails before a real value has been supplied (see
 * docs/api-contract.md and .env.example).
 */

const PLACEHOLDER_SITE_URL = "https://www.lakbaykaagapay.ph";

function readVar(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

/** Production domain used for canonical URLs, sitemap, robots, OG metadata. No trailing slash. */
export function getSiteUrl(): string {
  return readVar(process.env.NEXT_PUBLIC_SITE_URL, PLACEHOLDER_SITE_URL).replace(/\/+$/, "");
}

/** Optional Google Search Console verification token. Empty string when unset. */
export function getGoogleVerification(): string {
  return process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION?.trim() ?? "";
}

/** Optional Google Analytics Measurement ID. Empty string when unset (analytics disabled). */
export function getGaId(): string {
  return process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
}

export const env = {
  siteUrl: getSiteUrl,
  googleVerification: getGoogleVerification,
  gaId: getGaId,
};
