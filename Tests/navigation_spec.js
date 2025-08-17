const { test, expect } = require("@playwright/test");

test("navigation to Playwright docs", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  await page.click("text=Get started");
  await expect(page).toHaveURL(/.*docs/);
});
