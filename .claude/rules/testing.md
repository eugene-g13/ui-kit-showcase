# Testing rules

## Where a test runs

- Components and hooks are tested in a real browser: Vitest Browser Mode with Playwright, headless Chromium. Not in jsdom:
  it has no layout and no computed colors, so a virtualized list renders no rows there and contrast cannot be checked.
- The extension decides: `*.test.tsx` runs in the browser, `*.test.ts` in Node. A test that needs the DOM is a `.test.tsx`
  even without JSX: `useDebounce.ts` is tested in `useDebounce.test.tsx`. No `.browser.test.ts` suffix.
- An existing suite on jsdom is not migrated without the developer's decision.

## Setup

- Packages: `vitest`, `@vitest/browser-playwright`, `vitest-browser-react`, `playwright`. No `jsdom` and no
  `@testing-library/*`.
- The browser is installed with `npx playwright install --only-shell chromium`, once and after each Playwright upgrade. CI
  adds `--with-deps` and does not cache it: Playwright advises against that.
- In `vite.config.ts`:

  ```ts
  test: {
    projects: [
      { extends: true, test: { name: 'unit', include: ['src/**/*.test.ts'], environment: 'node' } },
      {
        extends: true,
        test: {
          name: 'browser',
          include: ['src/**/*.test.tsx'],
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: false,
            // Without it a test that looks for a missing element fails only after 15 seconds.
            provider: playwright({ actionTimeout: 2000 }),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
  ```

## Writing tests

- `render` is asynchronous: `const screen = await render(<Button />)`. Act through locators and `userEvent` from
  `vitest/browser`, and assert on the page with `await expect.element(...)`: it waits until React has updated the page.
- Clear `localStorage` before a test, not after it: a file can get the browser storage of an earlier file.
- The system color theme is switched by a custom browser command that calls `page.emulateMedia`, not by a fake `matchMedia`.
- Before an axe check wait until the CSS transitions have finished, otherwise axe reads a color halfway.
