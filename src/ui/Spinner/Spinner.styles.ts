import { cva } from 'class-variance-authority';

// With «reduce motion» on in the system nothing moves: the ring fades in and out instead of turning.
export const spinnerStyles = cva('shrink-0 animate-spin motion-reduce:animate-pulse', {
  variants: {
    size: {
      sm: 'size-4',
      md: 'size-6',
    },
  },
});
