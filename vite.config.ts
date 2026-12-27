import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Baseline Widely available as of December 2026, from baseline-browser-mapping. The older
// defaults of Vite and Tailwind would rewrite light-dark() into a polyfill that resolves colors
// on :root, which breaks subtrees with their own color-scheme. Re-check when upgrading.
const browserTargets = ['chrome125', 'edge125', 'firefox127', 'safari17.5', 'ios17.5'];

export default defineConfig({
  plugins: [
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
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    restoreMocks: true,
    // Vitest blanks CSS imports by default; the token tests and docs read tokens.css as text.
    css: { include: [/\/src\/styles\/tokens\.css/] },
  },
});
