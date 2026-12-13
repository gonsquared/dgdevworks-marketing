import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { formatPeso } from "@/data/tours";
import type { Tour } from "@/data/types";

export interface TourRowProps {
  tour: Tour;
  headingLevel?: "h2" | "h3";
}

/**
 * One tour as a horizontal row: photo, title and hook, then the three
 * facts people compare first (length, pace, price).
 */
export function TourRow({ tour, headingLevel = "h3" }: TourRowProps) {
  const Heading = headingLevel;
  return (
    <article className="group grid gap-5 border-t border-rule py-8 md:grid-cols-12 md:gap-8">
      <Link
        href={`/tours/${tour.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="block aspect-[4/3] overflow-hidden rounded-2xl md:col-span-5 lg:col-span-4"
      >
        <Photo
          name={tour.photo}
          alt=""
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 40vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-col md:col-span-7 lg:col-span-8">
        <Heading className="heading-h3">
          <Link href={`/tours/${tour.slug}`} className="hover:text-accent focus-visible:text-accent">
            {tour.title}
          </Link>
        </Heading>
        <p className="text-body-lead text-text-secondary mt-2">{tour.tagline}</p>

        <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-rule pt-5 sm:max-w-lg">
          <div>
            <dt className="text-small text-text-tertiary">Length</dt>
            <dd className="text-ui mt-1">
              {tour.days} days, {tour.nights} nights
            </dd>
          </div>
          <div>
            <dt className="text-small text-text-tertiary">Pace</dt>
            <dd className="text-ui mt-1">{tour.pace}</dd>
          </div>
          <div>
            <dt className="text-small text-text-tertiary">From, per person</dt>
            <dd className="font-heading mt-0.5 text-2xl font-bold">{formatPeso(tour.priceFromPhp)}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
