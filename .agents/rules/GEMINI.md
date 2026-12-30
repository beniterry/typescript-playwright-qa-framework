Project rules for all code you generate in this repo:
- Playwright with TypeScript, using @playwright/test.
- Prefer user-facing locators: getByRole, getByLabel, getByText, getByTestId. Avoid brittle CSS/XPath unless there is no alternative.
- Never use fixed waits (page.waitForTimeout). Rely on Playwright's auto-waiting and web-first assertions (expect(locator)...).
- Keep tests independent: no test may depend on another test's state.
- Group tests with test.describe by feature. Use clear, behavior-based test names.
- Add short comments explaining WHY, not just what, because I am learning.
- Keep selectors and page interactions out of test files once page objects exist.
- Do not add libraries without telling me why.
