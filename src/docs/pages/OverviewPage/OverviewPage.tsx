import { Link } from '@tanstack/react-router';

import { PageHeader } from '@/docs/components/PageHeader';

const upcoming = [
  {
    title: 'Components',
    description: 'Accessible components on Base UI primitives, documented in every state.',
  },
  {
    title: 'Warehouse & Orders',
    description: 'A demo app with a 10,000-row virtualized table, an order drawer and validated forms.',
  },
];

export const OverviewPage = () => {
  return (
    <div className="flex flex-col gap-12">
      <PageHeader title="UI Kit Showcase">
        A personal design system and the apps built with it. Work in progress.
      </PageHeader>

      <section aria-labelledby="ready-heading" className="flex flex-col gap-4">
        <h2 id="ready-heading" className="text-2xl font-semibold">
          Ready
        </h2>
        <div className="rounded-lg border border-border bg-surface p-4">
          <h3 className="font-medium">
            <Link to="/tokens" className="text-accent-fg underline underline-offset-4">
              Design tokens
            </Link>
          </h3>
          <p className="mt-1 text-sm text-fg-muted">
            Colors, typography, spacing, shape and motion for the light and dark themes.
          </p>
        </div>
      </section>

      <section aria-labelledby="upcoming-heading" className="flex flex-col gap-4">
        <h2 id="upcoming-heading" className="text-2xl font-semibold">
          Coming next
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {upcoming.map((item) => (
            <li key={item.title} className="rounded-lg border border-border bg-surface p-4">
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-1 text-sm text-fg-muted">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
