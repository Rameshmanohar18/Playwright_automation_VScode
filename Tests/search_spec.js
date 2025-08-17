const { test, expect } = require("@playwright/test");

test("Google search shows results", async ({ page }) => {
  await page.goto("https://www.google.com");
  await page.fill('textarea[name="q"]', "Playwright testing");
  await page.keyboard.press("Enter");
  await expect(page.locator("h3")).toBeVisible();
});
