import { cn } from '@/lib/cn';

import {
  type ColorSchemePreference,
  setColorSchemePreference,
  useColorSchemePreference,
  useSystemColorScheme,
} from './colorScheme';

interface ColorSchemeOption {
  value: ColorSchemePreference;
  label: string;
}

const options: ColorSchemeOption[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

// Temporary control for stage 1; the docs shell gets the kit version in stage 2.
export const ColorSchemeSwitcher = () => {
  const preference = useColorSchemePreference();
  const systemScheme = useSystemColorScheme();

  return (
    <fieldset className="flex items-center gap-1 rounded-lg border border-border bg-bg-subtle p-1">
      <legend className="sr-only">Theme</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            'relative cursor-pointer rounded-md border border-transparent px-3 py-1',
            'text-sm font-medium text-fg-muted transition-colors hover:text-fg',
            'has-checked:border-border-strong has-checked:bg-surface has-checked:text-fg',
            'has-focus-visible:outline-2 has-focus-visible:outline-offset-2',
            'has-focus-visible:outline-focus-ring',
          )}
        >
          <input
            type="radio"
            name="color-scheme"
            value={option.value}
            checked={preference === option.value}
            onChange={() => {
              setColorSchemePreference(option.value);
            }}
            className="sr-only"
          />
          {option.label}
          {option.value === 'system' && (
            <>
              {' '}
              <span className="font-normal text-fg-muted">({systemScheme})</span>
            </>
          )}
        </label>
      ))}
    </fieldset>
  );
};
