import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import imageLoader, { IMAGE_WIDTHS } from "@/lib/imageLoader";
import { photos } from "@/data/photos";

describe("src/lib/imageLoader.ts", () => {
  it("serves the smallest pre-rendered WebP variant that covers the requested width", () => {
    expect(imageLoader({ src: "/images/bohol.jpg", width: 320 })).toBe("/images/bohol-640.webp");
    expect(imageLoader({ src: "/images/bohol.jpg", width: 640 })).toBe("/images/bohol-640.webp");
    expect(imageLoader({ src: "/images/bohol.jpg", width: 828 })).toBe("/images/bohol-1024.webp");
    // A 412px phone at 2.625x density asks for ~1081px: 1280, not 1600.
    expect(imageLoader({ src: "/images/bohol.jpg", width: 1081 })).toBe("/images/bohol-1280.webp");
    expect(imageLoader({ src: "/images/bohol.jpg", width: 3840 })).toBe("/images/bohol-1600.webp");
  });

  it("passes through anything that isn't a site photo", () => {
    expect(imageLoader({ src: "/logo.svg", width: 640 })).toBe("/logo.svg");
  });

  it("every photo has all of its WebP variants on disk (run `bun run images` if this fails)", () => {
    const missing: string[] = [];
    for (const photo of Object.values(photos)) {
      for (const width of IMAGE_WIDTHS) {
        const url = imageLoader({ src: photo.src, width });
        if (!existsSync(path.join(process.cwd(), "public", url))) missing.push(url);
      }
    }
    expect(missing).toEqual([]);
  });
});
