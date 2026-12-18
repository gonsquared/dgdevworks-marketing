import { test, expect } from "./fixtures";

/**
 * Photos are served as AVIF via <picture> with a WebP <img> fallback (see
 * src/components/ui/Photo.tsx). The failure this guards against only shows
 * up in the built HTML, not in jsdom: if a preload link for the WebP
 * srcset comes back (Next's <Image> adds one for high-priority images),
 * AVIF-capable browsers download the hero twice, once per format.
 */
const ROUTES = ["/", "/about", "/tours/palawan-island-trail", "/destinations/el-nido"];

test.describe("Photos: AVIF with WebP fallback", () => {
  for (const route of ROUTES) {
    test(`${route} has no WebP image preload`, async ({ page }) => {
      await page.goto(route);
      const preloads = await page
        .locator('link[rel="preload"][as="image"]')
        .evaluateAll((links) => links.map((l) => `${l.getAttribute("href") ?? ""} ${l.getAttribute("imagesrcset") ?? ""}`));
      expect(preloads.filter((p) => p.includes(".webp")), `${route} preloads a WebP image`).toEqual([]);
    });

    test(`${route} downloads photos as AVIF only in an AVIF-capable browser`, async ({ page, browserName }) => {
      test.skip(browserName !== "chromium", "Chromium is known to support AVIF; other engines may fall back to WebP");
      const photoRequests: string[] = [];
      page.on("request", (request) => {
        const url = new URL(request.url());
        if (url.pathname.startsWith("/images/")) photoRequests.push(url.pathname);
      });
      await page.goto(route, { waitUntil: "networkidle" });
      expect(photoRequests.length, `${route} loaded no photos`).toBeGreaterThan(0);
      expect(photoRequests.filter((p) => !p.endsWith(".avif")), `${route} downloaded non-AVIF photos`).toEqual([]);
    });
  }
});
