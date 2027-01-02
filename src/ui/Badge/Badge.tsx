import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

import { badgeStyles } from './Badge.styles';

interface BadgeProps extends ComponentProps<'span'> {
  /**
   * For a status take a variant named after its meaning, such as `success`.
   * Plain colors, such as `teal`, only tell categories apart.
   */
  variant?: NonNullable<VariantProps<typeof badgeStyles>['variant']>;
  /** `rounded` is a rectangle with slightly rounded corners. */
  shape?: 'pill' | 'rounded';
}

/** A short label for a status or a category. Its text has to make sense without the color. */
export const Badge = ({ variant = 'neutral', shape = 'pill', className, ...props }: BadgeProps) => {
  return <span className={cn(badgeStyles({ variant, shape }), className)} {...props} />;
};
