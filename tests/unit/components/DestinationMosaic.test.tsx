import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { DestinationMosaic, tileSizes } from "@/components/travel/DestinationMosaic";
import { destinations } from "@/data/destinations";

describe("DestinationMosaic image sizes", () => {
  it("sizes a tile by its share of the 12-column grid", () => {
    expect(tileSizes({ lg: 3 })).toBe("(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw");
    expect(tileSizes({ lg: 7, mdFull: true })).toBe(
      "(min-width: 1280px) 700px, (min-width: 1024px) 58vw, (min-width: 768px) 100vw, 100vw"
    );
  });

  it("never claims a desktop tile fills the whole viewport", () => {
    const { container } = render(<DestinationMosaic destinations={destinations} />);
    const imgs = container.querySelectorAll("img");
    expect(imgs).toHaveLength(destinations.length);
    for (const img of imgs) {
      expect(img.getAttribute("sizes")).toMatch(/^\(min-width: 1280px\) \d+px, \(min-width: 1024px\) \d+vw/);
    }
  });
});
