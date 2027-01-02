---
title: Installation
group: Getting Started
status: Outline
---

<script lang="ts">
  import { Alert } from 'switchback-ui';
</script>

# Installation

Install `switchback-ui`, include either the precompiled CSS or modern Sass entry point, and optionally wire up the Vite plugin.

## Install the package

<Alert color="warning" title="Beta (0.x) versioning note" class="mb-4">
  While Switchback UI is in <code>0.x</code> beta, breaking API or styling changes may ship between
  releases. Pin the <strong>exact</strong> version (no <code>^</code> or <code>~</code>) so upgrades
  stay intentional:
</Alert>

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

- `switchback-ui` — Core Svelte 5 components (including dev helpers like `Debug` and `DevToolbar`), locale/icon runtime helpers, and TypeScript types
- `switchback-ui/css` — Precompiled `switchback.css`
- `switchback-ui/css/min` — Minified precompiled `switchback.min.css`
- `switchback-ui/scss` — Modern Sass source (`@use` / `@forward`) and design tokens
- `switchback-ui/theme` — Runtime theme helpers (`getTheme`, `setTheme`, `onThemeChange`, `resolveTheme`, `applyTheme`)
- `switchback-ui/vite` — Optional Vite plugin (build-time Iconify preloading, opt-in `S*` auto-imports, component default props, `{ extend, replace, exclude }` theme/layout type generation, and global locale/RTL; see [Configuration](/docs/configuration#vite-plugin-switchback-uivite))
- `switchback-ui/llms.txt` — Machine-readable package guide for AI assistants
- `switchback-ui/rich-text` — _(Planned)_ Tiptap-backed `RichTextEditor` (optional peer isolated)
