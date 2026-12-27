import { cn } from '@/lib/cn';
import { designTokens } from '@/styles/designTokens';

import { themeTokens } from './helpers/themeTokens';
import { toPixels } from './helpers/toPixels';
import { SchemeSwatch } from './SchemeSwatch';
import { Subsection } from './Subsection';

const { primitives, semanticColors } = designTokens;

const scales = Map.groupBy(
  [...primitives.keys()].flatMap((token) => {
    const match = /^--([a-z]+)-(\d+)$/.exec(token);
    return match?.[1] && match[2] ? [{ scale: match[1], step: match[2], token }] : [];
  }),
  (entry) => entry.scale,
);

const textSizes = themeTokens('--text-');
const fontWeights = themeTokens('--font-weight-');
const radii = themeTokens('--radius-');
const shadows = themeTokens('--shadow-');
const motion = [...themeTokens('--transition-duration-'), ...themeTokens('--ease-')];
const spacingSteps = [1, 2, 3, 4, 6, 8, 12, 16];

export const TokensPage = () => {
  return (
    <section aria-labelledby="tokens-heading" className="flex flex-col gap-12">
      <div className="flex flex-col gap-2">
        <h2 id="tokens-heading" className="text-3xl font-semibold">
          Design tokens
        </h2>
        <p className="max-w-2xl text-pretty text-fg-muted">
          Primitive OKLCH scales feed semantic tokens. Components use only the semantic layer, and every color
          resolves for the light or dark scheme through <code>light-dark()</code>. Tests check the gamut of
          every primitive and the WCAG contrast of every pair.
        </p>
      </div>

      <Subsection id="scales-heading" title="Color scales">
        <div className="flex flex-col gap-6">
          {[...scales].map(([scale, steps]) => (
            <div key={scale} className="flex flex-col gap-2">
              <h4 className="text-sm font-medium capitalize">{scale}</h4>
              <ol className="grid grid-cols-[repeat(auto-fill,minmax(3rem,1fr))] gap-2">
                {steps.map(({ step, token }) => (
                  <li key={token} className="flex flex-col gap-1">
                    <span
                      aria-hidden="true"
                      className="h-10 rounded-md border border-border"
                      style={{ backgroundColor: `var(${token})` }}
                    />
                    <span className="text-xs text-fg-muted tabular-nums">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Subsection>

      <Subsection id="semantic-heading" title="Semantic colors">
        <section
          aria-labelledby="semantic-caption"
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- On a narrow screen the table scrolls inside this section, and keyboard users can scroll it only once it takes focus. The rule does not see that a labelled section is a region.
          tabIndex={0}
          className="overflow-x-auto rounded-lg border border-border"
        >
          <table className="w-full text-left text-sm">
            <caption id="semantic-caption" className="sr-only">
              Semantic colors and the primitive each one uses per scheme
            </caption>
            <thead className="bg-bg-subtle text-fg-muted">
              <tr>
                <th scope="col" className="px-4 py-2 font-medium">
                  Token
                </th>
                <th scope="col" className="px-4 py-2 font-medium">
                  Light
                </th>
                <th scope="col" className="px-4 py-2 font-medium">
                  Dark
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {semanticColors.map(({ name, light, dark }) => (
                <tr key={name}>
                  <th scope="row" className="px-4 py-2 font-mono text-xs font-normal whitespace-nowrap">
                    {name}
                  </th>
                  <td className="px-4 py-2">
                    <SchemeSwatch token={name} primitive={light} scheme="light" />
                  </td>
                  <td className="px-4 py-2">
                    <SchemeSwatch token={name} primitive={dark} scheme="dark" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </Subsection>

      <Subsection id="typography-heading" title="Typography">
        <ul className="divide-y divide-border sm:grid sm:grid-cols-[max-content_1fr] sm:gap-x-6">
          {textSizes.map(({ name, token, value }) => (
            <li
              key={token}
              className={cn(
                'flex flex-col py-3 max-sm:gap-1',
                'sm:col-span-full sm:grid sm:grid-cols-subgrid sm:items-baseline',
              )}
            >
              <span className="font-mono text-xs text-fg-muted">
                text-{name} · {toPixels(value)}px
              </span>
              <span
                style={{
                  fontSize: `var(${token})`,
                  lineHeight: `var(${token}--line-height)`,
                  letterSpacing: `var(${token}--letter-spacing, normal)`,
                }}
              >
                Order #10482 is ready to ship
              </span>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-6">
          {fontWeights.map(({ name, token, value }) => (
            <li key={token} style={{ fontWeight: `var(${token})` }}>
              {name} <span className="text-fg-muted tabular-nums">{value}</span>
            </li>
          ))}
        </ul>
      </Subsection>

      <Subsection id="spacing-heading" title="Spacing">
        <p className="text-sm text-fg-muted">A 4 px base: utilities take whole steps, so p-4 is 16 px.</p>
        <ul className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2">
          {spacingSteps.map((step) => (
            <li key={step} className="col-span-full grid grid-cols-subgrid items-center">
              <span className="font-mono text-xs text-fg-muted tabular-nums">
                {step} · {step * 4}px
              </span>
              <span
                aria-hidden="true"
                className="h-2 rounded-sm bg-accent"
                style={{ width: `calc(var(--spacing) * ${String(step)})` }}
              />
            </li>
          ))}
        </ul>
      </Subsection>

      <Subsection id="shape-heading" title="Radius and shadow">
        <ul className="flex flex-wrap gap-6">
          {radii.map(({ name, token, value }) => (
            <li key={token} className="flex flex-col items-center gap-2">
              <span
                aria-hidden="true"
                className="size-16 border border-border-strong bg-bg-subtle"
                style={{ borderRadius: `var(${token})` }}
              />
              <span className="font-mono text-xs text-fg-muted">
                {name} · {toPixels(value)}px
              </span>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-6">
          {shadows.map(({ name, token }) => (
            <li key={token} className="flex flex-col items-center gap-2">
              <span
                aria-hidden="true"
                className="size-16 rounded-lg border border-border bg-surface"
                style={{ boxShadow: `var(${token})` }}
              />
              <span className="font-mono text-xs text-fg-muted">shadow-{name}</span>
            </li>
          ))}
        </ul>
      </Subsection>

      <Subsection id="motion-heading" title="Motion">
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          {motion.map(({ token, value }) => (
            <div key={token} className="contents">
              <dt className="font-mono text-xs leading-5 text-fg-muted">{token}</dt>
              <dd className="font-mono text-xs leading-5">{value}</dd>
            </div>
          ))}
        </dl>
      </Subsection>
    </section>
  );
};
