import { test, expect } from "./fixtures";

test.describe("Privacy policy modal", () => {
  test("contact page's privacy policy link opens the policy in a modal, and Esc closes it", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("main").getByRole("button", { name: "Privacy policy" }).click();

    const dialog = page.getByRole("dialog", { name: "Privacy Policy" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: "Your rights" })).toBeVisible();
    await expect(page).toHaveURL(/\/contact\/?$/);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("footer opens the modal on every page, and /#privacy deep-links to it", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("contentinfo").getByRole("button", { name: "Privacy" }).click();
    await expect(page.getByRole("dialog", { name: "Privacy Policy" })).toBeVisible();

    await page.goto("/tours#privacy");
    await expect(page.getByRole("dialog", { name: "Privacy Policy" })).toBeVisible();
  });

  test("loads first-party Vercel Web Analytics, sets no cookies, and the policy discloses it", async ({ page, context }) => {
    const insightsRequest = page.waitForRequest((req) => new URL(req.url()).pathname === "/_vercel/insights/script.js");
    await page.goto("/#privacy");
    // Same-origin script: loading a page contacts no other company, as the policy says.
    expect(new URL((await insightsRequest).url()).origin).toBe(new URL(page.url()).origin);
    await expect(page.getByRole("dialog", { name: "Privacy Policy" })).toContainText("Vercel Web Analytics");
    expect(await context.cookies()).toEqual([]);
  });
});
