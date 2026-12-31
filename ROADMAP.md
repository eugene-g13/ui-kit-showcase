# Roadmap

Each stage ends with a review. Every stage leaves the deployed site working and presentable.

## Decisions

| Topic                | Decision                                                                       |
| -------------------- | ------------------------------------------------------------------------------ |
| Colors               | Neutral and accent scales, plus danger, warning and success scales             |
| Component behavior   | Base UI: it has every component of stages 3 and 4, and Radix's authors make it |
| Large option lists   | Combobox (Base UI) in the kit                                                  |
| Routing              | TanStack Router, file-based, search params validated with zod                  |
| Runtime and packages | Node 24 LTS, pnpm                                                              |
| UI language          | English                                                                        |
| License              | MIT                                                                            |
| React Compiler       | On, through the Babel preset; move to the native Oxc compiler once it's stable |
| Repository layout    | Single Vite package with Oxlint import boundaries                              |
| Code rules           | dev-standards templates: `.claude/rules/`, Oxlint, Oxfmt, Knip                 |
| Form library         | TanStack Form v1; a form is submitted only by its button                       |
| Component tests      | Vitest Browser Mode in headless Chromium; pure logic in Node                   |
| End-to-end tests     | Playwright in stage 7                                                          |
| Hosting              | Cloudflare Workers Static Assets, deployed by Workers Builds                   |
| Theme switching      | `light-dark()` tokens; an override pins `<meta name="color-scheme">`           |
| Browser support      | Baseline Widely available; targets in `vite.config.ts`                         |
| Audience in Russia   | Mirror on a Russian static host, deployed by CI; see below                     |

## Open

- **Typeface**, decide in stage 2: the system font stack for now; a self-hosted
  variable font would be a new dependency.
- **Mirror host and domain**, decide before the mirror is built: Yandex Cloud Object Storage or
  Selectel for hosting; a domain and DNS for the mirror that do not depend on Cloudflare. Decide
  together with the custom domain from stage 7.

## Stages

0. **Scaffold.** Vite, React, TypeScript, Tailwind, ESLint with import boundaries, Prettier, Vitest with an
   axe helper, GitHub Actions CI, Cloudflare Workers config, placeholder page.
1. **Tokens and theme.** Primitive and semantic color tokens in OKLCH, typography, spacing, radii, shadows,
   motion; light, dark and system themes without a flash; contrast test for all semantic pairs.
2. **Docs shell and first components.** Router, responsive layout, theme switcher; docs building
   blocks (preview, states matrix, code block, props and keyboard tables); Button, Badge,
   Spinner; Tokens, Button and Badge pages.
3. **Forms.** Field, Input, Select, Checkbox, Switch, Combobox; TanStack Form integration with zod in
   `src/ui/Form/`, first checked under the React Compiler with the kit's fields; ⌘Enter / Ctrl+Enter submits
   any form, and a plain Enter in a complex form shows how to submit; docs pages and an example form.
4. **Overlays.** Tooltip, Dialog, Drawer, Tabs, Toast; reduced-motion handling; mobile navigation in a Drawer.
5. **DataTable.** TanStack Table and Virtual: sticky header, sorting, filters, column visibility, row
   selection; loading, empty, no-results and error states; APG grid keyboard model with `aria-rowcount` and
   `aria-rowindex`; mobile layout; 10,000-row docs example.
6. **Warehouse & Orders demo.** Seeded mock data and a mock API with latency and errors; inventory table with
   URL-synced filters; orders list with an order drawer; create-order form with cross-field validation.
7. **Polish and release.** Responsive and accessibility pass, Playwright suite (keyboard flows and axe on key
   pages in both themes), Lighthouse, README with screenshots, custom domain, Russian mirror, CSP header (with
   a hash for the inline theme script in `index.html`).

## Russian mirror

Since June 2025 Russian ISPs throttle traffic to Cloudflare: only the first 16 KB of each file loads, and the
JS bundle alone is far larger, so visitors in Russia without a VPN see a blank page. During regional internet
shutdowns Cloudflare has also been blocked completely. The mirror serves the same site from a host in Russia.

Build it in stage 7, together with the custom domain. Until then the link is not shared publicly.

- CI uploads the same `dist/` to the mirror on every push to `main`, after all checks pass. Access
  keys live in GitHub Actions secrets.
- The mirror matches production: client routes return `index.html` with status 200, the same security headers,
  immutable caching for `/assets/*`, HTTPS.
- The mirror's domain and DNS do not depend on Cloudflare; otherwise a
  Cloudflare block takes the mirror down too.
- The build contains no absolute URLs to either host.
- Checked from a Russian network without a VPN.
