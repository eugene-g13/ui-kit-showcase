import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';

import { installMatchMedia, resetMatchMedia } from './matchMedia';

installMatchMedia();

beforeEach(() => {
  // index.html ships this meta; the color scheme code reads and writes it.
  const meta = document.createElement('meta');
  meta.name = 'color-scheme';
  meta.content = 'light dark';
  document.head.append(meta);
});

afterEach(() => {
  cleanup();
  document.head.replaceChildren();
  localStorage.clear();
  resetMatchMedia();
});
