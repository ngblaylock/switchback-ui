---
title: Configuration
group: Getting Started
status: Outline
---

# Configuration

Type-safe customization through a single Sass entry point, CSS custom properties at runtime, and the optional Vite plugin.

## CSS custom properties (no Sass required)

Every Switchback UI rule consumes `--s-*` CSS custom properties rather than hard-coded values, so you can customize colors, surfaces, spacing, radii, typography, focus outlines, and elevation directly in plain CSS (for full color/brand re-theming, Sass is recommended so contrast foregrounds and surface hue stay in sync — see [Colors & Themes](/docs/theming#customizing-colors)):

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

When using Sass, all configurable defaults live behind one `@use 'switchback-ui/scss' with (...)` block. Partial maps deep-merge with defaults, and setting any key to `null` excludes it.

- `$prefix` — CSS variable prefix (`'s'` → `--s-*`)
- `$colors`, `$palette`, `$brand-role`, `$surface-hue`, `$surface-tint`, `$surface`, `$themes`
- `$spacers` (`0`–`8`), `$radii`, `$typography`, `$borders`, `$focus`, `$elevation`, `$motion`, `$z-index`, `$controls`, `$icons`, `$breakpoints`, `$grid`

## Vite plugin (`switchback-ui/vite`)

- **Zero-CLS Iconify preloading (ready):** Configure `icons.defaultSet` (e.g. `'tabler'`, `'lucide'`, `'mdi'`, `'bx'`), safelist dynamic names via `icons.include`, override built-in component slots via `icons.slots`, optionally enable `icons.runtimeFallback` for CMS/user-chosen dynamic icons, and bundle all known SVGs offline at build time. See [Icon](/docs/components/icon).
- **Planned:** Extend/exclude theme variants with auto-generated TypeScript declarations, opt-in `S*` component auto-importing, and global BCP 47 locale/RTL defaults.
