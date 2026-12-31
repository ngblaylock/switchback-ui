---
title: Configuration
group: Getting Started
status: Ready
---

# Configuration

Type-safe customization through CSS custom properties at runtime, a single Sass entry point, and the optional `switchback-ui/vite` plugin.

## CSS custom properties (no Sass required)

Every Switchback UI rule consumes `--s-*` CSS custom properties rather than hard-coded values, so you can customize colors, surfaces, spacing, radii, typography, focus outlines, and elevation directly in plain CSS (for full color/brand re-theming, Sass is recommended so contrast foregrounds and surface hue stay in sync—see [Colors & Themes](/docs/theming#customizing-colors)):

```css
:root {
  --s-brand: #1e3a8a;
  --s-brand-on: #ffffff;
  --s-surface-hue: 265.5;
  --s-accent: #ea580c;
  --s-radius-md: 6px;
}
```

## Single Sass entry point

When using Sass, all configurable defaults live behind one `@use 'switchback-ui/scss' with (...)` block. Partial maps deep-merge with defaults, and setting any key to `null` excludes it:

```scss
@use 'switchback-ui/scss' as sb with (
  $prefix: 's',
  $colors: (
    'brand': #1e3a8a,
    'tertiary': #7c3aed,
    'info': null
  ),
  $themes: (
    'high-contrast': (
      'color-scheme': light
    )
  ),
  $breakpoints: (
    'xxl': null,
    '2xl': 1536px
  )
);
```

- `$prefix` — CSS variable prefix (`'s'` → `--s-*`)
- `$colors`, `$palette`, `$brand-role`, `$surface-hue`, `$surface-tint`, `$surface`, `$themes`
- `$spacers` (`0`–`8`), `$radii`, `$typography`, `$borders`, `$focus`, `$elevation`, `$motion`, `$z-index`, `$controls`, `$icons`, `$buttons`, `$cards`, `$dev`, `$dividers`, `$breakpoints`, `$grid`, `$stacks`
- **Feature flags (opt-in/opt-out CSS weight):**
  - `$enable-dev: true` — emit developer tool styles (`.dev-*`)
  - `$enable-grid: true` — emit the 12-column responsive Flexbox grid (`.row`, `.col-*`, `.offset-*`, `.order-*`)
  - `$enable-palette: true` — emit extended non-semantic data-viz palette tokens (`--s-palette-*`, `--s-palette-*-on`)
  - `$enable-palette-shades: true` — emit 9-step `100`–`900` shade ramps for the 13 `$palette` hues (set to `false` to trim CSS when extended ramps aren't needed)
  - `$enable-utilities: true` — emit utility classes (`_utilities.scss`)

## Vite plugin (`switchback-ui/vite`)

Add `switchback()` before `sveltekit()` (or `svelte()`) in `vite.config.ts`. Every feature below is opt-in except zero-bloat build-time icon preloading (which defaults to `tabler` and only bundles icons you actually reference):

```ts
// vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { switchback } from 'switchback-ui/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    switchback({
      // 1. Opt-in S* component auto-imports (off by default)
      autoImport: true,

      // 2. Compile-time default props across your app
      defaults: {
        IconButton: {
          variant: 'ghost',
          class: 'rounded-pill'
        },
        Button: {
          color: 'brand'
        }
      },

      // 3. Type-safe Sass token overrides -> generated src/switchback.d.ts
      types: {
        colors: { extend: ['tertiary'], exclude: ['info'] },
        themes: { extend: ['high-contrast'] },
        breakpoints: { extend: ['2xl'], exclude: ['xxl'] },
        spacers: { replace: [0, 1, 2, 3, 4, 5] }
      },

      // 4. Global BCP 47 locale & text direction
      locale: 'en-US',
      dir: 'auto',

      // 5. Iconify preloading (defaults to defaultSet: 'tabler')
      icons: {
        defaultSet: 'tabler',
        include: ['mdi:github']
      },

      // 6. Optional Shiki themes for <Debug> when `shiki` is installed
      devTools: {
        lightShikiTheme: 'github-light',
        darkShikiTheme: 'material-theme'
      }
    }),
    sveltekit()
  ]
});
```

### Opt-in `S*` Auto-Imports (`autoImport`)

Enable `autoImport: true` to use any Switchback UI component in `.svelte` templates with an `S` prefix—no manual `import` statement required:

```svelte
<!-- No <script> import needed when autoImport: true -->
<SHstack gap={3}>
  <SButton color="brand">Save</SButton>
  <SIconButton
    icon="close"
    label="Close"
  />
</SHstack>
```

- **Tree-shaken imports:** During compilation, the plugin injects grouped named imports (`import { Button as SButton, Hstack as SHstack, IconButton as SIconButton } from 'switchback-ui';`) only for components actually used in each file.
- **Custom prefix:** Pass `autoImport: { prefix: 'Sb' }` to use `<SbButton>`, `<SbIconButton>`, etc.
- **Safe shadowing:** If you manually import or declare an identifier with the same name in `<script>`, the plugin skips injecting a duplicate import.
- **TypeScript declarations (`dts`):** When `autoImport` or `types` is enabled, the plugin generates `src/switchback.d.ts` automatically (configure the path via `dts: 'src/types/switchback.d.ts'` or disable with `dts: false`). Make sure your `tsconfig.json` includes `src` (the default in SvelteKit) and optionally add `src/switchback.d.ts` to `.gitignore`.

### Component Default Props (`defaults`)

Set app-wide default props in one place using canonical Switchback component names (`Button`, `IconButton`, `Container`, `Hstack`, `Icon`, `Debug`, etc.):

```ts
switchback({
  defaults: {
    IconButton: {
      variant: 'ghost',
      class: 'rounded-pill'
    },
    Hstack: {
      gap: 3
    }
  }
});
```

- **Works with or without `autoImport`:** Defaults apply to both explicitly imported Switchback components (`import { IconButton } from 'switchback-ui'`—including aliased and namespace imports) and auto-imported `<SIconButton>` tags, while never modifying unrelated local components that happen to share a name.
- **Non-overriding `class` ordering:** Default `class` values are prepended **before** any `class` prop you pass on an instance, so the final rendered DOM order is always:
  1. Switchback component classes (`.button .button-icon .button-ghost`)
  2. Vite-injected default class (`rounded-pill`)
  3. Per-instance `class` prop (`ms-2` or reactive `ClassValue`)
- **Explicit props always win:** Passing `variant="solid"` directly on an `<IconButton variant="solid" ... />` (or via a trailing `{...spread}`) overrides the default for that instance.

```svelte
<!-- With defaults.IconButton = { variant: 'ghost', class: 'rounded-pill' } -->
<IconButton
  icon="close"
  label="Close"
  class="ms-2"
/>
<!-- Compiles to: variant="ghost" class="rounded-pill ms-2" -->
<!-- Renders: class="button button-icon button-ghost rounded-pill ms-2" -->
```

### Type-Safe Theme & Layout Types (`types`)

Keep TypeScript autocomplete and prop validation synced with your `@use 'switchback-ui/scss' with (...)` customizations. Every list option accepts `{ extend, replace, exclude }` or an array shorthand (equivalent to `{ extend: [...] }`):

```ts
switchback({
  types: {
    colors: { extend: ['tertiary'], exclude: ['info'] },
    themes: ['high-contrast', 'sepia'], // shorthand for { extend: [...] }
    breakpoints: { extend: ['2xl'], exclude: ['xxl'] },
    spacers: { replace: [0, 1, 2, 3, 4, 5] },
    gridColumns: 24, // updates both colSpan (1..24) and colOffset (0..23)
    rowCols: 8
  }
});
```

The plugin writes a `declare module 'switchback-ui'` augmentation for `SwitchbackTypeOverrides` into `src/switchback.d.ts`, narrowing `ColorRole`, `ButtonColor`, `ThemeName`, `Breakpoint`, `GapValue`, `ColSpanValue`, `ColOffsetValue`, and `RowColsValue` across both explicit imports and `S*` auto-imports so typos are caught at compile time. Set `allowArbitrary: true` if you still want `(string & {})` accepted alongside your configured tokens.

### Global Locale & RTL (`locale` / `dir`)

Configure a default BCP 47 locale tag and text direction in `vite.config.ts`:

```ts
switchback({
  locale: 'en-US',
  dir: 'auto' // 'auto' | 'ltr' | 'rtl'
});
```

The plugin bootstraps `configureLocale()` automatically via `virtual:switchback/config` for both SSR and client rendering. You can also configure or read locale and direction reactively at runtime (with or without the Vite plugin):

```ts
import { configureLocale, getDir, getLocale, isRtl, setLocaleContext } from 'switchback-ui';

// Global client/boot-time default (avoid calling per-request during SSR)
configureLocale({ locale: 'ar-SA', dir: 'auto' });

// SSR-safe per-request / per-subtree override inside +layout.svelte
setLocaleContext({ locale: data.locale, dir: 'auto' });

getLocale(); // 'ar-SA'
getDir(); // 'rtl' (inferred from 'ar-SA' when dir is 'auto')
isRtl(); // true
```

When omitted, `getLocale()` falls back through `document.documentElement.lang` → `navigator.language` → `'en'`, and `getDir()` with `dir: 'auto'` checks `document.documentElement.dir` before inferring direction from the active BCP 47 locale.

### Build-Time Icons (`icons`) & Dev Tools (`devTools`)

- **Iconify preloading with no layout shift (`icons`):** Active by default with `defaultSet: 'tabler'`—strictly tree-shaken to only the icons you reference (zero bloat if unused, and built-in chrome slots fall back cleanly to Switchback's 29 bundled Tabler glyphs without requiring `@iconify-json/tabler`). Configure another set (`'lucide'`, `'mdi'`, `'bx'`, etc.), `include`, `slots`, `custom`, or disable with `icons: false`. See [Icon](/docs/components/icon).
- **Dev Tools (`devTools`):** When optional peer `shiki` is installed, automatically wires fine-grained dual light/dark JSON syntax highlighting for [`<Debug>`](/docs/components/debug) (`lightShikiTheme` defaults to `'github-light'`, `darkShikiTheme` defaults to `'material-theme'`).

### Vite Plugin Options Reference

| Option       | Type                                     | Default                                                                 | Description                                                                                        |
| :----------- | :--------------------------------------- | :---------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- |
| `autoImport` | `boolean \| SwitchbackAutoImportOptions` | `false`                                                                 | Opt-in `S*` component auto-importing (`prefix` defaults to `'S'`, `richText` to `true`).           |
| `defaults`   | `SwitchbackComponentDefaults`            | `undefined`                                                             | Compile-time default props keyed by canonical component name (`class` prepends non-destructively). |
| `devTools`   | `SwitchbackDevToolsPluginOptions`        | `{ lightShikiTheme: 'github-light', darkShikiTheme: 'material-theme' }` | Optional Shiki highlighting themes for `<Debug>` when `shiki` is installed.                        |
| `dir`        | `'auto' \| 'ltr' \| 'rtl'`               | `'auto'`                                                                | Global text direction bootstrapped into `configureLocale()`.                                       |
| `dts`        | `string \| false`                        | `'src/switchback.d.ts'` (when `autoImport`/`types` set)                 | Output path for generated TypeScript ambient declarations, or `false` to disable.                  |
| `icons`      | `false \| SwitchbackIconsPluginOptions`  | `{ defaultSet: 'tabler' }`                                              | Build-time Iconify preloading config, or `false` to disable. See [Icon](/docs/components/icon).    |
| `locale`     | `string`                                 | `undefined`                                                             | Global BCP 47 locale tag (e.g. `'en-US'`, `'fr-FR'`) bootstrapped into `configureLocale()`.        |
| `types`      | `SwitchbackTypesOptions`                 | `undefined`                                                             | `{ extend, replace, exclude }` overrides emitted into `SwitchbackTypeOverrides`.                   |
