import { destinations, getDestinationBySlug } from "@/data/destinations";
import { OG_SIZE, renderOgCard } from "@/lib/ogCard";

// Required for static export (`output: 'export'`) — forces build-time generation.
export const dynamic = "force-static";

// Alt text is set per route in page.tsx generateMetadata (buildMetadata `image`),
// which overrides this file's own metadata, so no `alt` export here.
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug) ?? destinations[0];
  return renderOgCard({
    photo: destination.photo,
    title: destination.name,
    subtitle: destination.tagline,
  });
}
