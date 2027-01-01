import { test as base, expect, type Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { USERS } from '../test-data/sauceDemo';

// Declares the custom fixtures added on top of Playwright's built-in ones
// so tests get TypeScript autocomplete and type checking.
type AuthFixtures = {
  loggedInPage: Page;
};

/**
 * Extended Playwright `test` function with a `loggedInPage` fixture.
 * Tests that import `test` from here and ask for `{ loggedInPage }` automatically
 * start signed in as the standard user on the inventory page, with no `beforeEach` needed.
 */
export const test = base.extend<AuthFixtures>({
  // Playwright detects `{ page }` here as a dependency, creates a fresh `page` first,
  // and passes it in before running this setup code.
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    // Fail clearly during setup if login breaks instead of letting every step fail later.
    await expect(page).toHaveURL(/\/inventory\.html$/);

    // Pause setup and hand the logged-in page to the test.
    // Code placed after `use()` would run automatically as teardown once the test ends.
    await use(page);
  },
});

// Re-export `expect` so test files can import both `test` and `expect` from one place.
export { expect };
