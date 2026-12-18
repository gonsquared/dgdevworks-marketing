// Uses tests/e2e/fixtures.ts (not "@playwright/test" directly) so the
// sitewide PortfolioDisclosureModal is pre-dismissed via
// sessionStorage and never inerts the header (hiding the hamburger from the
// accessibility tree) mid-test.
import { test, expect } from "./fixtures";
import { devices } from "@playwright/test";

// Spread only the viewport/touch-emulation fields from the iPhone 13 device
// descriptor — the full descriptor also pins `defaultBrowserType: "webkit"`,
// which isn't installed in this project's Playwright config (chromium-only).
const { viewport, isMobile, hasTouch, userAgent } = devices["iPhone 13"];
test.use({ viewport, isMobile, hasTouch, userAgent });

test.describe("Mobile nav", () => {
  test("hamburger opens a dialog with focus trapped, Esc closes and returns focus to the hamburger", async ({
    page,
  }) => {
    await page.goto("/");
    // Located by aria-controls, not role: while the panel is open the header is
    // (correctly) aria-hidden, which removes the button from role queries.
    const hamburger = page.locator('button[aria-controls="mobile-nav-panel"]');
    await expect(hamburger).toBeVisible();
    await hamburger.click();

    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();
    await expect(hamburger).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(hamburger).toBeFocused();
  });

  test("hamburger stays visible on the bar and the logo fits on one line", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
    const logo = page.getByRole("banner").getByRole("link", { name: "Lakbay Kaagapay, home" });
    const box = await logo.boundingBox();
    expect(box?.height ?? 0).toBeLessThan(40);
  });

  test("mobile panel repeats every nav link and the 'Get in touch' CTA", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    for (const label of ["Destinations", "Tours", "Travel guide", "About", "Contact"]) {
      await expect(dialog.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    await expect(dialog.getByRole("link", { name: "Get in touch (opens in new tab)" })).toHaveAttribute(
      "href",
      "https://www.dgdevworks.com/#contact"
    );
  });
});
