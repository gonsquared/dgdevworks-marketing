import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { DestinationMosaic, MOSAIC_GEOMETRY, TILES, tileSizes, type MosaicTile } from "@/components/travel/DestinationMosaic";
import { destinations } from "@/data/destinations";
import { photos } from "@/data/photos";

const { gapPx, lgRowPx, rowPx } = MOSAIC_GEOMETRY;

/**
 * Independent model of the mosaic's rendered geometry: Container
 * (max-w-[1280px], px-6 / md:px-8 / lg:px-10), then the grid (1 / 2 / 12
 * columns, gap-3, 17rem / lg:15rem rows). Returns the width the photo is
 * actually painted at, which with object-cover is the larger of the tile's
 * width and its height times the photo's aspect ratio.
 */
function renderedPhotoWidth(tile: MosaicTile, aspect: number, viewport: number): number {
  const gutter = viewport >= 1024 ? 40 : viewport >= 768 ? 32 : 24;
  const content = Math.min(viewport, 1280) - 2 * gutter;
  let width: number;
  let height: number;
  if (viewport >= 1024) {
    const column = (content - 11 * gapPx) / 12;
    width = column * tile.lg + (tile.lg - 1) * gapPx;
    const rows = tile.rows ?? 1;
    height = rows * lgRowPx + (rows - 1) * gapPx;
  } else if (viewport >= 768) {
    width = tile.mdFull ? content : (content - gapPx) / 2;
    height = rowPx;
  } else {
    width = content;
    height = rowPx;
  }
  return Math.max(width, height * aspect);
}

/** Evaluates a `sizes` attribute the way a browser does, for a given viewport width. */
function evaluateSizes(sizes: string, viewport: number): number {
  const length = (value: string): number => {
    const max = value.match(/^max\((.+), (.+)\)$/);
    if (max) return Math.max(length(max[1]), length(max[2]));
    const vw = value.match(/^([\d.]+)vw$/);
    if (vw) return (Number(vw[1]) / 100) * viewport;
    const px = value.match(/^([\d.]+)px$/);
    if (px) return Number(px[1]);
    throw new Error(`Unsupported sizes length: ${value}`);
  };
  // Split on the commas between source sizes, not the comma inside max().
  for (const entry of sizes.split(/,\s*(?![^()]*\))/)) {
    const media = entry.match(/^\(min-width: (\d+)px\) (.+)$/);
    if (!media) return length(entry);
    if (viewport >= Number(media[1])) return length(media[2]);
  }
  throw new Error(`No default size in: ${sizes}`);
}

const VIEWPORTS = [360, 412, 768, 900, 1023, 1024, 1100, 1279, 1280, 1440, 1920];

describe("DestinationMosaic image sizes", () => {
  const cases = destinations.map((destination, index) => {
    const photo = photos[destination.photo];
    return [destination.slug, TILES[index], photo.width / photo.height] as const;
  });

  it.each(cases)("%s: the sizes hint covers the photo's rendered width at every breakpoint", (_slug, tile, aspect) => {
    const sizes = tileSizes(tile, aspect);
    for (const viewport of VIEWPORTS) {
      const rendered = renderedPhotoWidth(tile, aspect, viewport);
      const hinted = evaluateSizes(sizes, viewport);
      // Never undersized: an undersized hint makes the browser pick a file
      // smaller than the painted width, which looks soft on retina screens.
      expect(hinted, `${viewport}px viewport: hint ${hinted} < rendered ${rendered}`).toBeGreaterThanOrEqual(rendered - 1);
      // Not wildly oversized either, or the hint stops saving bytes.
      expect(hinted, `${viewport}px viewport: hint ${hinted} far above rendered ${rendered}`).toBeLessThanOrEqual(rendered * 1.3);
    }
  });

  it("renders one image per destination with its tile's sizes", () => {
    const { container } = render(<DestinationMosaic destinations={destinations} />);
    const imgs = [...container.querySelectorAll("img")];
    expect(imgs).toHaveLength(destinations.length);
    imgs.forEach((img, index) => {
      const photo = photos[destinations[index].photo];
      expect(img.getAttribute("sizes")).toBe(tileSizes(TILES[index], photo.width / photo.height));
    });
  });
});
