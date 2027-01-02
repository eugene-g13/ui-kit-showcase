import { cva } from 'class-variance-authority';

export const buttonStyles = cva(
  [
    // The border is there even when it is transparent: in forced colors mode the system paints it, and the button
    // keeps its outline.
    'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent',
    'text-sm font-medium whitespace-nowrap transition-colors select-none data-disabled:cursor-default',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-accent text-on-accent',
          'not-data-disabled:hover:bg-accent-hover not-data-disabled:active:bg-accent-active',
        ],
        secondary: [
          'border-border-strong bg-surface text-fg',
          'not-data-disabled:hover:bg-bg-muted not-data-disabled:active:bg-bg-emphasis',
        ],
        ghost: 'text-fg not-data-disabled:hover:bg-bg-muted not-data-disabled:active:bg-bg-emphasis',
        danger: [
          'bg-danger text-on-danger',
          'not-data-disabled:hover:bg-danger-hover not-data-disabled:active:bg-danger-active',
        ],
      },
      size: {
        sm: 'h-8 px-3',
        // A finger is less precise than a mouse pointer: on a touch screen the button grows to 44px.
        md: 'h-10 px-4 pointer-coarse:h-11',
      },
      loading: {
        // A loading button is disabled too, but it keeps its colors: it is busy, not forbidden.
        false: 'data-disabled:text-fg-disabled',
      },
    },
    compoundVariants: [
      { variant: ['primary', 'danger'], loading: false, className: 'data-disabled:bg-bg-muted' },
      { variant: 'secondary', loading: false, className: 'data-disabled:border-border' },
    ],
  },
);

export const buttonContentStyles = cva('inline-flex items-center gap-2', {
  variants: {
    loading: {
      // Transparent, not removed: the content still gives the button its width and its name for screen readers.
      true: 'opacity-0',
    },
  },
});
