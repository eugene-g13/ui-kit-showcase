import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { expectNoAxeViolations } from '@/test/expectNoAxeViolations';
import { setSystemPrefersDark } from '@/test/matchMedia';

import { ColorSchemeSwitcher } from './ColorSchemeSwitcher';

function metaContent() {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content;
}

describe('ColorSchemeSwitcher', () => {
  it('offers three schemes in a labelled group with System selected', () => {
    render(<ColorSchemeSwitcher />);

    expect(screen.getByRole('group', { name: 'Theme' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'System (light)' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Light' })).not.toBeChecked();
    expect(screen.getByRole('radio', { name: 'Dark' })).not.toBeChecked();
  });

  it('pins the chosen scheme', () => {
    render(<ColorSchemeSwitcher />);

    fireEvent.click(screen.getByRole('radio', { name: 'Dark' }));

    expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
    expect(metaContent()).toBe('dark');
  });

  it('names the current system scheme and updates it live', () => {
    render(<ColorSchemeSwitcher />);

    act(() => {
      setSystemPrefersDark(true);
    });

    expect(screen.getByRole('radio', { name: 'System (dark)' })).toBeChecked();
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = render(<ColorSchemeSwitcher />);

    await expectNoAxeViolations(container);
  });
});
