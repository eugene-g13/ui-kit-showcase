import type {} from '@vitest/browser-playwright';
import type { BrowserCommandContext } from 'vitest/node';

declare module 'vitest/browser' {
  interface BrowserCommands {
    emulateReducedMotion: (reduced: boolean) => Promise<void>;
  }
}

// Switches what the browser reports for `prefers-reduced-motion`, the same way as `emulateColorScheme`.
export async function emulateReducedMotion({ page }: BrowserCommandContext, reduced: boolean) {
  await page.emulateMedia({ reducedMotion: reduced ? 'reduce' : 'no-preference' });
}
