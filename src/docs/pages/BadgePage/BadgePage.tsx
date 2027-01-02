import { PageHeader } from '@/docs/components/PageHeader';
import { Subsection } from '@/docs/components/Subsection';
import { Badge } from '@/ui/Badge';

import { BadgeTableExample } from './examples/BadgeTableExample';

const statuses = [
  { variant: 'neutral', label: 'Draft', usage: 'Nothing has happened yet, or nothing needs attention.' },
  { variant: 'accent', label: 'New', usage: 'Something to notice that is neither good nor bad.' },
  { variant: 'success', label: 'Shipped', usage: 'It went well, or it is done.' },
  { variant: 'warning', label: 'Low stock', usage: 'It works for now, but someone should look at it.' },
  { variant: 'danger', label: 'Cancelled', usage: 'It failed, stopped or ran out.' },
] as const;

const colors = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
] as const;

export const BadgePage = () => {
  return (
    <div className="flex flex-col gap-12">
      <PageHeader title="Badge">
        A short label for a status or a category. It does nothing when clicked: to run an action, use a
        button.
      </PageHeader>

      <Subsection id="statuses-heading" title="Statuses">
        <p className="max-w-2xl text-fg-muted">
          These variants are named after their meaning. The text still says it in words, because not everyone
          sees the color.
        </p>
        <ul className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-4">
          {statuses.map(({ variant, label, usage }) => (
            <li key={variant} className="col-span-full grid grid-cols-subgrid items-center">
              <Badge variant={variant} className="justify-self-start">
                {label}
              </Badge>
              <span className="text-sm text-fg-muted">
                <code className="font-mono text-fg">{variant}</code>
                <br />
                {usage}
              </span>
            </li>
          ))}
        </ul>
      </Subsection>

      <Subsection id="colors-heading" title="Colors">
        <p className="max-w-2xl text-fg-muted">
          Plain colors have no meaning and only tell categories apart. Take a few that are far from each
          other: neighbors, such as violet and purple, look almost the same.
        </p>
        <div className="flex max-w-2xl flex-wrap gap-2">
          {colors.map((color) => (
            <Badge key={color} variant={color}>
              {color}
            </Badge>
          ))}
        </div>
      </Subsection>

      <Subsection id="shapes-heading" title="Shapes">
        <div className="flex flex-wrap gap-3">
          <Badge variant="accent" shape="pill">
            pill
          </Badge>
          <Badge variant="accent" shape="rounded">
            rounded
          </Badge>
        </div>
      </Subsection>

      <Subsection id="table-heading" title="In a table">
        <p className="max-w-2xl text-fg-muted">
          When a category and a status stand side by side, give them different shapes, so that they are not
          mistaken for each other.
        </p>
        <BadgeTableExample />
      </Subsection>
    </div>
  );
};
