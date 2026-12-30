---
title: Installation
group: Getting Started
status: Outline
---

# Installation

Install `switchback-ui`, include either the precompiled CSS or modern Sass entry point, and optionally wire up the Vite plugin.

## Install the package

> **Beta (`0.x`) versioning note:** While Switchback UI is in `0.x` beta, breaking API or styling changes may ship between releases. Pin the **exact** version (no `^` or `~`) so upgrades stay intentional:

```bash
npm install --save-exact switchback-ui
```

**Peer requirement:** `svelte ^5.0.0` (no SvelteKit dependency required).

## Styles: CSS or Sass

Use precompiled CSS with zero Sass setup:

```ts
import 'switchback-ui/css';
```

Or configure defaults at build time through the single Sass entry point (`@use` / `@forward`, zero `@import`):

```scss
@use 'switchback-ui/scss' as sb with (
  $prefix: 's',
  $colors: (
    'brand': #1e3a8a
  ),
  $surface-tint: 1 // 0 = neutral grayscale, 1 = subtle brand tint
);
```

## Subpath exports

- `switchback-ui` — Core Svelte 5 components (including dev helpers like `Debug` and `DevToolbar`), stores, and TypeScript types
- `switchback-ui/css` — Precompiled `switchback.css` and `switchback.min.css`
- `switchback-ui/scss` — Modern Sass source (`@use` / `@forward`) and design tokens
- `switchback-ui/vite` — Optional Vite plugin (build-time Iconify preloading, opt-in `S*` auto-imports, component default props, `{ extend, replace, exclude }` theme/layout type generation, and global locale/RTL; see [Configuration](/docs/configuration#vite-plugin-switchback-uivite))
- `switchback-ui/rich-text` — Tiptap-backed `RichTextEditor` (optional peer isolated)
