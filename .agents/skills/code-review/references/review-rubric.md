# Code Review Rubric

Use this checklist during a `code-review` pass. Report only concrete findings backed by file paths and line numbers — skip items that have no real issue.

## 1. Bugs & Edge Cases

- **Svelte 5 reactivity & runes:**
  - Stale captures of reactive props inside non-reactive closures or top-level constants.
  - `$effect` used where `$derived` would be simpler, safer, and flicker-free.
  - Accidental infinite `$effect` loops or missing cleanup functions on listeners/timers/observers.
  - Deprecated Svelte 4 patterns (`export let`, `<slot>`, `createEventDispatcher`), `class:foo={cond}`, or `{@const ...}` in runes mode.
- **SSR & browser boundaries:**
  - Unguarded `window`, `document`, `matchMedia`, or `localStorage` access during SSR.
  - Accidental `$app/*` imports inside `src/lib/`.
- **TypeScript safety:**
  - `any` leaks, overly loose string unions where `SwitchbackTypeOverrides` applies, or broken prop forwarding (`...rest`) types.
  - Polymorphic elements (`href` / `as`) mismatched with event/attribute types.
- **Sass & CSS correctness:**
  - Custom property inheritance traps (avoiding `:root` derived aliases that break subtree overrides).
  - Duplicate custom property declarations instead of `@supports` progressive fallbacks for `oklch()` / `color-mix()`.
  - Rules escaping `@layer switchback.*`, unintended specificity collisions, or `!important`.
  - Deprecated Dart Sass features (`@import`, `if()`, `darken()`/`lighten()`, slash division).

## 2. Simplicity & Human Readability

- Flag functions, derived expressions, or Sass mixins that can be written in fewer moving parts with clearer control flow.
- Flag duplicated helper logic that already exists in a sibling `utils.ts` or Sass module.
- Flag clever one-liners or non-obvious workarounds (browser quirks, CSS cascade constraints, focus-timing tricks) that lack a concise 1-line **"why"** comment.
- Flag redundant comments that merely narrate obvious code.

## 3. Performance

- **Runtime:** Avoidable `$effect` chains, unnecessary object/array allocations inside hot reactive paths, uncleaned observers, or heavy dependencies where native platform features suffice.
- **CSS output:** Inspect compiled `dist/css/switchback.css` for combinatorial `N × M` class explosion (should use orthogonal CSS custom properties instead), unused/duplicate rules, or overly deep selectors.
- **Bundle & tree-shaking:** Side effects at module top level or barrel re-exports that pull optional peer deps into the main entry point.

## 4. Codebase Consistency

- Compare against at least 1–2 existing sibling components/stylesheets.
- Verify alphabetical ordering in prop interfaces, `$props()` destructuring, public exports (`src/lib/index.ts`), and CSS token groups (keeping `...rest` last).
- Verify bare boolean prop naming (`disabled`, `loading`, `fluid`, `alwaysShow` — no `is*` prefixes), orthogonal `color` / `variant` APIs, shared `--s-control-height-*` parity, and logical CSS properties (`inline`/`block`, `start`/`end`).

## 5. Test Pragmatism (Anti-Bloat)

- **Worth testing:** Complex pure utilities (contrast math, class builders, responsive prop parsers, token helpers), non-trivial keyboard/focus/state machines, and verified regression fixes.
- **Do NOT ask for:** Snapshot tests of markup/CSS, tests asserting Svelte renders `children` or forwards `class`, or heavily mocked tests that mirror implementation details instead of behavior.
- If the diff includes bloated or brittle tests, explicitly flag them for removal or consolidation.
