# AGENTS.md

Project reference for AI agents developing **`switchback-ui`** — a Svelte 5+, TypeScript-first, Sass-powered UI component library with an interactive `mdsvex` documentation site.

> **Status:** Pre-scaffolding design phase. See [`NOTES.md`](NOTES.md) for the full vision, component specs, theming details, docs plan, and open questions. Update this file with real paths, scripts, and gotchas as the codebase is scaffolded.
> **Consuming `switchback-ui`?** Read `llms.txt` (once published) instead.

## Stack

- **Library:** Svelte 5+ (runes & snippets only, no SvelteKit dependency), TypeScript, modern Sass (`@use` / `@forward`)
- **Prefixes:** `--s-*` CSS custom properties (configurable via Sass `$prefix`), `S*` default Vite auto-import prefix (e.g., `SButton`)
- **Package:** Unscoped npm package `switchback-ui` with subpath `exports` (`switchback-ui/vite`, `switchback-ui/scss`, `switchback-ui/dev`, `switchback-ui/rich-text`, etc.) + top-level `llms.txt`
- **Docs Site:** SvelteKit 3 + `mdsvex`

## Key Files

| File                                     | Purpose                                                                                           |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `NOTES.md`                               | Source of truth for vision, component wishlist, color/surface tokens, theming, and open decisions |
| `src/routes/styles/outline.css`          | Webpage outline vanilla CSS design tokens (`--s-*`) and 3-column docs layout                      |
| `src/routes/outline-data.ts`             | High-level navigation structure and scoped component catalog                                      |
| `switchback-ui.af` / `switchback-ui.svg` | Affinity brand/logo artwork                                                                       |

## Engineering Guardrails

- **Svelte 5 idioms only:** Use `$props`, `$state`, `$derived`, `$effect`, `$bindable`, and `Snippet` — no Svelte 4 syntax (`export let`, `<slot>`, `createEventDispatcher`).
- **No SvelteKit imports in library code:** Never import `$app/*` in library components. Default dev-only tools to `import.meta.env.DEV` with an explicit `isShown` override.
- **Modern Sass & tree-shaking:** Use `@use`/`@forward` (zero legacy `@import` deprecations), CSS logical properties for RTL, and keep components/styles cleanly tree-shakeable.
- **WCAG 2.2 strictly enforced:** Prefer native web-platform semantics (native CSS `outline` focus indicators, native `<dialog>`, `<input type="checkbox" role="switch">`), enforce ≥ 4.5:1 AA contrast, require accessible labels on `IconButton`, never use floating labels, and verify both light and dark modes.
- **Minimal dependencies & subpath isolation:** Prefer in-house implementations over heavy runtime deps (e.g., no Floating UI, SortableJS, or TanStack Table). Isolate pragmatic optional peers (Tiptap, Shiki) on dedicated subpath exports so unused consumers never install or bundle them.
- **Zero-CLS icons:** Never introduce runtime icon API fetches that cause layout shift.
- **Idiomatic public naming:** Use community-standard Svelte 5 names for public exports (avoid personal `$`-suffixed store names).
- **Docs & `llms.txt` parity:** Keep `mdsvex` docs and `llms.txt` synced with public APIs.

## Release Notes & Changelog

Start release notes with `## What's Changed in <version>`, group under `### ...` subheadings, and end with `**Full Changelog**: https://github.com/ngblaylock/switchback-ui/compare/<prev-tag>...<new-tag>`. Keep the documentation site's Changelog synced with GitHub release notes.
