import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

interface HeaderRule {
  source: string;
  headers: { key: string; value: string }[];
}

const vercel = JSON.parse(readFileSync(path.resolve(__dirname, "../../../vercel.json"), "utf8")) as {
  headers?: HeaderRule[];
};

/**
 * The static export writes social cards as extensionless files
 * (out/opengraph-image, out/tours/<slug>/opengraph-image). Without an explicit
 * header Vercel serves them as application/octet-stream, which some social
 * crawlers refuse to render as a preview image.
 */
describe("vercel.json serves social cards as PNG", () => {
  it.each(["/opengraph-image", "/:path*/opengraph-image"])("%s gets Content-Type: image/png", (source) => {
    const rule = (vercel.headers ?? []).find((r) => r.source === source);
    expect(rule, `no header rule for ${source}`).toBeDefined();
    expect(rule!.headers).toContainEqual({ key: "Content-Type", value: "image/png" });
  });
});
