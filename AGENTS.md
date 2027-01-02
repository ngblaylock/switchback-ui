# AGENTS.md

Project reference for AI agents developing **`switchback-ui`** — a Svelte 5+, TypeScript-first, Sass-powered UI component library with a Markdown-driven (`mdsvex`) SvelteKit 3 documentation site.

> **Status:** Active `0.0.1` development (tracked in GitHub **Project #21** under the `v0.0.1` milestone, using parent tracking epics with one GitHub sub-issue per component). See the [project board](https://github.com/users/ngblaylock/projects/21) and `src/routes/docs/` for roadmap, design vision, and component specs.
> **Consuming `switchback-ui`?** Read `llms.txt` instead.
> **Building or documenting components?** Read [`.agents/skills/component-development/SKILL.md`](.agents/skills/component-development/SKILL.md) first.
> **Working on styles?** Read [`.agents/skills/style-development/SKILL.md`](.agents/skills/style-development/SKILL.md) first.

## Stack

- **Library:** Svelte 5+ (`^5.57`, runes & snippets only, no SvelteKit dependency), TypeScript 6, modern Dart Sass (`@use` / `@forward`, single config entry point)
- **Prefixes:** `--s-*` CSS custom properties (configurable via Sass `$prefix`), `S*` default Vite auto-import prefix (e.g., `SButton`)
- **Package:** Unscoped npm package `switchback-ui` with subpath `exports` (`switchback-ui`, `switchback-ui/css`, `switchback-ui/css/min`, `switchback-ui/scss`, `switchback-ui/theme`, `switchback-ui/vite`, `switchback-ui/llms.txt`; planned: `switchback-ui/rich-text`) + top-level `llms.txt`
- **Docs Site:** SvelteKit 3 + Vite 8 + `mdsvex` (`+page.md` Markdown routes)

## Key Files

| File                                               | Purpose                                                                                                  |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `.agents/skills/component-development/SKILL.md`    | Authoritative component & docs workflow (API design, orthogonal variants, WCAG 2.2, playgrounds & demos) |
| `.agents/skills/style-development/SKILL.md`        | Authoritative styling rules (Baseline Widely Available CSS, `[data-theme]`, CSS vars first, `@layer`)    |
| `src/lib/scss/index.scss`                          | Single public Sass entry point (`switchback-ui/scss`) forwarding `_config`, `_functions`, `_mixins`      |
| `src/lib/scss/_config.scss`                        | Single `!default` configuration surface (`$prefix`, `$colors`, `$palette`, `$surface`, `$themes`, etc.)  |
| `src/routes/docs/navigation.ts`                    | Docs sidebar groups & component catalog (alphabetical, grouped where appropriate, with search `aliases`) |
| `src/routes/docs/DocsPageTemplate.svelte`          | Shared `mdsvex` layout auto-wiring `<title>`, breadcrumbs, and right-hand TOC from Markdown headings     |
| `src/routes/docs/Demo.svelte` / `CodeBlock.svelte` | Live example + Vite `?raw` source wrapper (`Demo*.svelte`) and fine-grained Shiki code block             |
| `src/routes/docs/*/+page.md`                       | Written docs pages authored in Markdown (`.md`, not `.svx`)                                              |
| `src/routes/styles/outline.css`                    | Temporary desktop-only docs layout wireframe — delete once real Switchback layout components land        |
| `.vscode/tasks.json` / `scripts/stop-dev.mjs`      | VS Code dev tasks (`🧰 DEV`, `🛑 Stop Dev`, `🧪 Build & Check`) and repo-scoped graceful stopper         |
| `switchback-ui.af` / `static/brand/`               | Affinity brand source artwork and exported brand SVGs                                                    |

## Scripts & Dev Workflow

- `npm run dev` — start SvelteKit docs site (or use VS Code **`🧰 DEV`** for parallel SvelteKit + `svelte-check --watch`).
- `npm run dev:stop` — gracefully stop this repo's running dev watchers (`scripts/stop-dev.mjs`).
- `npm run css:build` — compile `dist/css/switchback.css` and `dist/css/switchback.min.css`. **Always run after any Sass/style edit.**
- `npm run check` — `svelte-kit sync && svelte-check`.
- `npm run lint` — `prettier --check .`.
- `npm test` — `vitest run`.
- `npm run build` — `vite build && npm run prepack` (`svelte-kit sync && svelte-package && npm run css:build && publint`).
  - **Build order gotcha:** `svelte-package` clears `dist/`, so `npm run css:build` must always run **after** `svelte-package`.

## Engineering Guardrails & Gotchas

- **Svelte 5.57+ / SvelteKit 3 idioms:**
  - Use `$props`, `$state`, `$derived`, `$effect`, `$bindable`, and `Snippet` — no Svelte 4 syntax (`export let`, `<slot>`, `createEventDispatcher`).
  - Avoid deprecated `class:foo={cond}` (use `class={['base', { foo: cond }]}`) and avoid `{@const ...}` in runes mode.
  - `$app/environment` is removed in SvelteKit 3 — use `typeof window !== 'undefined'` or `$effect` for browser-only logic.
- **No SvelteKit imports in library code:** Never import `$app/*` in `src/lib/`. Default dev-only tools to `import.meta.env.DEV` with an explicit `alwaysShow` override.
- **Component API & prop conventions:** Follow `.agents/skills/component-development/SKILL.md` — concise Svelte-idiomatic names (bare booleans `fluid`, `disabled`, `loading`, `alwaysShow` rather than `is*` prefixes), `as`/`href` for polymorphic elements, `ref` (`$bindable`), orthogonal `color` (`surface` default, `inverse`, plus semantic roles; reserve `contrast` for WCAG foreground contrast utilities) and `variant` (`solid`, `outline`, `ghost`) props/classes, shared `--s-control-height-{sm,md,lg}` parity across controls, and direct-child/utility composition over overlapping wrapper props. Offer one clear way per feature rather than dual overlapping APIs.
- **Modern Sass & CSS rules:** Follow `.agents/skills/style-development/SKILL.md` — strict `@use`/`@forward`, Baseline Widely Available CSS only, extensible `[data-theme="..."]` themes, CSS custom properties first (`--s-spacer-0`–`--s-spacer-8`, etc.), 5-layer `@layer` stack (`reset, tokens, base, components, utilities` with layout primitives first inside `components`) with zero `!important`, logical properties for RTL, and `@if` / `@else` (avoid deprecated Dart Sass `if()` function).
- **Layout, breakpoints & spacing:** Use Bootstrap 6 colon-prefixed responsive classes (`.md:container`, `.md:col-6`, `.lg:row-cols-3`, `.md:gap-4`) with BS6 widths (`xs: 0`, `sm: 576px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `xxl: 1536px`; containers `540–1440px`) and `xxl` default name (Sass auto-escapes leading digits for consumer `2xl`/`3xl`), `.container-cap-<bp>` upper-bound modifiers, and unified `.gap-*` / `.gap-x-*` / `.gap-y-*` utilities (replacing `g-*`/`gx-*`/`gy-*` gutters).
- **WCAG 2.2 strictly enforced:** Prefer native web-platform semantics (native CSS `outline` focus indicators, native `<dialog>`, `<input type="checkbox" role="switch">`), enforce ≥ 4.5:1 AA contrast, require accessible labels on `IconButton`, never use floating labels, and verify across `light`, `dark`, and custom themes.
- **Minimal dependencies & subpath isolation:** Prefer in-house implementations over heavy runtime deps (no Floating UI, SortableJS, or TanStack Table). Isolate heavy optional peers (`Tiptap` on `switchback-ui/rich-text`); keep `Shiki` as a graceful zero-dep optional peer with plain monospace fallback on `Debug`.
- **Docs authoring conventions:** Author docs pages as **`+page.md`** (never `.svx`), group closely related components onto one page where appropriate (e.g., `Rows & Columns`), build interactive playgrounds as `Playground<Name>.svelte` (avoiding `mdsvex` raw `<select>` escaping in `.md`, and wrapping generated `codePreview` tags onto multiple lines whenever there are 2+ props), and author examples as standalone `Demo<Name>.svelte` components rendered via `<Demo component="Demo..." />` (touch `Demo.svelte` or restart `🧰 DEV` if adding demos in a new folder while `vite dev` is running). Import from `'switchback-ui'` (aliased via Vite `resolve.alias` + `tsconfig.json` `paths` — avoid deprecated SvelteKit `config.alias`), use Shiki `material-theme` on `--s-code-block-bg` (stripping inline `<pre>` `style`/`tabindex`), avoid temporary card styles or premature mobile breakpoints in `outline.css`, and keep `mdsvex` docs + `llms.txt` synced with public APIs.
- **Alphabetical ordering:** Keep reference lists alphabetical — docs sidebar groups and items (other than sequential _Getting Started_), component prop interfaces/destructuring, and API reference tables (keeping `...rest` last).
- **Formatting:** Prettier uses **2 spaces** (`useTabs: false`, `tabWidth: 2`) and **`singleAttributePerLine: true`** (elements/components with 2+ props or attributes wrap one per line).
- **No layout shift on icons:** Never introduce runtime icon API fetches that cause layout shift.
- **Idiomatic public naming:** Use community-standard Svelte 5 names for public exports (avoid personal `$`-suffixed store names).

## Release Notes & Changelog

Start release notes with `## What's Changed in <version>`, group under `### ...` subheadings, and end with `**Full Changelog**: https://github.com/ngblaylock/switchback-ui/compare/<prev-tag>...<new-tag>`. Keep the documentation site's Changelog synced with GitHub release notes.
