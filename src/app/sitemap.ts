import type { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";
import { getSiteUrl } from "@/lib/env";

// Required for static export (`output: 'export'`) — forces build-time generation.
export const dynamic = "force-static";

/**
 * Generated from the same slug lists consumed by generateStaticParams() on
 * the destination and tour detail pages, so the sitemap can never drift out
 * of sync with the pre-rendered routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/destinations`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/tours`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/travel-guide`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/about`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${siteUrl}/credits`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const destinationRoutes: MetadataRoute.Sitemap = destinations.map((destination) => ({
    url: `${siteUrl}/destinations/${destination.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const tourRoutes: MetadataRoute.Sitemap = tours.map((tour) => ({
    url: `${siteUrl}/tours/${tour.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...destinationRoutes, ...tourRoutes];
}
