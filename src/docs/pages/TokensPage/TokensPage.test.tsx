import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { expectNoAxeViolations } from '@/test/expectNoAxeViolations';

import { TokensPage } from './TokensPage';

describe('TokensPage', () => {
  it('lists every color scale from tokens.css', () => {
    render(<TokensPage />);

    for (const scale of ['neutral', 'accent', 'red', 'amber', 'green']) {
      expect(screen.getByRole('heading', { level: 4, name: scale })).toBeInTheDocument();
    }
  });

  it('shows the primitive each semantic color uses in both schemes', () => {
    render(<TokensPage />);

    const row = screen.getByRole('rowheader', { name: '--color-bg' }).closest('tr');
    if (!row) throw new Error('--color-bg has no table row');

    expect(within(row).getByText('neutral-0')).toBeInTheDocument();
    expect(within(row).getByText('neutral-975')).toBeInTheDocument();
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = render(<TokensPage />);

    await expectNoAxeViolations(container);
  });
});
