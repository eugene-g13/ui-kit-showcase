# UI Kit Showcase

Personal UI kit and the "Warehouse & Orders" demo app. A public portfolio project: code quality, accessibility
and visual detail are the product. Stages and decisions: `ROADMAP.md`.

The code rules are in `.claude/rules/`: copies of my templates, not edited here. What is different in this
project is under «Exceptions» below and wins over them.

## Commands

- Development: `pnpm dev`, at http://localhost:5173.
- Build: `pnpm build`, a type check and the production build into `dist/`. `pnpm preview` builds, then serves
  `dist/` through Wrangler the way Cloudflare does (SPA fallback, `_headers`).
- Lint: `pnpm lint`. Format: `pnpm format`, check only: `pnpm format:check`.
  Type check: `pnpm typecheck`. Unused code: `pnpm knip`.
- Tests: `pnpm test` (single run), `pnpm test:watch`.

Before reporting work as done, run
`pnpm typecheck && pnpm lint && pnpm format:check && pnpm test && pnpm build`.

## Versions

Known version holds:

- `@babel/core` stays on 7: babel-plugin-react-compiler is built for Babel 7.
- TanStack Form stays on v1 until v2 is stable.
- Browser support is Baseline Widely available, pinned as `browserTargets` in `vite.config.ts`. Tailwind's own
  optimizer is off (`optimize: false`) because its targets are fixed and older: with them Lightning CSS
  rewrites `light-dark()` into a polyfill that breaks scoped color schemes.

Re-check these holds when upgrading.

## Architecture

- `src/ui/`: the kit, only component folders, each named after its component:
  `src/ui/Button/Button.tsx`, `Button.test.tsx`, `index.ts`.
- Compound components follow Base UI: one part per file (`Dialog/DialogPopup.tsx`), `Dialog/index.parts.ts`
  gives the parts their short names (`export { DialogPopup as Popup } from './DialogPopup'`), and
  `Dialog/index.ts` has `export * as Dialog from './index.parts'`.
  Usage: `import { Dialog } from '@/ui/Dialog'`, then `<Dialog.Root>`.
- `src/ui/Form/`: the only place that binds the kit's fields to TanStack Form (`createFormHook`). Field
  components know nothing about the form library, so replacing it touches only this folder and the forms.
- `src/styles/`: `index.css` entry, design tokens (`tokens.css`) and the Tailwind `@theme` mapping.
- `src/lib/`: code that knows nothing about this project, used by the kit and the app alike: `cn.ts`.
- `src/docs/`: documentation pages and docs-only components.
- `src/demo/`: Warehouse & Orders demo (data, features, pages).
- `src/routes/`: thin route files; pages live in `docs/` and `demo/`. The router plugin writes
  `src/routeTree.gen.ts` from them during `pnpm dev` and `pnpm build`: commit it, never edit it.
- `src/app/`: app shell, layouts, providers.
- `src/test/`: test setup and shared test helpers.

Import boundaries are enforced by Oxlint (`.oxlintrc.jsonc`); its messages give the reasons.

## Exceptions from the rules

- Route files in `src/routes/` are named after the URL, as TanStack Router
  requires (`__root.tsx`, `orders.tsx`).
- A module whose functions share state or build on each other keeps them together, with a file-level disable
  of `local/file-named-after-export` and its reason.

## Hard rules

- English everywhere: code, identifiers, comments, UI copy, docs.
- No new dependencies without the owner's approval.
- All components are original. Never copy code or markup from shadcn/ui, Tailwind Plus, Radix Themes, MUI or
  any other kit, paid or free. Base UI is used only as headless primitives.
- Every stage leaves the deployed site working and presentable.

## Git

- Areas, the first part after the type: `UI kit`, `Docs`, `Demo`, `App`, `Tooling`.

## Tokens and styling

- Tokens live in `src/styles/tokens.css`; its header explains the two layers.
- Components use semantic tokens only: no primitive scales, no raw color values.
- Semantic colors are `light-dark(var(--primitive), var(--primitive))` and follow `color-scheme`. The page
  uses `light dark` (system); a theme override pins `<meta name="color-scheme">` (`src/app/colorScheme.ts` and
  the inline script in `index.html`), and `index.css` maps it back. Components never use the `dark:` variant.
