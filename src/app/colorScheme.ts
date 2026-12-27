// oxlint-disable local/file-named-after-export -- The functions share the meta element, the storage key and the listeners, so they stay in one module.
import { useSyncExternalStore } from 'react';

type ColorScheme = 'light' | 'dark';
export type ColorSchemePreference = ColorScheme | 'system';

// The inline script in index.html reads the same key before the first paint.
export const COLOR_SCHEME_STORAGE_KEY = 'color-scheme';

const SYSTEM_DARK_QUERY = '(prefers-color-scheme: dark)';
const listeners = new Set<() => void>();

function isColorScheme(value: unknown): value is ColorScheme {
  return value === 'light' || value === 'dark';
}

function getMeta() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) throw new Error('index.html must contain <meta name="color-scheme">');
  return meta;
}

// The meta is the single source of truth: CSS maps its content to `color-scheme`.
export function getColorSchemePreference(): ColorSchemePreference {
  const content = getMeta().content;
  return isColorScheme(content) ? content : 'system';
}

function applyPreference(preference: ColorSchemePreference) {
  getMeta().content = preference === 'system' ? 'light dark' : preference;
  for (const listener of listeners) listener();
}

export function setColorSchemePreference(preference: ColorSchemePreference) {
  try {
    if (preference === 'system') localStorage.removeItem(COLOR_SCHEME_STORAGE_KEY);
    else localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, preference);
  } catch {
    // Storage can be blocked; the choice still applies to the open page.
  }
  applyPreference(preference);
}

// Keeps tabs in sync. `key` is null when another tab clears the whole storage.
function handleStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== COLOR_SCHEME_STORAGE_KEY) return;
  applyPreference(isColorScheme(event.newValue) ? event.newValue : 'system');
}

function subscribeToPreference(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', handleStorage);
  };
}

export function useColorSchemePreference() {
  return useSyncExternalStore(subscribeToPreference, getColorSchemePreference);
}

function subscribeToSystem(listener: () => void) {
  const query = window.matchMedia(SYSTEM_DARK_QUERY);
  query.addEventListener('change', listener);
  return () => {
    query.removeEventListener('change', listener);
  };
}

function getSystemColorScheme(): ColorScheme {
  return window.matchMedia(SYSTEM_DARK_QUERY).matches ? 'dark' : 'light';
}

export function useSystemColorScheme() {
  return useSyncExternalStore(subscribeToSystem, getSystemColorScheme);
}
