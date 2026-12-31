import { cva } from 'class-variance-authority';

export const schemeSwatchStyles = cva('size-6 shrink-0 rounded-md border border-border', {
  variants: {
    scheme: {
      light: 'scheme-light',
      dark: 'scheme-dark',
    },
  },
});
