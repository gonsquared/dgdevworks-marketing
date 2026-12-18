import { describe, it, expect } from "vitest";
import { PRIVACY_LAST_UPDATED, formatPrivacyDate, getPrivacySections } from "@/data/privacy";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { business } from "@/data/business";
import { licenseUrls, photos } from "@/data/photos";
import { PORTFOLIO_CONTACT_URL } from "@/data/portfolioDisclosure";

/**
 * Every site the pages link out to, and the name the policy's "Who we share
 * it with" section uses for it. Adding an outbound link to a new host fails
 * the tests below until it is listed here AND named in the policy.
 */
const POLICY_NAMED_HOSTS: Record<string, string> = {
  "commons.wikimedia.org": "Wikimedia Commons",
  "creativecommons.org": "Creative Commons",
  "www.dgdevworks.com": "the portfolio author's own website",
};

/**
 * Hosts that appear in src/ but are never links a visitor follows, with why
 * the policy doesn't list them as "sites we link to".
 */
const NON_LINK_HOSTS: Record<string, "vocabulary" | "own-site" | "analytics"> = {
  // JSON-LD "@context"/"@type" identifiers; never fetched.
  "schema.org": "vocabulary",
  // This site's own production domain (canonical URLs, sitemap).
  "marketing.dgdevworks.com": "own-site",
  // Google Analytics loader; disclosed in the policy whenever analytics is on.
  "www.googletagmanager.com": "analytics",
};

function allText(analyticsEnabled: boolean) {
  return getPrivacySections({ analyticsEnabled })
    .flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.items ?? []), ...(s.after ?? [])])
    .join("\n");
}

describe("src/data/privacy.ts", () => {
  it("covers each GDPR Art. 13 / CalOPPA disclosure as its own section", () => {
    const ids = getPrivacySections({ analyticsEnabled: false }).map((s) => s.id);
    for (const id of [
      "who-we-are",
      "what-we-collect",
      "how-we-use-it",
      "who-we-share-it-with",
      "international-transfers",
      "retention",
      "your-rights",
      "do-not-track",
      "changes",
    ]) {
      expect(ids).toContain(id);
    }
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("matches what the site does: demo form sends nothing, hosted on Vercel, browser-only preferences", () => {
    const text = allText(false);
    expect(text).toContain(business.contactEmail);
    expect(text).toMatch(/isn't sent to us or anyone else/);
    expect(text).toContain("Vercel");
    expect(text).toMatch(/localStorage/);
    expect(text).toContain("National Privacy Commission");
  });

  it("is honest that the site's email address is a sample with no inbox behind it", () => {
    for (const enabled of [false, true]) {
      const text = allText(enabled);
      expect(text).toMatch(/sample with no inbox/);
      expect(text).toContain("portfolio author's own website");
      expect(text).not.toMatch(/email provider|within 30 days/i);
    }
  });

  it("only claims no third party is contacted on page load when analytics is off", () => {
    const claim = "loading a page doesn't contact any other company";
    const sentencesWithClaim = (enabled: boolean) =>
      allText(enabled)
        .split(/(?<=\.)\s+|\n/)
        .filter((sentence) => sentence.includes(claim));

    // Analytics off: the unqualified claim is made.
    expect(sentencesWithClaim(false)).not.toHaveLength(0);
    for (const sentence of sentencesWithClaim(false)) expect(sentence).not.toMatch(/Google Analytics/);

    // Analytics on: every sentence making the claim must carve out Google Analytics.
    expect(sentencesWithClaim(true)).not.toHaveLength(0);
    for (const sentence of sentencesWithClaim(true)) expect(sentence).toMatch(/^Apart from Google Analytics,/);
  });

  it("never mentions integrations the travel site doesn't have", () => {
    for (const enabled of [false, true]) {
      expect(allText(enabled)).not.toMatch(/Discord|Cal\.com|Daryll|DG DevWorks/);
    }
  });

  it("only discloses Google Analytics when analytics is enabled for the build", () => {
    expect(allText(false)).not.toMatch(/Google Analytics/);
    expect(allText(false)).toMatch(/sets no cookies/);
    expect(allText(true)).toMatch(/Google Analytics/);
  });

  it("has a valid last-updated date and formats it for display", () => {
    expect(PRIVACY_LAST_UPDATED).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(formatPrivacyDate("2026-12-14")).toMatch(/December 14, 2026|14 December 2026/);
  });

  it("names every site the pages link to (photo credits, licenses, the contact CTA)", () => {
    const hosts = new Set(
      [
        ...Object.values(photos).map((photo) => photo.credit.sourceUrl),
        ...Object.values(licenseUrls),
        PORTFOLIO_CONTACT_URL,
      ].map(
        (url) => new URL(url).hostname
      )
    );
    const text = allText(false);
    for (const host of hosts) {
      expect(POLICY_NAMED_HOSTS, `outbound host ${host} is not covered by the privacy policy`).toHaveProperty([host]);
      expect(text).toContain(POLICY_NAMED_HOSTS[host]);
    }
  });

  it("every external URL anywhere in src/ is either named in the policy or a known non-link", () => {
    // Catches URLs in constants and data files, not just literal hrefs: an
    // outbound link added anywhere fails here until the policy covers it.
    const srcDir = path.resolve(__dirname, "../../../src");
    const files = readdirSync(srcDir, { recursive: true, encoding: "utf8" }).filter((f) => /\.(ts|tsx)$/.test(f));
    const found = new Map<string, string>();
    for (const file of files) {
      const source = readFileSync(path.join(srcDir, file), "utf8");
      for (const [url] of source.matchAll(/https?:\/\/[a-zA-Z0-9.-]+/g)) found.set(new URL(url).hostname, file);
    }
    expect(found.size, "the scan found no URLs at all; check the regex").toBeGreaterThan(0);
    const analyticsText = allText(true);
    for (const [host, file] of found) {
      if (host in POLICY_NAMED_HOSTS) continue;
      const reason = NON_LINK_HOSTS[host];
      expect(reason, `${file} references ${host}: name it in the privacy policy or add it to NON_LINK_HOSTS`).toBeDefined();
      if (reason === "analytics") expect(analyticsText).toContain("Google Analytics");
    }
  });
});
