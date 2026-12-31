import { type Locator, type Page } from '@playwright/test';

/**
 * Page Object for the SauceDemo login screen.
 * Keeps login selectors and actions in one place so tests describe *what*
 * the user is trying to do, while assertions stay inside the test files.
 */
export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  // Exposed so tests can assert on the error banner directly without knowing its selector.
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Using getByTestId (mapped to `data-test` in playwright.config.ts) because
    // SauceDemo's login inputs do not have <label> elements associated with them.
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    // Prefer getByRole for interactive controls because it checks accessible role and text.
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
  }

  async goto(): Promise<void> {
    // Uses baseURL from playwright.config.ts so the domain isn't repeated.
    await this.page.goto('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
