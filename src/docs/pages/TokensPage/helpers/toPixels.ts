const ROOT_FONT_SIZE = 16;

export function toPixels(rem: string) {
  return Number.parseFloat(rem) * ROOT_FONT_SIZE;
}
