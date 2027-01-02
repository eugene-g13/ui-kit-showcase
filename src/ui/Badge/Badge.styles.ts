import { cva } from 'class-variance-authority';

export const badgeStyles = cva(
  // The transparent border is for forced colors mode: the system paints it, and the badge keeps its shape.
  'inline-flex h-6 items-center border border-transparent px-2 text-xs font-medium whitespace-nowrap',
  {
    variants: {
      variant: {
        neutral: 'bg-bg-muted text-fg-muted',
        accent: 'bg-accent-subtle text-accent-fg',
        success: 'bg-success-subtle text-success-fg',
        warning: 'bg-warning-subtle text-warning-fg',
        danger: 'bg-danger-subtle text-danger-fg',

        red: 'bg-red-subtle text-red-fg',
        orange: 'bg-orange-subtle text-orange-fg',
        amber: 'bg-amber-subtle text-amber-fg',
        yellow: 'bg-yellow-subtle text-yellow-fg',
        lime: 'bg-lime-subtle text-lime-fg',
        green: 'bg-green-subtle text-green-fg',
        emerald: 'bg-emerald-subtle text-emerald-fg',
        teal: 'bg-teal-subtle text-teal-fg',
        cyan: 'bg-cyan-subtle text-cyan-fg',
        sky: 'bg-sky-subtle text-sky-fg',
        blue: 'bg-blue-subtle text-blue-fg',
        indigo: 'bg-indigo-subtle text-indigo-fg',
        violet: 'bg-violet-subtle text-violet-fg',
        purple: 'bg-purple-subtle text-purple-fg',
        fuchsia: 'bg-fuchsia-subtle text-fuchsia-fg',
        pink: 'bg-pink-subtle text-pink-fg',
        rose: 'bg-rose-subtle text-rose-fg',
      },
      shape: {
        pill: 'rounded-full',
        rounded: 'rounded-sm',
      },
    },
  },
);
