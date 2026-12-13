import Link from "next/link";
import clsx from "clsx";
import { Photo } from "@/components/ui/Photo";
import type { Destination } from "@/data/types";

/*
 * Hand-tuned 12-column spans for the ten destinations (rows noted beside
 * each). Uneven tiles keep the grid from reading as a uniform card kit.
 */
const SPANS = [
  "md:col-span-2 lg:col-span-7 lg:row-span-2", // rows 1–2
  "lg:col-span-5", // row 1
  "lg:col-span-5", // row 2
  "lg:col-span-4", // row 3
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-5 lg:row-span-2", // rows 4–5
  "lg:col-span-7", // row 4
  "lg:col-span-3", // row 5
  "md:col-span-2 lg:col-span-4",
];

export interface DestinationMosaicProps {
  destinations: Destination[];
}

/** Photo-led mosaic of destinations, each tile linking to its guide. */
export function DestinationMosaic({ destinations }: DestinationMosaicProps) {
  return (
    <ul className="grid auto-rows-[17rem] grid-cols-1 gap-3 md:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-12">
      {destinations.map((destination, index) => (
        <li key={destination.slug} className={clsx("min-w-0", SPANS[index] ?? "lg:col-span-4")}>
          <Link
            href={`/destinations/${destination.slug}`}
            className="group relative block h-full overflow-hidden rounded-2xl bg-surface-sunken"
          >
            <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
              <Photo name={destination.photo} alt="" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0a2e36]/90 via-[#0a2e36]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
              <p className="text-small text-white/85">{destination.area}</p>
              <h3 className="heading-h3 mt-1 text-white">{destination.name}</h3>
              <p className="text-small mt-2 max-w-[42ch] text-white/90">{destination.tagline}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
