import { test, expect } from '@playwright/test';

// Public demo credentials listed on the SauceDemo login page.
const VALID_USER = 'standard_user';
const DEMO_PASSWORD = 'secret_sauce';

test.describe('Shopping Cart', () => {
  // Runs before EACH test in this describe block so every test starts logged in
  // with a clean, independent browser session (no test relies on another test's state).
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill(VALID_USER);
    await page.getByTestId('password').fill(DEMO_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });

  test('adds an item to the cart', async ({ page }) => {
    // Target the specific product's button with its data-test hook instead of a brittle CSS selector.
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    // Confirm both the cart badge count and the button label change as expected.
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();

    // Open the cart to verify the actual item is listed inside, not just the badge count.
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  });

  test('removes an item from the cart', async ({ page }) => {
    // Arrange: add an item inside THIS test rather than depending on the previous test.
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    // Navigate to the cart page to test removal from the cart view itself.
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

    // Act: remove the item from the cart.
    await page.getByTestId('remove-sauce-labs-backpack').click();

    // Assert: the item is gone and the cart badge disappears completely.
    await expect(page.getByText('Sauce Labs Backpack')).toBeHidden();
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  });
});
