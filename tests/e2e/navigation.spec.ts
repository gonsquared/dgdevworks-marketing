// Uses tests/e2e/fixtures.ts (not "@playwright/test" directly) so the
// sitewide PortfolioDisclosureModal is pre-dismissed via sessionStorage and
// never intercepts clicks on these unrelated nav flows.
import { test, expect } from "./fixtures";

/**
 * Critical browse flow against the static export: home -> destination
 * guide (via the route signboard) -> a tour that goes there -> back to a
 * destination guide from the tour page.
 */
test.describe("Critical flow: Home -> Destination -> Tour -> Destination", () => {
  test("navigates from the route signboard through a destination to its tour and back", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Lakbay Kaagapay/);

    await page.getByRole("heading", { name: /Where to\?/ }).locator("..").getByRole("link", { name: "Coron" }).click();
    await expect(page).toHaveURL(/\/destinations\/coron$/);
    await expect(page.getByRole("heading", { level: 1, name: "Coron" })).toBeVisible();

    const tourLink = page.locator('main h3 a[href^="/tours/"]').first();
    const tourHref = await tourLink.getAttribute("href");
    await tourLink.click();
    await expect(page).toHaveURL(new RegExp(tourHref!.replace(/\//g, "\\/") + "$"));
    await expect(page.getByRole("heading", { name: "Day by day" })).toBeVisible();

    await page.locator('main a[href^="/destinations/"]').last().click();
    await expect(page).toHaveURL(/\/destinations\//);
  });

  test("every top-level route responds 200 with no console errors", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() !== "error") return;
      // Vercel Web Analytics loads /_vercel/insights/script.js, which only
      // Vercel's edge serves; the local static server 404s it. Ignore just
      // that request (privacy.spec.ts checks the script is requested).
      if (new URL(msg.location().url || "about:blank").pathname.startsWith("/_vercel/insights/")) return;
      consoleErrors.push(msg.text());
    });

    for (const path of [
      "/",
      "/destinations",
      "/tours",
      "/travel-guide",
      "/about",
      "/contact",
      "/credits",
    ]) {
      const response = await page.goto(path);
      expect(response?.status(), `${path} should respond 200`).toBe(200);
    }

    expect(consoleErrors, `Unexpected console errors: ${consoleErrors.join("\n")}`).toEqual([]);
  });

  test("invalid destination and tour slugs 404 without a runtime crash", async ({ page }) => {
    const badDestination = await page.goto("/destinations/atlantis");
    expect(badDestination?.status()).toBe(404);
    await expect(page.getByRole("heading").first()).toBeVisible();

    const badTour = await page.goto("/tours/does-not-exist");
    expect(badTour?.status()).toBe(404);
    await expect(page.getByRole("heading").first()).toBeVisible();
  });
});
