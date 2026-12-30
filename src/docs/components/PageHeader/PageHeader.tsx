import type { ReactNode } from 'react';

import { pageHeadingId } from './pageHeadingId';

const siteName = 'UI Kit Showcase';

interface PageHeaderProps {
  /** The heading of the page and the title of the browser tab. */
  title: string;
  /** The introduction under the heading. */
  children: ReactNode;
}

export const PageHeader = ({ title, children }: PageHeaderProps) => {
  return (
    <div className="flex flex-col items-start gap-3">
      {/* The browser tab title. On the page this tag is not here, as it is in the code: React moves it into
          <head>, above the default title from index.html. */}
      <title>{title === siteName ? siteName : `${title} | ${siteName}`}</title>
      <h1 id={pageHeadingId} tabIndex={-1} className="text-4xl font-semibold text-balance">
        {title}
      </h1>
      <p className="max-w-2xl text-lg text-pretty text-fg-muted">{children}</p>
    </div>
  );
};
