// Uses tests/e2e/fixtures.ts (not "@playwright/test" directly) so the
// sitewide PortfolioDisclosureModal is pre-dismissed via
// sessionStorage — it adds an extra <div role="dialog"> otherwise, which is
// irrelevant noise for these metadata/sitemap/JSON-LD assertions.
import { test, expect } from "./fixtures";

/**
 * Cross-route SEO validation against the actual built static
 * export output — metadata uniqueness, sitemap/robots correctness, and
 * JSON-LD presence/parseability on every route.
 */
const STATIC_ROUTES = [
  "/",
  "/destinations",
  "/tours",
  "/travel-guide",
  "/about",
  "/contact",
  "/credits",
];
const DESTINATION_ROUTES = [
  "/destinations/el-nido",
  "/destinations/coron",
  "/destinations/siargao",
  "/destinations/bohol",
  "/destinations/cebu",
  "/destinations/boracay",
  "/destinations/cordillera",
  "/destinations/vigan",
  "/destinations/siquijor",
  "/destinations/batanes",
];
const TOUR_ROUTES = [
  "/tours/palawan-island-trail",
  "/tours/siargao-salt-and-swell",
  "/tours/bohol-hills-and-tarsiers",
  "/tours/cebu-canyons-and-sardines",
  "/tours/cordillera-terraces-trek",
  "/tours/boracay-sunset-sail",
  "/tours/siquijor-folk-and-falls",
  "/tours/batanes-edge-of-the-north",
  "/tours/ilocos-heritage-road",
];
const ALL_ROUTES = [...STATIC_ROUTES, ...DESTINATION_ROUTES, ...TOUR_ROUTES];

test.describe("SEO: sitemap.xml", () => {
  test("lists every page", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    const body = await response.text();
    for (const route of ALL_ROUTES) {
      const suffix = route === "/" ? "" : route;
      expect(body.includes(`${suffix}</loc>`) || body.includes(`${suffix}<`)).toBe(true);
    }
    const locCount = (body.match(/<loc>/g) ?? []).length;
    expect(locCount).toBe(ALL_ROUTES.length);
  });
});

