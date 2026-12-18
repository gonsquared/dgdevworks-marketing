import { describe, it, expect } from "vitest";
import {
  breadcrumbJsonLd,
  destinationJsonLd,
  faqPageJsonLd,
  tourJsonLd,
  travelAgencyJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import { business } from "@/data/business";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";
import { travelFaq } from "@/data/faq";

describe("JSON-LD builders", () => {
  it("travelAgencyJsonLd describes the business as a TravelAgency in the Philippines", () => {
    const data = travelAgencyJsonLd();
    expect(data["@type"]).toBe("TravelAgency");
    expect(data.name).toBe(business.brandName);
    expect(data.email).toBe(business.contactEmail);
    expect(data.currenciesAccepted).toBe("PHP");
    expect(data.areaServed.name).toBe("Philippines");
  });

  it.each(tours.map((t) => [t.slug, t] as const))("tourJsonLd(%s) is a priced TouristTrip with a day-by-day itinerary", (_slug, tour) => {
    const data = tourJsonLd(tour);
    expect(data["@type"]).toBe("TouristTrip");
    expect(data.offers.priceCurrency).toBe("PHP");
    expect(data.offers.price).toBe(tour.priceFromPhp);
    expect(data.itinerary.itemListElement).toHaveLength(tour.itinerary.length);
    expect(data.itinerary.itemListElement[0].name).toMatch(/^Day 1: /);
    expect(data.url).toMatch(new RegExp(`/tours/${tour.slug}$`));
  });

  it.each(destinations.map((d) => [d.slug, d] as const))("destinationJsonLd(%s) lists its attractions", (_slug, destination) => {
    const data = destinationJsonLd(destination);
    expect(data["@type"]).toBe("TouristDestination");
    expect(data.includesAttraction).toHaveLength(destination.highlights.length);
    expect(data.containedInPlace.name).toBe("Philippines");
  });

  it("faqPageJsonLd mirrors the visible FAQ exactly", () => {
    const data = faqPageJsonLd(travelFaq);
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity.map((q) => q.name)).toEqual(travelFaq.map((f) => f.question));
    expect(data.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(travelFaq.map((f) => f.answer));
  });

  it("travelAgencyJsonLd claims no social profiles", () => {
    expect(travelAgencyJsonLd()).not.toHaveProperty("sameAs");
  });

  it("websiteJsonLd names the site and points at the business as publisher", () => {
    const data = websiteJsonLd();
    expect(data["@type"]).toBe("WebSite");
    expect(data.name).toBe(business.brandName);
    expect(data.publisher["@id"]).toBe(travelAgencyJsonLd()["@id"]);
  });

  it("breadcrumbJsonLd prepends Home and numbers crumbs with absolute URLs", () => {
    const data = breadcrumbJsonLd([
      { name: "Tours", path: "/tours" },
      { name: "Palawan", path: "/tours/palawan-island-trail" },
    ]);
    expect(data["@type"]).toBe("BreadcrumbList");
    expect(data.itemListElement.map((c) => c.position)).toEqual([1, 2, 3]);
    expect(data.itemListElement[0].name).toBe("Home");
    expect(data.itemListElement[2].item).toMatch(/^https?:\/\/.+\/tours\/palawan-island-trail$/);
  });
});
