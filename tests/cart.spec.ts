import { test, expect } from '../fixtures/auth.fixture';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { PRODUCTS } from '../test-data/sauceDemo';

test.describe('Shopping Cart', () => {
  // Both tests ask for `{ loggedInPage }` instead of `{ page }`, so Playwright runs
  // the custom fixture to log in before each test—no `beforeEach` or LoginPage needed here.
  test('adds an item to the cart', async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);

    await inventoryPage.addItemToCart(PRODUCTS.backpack);

    // Confirm both the cart badge count and the button label change as expected.
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(inventoryPage.removeButton(PRODUCTS.backpack)).toBeVisible();

    // Open the cart to verify the actual item is listed inside, not just the badge count.
    await inventoryPage.openCart();
    await expect(loggedInPage).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.itemByName(PRODUCTS.backpack)).toBeVisible();
  });

  test('removes an item from the cart', async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);

    // Arrange: add an item inside THIS test rather than depending on the previous test.
    await inventoryPage.addItemToCart(PRODUCTS.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Navigate to the cart page to test removal from the cart view itself.
    await inventoryPage.openCart();
    await expect(loggedInPage).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.itemByName(PRODUCTS.backpack)).toBeVisible();

    // Act: remove the item from the cart.
    await cartPage.removeItem(PRODUCTS.backpack);

    // Assert: the item is gone and the cart badge disappears completely.
    await expect(cartPage.itemByName(PRODUCTS.backpack)).toBeHidden();
    await expect(cartPage.cartBadge).toBeHidden();
  });
});
