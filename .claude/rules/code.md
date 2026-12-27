# Code rules

> The files in this folder are copies of my templates from dev-standards. Do not edit them in a project: what is different there
> is written in its CLAUDE.md, which wins.

## Formatting and verification

- Oxfmt formats the code and sorts the imports, instead of Prettier. The settings are in `.oxfmtrc.jsonc`. Never format or
  arrange imports by hand: run `npx oxfmt <paths>` on the files you touched.
- An import that your own edit makes unused is dropped in the same edit; others are removed in one pass before the
  commit, from the lint output.
- After a change run the linter and the type check.
- Before a commit run `npm run knip`: it finds files, exports and packages that nobody uses. It only warns and never stops
  a commit. Delete only what your own change has left behind; the rest is the developer's decision.
- The commands here are for npm. When `packageManager` in `package.json` or the lock file names another manager, use its
  equivalent: `pnpm exec oxfmt`, not `npx oxfmt`.

## Comments and language

- All code is in English: identifiers, string literals, test data. Other languages appear only as translation values.
- Comments are in English, start with a capital letter and end each sentence with a period.
- Comment the why wherever the code cannot show it: the reason for an unusual API or workaround (`dangerouslySetInnerHTML`,
  a `setTimeout`, a disabled lint rule) or a domain fact the code relies on. Name the real reason, not the mechanics.
  Write it to be understood at first reading; its length does not matter.
- A comment over a flag or a piece of state says what sets it and what would go wrong without it:
  `// Set on save: the link tree opens only after the document dialog has closed, so the two dialogs never overlap.`,
  not `// The saved document is shown in the tree once its dialog has closed.`, which only retells what happens.
- A comment that restates the code or describes a visual choice is noise, and so is the story of which alternatives were
  weighed: that belongs in the merge request.

## TypeScript

- An object is an `interface`: component props, models. `type` only where `interface` cannot express it: unions, tuples,
  primitives, function types, mapped and conditional types, results of utility types, types taken from a schema.
- Props that extend other props use `extends`, not `&`: `extends` reports a field with a conflicting type at once, `&` stays
  silent. To replace such a field: `interface InputProps extends Omit<ComponentProps<'input'>, 'size'>`.
- A nested object of a domain model is its own `interface` in its own file, even while only one model uses it. No inline
  object types in models.
- A `switch` over a union has a `case` for every value, `null` included, and ends with a `default` that holds
  `status satisfies never;`.
- No `!` and no unsafe `as`: check the value or fix its type. An `!` is always agreed with the developer: ask before writing
  it, and name every `!` in the report on the work. Where a library leaves no other way than `as`, disable the lint rule for
  that line and comment why.

## Functions

- Components are arrow function constants: `const Foo = () => ...`.
- Module-level functions — utils, helpers, type guards — are declarations: `export function foo() {}`.
- Callbacks, handlers and any function defined inside another function are arrow functions.
- Actions such as `addPlace` are plain functions, and JSX calls them through an inline arrow:
  `onClick={() => addPlace(id)}`. A curried handler (`handleDeleteClick = (id) => () => ...`) only for a `handleXxx`
  function that serves solely as an event handler.
- (React) Logic that renders nothing (polling, a subscription that shows notifications) is a hook, not a component that
  returns `null`. A hook that must sometimes be off takes an `enabled` option.

## Files

- One exported function, component or type per file, and the file is named exactly after it: `isChunkLoadError.ts`
  exports `isChunkLoadError`. A helper function too small for its own file may stay in the file that uses it, preferably
  not exported. A component always has its own file, even a small private one. The props type of a component
  (`ButtonProps`) may be exported from the component's file.
- Several files of one concept go into a folder named after the concept, with a small `index.ts` that re-exports what the
  rest of the project needs: `Button/index.ts`.
- No shared `index.ts` for everything (`ui/index.ts`, `components/index.ts`): import from the folder of the component,
  `import { Button } from '@/ui/Button'`. For one button a shared file loads the whole set in development and in tests, it
  can put rarely used components into the first bundle, and it makes circular imports likely. The entry of a published
  library is the only exception.
- Files of one folder import each other directly, never through the `index.ts` of their own folder. A circular import can
  crash the app at start («Cannot access … before initialization»), and TypeScript does not report it. The linter does:
  `import/no-cycle`.
- A folder built around one main component is named exactly after it: `Suppliers/Suppliers.tsx`.
- A test sits next to the file it tests and has the same name: `isChunkLoadError.test.ts`.
- An export, or a line of an `index.ts`, appears together with its first consumer outside the file or folder, never for
  later.

## Naming

- A component that shows a collection is named in the plural, without the `List` suffix: `Suppliers`. Its row is named
  after the component, not after the model: `SupplierTableRow`. `List` stays in the models of a list endpoint and in
  generic UI lists (`CheckboxList`).
- The suffix `Base` belongs only to an interface that exists solely for other interfaces to extend it: `DriverBase`.
- A component that is a button with an icon and no text is named `…IconButton`, like the MUI component it renders:
  `DeleteIconButton`.
- When field names differ between a source object and the target, rename them in a destructuring line and pass the
  shorthand object: `const { inn: carrierInn } = legal; … source: { carrierInn }`. Documentation and examples keep the
  explicit form, to show that a mapping happens.

## UI components

- A component that the project's UI kit has is imported from the kit, never straight from the underlying library.

## Tables

- A document opens from a link in its identifying cell, such as the number. A row has no click handler by default: it is
  not focusable, competes with the other actions of the row and breaks text selection. Row hover stays.
- New virtualized lists, tables and grids use `@tanstack/react-virtual`: it is headless, so a table keeps its own markup.

## Styling

- A CRM or an admin panel is built on MUI with `styled(...)`: it needs ready tables, date pickers and autocompletes. A site
  or a landing page is built on Tailwind.
- Colors, spacing, shadows and radii come from the design tokens of the project (its theme or CSS variables), never
  hardcoded in a component.
- Component sizes (width, height, min/max) are in rem, so they grow with the user's font size; px stays for borders and
  fixed-size assets.

## Constants and limits

- Debounce delays and popup offsets come from shared constants and one shared `useDebounce` hook, never local numbers.
- A number that the backend decides (a row limit, a file size limit) is not written in code, comments or UI texts: it
  can change on the server. A text takes the number from the response. Mocks are the exception: they play the server.

## UI texts and localization

- One translation key per place in the interface: never reuse a key only because its text matches, so a later change of
  the text there does not change other screens.
- Final period: a short phrase or a single label-like sentence has none («Shown 20 of 501»); with two or more sentences
  every sentence ends with a period, the last one too.

## Git workflow

- Branches: `<type>/<ticket>/<area>--<section>--<description>`. Commit and merge request titles:
  `<Type> #<ticket>: <Area> > <Section> > <Description>`. Without a ticket, the ticket part is dropped from both.
- Types: `feature` adds or changes behavior; `bugfix` fixes a defect; `refactor` restructures code without changing
  behavior; `chore` covers tooling, config, dependencies and documentation, with no application code.
- Merge requests are squash-merged; bring the main branch in with a merge, never rebase or force-push a shared branch.
- A file that is moved and heavily edited goes in two merge requests, the move first, so its history survives the squash.
- The text of a task lives in the tracker. A merge request description is empty or holds notes for the reviewer.
- Formatting-only commits go to `.git-blame-ignore-revs`, and a reformat gets its own merge request.
