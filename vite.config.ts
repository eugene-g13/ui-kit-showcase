import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

import { emulateColorScheme } from './src/test/emulateColorScheme.ts';
import { emulateReducedMotion } from './src/test/emulateReducedMotion.ts';

// Baseline Widely available as of December 2026, from baseline-browser-mapping. The older
// defaults of Vite and Tailwind would rewrite light-dark() into a polyfill that resolves colors
// on :root, which breaks subtrees with their own color-scheme. Re-check when upgrading.
const browserTargets = ['chrome125', 'edge125', 'firefox127', 'safari17.5', 'ios17.5'];

export default defineConfig({
  plugins: [
    // Writes src/routeTree.gen.ts from src/routes/. It has to come before the React plugin.
    tanstackRouter({ target: 'react', autoCodeSplitting: true, semicolons: true }),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    // Tailwind's optimizer has fixed browser targets; Vite minifies the CSS with ours instead.
    tailwindcss({ optimize: false }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    target: browserTargets,
  },
  test: {
    restoreMocks: true,
    // The extension decides where a test runs: `.test.ts` is pure logic and needs no browser,
    // `.test.tsx` renders something and gets a real one, with layout, focus and computed colors.
    projects: [
      {
        test: {
          name: 'unit',
          include: ['src/**/*.test.ts'],
          environment: 'node',
          // Vitest blanks CSS imports by default; the token tests read tokens.css as text.
          css: { include: [/\/src\/styles\/tokens\.css/] },
        },
      },
      {
        test: {
          name: 'browser',
          include: ['src/**/*.test.tsx'],
          setupFiles: ['./src/test/setup.ts'],
          browser: {
            enabled: true,
            headless: true,
            // Without it a test that looks for a missing element fails only after 15 seconds.
            provider: playwright({ actionTimeout: 2000 }),
            instances: [{ browser: 'chromium' }],
            viewport: { width: 1280, height: 800 },
            // The images would land in `src/`, next to the tests.
            screenshotFailures: false,
            commands: { emulateColorScheme, emulateReducedMotion },
          },
        },
      },
    ],
  },
});
