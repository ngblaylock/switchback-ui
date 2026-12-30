# Ecosystem Scout Watchlist

Default targets for `ecosystem-scout` runs. Narrow to the relevant section when the user asks for a focused check.

## 1. Peer UI Libraries & Design Systems

- **Bootstrap 6 (alpha / `main`):** Highest priority — Switchback UI aligns with Bootstrap 6 breakpoints, colon-prefixed responsive utilities, and layout primitives. Watch for grid/container/gap changes, color-mode/theming shifts, new CSS custom property conventions, and dropped/new components.
- **Svelte 5 Ecosystem Peers:** Bits UI, Melt UI, shadcn-svelte, Skeleton UI — watch for Svelte 5 snippet/attachment/rune ergonomics, headless accessibility patterns, and Vite auto-import / TypeScript patterns.
- **Web-Platform & CSS-First Libraries:** Web Awesome (Shoelace), Open Props, DaisyUI, Tailwind CSS v4+ — watch for modern CSS token architectures, `@layer` patterns, theming ergonomics, and native HTML element adoption.
- **Mature Component Suites:** Vuetify, Mantine, Chakra UI, Radix / Ark UI — watch for innovative component APIs, compound-component ergonomics, and UX/a11y best practices.

## 2. Web Platform, HTML & CSS Standards (MDN Baseline)

Check MDN Baseline status (**Widely Available** vs **Newly Available** vs **Limited Availability**) especially for features currently deferred in `style-development`:

- CSS `light-dark()`, `contrast-color()`, Relative Color Syntax (`oklch(from ...)`), CSS Anchor Positioning, Container Queries (size & style queries), `@starting-style`, `interpolate-size` / `calc-size()`, `:has()`, CSS Nesting, Subgrid, Scroll-driven animations, View Transitions.
- Native HTML primitives: Popover API (`popover`, `interestfor` / invoker commands `command`/`commandfor`), `<dialog>` (`closedby`), `<details name="...">` exclusive accordions, customizable `<select>`.
- Accessibility standards: WCAG 2.2 errata, WAI-ARIA 1.3 / APG pattern updates.

## 3. Core Toolchain & Deprecations

Compare installed versions in `package.json` against latest releases and deprecation notices:

- **Svelte 5** (runes, `@attach` attachments, snippets, hydration, compiler deprecations)
- **SvelteKit 3** (routing, `$app/*` removals/changes, static/adapter updates)
- **Dart Sass** (module system changes, color space functions, deprecated functions/syntax)
- **TypeScript** (strictness flags, Svelte/ESM module resolution)
- **Vite & Vitest** (plugin APIs, CSS bundling, environment API)
- **mdsvex / Shiki / publint** (docs build and package export validation)
