import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

import { spinnerStyles } from './Spinner.styles';

interface SpinnerProps extends Omit<ComponentProps<'svg'>, 'children'> {
  /** `sm` fits a line of text or a button. */
  size?: 'sm' | 'md';
  /** What is loading, for screen readers. Leave it out when the text next to the spinner already says it. */
  label?: string;
}

/** Shows that something is running when nobody knows how long it will take. It has the color of the text around it. */
export const Spinner = ({ size = 'md', label, className, ...props }: SpinnerProps) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      className={cn(spinnerStyles({ size }), className)}
      {...(label ? { role: 'progressbar', 'aria-label': label } : { 'aria-hidden': true })}
      {...props}
    >
      <circle cx="12" cy="12" r="9" className="opacity-25" />
      <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
    </svg>
  );
};
