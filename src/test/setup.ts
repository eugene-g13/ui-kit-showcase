import '@/styles/index.css';
import { beforeEach } from 'vitest';
import { commands } from 'vitest/browser';

beforeEach(async () => {
  // Cleared before a test, not after it: a file can get the browser context of an earlier file, storage included.
  localStorage.clear();
  await commands.emulateColorScheme('light');
  await commands.emulateReducedMotion(false);

  // index.html ships this meta; the color scheme code reads and writes it.
  document.querySelector('meta[name="color-scheme"]')?.remove();
  const meta = document.createElement('meta');
  meta.name = 'color-scheme';
  meta.content = 'light dark';
  document.head.append(meta);
});
