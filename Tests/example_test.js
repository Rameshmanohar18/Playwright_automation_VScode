import { test, expect } from "@playwright/test";

test("homepage has title and link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Check title contains "Playwright"
  await expect(page).toHaveTitle(/Playwright/);

  // Check "Get Started" link is visible
  const getStarted = page.locator("text=Get Started");
  await expect(getStarted).toBeVisible();

  // Click the link
  await getStarted.click();

  // Verify URL contains "docs/intro"
  await expect(page).toHaveURL(/.*docs\/intro/);
});
