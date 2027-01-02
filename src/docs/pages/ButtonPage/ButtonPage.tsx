import { PageHeader } from '@/docs/components/PageHeader';
import { Subsection } from '@/docs/components/Subsection';
import { Button } from '@/ui/Button';

import { ButtonLoadingExample } from './examples/ButtonLoadingExample';

const variants = [
  { variant: 'primary', label: 'Create order', usage: 'The main action of a view, one per view.' },
  { variant: 'secondary', label: 'Export', usage: 'Every other action that should stay easy to find.' },
  {
    variant: 'ghost',
    label: 'Cancel',
    usage: 'A quiet action in a toolbar, a table row or next to a main one.',
  },
  { variant: 'danger', label: 'Delete order', usage: 'An action that destroys data.' },
] as const;

export const ButtonPage = () => {
  return (
    <div className="flex flex-col gap-12">
      <PageHeader title="Button">
        Runs an action, such as saving, opening or deleting. To take people to another page, use a link.
      </PageHeader>

      <Subsection id="variants-heading" title="Variants">
        <ul className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-4">
          {variants.map(({ variant, label, usage }) => (
            <li key={variant} className="col-span-full grid grid-cols-subgrid items-center">
              <Button variant={variant} className="justify-self-start">
                {label}
              </Button>
              <span className="text-sm text-fg-muted">
                <code className="font-mono text-fg">{variant}</code>
                <br />
                {usage}
              </span>
            </li>
          ))}
        </ul>
      </Subsection>

      <Subsection id="sizes-heading" title="Sizes">
        <p className="max-w-2xl text-fg-muted">
          Small is 32&nbsp;px high, for dense places such as tables. Medium is 40&nbsp;px high and grows to
          44&nbsp;px on a touch screen.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
        </div>
      </Subsection>

      <Subsection id="loading-heading" title="Loading">
        <p className="max-w-2xl text-fg-muted">
          While an action is running, the button shows a spinner and ignores clicks, so nothing is sent twice.
          It keeps its width and focus. Click the first one to see it.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLoadingExample />
          {variants.map(({ variant, label }) => (
            <Button key={variant} variant={variant} loading>
              {label}
            </Button>
          ))}
        </div>
      </Subsection>

      <Subsection id="disabled-heading" title="Disabled">
        <p className="max-w-2xl text-fg-muted">
          A disabled button leaves the Tab order. With{' '}
          <code className="font-mono text-sm text-fg">focusableWhenDisabled</code> it stays there, so focus is
          not lost when a button turns itself off.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {variants.map(({ variant, label }) => (
            <Button key={variant} variant={variant} disabled>
              {label}
            </Button>
          ))}
          <Button variant="secondary" disabled focusableWhenDisabled>
            Still focusable
          </Button>
        </div>
      </Subsection>
    </div>
  );
};
