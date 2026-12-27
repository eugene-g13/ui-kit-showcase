import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';

import { expectNoAxeViolations } from '@/test/expectNoAxeViolations';

import { TokensPage } from './TokensPage';

describe('TokensPage', () => {
  it('lists every color scale from tokens.css', async () => {
    const screen = await render(<TokensPage />);

    for (const scale of ['neutral', 'accent', 'red', 'amber', 'green']) {
      await expect.element(screen.getByRole('heading', { level: 4, name: scale })).toBeVisible();
    }
  });

  it('shows the primitive each semantic color uses in both schemes', async () => {
    const screen = await render(<TokensPage />);

    await expect.element(screen.getByRole('row', { name: '--color-bg neutral-0 neutral-975' })).toBeVisible();
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = await render(<TokensPage />);

    await expectNoAxeViolations(container);
  });
});
