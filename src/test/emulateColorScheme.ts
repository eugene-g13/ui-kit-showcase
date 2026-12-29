import type {} from '@vitest/browser-playwright';
import type { BrowserCommandContext } from 'vitest/node';

type ColorScheme = 'light' | 'dark';

declare module 'vitest/browser' {
  interface BrowserCommands {
    emulateColorScheme: (scheme: ColorScheme) => Promise<void>;
  }
}

// Switches what the browser reports for `prefers-color-scheme`. A page cannot do it for itself, so this runs in
// Node: it is registered in `vite.config.ts`, and tests call it as `commands.emulateColorScheme('dark')`.
export async function emulateColorScheme({ page }: BrowserCommandContext, scheme: ColorScheme) {
  await page.emulateMedia({ colorScheme: scheme });
}
