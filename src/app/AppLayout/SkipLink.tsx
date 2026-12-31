import { pageHeadingId } from '@/docs/components/PageHeader';
import { cn } from '@/lib/cn';

/**
 * For people who move through the site with the keyboard: Tab, then Enter, and they are past the header and the
 * navigation, which repeat on every page. It stays hidden until it takes focus: with a mouse nobody needs it,
 * and it would only take up space.
 */
export const SkipLink = () => {
  return (
    <a
      href={`#${pageHeadingId}`}
      className={cn(
        'sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20',
        'focus:rounded-md focus:border focus:border-border-strong focus:bg-surface focus:px-4 focus:py-2',
        'focus:font-medium',
      )}
    >
      Skip to content
    </a>
  );
};
