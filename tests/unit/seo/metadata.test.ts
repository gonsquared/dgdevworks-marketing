import { describe, it, expect } from "vitest";
import { buildMetadata, tourMetaDescription } from "@/lib/seo";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";

const STATIC_PAGES = [
  { title: "Home", description: "Home page description", path: "" },
  { title: "Destinations", description: "Destinations description", path: "/destinations" },
  { title: "Tours", description: "Tours description", path: "/tours" },
  { title: "Travel guide", description: "Guide description", path: "/travel-guide" },
  { title: "About", description: "About description", path: "/about" },
  { title: "Plan my trip", description: "Contact description", path: "/contact" },
  { title: "Photo credits", description: "Credits description", path: "/credits" },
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
        description: tourMetaDescription(t),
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

  it("gives every route a fallback social image so no page shares without one", () => {
    for (const page of STATIC_PAGES) {
      const meta = buildMetadata(page);
      const ogImages = meta.openGraph?.images as { url: string; width: number; height: number }[];
      const twitterImages = (meta.twitter as { images?: { url: string }[] }).images;
      expect(ogImages[0]).toMatchObject({ url: "/opengraph-image", width: 1200, height: 630 });
      expect(twitterImages?.[0].url).toBe("/opengraph-image");
    }
  });

  it("uses a route's own social card when one is given", () => {
    const meta = buildMetadata({
      ...STATIC_PAGES[2],
      image: { path: "/tours/x/opengraph-image", alt: "Tour X" },
    });
    const ogImages = meta.openGraph?.images as { url: string; alt: string }[];
    expect(ogImages[0]).toMatchObject({ url: "/tours/x/opengraph-image", alt: "Tour X" });
  });
});

describe("tourMetaDescription", () => {
  it.each(tours.map((t) => [t.slug, t] as const))("%s fits a search snippet and states the price", (_slug, tour) => {
    const description = tourMetaDescription(tour);
    expect(description.length).toBeLessThanOrEqual(165);
    expect(description).toContain(`${tour.days}-day`);
    expect(description).toMatch(/₱/);
  });
});
