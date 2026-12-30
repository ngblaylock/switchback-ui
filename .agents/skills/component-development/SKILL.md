---
name: component-development
description: >-
  Use this skill whenever designing, implementing, modifying, or documenting
  Svelte 5 UI components in Switchback UI (`src/lib/components/`, `src/lib/types/`,
  and `src/routes/docs/components/`).
---

# Switchback UI Component Development

Standardizes how every Switchback UI component is architected, typed, styled, tested for WCAG 2.2 accessibility, and documented with interactive playgrounds and runnable demos.

> **Working on Sass or tokens too?** Also read [`.agents/skills/style-development/SKILL.md`](../style-development/SKILL.md) before editing `src/lib/scss/`.

## 1. File & Module Layout

Place every new component into this consistent structure:

- **Svelte component(s):** `src/lib/components/<group>/<Name>.svelte` (e.g., `actions/`, `layout/`, `media/`, `forms/`, `navigation/`, `overlays/`, `data/`). Put shared class or prop helpers in a sibling `utils.ts`.
- **TypeScript types:** `src/lib/types/<domain>.ts`, supporting consumer type narrowing via `SwitchbackTypeOverrides` (from `src/lib/types/layout.ts`).
- **Component stylesheet:** `src/lib/scss/_<name>.scss`, imported in `src/lib/scss/index.scss` inside `@layer switchback.components`, with configurable `!default` defaults in `src/lib/scss/_config.scss` emitted by `src/lib/scss/_tokens.scss`.
- **Public exports:** Re-export components and types **alphabetically** from `src/lib/index.ts` (or the component's dedicated optional-peer subpath such as `switchback-ui/dev` or `switchback-ui/rich-text`).
- **Documentation:** `src/routes/docs/components/<slug>/+page.md`, `Playground<Name>.svelte`, and `Demo<Name>*.svelte`, with catalog metadata synced in `src/routes/docs/navigation.ts`.

## 2. Svelte 5 & API Design Guardrails

- **Svelte 5.57+ idioms only:** Use `$props`, `$state`, `$derived`, `$effect`, `$bindable`, and `Snippet`. Never use Svelte 4 syntax (`export let`, `<slot>`, `createEventDispatcher`), deprecated `class:foo={cond}` (use `class={['base', { foo: cond }]}`), or `{@const ...}` in runes mode.
- **Zero SvelteKit dependency in `src/lib/`:** Never import `$app/*` in library code. Use `typeof window !== 'undefined'` or `$effect` for browser-only logic.
- **Concise, Svelte-idiomatic props:**
  - Bare booleans (`disabled`, `loading`, `fluid`, `shown`) — no `is*` prefixes.
  - Polymorphic `href` (renders `<a>` when provided) and `as` for custom HTML tag overrides, with bindable `ref = $bindable(null)`.
  - Single responsive map props (`span`, `cols`, `offset`, `order`, `gap`, `gapX`, `gapY`) where responsive behavior applies.
  - Offer one clear way per feature rather than dual overlapping APIs.
- **Orthogonal `color` & `variant` API:**
  - Separate `color` (`'surface'` default, `'inverse'`, plus `$resolved-colors`: `'brand'`, `'accent'`, `'success'`, `'info'`, `'warning'`, `'danger'`) from `variant` (`'solid'`, `'outline'`, `'ghost'`).
  - Use **`surface`** (matches canvas polarity) and **`inverse`** (flips canvas polarity) for neutral tones — reserve `contrast` strictly for WCAG foreground contrast utilities (`.fg-contrast-*`).
  - Prefer clear, full orthogonal CSS class names (e.g., `.button`, `.button-brand`, `.button-outline`, `.button-ghost`, `.button-sm`, `.button-lg`) over cryptic abbreviations or combinatorial `3 × N` rules. Drive variants through component-level CSS custom properties (`--s-<component>-*`) so color and variant classes never collide on specificity or order.
- **Composition over wrapper props:**
  - Let consumers compose direct-child `<Icon>` components and Switchback utility classes (`class="rounded-pill"`, spacing, sizing) instead of adding overlapping convenience props (`iconLeft`/`iconRight`, `pill`, `block`).
  - Reserve strict single-purpose icon props (`icon: IconName | IconData`, `children?: never`, required `label: string`) for dedicated icon-only components (`IconButton`).
- **Shared control-height parity:** Interactive controls (buttons, icon buttons, inputs, selects) consume `--s-control-height-sm` (`28px`), `--s-control-height-md` (`36px`), and `--s-control-height-lg` (`44px`) so adjacent controls align 1:1.
- **CSS custom property inheritance gotcha:** Do not emit dependent derived aliases on `:root` when subtree overrides should cascade. For example, `.button-icon` uses `border-radius: var(--s-button-icon-radius, var(--s-button-radius))` rather than defining `--s-button-icon-radius: var(--s-button-radius)` on `:root`, so overriding `--s-button-radius` on any container automatically updates nested icon buttons too.
- **Alphabetical ordering:** Keep prop interfaces, `$props()` destructuring, public exports, sidebar items, and API reference tables strictly alphabetical (with `...rest` last).

## 3. WCAG 2.2 Accessibility Checklist

Verify every component before finishing:

- **Native semantics first:** Native `<button type="button">` default (avoiding accidental form submits), native `<dialog>`, `<input type="checkbox" role="switch">`, and styling hooks for native ARIA states like `[aria-pressed="true"]`.
- **Disabled & loading links:** When a polymorphic `href` control is `disabled` or `loading`, remove `href`, set `role="link"`, `aria-disabled="true"`, and `tabindex="-1"`, and prevent activation in `onclick`.
- **Loading feedback:** Preserve exact dimensions, set `aria-busy="true"`, block duplicate interaction, mute content cleanly (`--s-button-loading-text-opacity`, default `20%`), and honor `prefers-reduced-motion: reduce`.
- **Icon-only controls:** Require an accessible name (`label: string` → `aria-label`) in TypeScript and render internal icons as decorative (`aria-hidden="true"`).
- **Theme-safe contrast:** Guarantee ≥ 4.5:1 AA contrast across `light`, `dark`, and custom `[data-theme]` scopes using `--s-<role>-on` for solid fills and theme-adaptive `--s-<role>-text` (`700` light / `300` dark) for outline, ghost, and text roles.
- **Focus & RTL:** Use native CSS `outline` via `@include mx.focus-ring` on `:focus-visible` and logical CSS properties (`inline`/`block`, `start`/`end`) throughout.

## 4. Docs, Playgrounds & Demos

Every component ships with complete docs on the SvelteKit site:

1. **Navigation catalog:** Update the component's summary (and `aliases` if helpful) in `src/routes/docs/navigation.ts`.
2. **Markdown page (`+page.md`, never `.svx`):** Follow the standard structure:
   - Frontmatter (`title`, `group`, `status: Ready`)
   - Overview + `import { ... } from 'switchback-ui';`
   - `## Interactive Playground` (`<Playground<Name> />`)
   - `## Examples & Code` (`<Demo component="Demo..." />`)
   - `## Accessibility (WCAG 2.2)`
   - `## API Reference` (`### Props` and `### CSS Custom Properties`, both alphabetical with `...rest` last)
3. **Interactive playgrounds (`Playground<Name>.svelte`):**
   - Author as a dedicated `.svelte` component (avoiding `mdsvex` raw `<select>` escaping in `.md`).
   - Format generated `codePreview` strings so **any element or component with 2+ props/attributes wraps to one prop per line**, matching Prettier's `singleAttributePerLine: true`.
4. **Standalone demos (`Demo<Name>*.svelte`):**
   - Import components from `'switchback-ui'` and dogfood existing Switchback layout primitives (`HStack`, `VStack`, `Row`, `Col`, `Container`) instead of one-off flex wrapper styles.
   - Keep markup clean and copy-pasteable (its raw source is rendered verbatim via `Demo.svelte`), and use generic placeholder names/emails (e.g., `Alex Rivera`, `alex@example.com`) — never personal names.
   - **Dev-server glob cache gotcha:** `Demo.svelte` uses `import.meta.glob('/src/routes/docs/components/**/Demo*.svelte', { eager: true })`. When creating new `Demo*.svelte` files inside a newly created directory while `vite dev` is already running, touch `src/routes/docs/Demo.svelte` (or restart `🧰 DEV`) so Vite re-expands the glob and `svelte-check --watch` picks up the new files.

## 5. Verification Checklist

Before wrapping up any component:

1. Format all modified/new files with targeted Prettier: `npx prettier --write <modified-files>`.
2. Run `npm run css:build` and inspect `dist/css/switchback.css` (zero Sass errors/warnings, zero `!important`, CSS vars first, `@supports` fallbacks present).
3. Run `npm run check` (`svelte-kit sync && svelte-check` — 0 errors, 0 warnings).
4. Run `npm run build` (`vite build && svelte-package && npm run css:build && publint` — verify `All good!`).
5. Verify visual alignment, contrast, focus outlines, and interactive states across `light`, `dark`, and custom `[data-theme]` scopes.
