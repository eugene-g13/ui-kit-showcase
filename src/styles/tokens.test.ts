import { describe, expect, it } from 'vitest';

import { contrastRatio, isInSrgbGamut, parseOklch } from '@/test/color';

import { designTokens } from './designTokens';

import tokensCss from './tokens.css?raw';

const { primitives, theme, semanticColors } = designTokens;

const TEXT = 4.5;
const NON_TEXT = 3;

const surfaces = ['bg', 'bg-subtle', 'bg-muted', 'surface'];
const textTokens = ['fg', 'fg-muted', 'accent-fg', 'danger-fg', 'warning-fg', 'success-fg'];
const boundaryTokens = ['border-strong', 'focus-ring', 'accent', 'danger'];
// Every color with a soft background and its own text on it: `danger`, `teal`. `bg-subtle` is a page surface.
const softColors = semanticColors.flatMap(({ name }) => {
  const color = /^--color-(\w+)-subtle$/.exec(name)?.[1];
  return color && color !== 'bg' ? [color] : [];
});

// Every pair a component may render, with its WCAG 2.2 minimum.
const pairs: [foreground: string, background: string, minimum: number][] = [
  ...surfaces.flatMap((bg) => textTokens.map((fg) => [fg, bg, TEXT] as [string, string, number])),
  ['fg', 'bg-emphasis', TEXT],
  ...['bg', 'bg-subtle', 'surface'].flatMap((bg) =>
    boundaryTokens.map((fg) => [fg, bg, NON_TEXT] as [string, string, number]),
  ),
  ...softColors.map((color) => [`${color}-fg`, `${color}-subtle`, TEXT] as [string, string, number]),
  ['on-accent', 'accent', TEXT],
  ['on-accent', 'accent-hover', TEXT],
  ['on-accent', 'accent-active', TEXT],
  ['on-danger', 'danger', TEXT],
  ['on-danger', 'danger-hover', TEXT],
  ['on-danger', 'danger-active', TEXT],
  ['on-warning', 'warning', TEXT],
  ['on-success', 'success', TEXT],
  ['fg-inverse', 'bg-inverse', TEXT],
];

function resolve(token: string, scheme: 'light' | 'dark') {
  const semantic = semanticColors.find((color) => color.name === `--color-${token}`);
  if (!semantic) throw new Error(`Unknown semantic color --color-${token}`);
  const value = primitives.get(semantic[scheme]);
  if (!value) throw new Error(`--color-${token} references missing ${semantic[scheme]}`);
  return parseOklch(value);
}

describe('design tokens', () => {
  it.each([...primitives])('keeps %s inside the sRGB gamut', (_name, value) => {
    expect(isInSrgbGamut(parseOklch(value))).toBe(true);
  });

  it('builds every semantic color from existing primitives', () => {
    for (const { name, light, dark } of semanticColors) {
      expect(primitives.has(light), `${name} light → ${light}`).toBe(true);
      expect(primitives.has(dark), `${name} dark → ${dark}`).toBe(true);
    }
  });

  it('references only declared custom properties', () => {
    const declared = new Set([...primitives.keys(), ...theme.keys()]);
    const referenced = [...tokensCss.matchAll(/var\((--[\w-]+)\)/g)].map(([, name]) => name);

    expect(referenced.filter((name) => name && !declared.has(name))).toEqual([]);
  });

  describe.each(['light', 'dark'] as const)('%s scheme contrast', (scheme) => {
    it.each(pairs)('%s on %s is at least %s:1', (foreground, background, minimum) => {
      const ratio = contrastRatio(resolve(foreground, scheme), resolve(background, scheme));

      expect(ratio).toBeGreaterThanOrEqual(minimum);
    });
  });
});
