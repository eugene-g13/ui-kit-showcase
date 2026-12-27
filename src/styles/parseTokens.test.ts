import { describe, expect, it } from 'vitest';

import { parseTokens } from './parseTokens';

describe('parseTokens', () => {
  it('rejects a semantic color with a raw value', () => {
    const source = ':root { --neutral-0: oklch(1 0 0); } @theme static { --color-bg: #fff; }';

    expect(() => parseTokens(source)).toThrow(/--color-bg must reference primitives/);
  });
});
