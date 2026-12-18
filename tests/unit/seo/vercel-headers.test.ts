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

describe("vercel.json caches photos between visits", () => {
  it("/images/* is cacheable for a week with background revalidation", () => {
    const rule = (vercel.headers ?? []).find((r) => r.source === "/images/(.*)");
    const cacheControl = rule?.headers.find((h) => h.key === "Cache-Control")?.value ?? "";
    // Filenames aren't content-hashed, so no `immutable` / year-long max-age:
    // a replaced photo must still reach returning visitors within a week.
    expect(cacheControl).toMatch(/\bmax-age=604800\b/);
    expect(cacheControl).toMatch(/stale-while-revalidate=\d+/);
    expect(cacheControl).not.toMatch(/immutable/);
  });
});
