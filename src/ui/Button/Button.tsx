import { Button as BaseButton } from '@base-ui/react/button';
import { useId } from 'react';

import { cn } from '@/lib/cn';

import { Spinner } from '../Spinner';
import { buttonContentStyles, buttonStyles } from './Button.styles';

interface ButtonProps extends BaseButton.Props {
  /** `primary` is the main action of a view, one per view. `danger` is for actions that destroy data. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** `sm` is for dense places, such as tables and toolbars. */
  size?: 'sm' | 'md';
  /** The action is running: a spinner covers the text, and the button ignores clicks but keeps focus. */
  loading?: boolean;
  className?: string;
}

/**
 * Runs an action through `onClick`. To open another page, use a link.
 * `type="submit"` is possible but not recommended in this UI kit: see Form for the reason.
 */
export const Button = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  focusableWhenDisabled = false,
  className,
  children,
  ...props
}: ButtonProps) => {
  const contentId = useId();
  const statusId = useId();

  return (
    <BaseButton
      // Screen readers announce a new name of the focused button more reliably than new text inside it.
      aria-labelledby={loading && !props['aria-label'] ? `${contentId} ${statusId}` : undefined}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled || loading}
      className={cn(buttonStyles({ variant, size, loading }), className)}
      {...props}
    >
      <span id={contentId} className={buttonContentStyles({ loading })}>
        {children}
      </span>
      {loading && (
        <>
          <Spinner size="sm" className="absolute inset-0 m-auto" />
          <span id={statusId} className="sr-only">
            loading
          </span>
        </>
      )}
    </BaseButton>
  );
};
