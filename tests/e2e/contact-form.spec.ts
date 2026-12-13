// Uses tests/e2e/fixtures.ts (not "@playwright/test" directly) so the
// sitewide PortfolioDisclosureModal (E1-F4-S2) is pre-dismissed via
// sessionStorage and never intercepts form field interaction/focus.
import { test, expect } from "./fixtures";

test.describe("Contact form (E6-F1-S2) — portfolio demo, nothing is sent", () => {
  test("blocks submission of empty required fields with visible validation errors", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send my enquiry" }).click();

    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Please enter your email.")).toBeVisible();
    await expect(page.getByText("Tell us a little about the trip you have in mind.")).toBeVisible();
  });

  test("rejects a malformed email", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Name").fill("Jane Founder");
    await page.getByLabel("Email").fill("not-an-email");
    await page.getByLabel("Tell us about the trip").fill("Two of us, Palawan in March.");
    await page.getByRole("button", { name: "Send my enquiry" }).click();

    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
  });

  test("a valid enquiry shows the demo confirmation and makes no network request", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (request) => {
      if (request.method() === "POST") posts.push(request.url());
    });

    await page.goto("/contact");
    await page.getByLabel("Name").fill("Jane Founder");
    await page.getByLabel("Email").fill("jane@startup.com");
    await page.getByLabel("Tell us about the trip").fill("Family of four, Bohol over Christmas.");
    await page.getByRole("button", { name: "Send my enquiry" }).click();

    await expect(page.getByText(/This is a portfolio demo, so nothing was sent/)).toBeVisible();
    expect(posts).toEqual([]);
  });

  test("a tour's \"Ask about dates\" button preselects that tour on the form", async ({ page }) => {
    await page.goto("/tours/palawan-island-trail");
    await page.getByRole("link", { name: "Ask about dates" }).click();
    await expect(page).toHaveURL(/\/contact\?trip=palawan-island-trail/);
    await expect(page.getByLabel(/Which trip interests you/)).not.toHaveValue("");
  });
});
