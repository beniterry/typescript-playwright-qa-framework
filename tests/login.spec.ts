import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

// Public demo credentials listed on the SauceDemo login page.
const VALID_USER = 'standard_user';
const LOCKED_OUT_USER = 'locked_out_user';
const DEMO_PASSWORD = 'secret_sauce';

test.describe('Login', () => {
  test('logs in successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USER, DEMO_PASSWORD);

    // Web-first assertions stay in the test so what is being verified is obvious at a glance.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
  });

  test('shows an error message for a locked-out user', async ({ page }) => {
    // Each test creates fresh page objects tied to its own isolated browser context.
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(LOCKED_OUT_USER, DEMO_PASSWORD);

    // Verify both the user-facing error text and that the user stays on the login page.
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/\/inventory\.html$/);
  });
});
