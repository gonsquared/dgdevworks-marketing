import { describe, it, expect } from "vitest";
import { PRIVACY_LAST_UPDATED, formatPrivacyDate, getPrivacySections } from "@/data/privacy";
import { business } from "@/data/business";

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
      // Portfolio project: no social accounts, and the footer links to none.
      expect(allText(enabled)).not.toMatch(/Facebook|Instagram/);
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
});
