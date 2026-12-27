import axe from 'axe-core';
import { expect } from 'vitest';
import { commands } from 'vitest/browser';

const schemes = ['light', 'dark'] as const;

// Runs axe in both color schemes: a contrast that passes in one can fail in the other.
export async function expectNoAxeViolations(container: Element) {
  const violations: string[] = [];

  for (const scheme of schemes) {
    await commands.emulateColorScheme(scheme);
    // The colors of the new scheme fade in through CSS transitions, and axe would read a color halfway.
    const transitions = document.getAnimations().filter((animation) => animation instanceof CSSTransition);
    await Promise.allSettled(transitions.map((transition) => transition.finished));

    const results = await axe.run(container, {
      // Components are tested in isolation, outside the page landmarks.
      rules: { region: { enabled: false } },
    });
    for (const { id, help, nodes } of results.violations) {
      violations.push(`${scheme}, ${id}: ${help}: ${nodes.map((node) => node.html).join(' ')}`);
    }
  }

  expect(violations).toEqual([]);
}
