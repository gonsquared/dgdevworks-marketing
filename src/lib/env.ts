/**
 * Typed, defensive accessors for NEXT_PUBLIC_* environment variables.
 *
 * This project is a fully static export with no backend, so every env var
 * consumed here is intentionally public (baked into the client bundle at
 * build time). Nothing in this file should ever hold a real secret.
 *
 * The one required var defaults to the production domain so `next build`
 * never fails and a missing value can't leak a wrong canonical URL (see
 * .env.example).
 */

const DEFAULT_SITE_URL = "https://marketing.dgdevworks.com";

function readVar(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

/** Production domain used for canonical URLs, sitemap, robots, OG metadata. No trailing slash. */
export function getSiteUrl(): string {
  return readVar(process.env.NEXT_PUBLIC_SITE_URL, DEFAULT_SITE_URL).replace(/\/+$/, "");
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
