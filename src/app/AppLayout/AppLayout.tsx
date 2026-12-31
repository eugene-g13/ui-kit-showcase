import { Link, Outlet } from '@tanstack/react-router';

import { ColorSchemeSwitcher } from '@/app/ColorSchemeSwitcher';
import { cn } from '@/lib/cn';

import { SiteNavigation } from './SiteNavigation';
import { SkipLink } from './SkipLink';
import { useFocusPageHeading } from './useFocusPageHeading';

export const AppLayout = () => {
  useFocusPageHeading();

  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />

      {/* Sticky only on wide screens: on a phone it would take too much of the height. */}
      <header className="border-b border-border bg-bg lg:sticky lg:top-0 lg:z-10 lg:h-16">
        <div
          className={cn(
            'mx-auto flex h-full max-w-7xl flex-wrap items-center justify-between',
            'gap-3 px-4 py-3 sm:px-6',
          )}
        >
          <Link to="/" className="py-1 font-semibold">
            UI Kit Showcase
          </Link>
          <ColorSchemeSwitcher />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col lg:flex-row lg:gap-12 lg:px-6">
        <SiteNavigation />
        <main className="min-w-0 flex-1 px-4 py-12 sm:px-6 lg:px-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
