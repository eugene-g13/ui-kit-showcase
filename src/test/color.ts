// oxlint-disable local/file-named-after-export -- Color math for the token tests: each function builds on the one before it.
export interface Oklch {
  l: number;
  c: number;
  h: number;
  alpha: number;
}

const OKLCH = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)$/;

export function parseOklch(value: string): Oklch {
  const match = OKLCH.exec(value);
  if (!match) throw new Error(`Expected oklch(L C H) or oklch(L C H / A) with plain numbers, got "${value}"`);
  const [, l = '', c = '', h = '', alpha = '1'] = match;
  return { l: Number(l), c: Number(c), h: Number(h), alpha: Number(alpha) };
}

// OKLCH -> OKLab -> linear sRGB, per Björn Ottosson's reference matrices.
function toLinearSrgb({ l, c, h }: Oklch): [number, number, number] {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const lms = [
    (l + 0.3963377774 * a + 0.2158037573 * b) ** 3,
    (l - 0.1055613458 * a - 0.0638541728 * b) ** 3,
    (l - 0.0894841775 * a - 1.291485548 * b) ** 3,
  ] as const;
  return [
    4.0767416621 * lms[0] - 3.3077115913 * lms[1] + 0.2309699292 * lms[2],
    -1.2684380046 * lms[0] + 2.6097574011 * lms[1] - 0.3413193965 * lms[2],
    -0.0041960863 * lms[0] - 0.7034186147 * lms[1] + 1.707614701 * lms[2],
  ];
}

// The tolerance absorbs rounding of the three-decimal values written in tokens.css.
export function isInSrgbGamut(color: Oklch, tolerance = 1e-4) {
  return toLinearSrgb(color).every((channel) => channel >= -tolerance && channel <= 1 + tolerance);
}

function clampChannel(channel: number) {
  return Math.min(1, Math.max(0, channel));
}

function relativeLuminance(color: Oklch) {
  const [r, g, b] = toLinearSrgb(color);
  return 0.2126 * clampChannel(r) + 0.7152 * clampChannel(g) + 0.0722 * clampChannel(b);
}

export function contrastRatio(first: Oklch, second: Oklch) {
  const firstLuminance = relativeLuminance(first);
  const secondLuminance = relativeLuminance(second);
  const lighter = Math.max(firstLuminance, secondLuminance);
  const darker = Math.min(firstLuminance, secondLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}
