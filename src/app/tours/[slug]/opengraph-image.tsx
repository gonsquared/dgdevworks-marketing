import { formatPeso, getTourBySlug, tours } from "@/data/tours";
import { OG_SIZE, renderOgCard } from "@/lib/ogCard";

// Required for static export (`output: 'export'`) — forces build-time generation.
export const dynamic = "force-static";

export const alt = "Lakbay Kaagapay tour overview";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = getTourBySlug(slug) ?? tours[0];
  return renderOgCard({
    photo: tour.photo,
    title: tour.title,
    subtitle: `${tour.days} days, ${tour.nights} nights. From ${formatPeso(tour.priceFromPhp)} per person.`,
  });
}