test.describe("SEO: robots.txt", () => {
  test("allows crawling and references the sitemap", async ({ request }) => {
    const response = await request.get("/robots.txt");
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toMatch(/User-agent:\s*\*/i);
    expect(body).toMatch(/Allow:\s*\//i);
    expect(body).toMatch(/Sitemap:\s*https?:\/\//i);
  });
});

test.describe("AEO: llms.txt and answer-engine crawlers", () => {
  test("/llms.txt is served and links every destination and tour", async ({ request }) => {
    const response = await request.get("/llms.txt");
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body.startsWith("# Lakbay Kaagapay")).toBe(true);
    expect(body).toContain("not a licensed tour operator");
    for (const route of [...DESTINATION_ROUTES, ...TOUR_ROUTES]) {
      expect(body, `llms.txt missing ${route}`).toContain(`${route})`);
    }
  });

  test("robots.txt names the answer-engine crawlers", async ({ request }) => {
    const body = await (await request.get("/robots.txt")).text();
    for (const bot of ["OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
      expect(body).toMatch(new RegExp(`User-agent:\\s*${bot}`, "i"));
    }
  });
});

test.describe("SEO: per-route metadata uniqueness", () => {
  test("no two routes share an identical <title> or meta description", async ({ page }) => {
    const titles = new Map<string, string>();
    const descriptions = new Map<string, string>();

    for (const route of ALL_ROUTES) {
      await page.goto(route);
      const title = await page.title();
      const description = await page.locator('meta[name="description"]').getAttribute("content");

      expect(title.length, `${route} has an empty title`).toBeGreaterThan(0);
      expect(description?.length ?? 0, `${route} has an empty description`).toBeGreaterThan(0);

      expect(titles.has(title), `Duplicate <title> "${title}" on ${route} (already used by ${titles.get(title)})`).toBe(
        false
      );
      expect(
        descriptions.has(description!),
        `Duplicate description on ${route} (already used by ${descriptions.get(description!)})`
      ).toBe(false);

      titles.set(title, route);
      descriptions.set(description!, route);
    }
  });

  test("every route declares a canonical link", async ({ page }) => {
    for (const route of ALL_ROUTES) {
      await page.goto(route);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical, `${route} missing canonical link`).toBeTruthy();
    }
  });
});

test.describe("SEO: JSON-LD structured data", () => {
  async function jsonLdBlocks(page: import("@playwright/test").Page) {
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    return scripts.map((s) => JSON.parse(s));
  }

  test("TravelAgency JSON-LD is present and parses on every static route", async ({ page }) => {
    for (const route of STATIC_ROUTES) {
      await page.goto(route);
      const blocks = await jsonLdBlocks(page);
      expect(blocks.some((b) => b["@type"] === "TravelAgency"), `${route} missing TravelAgency JSON-LD`).toBe(true);
    }
  });

  test("each tour page has a distinct, PHP-priced TouristTrip", async ({ page }) => {
    const names = new Set<string>();
    for (const route of TOUR_ROUTES) {
      await page.goto(route);
      const trip = (await jsonLdBlocks(page)).find((b) => b["@type"] === "TouristTrip");
      expect(trip, `${route} missing TouristTrip JSON-LD`).toBeTruthy();
      expect(trip.offers.priceCurrency).toBe("PHP");
      expect(names.has(trip.name)).toBe(false);
      names.add(trip.name);
    }
  });

  test("each destination page has a TouristDestination", async ({ page }) => {
    for (const route of DESTINATION_ROUTES) {
      await page.goto(route);
      const blocks = await jsonLdBlocks(page);
      expect(blocks.some((b) => b["@type"] === "TouristDestination"), `${route} missing TouristDestination`).toBe(true);
    }
  });

  test("FAQPage JSON-LD matches the visible FAQ and quick answers", async ({ page }) => {
    for (const route of ["/", "/travel-guide", "/contact", ...DESTINATION_ROUTES, ...TOUR_ROUTES]) {
      await page.goto(route);
      const faqBlock = (await jsonLdBlocks(page)).find((b) => b["@type"] === "FAQPage");
      expect(faqBlock, `${route} missing FAQPage JSON-LD`).toBeTruthy();
      expect(faqBlock.mainEntity.length).toBeGreaterThan(0);
      await expect(page.getByText(faqBlock.mainEntity[0].name)).toBeVisible();
    }
  });
});

test.describe("SEO: Open Graph images", () => {
  test("every route points og:image and twitter:image at its own social card", async ({ page }) => {
    const ownCard = new Set([...DESTINATION_ROUTES, ...TOUR_ROUTES]);
    for (const route of ALL_ROUTES) {
      await page.goto(route);
      const og = await page.locator('meta[property="og:image"]').getAttribute("content");
      const twitter = await page.locator('meta[name="twitter:image"]').getAttribute("content");
      expect(og, `${route} missing og:image`).toBeTruthy();
      expect(twitter, `${route} og:image and twitter:image differ`).toBe(og);
      // Detail pages must keep their own card: buildMetadata's `image` overrides
      // the segment's opengraph-image file, so forgetting it falls back silently.
      const expected = ownCard.has(route) ? `${route}/opengraph-image` : "/opengraph-image";
      expect(new URL(og!).pathname, `${route} og:image points at the wrong card`).toBe(expected);
    }
  });

  test("root and every dynamic route's opengraph-image responds with an image", async ({ request }) => {
    const paths = [
      "/opengraph-image",
      ...DESTINATION_ROUTES.map((r) => `${r}/opengraph-image`),
      ...TOUR_ROUTES.map((r) => `${r}/opengraph-image`),
    ];
    for (const path of paths) {
      const response = await request.get(path);
      expect(response.status(), `${path} did not respond 200`).toBe(200);
      // Verify by magic bytes rather than the Content-Type header: the cards
      // are extensionless files, so neither this local static server nor
      // Vercel can infer their type. Production gets image/png from the
      // header rules in vercel.json (see tests/unit/seo/vercel-headers.test.ts).
      const body = await response.body();
      const isPng = body.length > 8 && body[0] === 0x89 && body[1] === 0x50 && body[2] === 0x4e && body[3] === 0x47;
      expect(isPng, `${path} did not return valid PNG bytes`).toBe(true);
    }
  });
});
