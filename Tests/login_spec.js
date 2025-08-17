// tests/login.spec.js
const { test, expect } = require("@playwright/test");

test.describe("Login Page Tests", () => {
  test("should login successfully with valid credentials", async ({ page }) => {
    // Step 1: Go to the login page
    await page.goto("https://example.com/login");

    // Step 2: Fill in username & password
    await page.fill("#username", "test_user");
    await page.fill("#password", "password123");

    // Step 3: Click login button
    await page.click("#loginBtn");

    // Step 4: Verify successful login by checking URL or a page element
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator("h1")).toContainText("Welcome");
  });

  test("should show error for invalid credentials", async ({ page }) => {
    await page.goto("https://example.com/login");

    await page.fill("#username", "wrong_user");
    await page.fill("#password", "wrong_pass");
    await page.click("#loginBtn");

    // Expect error message
    const errorMsg = page.locator(".error-message");
    await expect(errorMsg).toBeVisible();
    await expect(errorMsg).toHaveText("Invalid username or password");
  });
});

// const { test, expect } = require("@playwright/test");

// test.describe("Login Page", () => {
//   test("valid login works", async ({ page }) => {
//     await page.goto("https://www.saucedemo.com/"); // sample login site
//     await page.fill("#user-name", "standard_user");
//     await page.fill("#password", "secret_sauce");
//     await page.click("#login-button");
//     await expect(page).toHaveURL(/inventory/);
//   });

//   test("invalid login shows error", async ({ page }) => {
//     await page.goto("https://www.saucedemo.com/");
//     await page.fill("#user-name", "wrong_user");
//     await page.fill("#password", "wrong_pass");
//     await page.click("#login-button");
//     const error = page.locator('[data-test="error"]');
//     await expect(error).toBeVisible();
//   });
// });
