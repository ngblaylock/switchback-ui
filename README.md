# Switchback UI

A **Svelte 5+**, TypeScript-first, Sass-powered UI component library built for full web applications.

> **Status: Experimental (`0.0.x`)** — Switchback UI is in active early development. APIs, tokens, and components will evolve rapidly prior to `1.0.0`. Track progress in the [v0.0.1 milestone](https://github.com/ngblaylock/switchback-ui/milestone/1) and [project board](https://github.com/users/ngblaylock/projects/21).

## Why Switchback UI?

Most Svelte 5 UI libraries either require Tailwind CSS or ship unstyled headless primitives. Switchback UI fills the gap with a **CSS/Sass-native, batteries-included component library** that stays close to web-platform standards while covering complex application UI:

- **Svelte 5+ native:** Built exclusively with runes (`$props`, `$state`, `$derived`, `$effect`, `$bindable`) and `Snippet`s. Works in any Svelte 5 app—no SvelteKit dependency required.
- **Modern Sass & CSS custom properties:** Uses `@use` / `@forward` (zero legacy `@import`), CSS logical properties for RTL readiness, and `--s-*` design tokens.
- **First-class light & dark mode:** Semantic color roles (`brand`, `accent`, `success`, `info`, `warning`, `danger`) passing WCAG AA (≥ 4.5:1 against `#ffffff`), paired with a flipping `surface`–`surface-900` scale.
- **WCAG 2.2 strictly enforced:** Native semantics (`<dialog>`, `<input type="checkbox" role="switch">`, native CSS `outline` focus indicators), required accessible labels on icon-only buttons, permanent external form labels (no floating labels), and full keyboard support.
- **Full-app components included:** `DataTable`, searchable `Select` / `Combobox` with `TreeView`, locale-aware `NumberInput` and temporal inputs (`DateInput`, `DateTimeInput`, `TimeInput`, `MonthInput`, `YearInput`), responsive app shells (`AppNav`, `SideNav`, `Navbar`), and `Form` validation.
- **Minimal dependencies & subpath isolation:** Core components are built in-house for tree-shaking and full control. Optional heavy peers (such as Tiptap and Shiki) are isolated to dedicated subpath exports so unused consumers never install or bundle them.
- **100% free forever:** Every component is free and open—no paywalled "Pro" tier.
- **AI / LLM friendly:** Ships strongly typed APIs and a top-level `llms.txt` for effortless discovery in agent-assisted workflows.

## Installation

> **Note:** `switchback-ui` has not been published to npm yet. During `0.x` beta, breaking changes may ship between releases—install the **exact** version (no `^` or `~`) once `0.0.1` is released:

```sh
npm install --save-exact switchback-ui
```

**Peer requirement:** `svelte ^5.0.0`

## Subpath Exports

| Entry point               | Purpose                                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------------------- |
| `switchback-ui`           | Core Svelte 5 components (including dev helpers), locale/icon runtime helpers, and TypeScript types |
| `switchback-ui/css`       | Precompiled CSS (`switchback.css`) for zero-Sass usage                                              |
| `switchback-ui/css/min`   | Minified precompiled CSS (`switchback.min.css`)                                                     |
| `switchback-ui/scss`      | Modern Sass source (`@use` / `@forward`) and design tokens                                          |
| `switchback-ui/theme`     | Runtime theme helpers (`getTheme`, `setTheme`, `onThemeChange`, `resolveTheme`, `applyTheme`)       |
| `switchback-ui/vite`      | Optional Vite plugin (Iconify preloading, opt-in `S*` auto-imports, locale/RTL, default props)      |
| `switchback-ui/llms.txt`  | Machine-readable package guide for AI assistants                                                    |
| `switchback-ui/rich-text` | _(Planned)_ Tiptap-backed `RichTextEditor` (optional peer isolated)                                 |

## Development

```sh
npm install
npm run dev
```

Or use the built-in VS Code tasks in `.vscode/tasks.json`:

- **`🧰 DEV`** — starts the SvelteKit docs outline (`npm run dev`) and `svelte-check --watch` in parallel panels.
- **`🛑 Stop Dev`** — gracefully stops this repository's running dev watchers (`npm run dev:stop`).
- **`🧪 Build & Check`** — runs `npm run check`, `npm run build` (`vite build` + `svelte-package` + `publint`), and `npm pack --dry-run`.

### Useful Scripts

```sh
npm run check      # svelte-kit sync + svelte-check
npm test           # vitest run
npm run lint       # prettier --check .
npm run css:build  # compile dist/css/switchback.css and switchback.min.css
npm run build      # production docs build + package build + publint
npm run dev:stop   # gracefully stop this repo's running dev watchers
```

## Contributing & Architecture Notes

See the [project board](https://github.com/users/ngblaylock/projects/21) and `src/routes/docs/` for the roadmap, design vision, and component docs, and [`AGENTS.md`](AGENTS.md) for engineering guardrails.
