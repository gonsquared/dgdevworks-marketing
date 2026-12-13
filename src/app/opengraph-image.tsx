import { business } from "@/data/business";
import { OG_SIZE, renderOgCard } from "@/lib/ogCard";

// Required for static export (`output: 'export'`) — forces build-time generation.
export const dynamic = "force-static";

export const alt = `${business.brandName}: ${business.tagline}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    photo: "hero",
    title: "7,641 islands. Let's start with the best ones.",
    subtitle: business.tagline,
  });
}
