import type { BusinessInfo } from "./types";

/**
 * Brand, positioning, and contact facts — single source of truth consumed by
 * Nav, Footer, Home, About, Contact, and the sitewide TravelAgency JSON-LD
 * (see src/lib/seo.ts).
 */
export const business: BusinessInfo = {
  brandName: "Lakbay Kaagapay",
  tagline: "Travel the Philippines with someone beside you.",
  positioningCopy:
    "Lakbay Kaagapay plans small-group and private tours across the Philippines: Palawan's lagoons, Siargao's surf, Bohol's hills, the Cordillera's rice terraces and the far north of Batanes. Every itinerary is built around local guides, honest prices in pesos with the fees spelled out, and the kind of timing that gets you to the lagoon before the crowds do.",
  metaDescription:
    "Small-group and private Philippine tours with local guides: Palawan, Siargao, Bohol, the Cordillera and Batanes. Honest prices in pesos, every fee included.",
  contactEmail: "hello@lakbaykaagapay.ph",
  phone: "+63 917 000 0000",
  baseCity: "Cebu City, Philippines",
  socialLinks: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
  },
  trustLine: "We only use your details to plan your trip. No newsletters unless you ask, no sharing.",
  footerTrustLine: "Prices in pesos, fees spelled out, local guides on every tour.",
};

export default business;
