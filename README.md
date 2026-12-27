# UI Kit Showcase

A personal design system and the apps built with it: design tokens, accessible components on
[Base UI](https://base-ui.com) primitives, complex tables and forms, and a Warehouse & Orders demo.

> Work in progress. Stages and decisions are in [ROADMAP.md](ROADMAP.md).

## Stack

Vite, React 19 with React Compiler, TypeScript, Tailwind CSS v4, Base UI, TanStack Table, Virtual
and Router, zod, Vitest with component tests in a real browser. Hosted on Cloudflare Workers.

## Getting started

Requires Node 24 (see `.nvmrc`) and pnpm.

```sh
pnpm install
pnpm dev
```

Component tests run in headless Chromium. Install it once before `pnpm test`:

```sh
pnpm exec playwright install --only-shell chromium
```

| Script                        | What it does                                                 |
| ----------------------------- | ------------------------------------------------------------ |
| `pnpm dev`                    | Dev server at http://localhost:5173                          |
| `pnpm build`                  | Typecheck and production build into `dist/`                  |
| `pnpm preview`                | Build and serve `dist/` locally the way Cloudflare serves it |
| `pnpm test`                   | Run the test suite once                                      |
| `pnpm lint`, `pnpm typecheck` | Static checks                                                |
| `pnpm format`                 | Format with Oxfmt                                            |
| `pnpm knip`                   | Report unused files, exports and dependencies                |

## Deployment

The site is a static single-page app on Cloudflare Workers Static Assets. `wrangler.jsonc` serves
`dist/` and answers unknown paths with `index.html`, so client-side routes work on reload.
No Worker script runs, which keeps every request free.

Deploys run through Cloudflare Workers Builds:

1. In the Cloudflare dashboard, open **Workers & Pages**, select **Create application**, then **GitHub**.
   Authorize the Cloudflare GitHub app for this repository only.
2. Select the repository. Keep the Worker name `ui-kit-showcase`: it must match `name` in `wrangler.jsonc`.
3. Set the build command to `pnpm build`, keep the deploy command `npx wrangler deploy`,
   and select **Save and Deploy**.
4. In the Worker's **Settings → Build → Branch control**, enable builds for non-production branches
   to get a preview URL on every pull request.

Pushes to `main` deploy to production. GitHub Actions (`.github/workflows/ci.yml`) runs typecheck,
lint, format check, tests and build on every push and pull request.

## License

[MIT](LICENSE)
