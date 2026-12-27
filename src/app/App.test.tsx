import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';

import { expectNoAxeViolations } from '@/test/expectNoAxeViolations';

import { App } from './App';

describe('App', () => {
  it('renders the page heading', async () => {
    const screen = await render(<App />);

    await expect.element(screen.getByRole('heading', { level: 1, name: 'UI Kit Showcase' })).toBeVisible();
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = await render(<App />);

    await expectNoAxeViolations(container);
  });
});
