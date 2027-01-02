import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  // The names of our duration tokens: tailwind-merge knows only numbers, such as `duration-200`.
  extend: { classGroups: { duration: [{ duration: ['fast', 'base', 'slow'] }] } },
});

// Of two conflicting classes tailwind-merge keeps the later one, so a `className` passed to a component
// overrides the component's own classes instead of depending on their order in the generated CSS.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
