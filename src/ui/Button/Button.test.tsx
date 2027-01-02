import type { SubmitEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { expectNoAxeViolations } from '@/test/expectNoAxeViolations';

import { Button } from './Button';

const variants = ['primary', 'secondary', 'ghost', 'danger'] as const;
const sizes = ['sm', 'md'] as const;

function backgroundOf(element: Element) {
  return getComputedStyle(element).backgroundColor;
}

describe('Button', () => {
  it.each(['{Enter}', ' '])('runs its action from the keyboard with "%s"', async (key) => {
    const onClick = vi.fn();
    const screen = await render(<Button onClick={onClick}>Save</Button>);

    await userEvent.keyboard('{Tab}');
    await expect.element(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
    await userEvent.keyboard(key);

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('shows a focus ring when it takes focus from the keyboard', async () => {
    const screen = await render(<Button>Save</Button>);

    await userEvent.keyboard('{Tab}');

    await expect
      .element(screen.getByRole('button'))
      .toHaveStyle({ outlineStyle: 'solid', outlineWidth: '2px', outlineOffset: '2px' });
  });

  it('submits a form only when its type is submit', async () => {
    const onSubmit = vi.fn((event: SubmitEvent) => {
      event.preventDefault();
    });
    const screen = await render(
      <form onSubmit={onSubmit}>
        <Button>Add a row</Button>
        <Button type="submit">Send</Button>
      </form>,
    );

    await screen.getByRole('button', { name: 'Add a row' }).click();
    expect(onSubmit).not.toHaveBeenCalled();

    await screen.getByRole('button', { name: 'Send' }).click();
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it.each(variants)('changes the background of %s under the pointer', async (variant) => {
    const screen = await render(<Button variant={variant}>Save</Button>);
    const button = screen.getByRole('button');
    const atRest = backgroundOf(button.element());

    await button.hover();

    await expect.poll(() => backgroundOf(button.element())).not.toBe(atRest);
  });

  it.each(variants)('ignores the pointer and the keyboard when %s is disabled', async (variant) => {
    const onClick = vi.fn();
    const screen = await render(
      <Button variant={variant} disabled onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button');
    const atRest = backgroundOf(button.element());

    await expect.element(button).toBeDisabled();
    await button.click({ force: true });
    await userEvent.keyboard('{Tab}');

    await expect.element(button).not.toHaveFocus();
    expect(backgroundOf(button.element())).toBe(atRest);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('stays focusable while disabled on request, and still does nothing', async () => {
    const onClick = vi.fn();
    const screen = await render(
      <Button disabled focusableWhenDisabled onClick={onClick}>
        Save
      </Button>,
    );

    await userEvent.keyboard('{Tab}');
    await expect.element(screen.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');

    await expect.element(screen.getByRole('button')).toHaveAttribute('aria-disabled', 'true');
    expect(onClick).not.toHaveBeenCalled();
  });

  it('ignores clicks while loading, and keeps focus, width and colors', async () => {
    const onClick = vi.fn();
    const screen = await render(<Button onClick={onClick}>Save changes</Button>);
    const button = screen.getByRole('button');
    await userEvent.keyboard('{Tab}');
    const { width } = button.element().getBoundingClientRect();
    // The pointer may still be over the button after an earlier test: its hover color has to fade out first.
    await userEvent.unhover(button);
    await Promise.allSettled(
      button
        .element()
        .getAnimations()
        .map((animation) => animation.finished),
    );
    const background = backgroundOf(button.element());

    await screen.rerender(
      <Button loading onClick={onClick}>
        Save changes
      </Button>,
    );
    await userEvent.keyboard('{Enter}');
    await button.click({ force: true });

    expect(onClick).not.toHaveBeenCalled();
    await expect.element(button).toHaveFocus();
    expect(button.element().getBoundingClientRect().width).toBe(width);
    expect(backgroundOf(button.element())).toBe(background);
  });

  it('adds the loading state to its name', async () => {
    const screen = await render(<Button loading>Save changes</Button>);

    await expect.element(screen.getByRole('button')).toHaveAccessibleName('Save changes loading');
  });

  it('keeps the name given by aria-label while loading', async () => {
    const screen = await render(
      <Button loading aria-label="Delete">
        ×
      </Button>,
    );

    await expect.element(screen.getByRole('button')).toHaveAccessibleName('Delete');
  });

  it('lets className override its own classes', async () => {
    const screen = await render(<Button className="px-8">Save</Button>);

    await expect.element(screen.getByRole('button')).toHaveStyle({ paddingLeft: '32px', height: '40px' });
  });

  it('has no detectable accessibility violations in any variant, size and state', async () => {
    const { container } = await render(
      <>
        {variants.flatMap((variant) =>
          sizes.map((size) => (
            <div key={`${variant} ${size}`}>
              <Button variant={variant} size={size}>
                {variant} {size}
              </Button>
              <Button variant={variant} size={size} disabled>
                {variant} {size} disabled
              </Button>
              <Button variant={variant} size={size} loading>
                {variant} {size}
              </Button>
            </div>
          )),
        )}
      </>,
    );

    await expectNoAxeViolations(container);
  });
});
