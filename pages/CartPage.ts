import { type Locator, type Page } from '@playwright/test';

/**
 * Page Object for the SauceDemo shopping cart page.
 * Keeps cart locators and removal actions encapsulated while leaving assertions in tests.
 */
export class CartPage {
  private readonly page: Page;

  // The cart badge sits in the shared header; exposing it here lets cart tests
  // assert on it through the page the user is currently viewing.
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  private toSlug(itemName: string): string {
    return itemName.toLowerCase().replaceAll(' ', '-');
  }

  itemByName(itemName: string): Locator {
    return this.page.getByText(itemName);
  }

  async removeItem(itemName: string): Promise<void> {
    await this.page.getByTestId(`remove-${this.toSlug(itemName)}`).click();
  }
}
