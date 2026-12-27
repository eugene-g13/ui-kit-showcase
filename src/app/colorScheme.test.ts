import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { setSystemPrefersDark } from '@/test/matchMedia';

import indexHtml from '../../index.html?raw';
import {
  COLOR_SCHEME_STORAGE_KEY,
  getColorSchemePreference,
  setColorSchemePreference,
  useColorSchemePreference,
  useSystemColorScheme,
} from './colorScheme';

function metaContent() {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content;
}

function runInlineScript() {
  const script = new DOMParser()
    .parseFromString(indexHtml, 'text/html')
    .querySelector('head script:not([src])')?.textContent;
  if (!script) throw new Error('index.html has no inline color scheme script');
  // oxlint-disable-next-line typescript/no-implied-eval -- Runs the shipped script the way the browser does.
  new Function(script).call(undefined);
}

describe('color scheme preference', () => {
  it('follows the system by default', () => {
    expect(getColorSchemePreference()).toBe('system');
    expect(metaContent()).toBe('light dark');
  });

  it('pins and stores an explicit scheme', () => {
    setColorSchemePreference('dark');

    expect(metaContent()).toBe('dark');
    expect(localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe('dark');
  });

  it('returns to the system and forgets the stored scheme', () => {
    setColorSchemePreference('light');
    setColorSchemePreference('system');

    expect(metaContent()).toBe('light dark');
    expect(localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBeNull();
  });

  it('still applies the scheme when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    setColorSchemePreference('dark');

    expect(metaContent()).toBe('dark');
  });

  it('follows a change made in another tab', () => {
    const { result } = renderHook(() => useColorSchemePreference());

    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: COLOR_SCHEME_STORAGE_KEY, newValue: 'dark' }));
    });
    expect(result.current).toBe('dark');

    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: null }));
    });
    expect(result.current).toBe('system');
  });

  it('reports the current system scheme and its changes', () => {
    const { result } = renderHook(() => useSystemColorScheme());
    expect(result.current).toBe('light');

    act(() => {
      setSystemPrefersDark(true);
    });
    expect(result.current).toBe('dark');
  });
});

describe('inline script in index.html', () => {
  it('applies a stored scheme before the app loads', () => {
    localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, 'dark');

    runInlineScript();

    expect(metaContent()).toBe('dark');
  });

  it('ignores an unknown stored value', () => {
    localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, 'sepia');

    runInlineScript();

    expect(metaContent()).toBe('light dark');
  });

  it('does not throw when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    expect(runInlineScript).not.toThrow();
    expect(metaContent()).toBe('light dark');
  });
});
