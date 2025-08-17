import { test, expect } from "@playwright/test";

test("user can login with valid credentials", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");

  // Fill credentials
  await page.fill("#username", "tom_smith");
  await page.fill("#password", "SuperSecretPassword!");

  // Click login
  await page.click('button[type="submit"]');

  // Assert login success
  await expect(page.locator(".flash.success")).toContainText(
    "You logged into a secure area!"
  );
});

test("user sees error with invalid credentials", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");

  // Fill wrong creds:
  await page.fill("#username", "wrong_user");
  await page.fill("#password", "wrong_pass");
  await page.click('button[type="submit"]');

  // Assert error message
  await expect(page.locator(".flash.error")).toContainText(
    "Your username is invalid!"
  );
});
