const { test, expect } = require("@playwright/test");

test("has Playwright title", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  await expect(page).toHaveTitle(/Playwright/);
});
