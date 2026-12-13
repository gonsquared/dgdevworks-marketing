import type { Metadata } from "next";
import { getSiteUrl } from "./env";
import { business } from "@/data/business";
import { photos } from "@/data/photos";
import type { Destination, FAQItem, Tour } from "@/data/types";

export interface RouteMetadataInput {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/tours/palawan-island-trail". Use "" for the root. */
  path: string;
}

/** Builds a unique, canonical-URL-bearing Metadata object for a single route. */
export function buildMetadata({ title, description, path }: RouteMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path}`;
  const fullTitle = `${title} | ${business.brandName}`;

  return {
    // `absolute` bypasses the root layout's title template (which already
    // appends the brand name) so the brand name isn't doubled up.
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: business.brandName,
      type: "website",
      locale: "en_PH",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

/** Sitewide TravelAgency JSON-LD, injected once in the root layout. */
export function travelAgencyJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteUrl}/#business`,
    name: business.brandName,
    url: siteUrl,
    description: business.positioningCopy,
    slogan: business.tagline,
    email: business.contactEmail,
    telephone: business.phone,
    image: `${siteUrl}${photos.hero.src}`,
    currenciesAccepted: "PHP",
    areaServed: { "@type": "Country", name: "Philippines" },
    address: { "@type": "PostalAddress", addressLocality: "Cebu City", addressCountry: "PH" },
    sameAs: [business.socialLinks.facebook, business.socialLinks.instagram],
  };
}

/** TouristTrip JSON-LD for a single /tours/[slug] page. */
export function tourJsonLd(tour: Tour) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.summary,
    url: `${siteUrl}/tours/${tour.slug}`,
    image: `${siteUrl}${photos[tour.photo].src}`,
    touristType: tour.pace === "Active" ? "Adventure travellers" : "Leisure travellers",
    provider: { "@id": `${siteUrl}/#business` },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((day, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `Day ${index + 1}: ${day.title}`,
        description: day.body,
      })),
    },
    offers: {
      "@type": "Offer",
      price: tour.priceFromPhp,
      priceCurrency: "PHP",
      description: "From, per person, twin sharing. Land arrangements only.",
      url: `${siteUrl}/tours/${tour.slug}`,
    },
  };
}

/** TouristDestination JSON-LD for a single /destinations/[slug] page. */
export function destinationJsonLd(destination: Destination) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.intro[0],
    url: `${siteUrl}/destinations/${destination.slug}`,
    image: `${siteUrl}${photos[destination.photo].src}`,
    containedInPlace: { "@type": "Country", name: "Philippines" },
    includesAttraction: destination.highlights.map((highlight) => ({
      "@type": "TouristAttraction",
      name: highlight.name,
      description: highlight.detail,
    })),
  };
}

/** FAQPage JSON-LD — content must match the visible FAQAccordion exactly. */
export function faqPageJsonLd(items: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
