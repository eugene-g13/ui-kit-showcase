import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { commands } from 'vitest/browser';

import { expectNoAxeViolations } from '@/test/expectNoAxeViolations';

import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('tells screen readers what is loading, without a value', async () => {
    const screen = await render(<Spinner label="Loading orders" />);
    const spinner = screen.getByRole('progressbar', { name: 'Loading orders' });

    await expect.element(spinner).toBeVisible();
    await expect.element(spinner).not.toHaveAttribute('aria-valuenow');
  });

  it('is hidden from screen readers without a label', async () => {
    const { container } = await render(<Spinner />);

    await expect.element(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('turns, and only fades when the system asks for less motion', async () => {
    const screen = await render(<Spinner label="Loading" />);
    const spinner = screen.getByRole('progressbar');

    await expect.element(spinner).toHaveStyle({ animationName: 'spin' });

    await commands.emulateReducedMotion(true);

    await expect.element(spinner).toHaveStyle({ animationName: 'pulse' });
  });

  it('has the color of the text around it', async () => {
    const screen = await render(
      <p style={{ color: 'rgb(1, 2, 3)' }}>
        <Spinner label="Loading" />
      </p>,
    );

    await expect.element(screen.getByRole('progressbar')).toHaveStyle({ stroke: 'rgb(1, 2, 3)' });
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = await render(
      <>
        <Spinner label="Loading orders" />
        <p>
          <Spinner size="sm" /> Loading orders
        </p>
      </>,
    );

    await expectNoAxeViolations(container);
  });
});
