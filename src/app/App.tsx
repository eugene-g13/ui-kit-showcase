import { TokensPage } from '@/docs/pages/TokensPage';
import { cn } from '@/lib/cn';

import { ColorSchemeSwitcher } from './ColorSchemeSwitcher';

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

export const App = () => {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border">
        <div
          className={cn(
            'mx-auto flex max-w-5xl flex-wrap items-center justify-between',
            'gap-3 px-4 py-3 sm:px-6',
          )}
        >
          <p className="font-semibold">UI Kit Showcase</p>
          <ColorSchemeSwitcher />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-accent-fg">Work in progress</p>
          <h1 className="text-4xl font-semibold text-balance">UI Kit Showcase</h1>
          <p className="max-w-2xl text-lg text-pretty text-fg-muted">
            A personal design system and the apps built with it.
          </p>
        </div>

        <TokensPage />

        <section aria-labelledby="upcoming-heading" className="flex flex-col gap-4">
          <h2 id="upcoming-heading" className="text-3xl font-semibold">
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
      </main>
    </div>
  );
};
