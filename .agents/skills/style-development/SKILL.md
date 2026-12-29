---
name: style-development
description: >-
  Use this skill whenever designing, writing, reviewing, or refactoring Sass,
  CSS custom properties, design tokens, themes, utilities, or component styles
  in Switchback UI (`src/lib/scss/` and library Svelte `<style>` blocks).
---

# Switchback UI Style Development

Enforces Switchback UI's styling architecture: broad real-world browser support, runtime-overridable CSS custom properties, extensible multi-theme support, modern Sass modules with a single configuration entry point, and clean cascade layers.

## Core Principles

### 1. Browser Support Floor: Baseline Widely Available

- Use only CSS features that are **Baseline: Widely Available** across Chrome, Edge, Firefox, and Safari (interoperable across all major engines for ~2.5+ years).
- When a battle-tested CSS pattern achieves the same result cleanly, prefer it over newer or partially supported CSS syntax.
- **Safe to use:** `@layer`, CSS custom properties (`var(--s-*)`), CSS logical properties, `oklch()` / `color-mix()` (standard syntax), `:focus-visible`, native `<dialog>`, Flexbox & Grid.
- **Avoid until Widely Available (or where simpler patterns fit better):**
  - `light-dark()` — restricts theming to 2 modes only and excludes older Safari/iOS versions; use `[data-theme="..."]` instead.
  - `contrast-color()` — incomplete browser support; compute WCAG contrast in Sass/TypeScript instead.
  - CSS Anchor Positioning & uneven Relative Color Syntax (`oklch(from ...)`) — avoid relying on them for core functionality.
- **Progressive fallbacks for older devices (graceful degradation):** Even for Baseline Widely Available features that landed more recently (`oklch()`, `color-mix()`, `100dvh`, etc.), provide usable fallbacks so older hardware (such as older iPads on iPadOS 12–16.1 or older Safari/Chrome/Firefox versions) remains readable and functional even if not pixel-identical:
  - **CSS custom properties require `@supports` (never duplicate declarations):** A browser parses any syntactically valid custom property value even if it does not understand `oklch()` or `color-mix()`, so a second declaration overwrites the fallback and becomes invalid at computed-value time. Always emit Sass-computed sRGB hex fallbacks (`fn.to-srgb` / `fn.mix-srgb`) first, then upgrade inside `@supports (color: oklch(...))` and `@supports (color: color-mix(in oklch, red, white))` blocks.
  - **Direct CSS properties:** Standard cascade fallbacks work fine (e.g., `min-block-size: 100vh; min-block-size: 100dvh;`).
- Before introducing any newer CSS function, property, or selector, verify its MDN Baseline status.

### 2. Extensible Multi-Theme Support (`[data-theme="..."]`)

- Never lock consumers into only `light`, `dark`, and `system`.
- Scope themes via `[data-theme="<name>"]` (supported both globally on `<html>` and locally on any subtree) paired with `color-scheme: light` or `color-scheme: dark` for native browser controls.
- Ship built-in `light` and `dark` token sets while making custom themes (e.g., `high-contrast`, `brand`, `sepia`) trivial to author as a CSS custom property block under `[data-theme="custom-name"]`.

### 3. CSS Custom Properties First (Runtime-Overridable)

- **Emit CSS variables, consume CSS variables:** Never hard-code raw visual values (such as `#eeeeee`, `0.5rem`, or `6px`) directly inside component or utility style declarations when a token belongs there.
- **Sass configures defaults → CSS custom properties drive styles:**
  - Sass variables and maps define defaults, compute palettes/WCAG contrast, and **generate** `--s-*` CSS custom properties (respecting configurable `$prefix`, default `s`).
  - Global tokens are emitted on `:root`; component-level tokens are emitted on the component's root selector (e.g., `--s-btn-bg: var(--s-brand);`) and consumed via `var(--s-*)`.
  - Developers who never want to learn or compile Sass must still be able to customize colors, surfaces, spacing, radii, typography, and component styles purely by overriding CSS custom properties at runtime.
- **Absorb complexity internally:** Complex Sass logic under the hood is acceptable whenever it keeps the consumer's customization API dead simple.

### 4. Modern Sass Modules & Single Configuration Entry Point

- Use strictly **`@use` and `@forward`** with explicit namespaces — zero legacy `@import` and zero global Sass namespace pollution.
- Expose **one single configuration entry point** (`switchback-ui/scss` → `src/lib/scss/index.scss`) that forwards configurable defaults from one central `_config.scss`.
- Consumers should be able to override any supported setting in a single `@use 'switchback-ui/scss' with (...)` block — never force them to `@use` multiple internal files just to tweak simple defaults.
- Use a deep-merge helper (`defaults()` / `map.deep-merge`) for map overrides so passing a partial map (e.g., overriding only `'brand'` in `$colors`) preserves all other default keys.

### 5. Cascade Layers (`@layer`)

- Declare Switchback UI's layer order once at the top of the entry point:
  ```scss
  @layer switchback.reset, switchback.tokens, switchback.base, switchback.components, switchback.utilities;
  ```
- Place every library rule inside its appropriate layer:
  - `switchback.reset` — normalization / box-sizing reboot
  - `switchback.tokens` — `:root` and `[data-theme="..."]` CSS custom properties
  - `switchback.base` — opinionated semantic element defaults (`body`, headings, links, `:focus-visible`)
  - `switchback.components` — component stylesheets
  - `switchback.utilities` — utility classes (`bg-*`, `fg-*`, spacing, display, elevation, etc.)
- Do **not** use `!important` to resolve specificity between Switchback layers — layer ordering guarantees utilities beat components, and unlayered consumer CSS always overrides Switchback UI cleanly.

### 6. Accessibility & Platform Guardrails

- **Logical properties only:** Use `inline`/`block` and `start`/`end` properties (`padding-inline`, `margin-block`, `border-inline-start`, `text-align: start`) for RTL readiness.
- **Native focus outlines:** Style `:focus-visible` with native CSS `outline` and `outline-offset` (never `box-shadow` focus rings).
- **WCAG 2.2 AA contrast:** Guarantee ≥ 4.5:1 contrast for text and interactive states in light, dark, and custom themes via reliable Sass/TypeScript contrast calculation.
- **No permanent standalone CSS files:** Library styling lives in `src/lib/scss/` (and scoped Svelte `<style lang="scss">`). Once the docs site dogfoods Switchback UI's Sass, remove temporary wireframe `.css` files (`src/routes/styles/outline.css`).

## Verification Checklist

Before finishing any Sass or styling change:

1. **Always compile the CSS output:** Run `npm run css:build` after **any** change to Sass/styles so `dist/css/switchback.css` and `dist/css/switchback.min.css` are freshly compiled and verified with zero Dart Sass errors or deprecation warnings (`@import`, `if()`, `darken()`/`lighten()`, slash division).
2. Run `npm run check` and `npm run build` (including `svelte-package` and `publint`) when exports or Svelte component styles change.
3. Confirm every new CSS feature used is **Baseline: Widely Available**, and verify that modern color/viewport features (`oklch()`, `color-mix()`, `dvh`, etc.) include usable fallbacks (using `@supports` for CSS custom properties) so older devices degrade gracefully.
4. Confirm compiled component/utility rules in `dist/css/switchback.css` reference `var(--s-*)` custom properties rather than hard-coded hex/pixel values and contain no unnecessary `!important`.
5. Verify styles inside `@layer` preserve utility override precedence and allow unlayered consumer overrides.
6. Verify contrast (≥ 4.5:1) and focus outlines across `light`, `dark`, and custom `[data-theme="..."]` scopes.
