import { designTokens } from '@/styles/designTokens';

// Theme tokens under a prefix, without Tailwind's sub-keys such as `--text-xs--line-height`.
export function themeTokens(prefix: string) {
  return [...designTokens.theme]
    .filter(([name]) => name.startsWith(prefix) && !name.slice(2).includes('--'))
    .map(([name, value]) => ({ name: name.slice(prefix.length), token: name, value }));
}
