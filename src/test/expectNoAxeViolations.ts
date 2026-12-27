import axe from 'axe-core';
import { expect } from 'vitest';

export async function expectNoAxeViolations(container: Element) {
  const results = await axe.run(container, {
    rules: {
      // jsdom has no layout or computed colors; contrast is verified by the token tests instead.
      'color-contrast': { enabled: false },
      // Components are tested in isolation, outside the page landmarks.
      region: { enabled: false },
    },
  });

  expect(results.violations.map((violation) => `${violation.id}: ${violation.help}`)).toEqual([]);
}
