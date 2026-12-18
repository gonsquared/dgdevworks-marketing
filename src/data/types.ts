/**
 * Shared content-layer types for the Lakbay Kaagapay travel site. Every page
 * renders from these typed modules in src/data — there is no CMS or runtime
 * data fetching.
 */

export type PhotoKey =
  | "hero"
  | "el-nido"
  | "coron"
  | "siargao"
  | "sugba-lagoon"
  | "bohol"
  | "panglao"
  | "cebu"
  | "moalboal"
  | "boracay"
  | "cordillera"
  | "sagada"
  | "vigan"
  | "siquijor"
  | "batanes"
  | "sabtang";

/** Licenses in use; each needs a deed URL in `licenseUrls` (src/data/photos.ts). */
export type License = "CC BY 2.0" | "CC BY 4.0" | "CC BY-SA 4.0";

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Wikimedia Commons attribution — required by the CC BY / CC BY-SA licenses. */
  credit: {
    title: string;
    author: string;
    license: License;
    sourceUrl: string;
  };
}

export type IslandGroup = "Luzon" | "Visayas" | "Mindanao" | "Palawan";

export type DestinationSlug =
  | "el-nido"
  | "coron"
  | "siargao"
  | "bohol"
  | "cebu"
  | "boracay"
  | "cordillera"
  | "vigan"
  | "siquijor"
  | "batanes";

export interface Highlight {
  name: string;
  detail: string;
}

export interface Fee {
  label: string;
  amount: string;
}

export interface Destination {
  slug: DestinationSlug;
  name: string;
  /** Province / area line, e.g. "Northern Palawan". */
  area: string;
  islandGroup: IslandGroup;
  /** One-line hook used on cards and the route board. */
  tagline: string;
  intro: string[];
  photo: PhotoKey;
  secondaryPhoto?: PhotoKey;
  highlights: Highlight[];
  bestTime: string;
  gettingThere: string;
  localTip: string;
  /** Common visitor fees. Indicative, as of 2026 — LGUs change these often. */
  fees: Fee[];
}

export type TourSlug =
  | "palawan-island-trail"
  | "siargao-salt-and-swell"
  | "bohol-hills-and-tarsiers"
  | "cebu-canyons-and-sardines"
  | "cordillera-terraces-trek"
  | "boracay-sunset-sail"
  | "siquijor-folk-and-falls"
  | "batanes-edge-of-the-north"
  | "ilocos-heritage-road";

export type TourPace = "Easy" | "Moderate" | "Active";

export interface ItineraryDay {
  title: string;
  body: string;
}

export interface Tour {
  slug: TourSlug;
  title: string;
  tagline: string;
  summary: string;
  destinationSlugs: DestinationSlug[];
  days: number;
  nights: number;
  /** Lowest per-person price in pesos, twin sharing, land arrangements only. */
  priceFromPhp: number;
  pace: TourPace;
  groupSize: string;
  startsIn: string;
  endsIn: string;
  bestMonths: string;
  photo: PhotoKey;
  itinerary: ItineraryDay[];
  includes: string[];
  excludes: string[];
  /** Optional honest note — e.g. why we skip a popular-but-harmful activity. */
  note?: string;
}

export type SeasonKind = "cool-dry" | "hot-dry" | "wet";

export interface MonthGuide {
  month: string;
  short: string;
  season: SeasonKind;
  weather: string;
  /** Festival or event worth planning around, if any. */
  event?: string;
}

export interface GuideSection {
  id: string;
  title: string;
  points: string[];
}

export interface BusinessInfo {
  brandName: string;
  tagline: string;
  positioningCopy: string;
  /** Short (<160 char) default meta description for search results. */
  metaDescription: string;
  contactEmail: string;
  phone: string;
  baseCity: string;
  trustLine: string;
  footerTrustLine: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PortfolioDisclosureCopy {
  eyebrow: string;
  heading: string;
  body: string;
  primaryCtaLabel: string;
  /** Where the primary CTA goes: the portfolio author's own contact section. */
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  closeButtonAriaLabel: string;
}

export interface ContactEmailNoticeCopy {
  eyebrow: string;
  heading: string;
  /** Says the address is a sample; rendered with the email inline after it. */
  demoBodyLead: string;
  demoBodyTail: string;
  /** What clicking the address would do if this were a real business. */
  realSiteBody: string;
  backLabel: string;
}
