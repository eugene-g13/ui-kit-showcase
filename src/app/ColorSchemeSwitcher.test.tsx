import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { commands, userEvent } from 'vitest/browser';

import { expectNoAxeViolations } from '@/test/expectNoAxeViolations';

import { ColorSchemeSwitcher } from './ColorSchemeSwitcher';

function metaContent() {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content;
}

describe('ColorSchemeSwitcher', () => {
  it('offers three schemes in a labelled group with System selected', async () => {
    const screen = await render(<ColorSchemeSwitcher />);

    await expect.element(screen.getByRole('group', { name: 'Theme' })).toBeVisible();
    await expect.element(screen.getByRole('radio', { name: 'System (light)' })).toBeChecked();
    await expect.element(screen.getByRole('radio', { name: 'Light' })).not.toBeChecked();
    await expect.element(screen.getByRole('radio', { name: 'Dark' })).not.toBeChecked();
  });

  it('pins the scheme chosen with a click on its label', async () => {
    const screen = await render(<ColorSchemeSwitcher />);

    await screen.getByText('Dark').click();

    await expect.element(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
    expect(metaContent()).toBe('dark');
  });

  it('is one tab stop, and the arrow keys pin the next scheme', async () => {
    const screen = await render(<ColorSchemeSwitcher />);

    await userEvent.keyboard('{Tab}');
    await expect.element(screen.getByRole('radio', { name: 'System (light)' })).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}');
    await expect.element(screen.getByRole('radio', { name: 'Light' })).toHaveFocus();
    await expect.element(screen.getByRole('radio', { name: 'Light' })).toBeChecked();
    expect(metaContent()).toBe('light');
  });

  it('names the current system scheme and updates it live', async () => {
    const screen = await render(<ColorSchemeSwitcher />);

    await commands.emulateColorScheme('dark');

    await expect.element(screen.getByRole('radio', { name: 'System (dark)' })).toBeChecked();
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = await render(<ColorSchemeSwitcher />);

    await expectNoAxeViolations(container);
  });
});
