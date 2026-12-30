import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Only look for test files inside the tests/ folder.
  testDir: './tests',

  // Run tests in parallel, including tests inside the same file.
  // Safe here because every test starts with its own fresh browser context.
  fullyParallel: true,

  // Fail the run on CI if test.only() is accidentally left in the code,
  // so other tests are never silently skipped.
  forbidOnly: !!process.env.CI,

  // Retry failed tests on CI to reduce noise from occasional network hiccups,
  // but keep 0 retries locally so real failures show up right away.
  retries: process.env.CI ? 2 : 0,

  // Use 1 worker on CI for predictable behavior; locally Playwright chooses
  // a worker count based on your CPU cores.
  workers: process.env.CI ? 1 : undefined,

  // Generate an interactive HTML report you can view with `npm run report`.
  reporter: 'html',

  use: {
    // Base URL lets tests write page.goto('/') instead of repeating the full domain.
    baseURL: 'https://www.saucedemo.com',

    // SauceDemo uses `data-test="..."` attributes instead of Playwright's default `data-testid`.
    // Configuring this lets page.getByTestId() work with SauceDemo's built-in test attributes.
    testIdAttribute: 'data-test',

    // Capture a full trace (screenshots, DOM snapshots, network, logs) only on the first retry.
    // Keeps passing runs fast while giving detailed replay data when a test fails and retries.
    trace: 'on-first-retry',
  },

  // Run Chromium only for now to keep learning simple and feedback fast.
  // Additional browsers (Firefox, WebKit) can be added here later.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
