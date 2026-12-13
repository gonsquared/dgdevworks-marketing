import { describe, it, expect } from "vitest";
import { buildMetadata } from "@/lib/seo";
import { destinations } from "@/data/destinations";
import { tours, formatPeso } from "@/data/tours";

const STATIC_PAGES = [
  { title: "Home", description: "Home page description", path: "" },
  { title: "Destinations", description: "Destinations description", path: "/destinations" },
  { title: "Tours", description: "Tours description", path: "/tours" },
  { title: "Travel guide", description: "Guide description", path: "/travel-guide" },
  { title: "About", description: "About description", path: "/about" },
  { title: "Plan my trip", description: "Contact description", path: "/contact" },
  { title: "Photo credits", description: "Credits description", path: "/credits" },
  { title: "Privacy policy", description: "Privacy description", path: "/privacy" },
];

describe("src/lib/seo.ts buildMetadata", () => {
  it("produces an absolute canonical URL for every route", () => {
    for (const page of STATIC_PAGES) {
      const meta = buildMetadata(page);
      expect(meta.alternates?.canonical).toMatch(/^https?:\/\//);
      expect(meta.alternates?.canonical).toContain(page.path);
    }
  });

  it("appends the brand once via an absolute title", () => {
    const title = buildMetadata(STATIC_PAGES[0]).title as { absolute: string };
    expect(title.absolute).toBe("Home | Lakbay Kaagapay");
  });

  it("every static and dynamic route has a unique title and description", () => {
    const all = [
      ...STATIC_PAGES,
      ...destinations.map((d) => ({
        title: `${d.name} travel guide`,
        description: `${d.tagline} When to go, how to get there, fees and what not to miss in ${d.name}.`,
        path: `/destinations/${d.slug}`,
      })),
      ...tours.map((t) => ({
        title: `${t.title}: ${t.days}-day tour`,
        description: `${t.summary} From ${formatPeso(t.priceFromPhp)} per person.`,
        path: `/tours/${t.slug}`,
      })),
    ];
    const titles = all.map((p) => (buildMetadata(p).title as { absolute: string }).absolute);
    const descriptions = all.map((p) => buildMetadata(p).description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("includes Open Graph (en_PH) and Twitter card metadata", () => {
    const meta = buildMetadata(STATIC_PAGES[2]);
    expect(meta.openGraph?.url).toContain("/tours");
    expect((meta.openGraph as Record<string, unknown>).locale).toBe("en_PH");
    expect((meta.twitter as Record<string, unknown> | undefined)?.card).toBe("summary_large_image");
  });
});
