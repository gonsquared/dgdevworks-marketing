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

  it("has no hard-coded outbound links in components or pages that the policy doesn't cover", () => {
    const srcDir = path.resolve(__dirname, "../../../src");
    const files = readdirSync(srcDir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".tsx"));
    for (const file of files) {
      const source = readFileSync(path.join(srcDir, file), "utf8");
      for (const [, url] of source.matchAll(/href=\{?["'`](https?:\/\/[^"'`]+)/g)) {
        expect(POLICY_NAMED_HOSTS, `${file} links to ${url}, which the privacy policy doesn't name`).toHaveProperty([
          new URL(url).hostname,
        ]);
      }
    }
  });
});
