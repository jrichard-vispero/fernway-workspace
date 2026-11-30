# Demo notes

Facts about this app and its CORA setup, for running a demo of CORA on it. The [README](../README.md) says what the app is, how to run it and which pages it has.

## Branches

| Branch | What it holds |
| --- | --- |
| `main` | Fernway with CORA set up: `@vispero/cora` as a dev dependency, `cora.config.ts`, `withCora` in `next.config.mjs`, the coding agents' files `cora init` writes, `cora.baseline.json` and the Accessibility workflow. |
| `demo/start` | The same product without CORA: none of the above. |
| `upstream-import` | Studio Admin's history up to the commit Fernway starts from. |
| `scenario/invoice-catalog-quick-add` | One commit branched from `main`, which adds a catalog quick-add to the Invoices page, and with it two new accessibility issues ([The scenario](#the-scenario)). |
| `scenario/invoice-catalog-quick-add-fix` | The scenario's commit, then one that fixes both issues. |

## Versions

Node.js 24, npm 11, Next.js 16.4 with Turbopack, CORA 0.11.0 (`@vispero/cora`), which scans with axe-core 4.14.1 in Google Chrome.

## Running CORA

Run `npx cora` only in a checkout where `@vispero/cora` is installed: `main` and its branches after `npm ci`, or `demo/start` after `npm install -D @vispero/cora`. npm also has an unrelated package named `cora`. In any other folder, `demo/start` before that install included, `npx cora` downloads and runs that package instead. Where CORA is not installed, name the package and its version: `npx @vispero/cora@0.11.0 <command>`.

`cora scan` and `cora baseline update` need a CORA account: the sign-in `npx cora auth login` saves on a laptop, and the `CORA_TOKEN` secret in CI. `cora init` and `cora report show` need none.

## Setting up CORA from `demo/start`

```bash
npm install -D @vispero/cora
npx cora init
```

`cora init` detects npm, Next.js, React, Vitest, Claude Code and Codex, and writes:

- `cora.config.ts`: the dev server (`npm run dev` at `http://localhost:3000`) and a crawl from `/`, up to 25 pages and 2 links deep, skipping sign-out links;
- `next.config.mjs`: `withCora(nextConfig)`, which stamps the app's elements with their source lines under `next dev`;
- for Claude Code: `.mcp.json`, `.claude/settings.json`, `.claude/agents/cora-a11y-fixer.md` and `.claude/skills/`;
- for Codex: `.codex/config.toml`, `.codex/hooks.json`, `.codex/agents/a11y-fixer.toml` and `.agents/skills/`;
- `.gemini/settings.json`.

Two things it does that do not fit this app, and need no action for the demo:

- It lists "Build tools: Vite" and says it "did not set up CORA's Vite plugin". Vite is installed only for Vitest; the app builds with Next.js, which `withCora` covers.
- It formats its files only with Prettier, so they come out with single quotes, which this app's Biome setup rejects: `npm run check` flags `cora.config.ts`, `next.config.mjs`, `.mcp.json` and `.gemini/settings.json` until `npm run check:fix`. `main` holds them as Biome lays them out, and `cora init` still recognizes them there.

## Scanning

`npx cora scan` starts the dev server, crawls from `/` and scans 12 targets: `/`, which redirects to `/dashboard/default`, and the 11 pages below, among them the inbox at `/mail` that the Mail page embeds. It stops the dev server when it is done. It scans in Chrome at 1280x720, without a window.

It finds 66 issues: 48 violations, which fail the gate until the baseline accepts them, and 18 for review, which never fail it. Without a baseline, its verdict reads `Gate failed: 48 new issues at or above minor`. Each issue is listed at its source file, line and column. Of the 399 findings behind them (one per element on each page):

- 201 are located at the element's own tag;
- 198 at its call site, the closest enclosing tag in this app's source, because the element carries no location of its own: a component renders it through a variable tag, as shadcn/ui's `Button` does, or a component from `node_modules` renders it, as Radix's do.

| Rule | Severity | Accepted issues | Their elements, page by page | Issues to review | Their elements, page by page |
| --- | --- | --- | --- | --- | --- |
| `axe/button-name` | critical | 13 | 49 | 0 | 0 |
| `axe/region` | moderate | 13 | 149 | 0 | 0 |
| `axe/color-contrast` | serious | 11 | 40 | 15 | 113 |
| `axe/aria-allowed-attr` | critical | 2 | 19 | 1 | 3 |
| `axe/aria-valid-attr-value` | critical | 2 | 2 | 0 | 0 |
| `axe/label-content-name-mismatch` | serious | 1 | 1 | 1 | 4 |
| `axe/aria-progressbar-name` | serious | 1 | 1 | 0 | 0 |
| `axe/aria-required-children` | critical | 1 | 1 | 0 | 0 |
| `axe/empty-table-header` | minor | 1 | 2 | 0 | 0 |
| `axe/landmark-one-main` | moderate | 1 | 1 | 0 | 0 |
| `axe/landmark-unique` | moderate | 1 | 1 | 0 | 0 |
| `axe/page-has-heading-one` | moderate | 1 | 4 | 0 | 0 |
| `axe/link-in-text-block` | serious | 0 | 0 | 1 | 9 |
| **Total** | | **48** | **270** | **18** | **129** |

An issue that repeats on several pages, such as one in the sidebar, counts once; an element counts once on each page it appears on.

| Page | Accepted issues on it |
| --- | --- |
| `/dashboard/default` | 8 |
| `/dashboard/crm` | 12 |
| `/dashboard/finance` | 11 |
| `/dashboard/ecommerce` | 13 |
| `/dashboard/analytics` | 9 |
| `/dashboard/users` | 12 |
| `/dashboard/invoice` | 8 |
| `/dashboard/mail` | 10 |
| `/mail` | 14 |
| `/dashboard/tasks` | 11 |
| `/auth/login` | 1 |

### Scan times

Measured on the demo machine (Windows 11), from the command to its verdict:

| Scan | Time |
| --- | --- |
| `npx cora scan`, its first run: the dev server compiles each page as the scan first loads it | 97 s |
| `npx cora scan` again, the pages already compiled | 50 s |
| `CORA_SOURCE_STAMPS=1 npm run build`, then `npx cora scan` serving it with `npm start` | build 12 to 39 s, scan 38 s |

## The baseline

```bash
npx cora baseline update .cora\report
```

It accepts the 48 issues, and the next `npx cora scan` reads `Gate passed: 0 new issues at or above minor`, with `Issues: 66 (18 need review, 48 accepted)`. `main`'s `cora.baseline.json` holds them, from a dev-server scan.

Baselines from the dev server and from a production build differ. Some issues are matched by their elements' selectors, and those selectors use the ids React generates, such as `#radix-_R_1pl5ritmlb_`, which come out differently in a production build. A production build's scan therefore reads 3 of the accepted issues as new:

- `axe/aria-allowed-attr` at `src/app/(main)/dashboard/layout.tsx:62`: the account menu's trigger in the header of every dashboard page;
- `axe/aria-valid-attr-value` at `src/app/(main)/dashboard/users/_components/users.tsx:180` and `src/app/(main)/dashboard/invoice/_components/invoice-form.tsx:11`: the selected tab on Users and on Invoices, whose `aria-controls` names a panel that is not on the page.

So every scan of this app, CI's included, runs on the dev server.

## CI

`.github/workflows/accessibility.yml` runs on every push to `main` and every pull request:

1. `npm ci`;
2. `npx cora scan`, the same scan as on a laptop, dev server included, signed in with the `CORA_TOKEN` secret. Without the secret, the step is skipped with a notice and the run passes;
3. even after a failed gate: `results.sarif` to code scanning (category `accessibility`), and the report directory as the `accessibility-report` artifact.

The secret holds a CI token from the CORA account page:

```bash
gh secret set CORA_TOKEN -R jrichard-vispero/fernway-workspace
```

On `main`, the run passes the gate (`Issues: 66 (18 need review, 48 accepted)`), and code scanning lists 66 open alerts: the 48 accepted issues and the 18 to review. Two rules appear there under other ids: `aria-allowed-attributes` for `axe/aria-allowed-attr`, and `aria-attribute-value` for `axe/aria-valid-attr-value`.

Besides CORA's annotations, each run's page carries up to 10 warnings from the code scanning upload step, such as "Calculated fingerprint of `…` for file `src/app/(main)/dashboard/layout.tsx` line 62, but found existing inconsistent fingerprint value `…`". The upload keeps CORA's fingerprints, and code scanning matches alerts by them.

Times on GitHub's `ubuntu-latest` runner:

| Run | `npm ci` | `npx cora scan` | From the trigger to a finished run |
| --- | --- | --- | --- |
| A push to `main` (re-run) | 15 s | 77 s | 1 min 58 s |
| A pull request, opened | 10 s | 64 s | 1 min 38 s |
| The same pull request, after a push | 19 s | 87 s | 2 min 21 s |

## The scenario

`scenario/invoice-catalog-quick-add` holds one commit, "feat(invoices): add catalog quick-add to invoice items". It adds a catalog picker and an icon-only add button beside "Add Item" on the Invoices page (`/dashboard/invoice`), and the catalog's items to the page's data. Its message is the pull request's title and body:

```bash
gh pr create --head scenario/invoice-catalog-quick-add --fill
```

It brings two new issues, both on lines it adds to `src/app/(main)/dashboard/invoice/_components/invoice-items.tsx`:

| Position | Rule | Severity | Element | Located at |
| --- | --- | --- | --- | --- |
| `52:9` | `axe/button-name` | critical | the icon-only add button | its call site, `<div className="flex items-center gap-2">`, since `Button` renders through a variable tag |
| `53:11` | `axe/select-name` | critical | the catalog picker, a `<select>` | its own tag |

`npx cora scan` on the branch reads `Gate failed: 2 new issues at or above minor`, with `Issues: 68 (2 new, 18 need review, 48 accepted)`.

On its pull request:

- the "Accessibility" check fails with the same verdict;
- the run's annotations show both issues on their lines as errors, the verdict, and 10 of the issues to review as notices; the verdict says the other 8 are in `results.json`;
- code scanning's `CORA` check fails with "2 new alerts including 2 errors", and `github-advanced-security` comments on line 52 ("CORA / Buttons need a name") and lines 53 to 57 ("CORA / Select menus need a label");
- the `accessibility-report` artifact downloads as `accessibility-report.zip`, which `npx cora report show accessibility-report.zip` opens.

`scenario/invoice-catalog-quick-add-fix` adds one commit, "fix(invoices): name the catalog picker and its add button", which labels both (`aria-label="Catalog item"` and `aria-label="Add catalog item"`). Pushed onto the pull request's branch, it turns both checks green: `Gate passed: 0 new issues at or above minor`, and code scanning's "No new alerts in code changed by this pull request".

```bash
git push origin scenario/invoice-catalog-quick-add-fix:scenario/invoice-catalog-quick-add
```
