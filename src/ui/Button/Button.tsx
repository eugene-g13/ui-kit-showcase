import { Button as BaseButton } from '@base-ui/react/button';

import { cn } from '@/lib/cn';

import { buttonStyles } from './Button.styles';

interface ButtonProps extends Omit<BaseButton.Props, 'className'> {
  /** `primary` is the main action of a view, one per view. `danger` is for actions that destroy data. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** `sm` is for dense places, such as tables and toolbars. */
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Runs an action through `onClick`. To open another page, use a link.
 * `type="submit"` is possible but not recommended in this UI kit: see Form for the reason.
 */
export const Button = ({ variant = 'primary', size = 'md', className, ...props }: ButtonProps) => {
  return <BaseButton className={cn(buttonStyles({ variant, size }), className)} {...props} />;
};
