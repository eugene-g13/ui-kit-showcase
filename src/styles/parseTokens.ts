interface SemanticColor {
  name: string;
  light: string;
  dark: string;
}

interface DesignTokens {
  /** Primitive custom properties from the `:root` block, name to value. */
  primitives: Map<string, string>;
  /** Everything declared in `@theme`, except namespace resets. */
  theme: Map<string, string>;
  /** `--color-*` theme tokens with the primitive each one resolves to per color-scheme. */
  semanticColors: SemanticColor[];
}

function extractBlock(source: string, opening: string) {
  const start = source.indexOf(opening);
  if (start === -1) throw new Error(`tokens.css has no "${opening}" block`);

  let depth = 0;
  for (let index = start + opening.length - 1; index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}') depth--;
    if (depth === 0) return source.slice(start + opening.length, index);
  }
  throw new Error(`tokens.css has an unclosed "${opening}" block`);
}

function parseDeclarations(block: string) {
  const declarations = new Map<string, string>();
  const withoutComments = block.replaceAll(/\/\*[\s\S]*?\*\//g, '');
  for (const match of withoutComments.matchAll(/(--[\w-]+(?:\*)?)\s*:\s*([^;]+);/g)) {
    const [, name = '', value = ''] = match;
    if (value.trim() !== 'initial') declarations.set(name, value.replaceAll(/\s+/g, ' ').trim());
  }
  return declarations;
}

const VAR = String.raw`var\((--[\w-]+)\)`;
const LIGHT_DARK = new RegExp(String.raw`^light-dark\(${VAR}, ${VAR}\)$`);
const SINGLE = new RegExp(String.raw`^${VAR}$`);

function parseSemanticColor(name: string, value: string): SemanticColor {
  const pair = LIGHT_DARK.exec(value);
  if (pair?.[1] && pair[2]) return { name, light: pair[1], dark: pair[2] };

  const single = SINGLE.exec(value);
  if (single?.[1]) return { name, light: single[1], dark: single[1] };

  throw new Error(
    `${name} must reference primitives as var(--x) or light-dark(var(--x), var(--y)), got "${value}"`,
  );
}

export function parseTokens(source: string): DesignTokens {
  const primitives = parseDeclarations(extractBlock(source, ':root {'));
  const theme = parseDeclarations(extractBlock(source, '@theme static {'));
  const semanticColors = [...theme]
    .filter(([name]) => name.startsWith('--color-'))
    .map(([name, value]) => parseSemanticColor(name, value));

  return { primitives, theme, semanticColors };
}
