import { type Locator, type Page } from '@playwright/test';

/**
 * Page Object for the SauceDemo inventory (products listing) page.
 * Holds locators and user actions; tests handle all expect(...) assertions.
 */
export class InventoryPage {
  private readonly page: Page;
  private readonly cartLink: Locator;

  // Exposed for test assertions without leaking underlying selectors into test files.
  readonly heading: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Products');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  // SauceDemo formats product test IDs as lowercase hyphenated slugs (e.g. "sauce-labs-backpack").
  private toSlug(itemName: string): string {
    return itemName.toLowerCase().replaceAll(' ', '-');
  }

  removeButton(itemName: string): Locator {
    return this.page.getByTestId(`remove-${this.toSlug(itemName)}`);
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.page.getByTestId(`add-to-cart-${this.toSlug(itemName)}`).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