- To force a scheme on a subtree, put `scheme-light` or `scheme-dark` on an element that has its own
  background, and set inherited colors such as `color` again on that element.
- Tailwind's default palette, radii and shadows are reset: only the utilities from `tokens.css` exist.
  Any other class does nothing, and Oxlint reports it.
- Spacing uses integer steps of the 4px base (`p-1` = 4px), checked by Oxlint. For a justified exception
  disable the rule on that line and say why.
- Motion durations and easings come from tokens (`duration-fast|base|slow`, `ease-out|in|in-out`). Under
  `prefers-reduced-motion: reduce`, remove movement; short opacity fades at most. Handle it per component,
  next to the animation; no global kill switch.
- Numbers in tables use `tabular-nums`; format with `Intl`, no date or number libraries.

## Components

- Build on a Base UI primitive when one exists; style states through its data attributes (`data-disabled`,
  `data-open`, `data-highlighted`, ...).
- Every component accepts `className`, merged with `cn()` from `src/lib/cn.ts` (clsx + tailwind-merge).
- Support controlled and uncontrolled use where the primitive does.
- Cover states: default, hover, focus-visible, active, disabled; plus loading, error, empty where relevant.
- No props that exist only for documentation.

## Forms

- The kit adds two features in `src/ui/Form/`: ⌘Enter / Ctrl+Enter submits any form, and the submit button
  shows the shortcut (`aria-keyshortcuts`); a plain Enter in a complex form that no component used shows a
  hint how to submit, announced through a live region.

## Accessibility (WCAG 2.2 AA)

- Fully keyboard-operable; follow the WAI-ARIA APG pattern for each widget.
- Focus is always visible: ring from `--color-focus-ring`, at least 3:1 against adjacent colors.
  Draw it with `outline` (it survives forced colors mode), not `box-shadow`; `index.css` sets the
  default for every `:focus-visible`.
- Contrast: text at least 4.5:1 (large text 3:1); UI boundaries, focus and icons at least 3:1. Token pairs
  are verified by a token contrast test.
- Color is never the only carrier of meaning: pair it with text or an icon.
- Every input has a visible label; errors are linked via `aria-describedby` and announced.
- Pointer targets at least 24×24 px; 44×44 px for primary touch actions.
- Icon-only buttons require an accessible name, enforced by types.

## TypeScript

- Types for data come from zod schemas (`z.infer`); validate data at boundaries.

## Testing

- Query by role and accessible name; test behavior, not internals.
- Every component: `expectNoAxeViolations` from `@/test/expectNoAxeViolations` (both color schemes, contrast
  included), keyboard interaction, each documented state.
- Pure logic (filters, sorting, schemas, generators) gets unit tests.
- Anything that needs the router is rendered by address: `renderRoute('/tokens')` from `@/test/renderRoute`.

## Docs pages

- Every page starts with `PageHeader`: it sets the tab title, and its heading takes focus after a navigation.
- One page per component in `src/docs/pages/<Component>Page/`, such as `ButtonPage/ButtonPage.tsx`. Sections:
  overview, examples, states matrix, keyboard, props.
- Each example is a file in `examples/`, rendered and shown as code via a `?raw` import.
  Never duplicate example code by hand. Its name starts with the component: `ButtonLoadingExample`.

## Demo app

- Mock data is generated deterministically from a fixed seed.
- The mock API simulates latency and errors, so loading and error states are real.
- Table sorting and filters, and the open order, live in URL search params.

## Deployment

- Deployed by Workers Builds from GitHub: `main` to production, other branches to previews.
- Response headers live in `public/_headers`.
- If an API is added later, route only `/api/*` to a Worker (`run_worker_first`): Worker invocations are
  limited on the free plan, static assets are not.

## Definition of done

- the docs page shows every new variant and state;
- checked in light and dark themes, at 360 px and 1440+ px, keyboard only.

## Workflow

Work stage by stage per `ROADMAP.md`. After each stage, stop and report the changed
files and check results for review.
