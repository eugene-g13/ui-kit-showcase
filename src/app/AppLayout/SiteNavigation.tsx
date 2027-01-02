import { Link, type LinkProps } from '@tanstack/react-router';

import { cn } from '@/lib/cn';

interface SiteNavigationItem {
  to: LinkProps['to'];
  label: string;
}

const items: SiteNavigationItem[] = [
  { to: '/', label: 'Overview' },
  { to: '/tokens', label: 'Design tokens' },
  { to: '/components/badge', label: 'Badge' },
  { to: '/components/button', label: 'Button' },
  { to: '/components/spinner', label: 'Spinner' },
];

// One list for every width: a scrollable row under the header on narrow screens, a sidebar on wide ones.
export const SiteNavigation = () => {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        'border-b border-border',
        'lg:sticky lg:top-16 lg:w-56 lg:shrink-0 lg:self-start lg:border-b-0 lg:py-12',
      )}
    >
      <ul className="flex overflow-x-auto px-1 sm:px-3 lg:flex-col lg:px-0">
        {items.map(({ to, label }) => (
          <li key={to} className="shrink-0">
            <Link
              to={to}
              activeOptions={{ exact: true }}
              className={cn(
                'block border-b-2 border-transparent px-3 py-3 text-sm font-medium text-fg-muted',
                'transition-colors hover:text-fg lg:border-b-0 lg:border-l-2 lg:py-2',
                // Inside the link: the scrollable row would cut off an outline around it.
                'focus-visible:-outline-offset-2',
                'aria-[current=page]:border-accent-fg aria-[current=page]:text-accent-fg',
              )}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
