// Public demo credentials listed on the SauceDemo login page.
// Keeping test data in one file avoids repeating strings across specs and fixtures.
const DEMO_PASSWORD = 'secret_sauce';

export const USERS = {
  standard: {
    username: 'standard_user',
    password: DEMO_PASSWORD,
  },
  lockedOut: {
    username: 'locked_out_user',
    password: DEMO_PASSWORD,
  },
} as const;

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
} as const;
