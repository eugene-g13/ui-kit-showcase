import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';

import { expectNoAxeViolations } from '@/test/expectNoAxeViolations';

import { Badge } from './Badge';

const statuses = ['neutral', 'accent', 'success', 'warning', 'danger'] as const;
const colors = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
] as const;

describe('Badge', () => {
  it.each([
    ['statuses', statuses],
    ['colors', colors],
  ])('gives each of the %s its own text and background color', async (_group, variants) => {
    const screen = await render(
      <>
        {variants.map((variant) => (
          <Badge key={variant} variant={variant}>
            {variant}
          </Badge>
        ))}
      </>,
    );
    const styles = variants.map((variant) =>
      getComputedStyle(screen.getByText(variant, { exact: true }).element()),
    );

    expect(new Set(styles.map(({ color }) => color)).size).toBe(variants.length);
    expect(new Set(styles.map(({ backgroundColor }) => backgroundColor)).size).toBe(variants.length);
  });

  it('is a pill by default and a slightly rounded rectangle on request', async () => {
    const screen = await render(
      <>
        <Badge>Shipped</Badge>
        <Badge shape="rounded">Furniture</Badge>
      </>,
    );
    const pill = screen.getByText('Shipped').element();

    expect(parseFloat(getComputedStyle(pill).borderRadius)).toBeGreaterThanOrEqual(pill.clientHeight / 2);
    await expect.element(screen.getByText('Furniture')).toHaveStyle({ borderRadius: '4px' });
  });

  it('lets className override its own classes', async () => {
    const screen = await render(<Badge className="px-4">Shipped</Badge>);

    await expect.element(screen.getByText('Shipped')).toHaveStyle({ paddingLeft: '16px', height: '24px' });
  });

  it('has no detectable accessibility violations in any variant', async () => {
    const { container } = await render(
      <>
        {[...statuses, ...colors].map((variant) => (
          <Badge key={variant} variant={variant}>
            {variant}
          </Badge>
        ))}
      </>,
    );

    await expectNoAxeViolations(container);
  });
});
