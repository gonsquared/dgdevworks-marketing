// Uses tests/e2e/fixtures.ts (not "@playwright/test" directly) so the
// sitewide PortfolioDisclosureModal is pre-dismissed via sessionStorage and
// never inerts the header (hiding the theme toggle) mid-test.
import { test, expect } from "./fixtures";

test.describe("Theme toggle", () => {
  test("defaults to light theme with no stored preference", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });

  test("toggling persists across a full page reload with no flash of the wrong theme", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // The blocking init script must apply data-theme before first paint.
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();
  });

  test("theme persists when navigating across routes", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.goto("/tours", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("a stored dark preference applies on first paint", async ({ page, context }) => {
    await context.addInitScript(() => {
      window.localStorage.setItem("lakbay-theme", "dark");
    });
    const response = await page.goto("/destinations");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });
});
