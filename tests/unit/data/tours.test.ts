import { describe, it, expect } from "vitest";
import { formatPeso, getTourBySlug, getToursForDestination, tours } from "@/data/tours";
import { destinations } from "@/data/destinations";
import { photos } from "@/data/photos";

describe("src/data/tours.ts", () => {
  it("has unique slugs", () => {
    const slugs = tours.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(tours.map((t) => [t.slug, t] as const))("%s is internally consistent", (_slug, tour) => {
    expect(tour.itinerary).toHaveLength(tour.days);
    expect(tour.nights).toBe(tour.days - 1);
    expect(tour.priceFromPhp).toBeGreaterThan(5000);
    expect(tour.includes.length).toBeGreaterThan(2);
    expect(tour.excludes.length).toBeGreaterThan(0);
    expect(photos[tour.photo]).toBeDefined();
    for (const slug of tour.destinationSlugs) {
      expect(destinations.some((d) => d.slug === slug)).toBe(true);
    }
  });

  it("every destination is reachable by at least one tour", () => {
    for (const destination of destinations) {
      expect(getToursForDestination(destination.slug).length).toBeGreaterThan(0);
    }
  });

  it("no tour books the Oslob whale-shark feeding encounter", () => {
    for (const tour of tours) {
      const itineraryText = tour.itinerary.map((day) => `${day.title} ${day.body}`).join(" ");
      expect(itineraryText).not.toMatch(/Oslob/);
    }
  });

  it("formatPeso renders grouped pesos", () => {
    expect(formatPeso(42900)).toBe("₱42,900");
  });

  it("getTourBySlug returns undefined for unknown slugs", () => {
    expect(getTourBySlug("nope")).toBeUndefined();
  });
});
