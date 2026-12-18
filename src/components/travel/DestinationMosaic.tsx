import Link from "next/link";
import clsx from "clsx";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/data/photos";
import type { Destination } from "@/data/types";

/*
 * Hand-tuned 12-column spans for the ten destinations (rows noted beside
 * each). Uneven tiles keep the grid from reading as a uniform card kit.
 * `lg` is the tile's column span at lg+, `rows` its row span at lg+ (default
 * 1), and `mdFull` marks tiles that span both columns at md. All three feed
 * tileSizes() so each photo downloads at the width it actually displays.
 */
export interface MosaicTile {
  className: string;
  lg: number;
  rows?: number;
  mdFull?: boolean;
}

export const TILES: MosaicTile[] = [
  { className: "md:col-span-2 lg:col-span-7 lg:row-span-2", lg: 7, rows: 2, mdFull: true }, // rows 1–2
  { className: "lg:col-span-5", lg: 5 }, // row 1
  { className: "lg:col-span-5", lg: 5 }, // row 2
  { className: "lg:col-span-4", lg: 4 }, // row 3
  { className: "lg:col-span-4", lg: 4 },
  { className: "lg:col-span-4", lg: 4 },
  { className: "lg:col-span-5 lg:row-span-2", lg: 5, rows: 2 }, // rows 4–5
  { className: "lg:col-span-7", lg: 7 }, // row 4
  { className: "lg:col-span-3", lg: 3 }, // row 5
  { className: "md:col-span-2 lg:col-span-4", lg: 4, mdFull: true },
];

export const FALLBACK_TILE: MosaicTile = { className: "lg:col-span-4", lg: 4 };

/** Grid geometry, mirroring the classes on the <ul> below. Keep in sync. */
export const MOSAIC_GEOMETRY = {
  /** Container content width at xl: max-w-[1280px] minus lg:px-10 gutters. */
  maxContentPx: 1200,
  /** gap-3 */
  gapPx: 12,
  /** lg:auto-rows-[15rem] */
  lgRowPx: 240,
  /** auto-rows-[17rem] below lg */
  rowPx: 272,
};

/**
 * Responsive `sizes` for a tile. Photos fill tiles with object-cover, so a
 * tile shaped taller than its photo shows the photo wider than the tile:
 * width = tile height x photo aspect. Each breakpoint therefore asks for the
 * larger of the column width and that cover width, via CSS max().
 */
export function tileSizes(tile: MosaicTile, photoAspect: number): string {
  const { maxContentPx, gapPx, lgRowPx, rowPx } = MOSAIC_GEOMETRY;
  const rows = tile.rows ?? 1;
  const lgCoverPx = Math.ceil((rows * lgRowPx + (rows - 1) * gapPx) * photoAspect);
  const coverPx = Math.ceil(rowPx * photoAspect);
  const atLeast = (width: string, px: number) => `max(${width}, ${px}px)`;
  return [
    `(min-width: 1280px) ${Math.max(Math.round((maxContentPx * tile.lg) / 12), lgCoverPx)}px`,
    `(min-width: 1024px) ${atLeast(`${Math.round((100 * tile.lg) / 12)}vw`, lgCoverPx)}`,
    `(min-width: 768px) ${atLeast(`${tile.mdFull ? 100 : 50}vw`, coverPx)}`,
    atLeast("100vw", coverPx),
  ].join(", ");
}

export interface DestinationMosaicProps {
  destinations: Destination[];
}

/** Photo-led mosaic of destinations, each tile linking to its guide. */
export function DestinationMosaic({ destinations }: DestinationMosaicProps) {
  return (
    <ul className="grid auto-rows-[17rem] grid-cols-1 gap-3 md:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-12">
      {destinations.map((destination, index) => {
        const tile = TILES[index] ?? FALLBACK_TILE;
        return (
          <li key={destination.slug} className={clsx("min-w-0", tile.className)}>
            <Link
              href={`/destinations/${destination.slug}`}
              className="group relative block h-full overflow-hidden rounded-2xl bg-surface-sunken"
            >
              <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                <Photo name={destination.photo} alt="" sizes={tileSizes(tile, photos[destination.photo].width / photos[destination.photo].height)} />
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
        );
      })}
    </ul>
  );
}
