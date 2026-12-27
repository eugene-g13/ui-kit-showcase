import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Of two conflicting classes tailwind-merge keeps the later one, so a `className` passed to a component
// overrides the component's own classes instead of depending on their order in the generated CSS.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
