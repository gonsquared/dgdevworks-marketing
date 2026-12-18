import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "./fixtures";

const EMAIL = "hello@lakbaykaagapay.ph";
const NOTICE = "This inbox isn't real";

test.describe("Contact email portfolio notice", () => {
  test("clicking the footer email opens the notice, and Back only closes it", async ({ page }) => {
    await page.goto("/tours");
    const link = page.getByRole("contentinfo").getByRole("link", { name: EMAIL });
    await expect(link).toHaveAttribute("href", `mailto:${EMAIL}`);

    await link.click();
    const dialog = page.getByRole("dialog", { name: NOTICE });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("portfolio project");
    await expect(dialog.getByRole("button", { name: "Back" })).toBeFocused();

    await dialog.getByRole("button", { name: "Back" }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/tours\/?$/);
    await expect(link).toBeFocused();
  });

  test("has no axe violations while open", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("main").getByRole("link", { name: EMAIL }).click();
    await expect(page.getByRole("dialog", { name: NOTICE })).toBeVisible();

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test("opened from inside the privacy policy, Esc closes only the notice", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("main").getByRole("button", { name: "Privacy policy" }).click();
    const policy = page.getByRole("dialog", { name: "Privacy Policy" });
    await policy.getByRole("link", { name: EMAIL }).click();

    const notice = page.getByRole("dialog", { name: NOTICE });
    await expect(notice).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(notice).toBeHidden();
    await expect(policy).toBeVisible();
  });
});
