import type { MetadataRoute } from "next";
import { ANSWER_ENGINE_BOTS } from "@/lib/aeo";
import { getSiteUrl } from "@/lib/env";

// Required for static export (`output: 'export'`) — forces build-time generation.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ANSWER_ENGINE_BOTS, allow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
