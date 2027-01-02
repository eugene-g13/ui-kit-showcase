import { PageHeader } from '@/docs/components/PageHeader';
import { Subsection } from '@/docs/components/Subsection';
import { Spinner } from '@/ui/Spinner';

export const SpinnerPage = () => {
  return (
    <div className="flex flex-col gap-12">
      <PageHeader title="Spinner">
        Shows that something is running when nobody knows how long it will take. A button has its own spinner:
        turn on its loading state.
      </PageHeader>

      <Subsection id="sizes-heading" title="Sizes">
        <p className="max-w-2xl text-fg-muted">
          Small is 16&nbsp;px, for a line of text or a button. Medium is 24&nbsp;px, for an area that is still
          empty.
        </p>
        <div className="flex items-center gap-6">
          <Spinner size="sm" label="Small example" />
          <Spinner size="md" label="Medium example" />
        </div>
      </Subsection>

      <Subsection id="color-heading" title="Color">
        <p className="max-w-2xl text-fg-muted">The spinner takes the color of the text around it.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <p className="flex items-center gap-2">
            <Spinner size="sm" /> Loading orders
          </p>
          <p className="flex items-center gap-2 text-fg-muted">
            <Spinner size="sm" /> Checking stock
          </p>
          <p className="flex items-center gap-2 text-accent-fg">
            <Spinner size="sm" /> Syncing
          </p>
        </div>
      </Subsection>

      <Subsection id="accessibility-heading" title="Accessibility">
        <ul className="flex max-w-2xl list-disc flex-col gap-2 pl-5 text-fg-muted">
          <li>
            Alone on the screen, the spinner needs a <code className="font-mono text-sm text-fg">label</code>:
            it tells screen readers what is loading.
          </li>
          <li>
            Next to a text that says the same, leave the label out, and screen readers skip the spinner.
          </li>
          <li>When the system asks for less motion, the ring does not turn. It fades in and out instead.</li>
        </ul>
      </Subsection>
    </div>
  );
};
