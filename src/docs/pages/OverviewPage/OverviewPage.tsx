import { Link } from '@tanstack/react-router';

import { PageHeader } from '@/docs/components/PageHeader';

const ready = [
  {
    to: '/tokens',
    title: 'Design tokens',
    description: 'Colors, typography, spacing, shape and motion for the light and dark themes.',
  },
  {
    to: '/components/badge',
    title: 'Badge',
    description: 'A label for a status or a category: five statuses, seventeen colors and two shapes.',
  },
  {
    to: '/components/button',
    title: 'Button',
    description: 'Four variants, two sizes and a loading state, built on Base UI.',
  },
  {
    to: '/components/spinner',
    title: 'Spinner',
    description:
      'Shows that something is running. Turns, or only fades when the system asks for less motion.',
  },
] as const;

const upcoming = [
  {
    title: 'More components',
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
        <ul className="grid gap-3 sm:grid-cols-2">
          {ready.map(({ to, title, description }) => (
            <li key={to} className="rounded-lg border border-border bg-surface p-4">
              <h3 className="font-medium">
                <Link to={to} className="text-accent-fg underline underline-offset-4">
                  {title}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-fg-muted">{description}</p>
            </li>
          ))}
        </ul>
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
