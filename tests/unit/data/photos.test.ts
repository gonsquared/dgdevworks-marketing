import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import { licenseUrls, photos } from "@/data/photos";

const PUBLIC_DIR = path.resolve(__dirname, "../../../public");

describe("src/data/photos.ts", () => {
  it.each(Object.entries(photos))("%s points at a real file with alt text and attribution", (_key, photo) => {
    expect(existsSync(path.join(PUBLIC_DIR, photo.src))).toBe(true);
    expect(photo.alt.length).toBeGreaterThan(10);
    expect(photo.credit.author.length).toBeGreaterThan(0);
    expect(photo.credit.license).toMatch(/^(CC BY|CC0|Public domain)/);
    expect(licenseUrls[photo.credit.license]).toMatch(/^https:\/\/creativecommons\.org\//);
    expect(photo.credit.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  });
});
