import type { Metadata } from "next";
import { getSiteUrl } from "./env";
import { OG_SIZE } from "./ogSize";
import { business } from "@/data/business";
import { photos } from "@/data/photos";
import { formatPeso } from "@/data/tours";
import type { Destination, FAQItem, Tour } from "@/data/types";

export interface RouteMetadataInput {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/tours/palawan-island-trail". Use "" for the root. */
  path: string;
  /**
   * Social card for this route. Defaults to the sitewide card. Routes with
   * their own opengraph-image file must pass it here: this object's
   * `openGraph.images` takes precedence over the segment's file.
   */
  image?: { path: string; alt: string };
}

/**
 * Sitewide fallback social card, served by src/app/opengraph-image.tsx.
 * A route's `openGraph` object replaces its parent's wholesale, so without
 * an explicit image every page built here would ship with no og:image.
 */
const DEFAULT_SOCIAL_IMAGE = {
  path: "/opengraph-image",
  alt: `${business.brandName}: ${business.tagline}`,
};

/** Builds a unique, canonical-URL-bearing Metadata object for a single route. */
export function buildMetadata({ title, description, path, image = DEFAULT_SOCIAL_IMAGE }: RouteMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path}`;
  const fullTitle = `${title} | ${business.brandName}`;
  // Plain path, no content hash: unlike file-based metadata, a redesigned card
  // keeps its URL, so re-scrape it in the Facebook/X/LinkedIn debuggers after
  // changing src/lib/ogCard.tsx or social previews may show the old card.
  const socialImage = { url: image.path, ...OG_SIZE, alt: image.alt };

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
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImage],
    },
  };
}

/**
 * Meta description for /tours/[slug]. The tour summary alone runs 150-230
 * characters and gets truncated in results, so lead with the short tagline
 * and close on the facts searchers compare: length and price.
 */
export function tourMetaDescription(tour: Tour): string {
  return `${tour.tagline} A ${tour.days}-day small-group or private tour from ${formatPeso(tour.priceFromPhp)} per person, every fee included.`;
}

/** Sitewide WebSite JSON-LD: gives search engines the site name to show in results. */
export function websiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: business.brandName,
    url: siteUrl,
    inLanguage: "en-PH",
    publisher: { "@id": `${siteUrl}/#business` },
  };
}

/** BreadcrumbList JSON-LD. `path` values start with "/"; Home is prepended. */
export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl();
  const all = [{ name: "Home", path: "" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${siteUrl}${crumb.path}`,
    })),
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
