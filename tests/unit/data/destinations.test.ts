import { describe, it, expect } from "vitest";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { photos } from "@/data/photos";

describe("src/data/destinations.ts", () => {
  it("has ten destinations with unique slugs", () => {
    expect(destinations).toHaveLength(10);
    const slugs = destinations.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("covers all four island groups", () => {
    const groups = new Set(destinations.map((d) => d.islandGroup));
    expect([...groups].sort()).toEqual(["Luzon", "Mindanao", "Palawan", "Visayas"]);
  });

  it.each(destinations.map((d) => [d.slug, d] as const))("%s is a complete guide", (_slug, destination) => {
    expect(destination.intro.length).toBeGreaterThanOrEqual(2);
    expect(destination.highlights.length).toBeGreaterThanOrEqual(4);
    expect(destination.fees.length).toBeGreaterThan(0);
    for (const text of [destination.tagline, destination.bestTime, destination.gettingThere, destination.localTip]) {
      expect(text.trim().length).toBeGreaterThan(20);
    }
    expect(photos[destination.photo]).toBeDefined();
    if (destination.secondaryPhoto) expect(photos[destination.secondaryPhoto]).toBeDefined();
  });

  it("quotes fees in pesos or says they're included", () => {
    for (const destination of destinations) {
      for (const fee of destination.fees) {
        expect(fee.amount).toMatch(/₱|Included/);
      }
    }
  });

  it("getDestinationBySlug finds known slugs and returns undefined otherwise", () => {
    expect(getDestinationBySlug("el-nido")?.name).toBe("El Nido");
    expect(getDestinationBySlug("atlantis")).toBeUndefined();
  });
});
