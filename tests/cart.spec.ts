import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

// Public demo credentials listed on the SauceDemo login page.
const VALID_USER = 'standard_user';
const DEMO_PASSWORD = 'secret_sauce';
const BACKPACK = 'Sauce Labs Backpack';

test.describe('Shopping Cart', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  // Runs before EACH test in this describe block so every test gets fresh page objects
  // tied to a clean, independent browser session (no test relies on another test's state).
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USER, DEMO_PASSWORD);
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });

  test('adds an item to the cart', async ({ page }) => {
    await inventoryPage.addItemToCart(BACKPACK);

    // Confirm both the cart badge count and the button label change as expected.
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(inventoryPage.removeButton(BACKPACK)).toBeVisible();

    // Open the cart to verify the actual item is listed inside, not just the badge count.
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.itemByName(BACKPACK)).toBeVisible();
  });

  test('removes an item from the cart', async ({ page }) => {
    // Arrange: add an item inside THIS test rather than depending on the previous test.
    await inventoryPage.addItemToCart(BACKPACK);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Navigate to the cart page to test removal from the cart view itself.
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.itemByName(BACKPACK)).toBeVisible();

    // Act: remove the item from the cart.
    await cartPage.removeItem(BACKPACK);

    // Assert: the item is gone and the cart badge disappears completely.
    await expect(cartPage.itemByName(BACKPACK)).toBeHidden();
    await expect(cartPage.cartBadge).toBeHidden();
  });
});
