import { describe, expect, it } from 'vitest';

import { cn } from './cn';

describe('cn', () => {
  it.each([
    ['px-4', 'px-8'],
    ['bg-accent', 'bg-bg-muted'],
    ['duration-fast', 'duration-slow'],
    ['duration-base', 'duration-200'],
  ])('keeps the later of two conflicting classes: %s, %s', (earlier, later) => {
    expect(cn(earlier, later)).toBe(later);
  });

  it('keeps a text size and a text color together', () => {
    expect(cn('text-sm', 'text-fg-muted')).toBe('text-sm text-fg-muted');
  });
});
