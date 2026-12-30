import { test, expect } from '@playwright/test';

// Public demo credentials listed on the SauceDemo login page.
const VALID_USER = 'standard_user';
const LOCKED_OUT_USER = 'locked_out_user';
const DEMO_PASSWORD = 'secret_sauce';

test.describe('Login', () => {
  test('logs in successfully with valid credentials', async ({ page }) => {
    // Uses baseURL from playwright.config.ts so we don't repeat the full URL.
    await page.goto('/');

    // Using getByTestId (mapped to `data-test` in config) because SauceDemo's
    // inputs do not have <label> elements associated with them.
    await page.getByTestId('username').fill(VALID_USER);
    await page.getByTestId('password').fill(DEMO_PASSWORD);
    // Prefer getByRole for interactive controls like buttons because it checks
    // both the element's accessible role and its visible text.
    await page.getByRole('button', { name: 'Login' }).click();

    // Web-first assertions automatically retry until the condition is true or timeout.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('shows an error message for a locked-out user', async ({ page }) => {
    // Each test starts fresh on the login page so tests stay completely independent.
    await page.goto('/');

    await page.getByTestId('username').fill(LOCKED_OUT_USER);
    await page.getByTestId('password').fill(DEMO_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify both the user-facing error text and that the user stays on the login page.
    const errorMessage = page.getByTestId('error');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/\/inventory\.html$/);
  });
});
