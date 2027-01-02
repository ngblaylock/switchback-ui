---
title: Icons
group: Media
status: Ready
---

<script lang="ts">
  import { Alert, DevNote } from 'switchback-ui';
  import Demo from '../../Demo.svelte';
  import PlaygroundIcon from './PlaygroundIcon.svelte';
</script>

# Icons

Inline SVG icon component with zero layout shift, powered by [Iconify](https://icon-sets.iconify.design/) icon sets, build-time Vite preloading, one-off `prefix:name` overrides, and built-in fallback glyphs for Switchback UI's own components.

<DevNote title="Sanitizing Runtime Icons (#63)">
  <p>
    When <code>runtimeFallback: true</code> is enabled, pass a <code>sanitizeSvg</code> callback to
    <code>configureIcons()</code> to sanitize runtime-fetched SVG bodies before rendering. Once the
    <a href="/docs/components/safe-html"><code>SafeHtml</code></a> extension
    (<code>switchback-ui/extensions/safe-html</code>,
    <a href="https://github.com/ngblaylock/switchback-ui/issues/63">#63</a>) lands, you can pass its
    <code>sanitizeSvg</code> helper directly.
  </p>
</DevNote>

```ts
import { Icon } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundIcon />

## Setup with `switchback-ui/vite`

Configure your default Iconify set once in `vite.config.ts` (defaults to `'tabler'` when `switchback()` is enabled). Switchback scans your source files at build time and bundles **only the exact icons you use** into a virtual module—so production apps ship zero runtime Iconify API fetches, full SSR markup, and zero layout shift.

```ts
// vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { switchback } from 'switchback-ui/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    switchback({
      icons: {
        // Unprefixed names like <Icon name="home" /> resolve to tabler:home
        defaultSet: 'tabler',
        // Safelist dynamic icon names (e.g. loaded from a database or API)
        include: ['mdi:github'],
        // Optional: allow runtime Iconify API fallback for unknown dynamic icons in production
        // (defaults to false; known/static icons are always bundled at build time)
        runtimeFallback: false,
        // Optional per-slot overrides for Switchback's internal UI chrome
        slots: {
          close: 'tabler:circle-x'
        },
        // Optional custom local SVG strings or IconData payloads
        custom: {
          'brand-mark': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>'
        }
      }
    }),
    sveltekit()
  ]
});
```

### Installing Icon Sets for Production Builds

To keep production and CI builds **100% deterministic, offline, and free of runtime API dependencies**, `vite build` requires local icon data for every Iconify set you use:

1. **Install each set you use as a devDependency (recommended):**
   ```bash
   npm install -D @iconify-json/tabler
   ```
   Using a one-off icon from a second set (e.g. `<Icon name="mdi:github" />`)? Install that set as a devDependency too (`npm install -D @iconify-json/mdi`). These packages stay in `devDependencies` only—**zero unused icons ever reach your production bundle**.
2. **Or install all Iconify sets at once:**
   ```bash
   npm install -D @iconify/json
   ```
   Covers every Iconify collection in one devDependency (still tree-shaken to only the icons you reference).
3. **Or pass custom SVGs for 1–2 one-offs:** Pass an `IconData` object directly to `<Icon name={myIcon} />` or register it via `icons.custom` / `registerIcons()`.

<Alert color="info" class="mb-4">
  <p>
    <strong>Development convenience:</strong> During <code>vite dev</code>, if
    <code>@iconify-json/&lt;set&gt;</code> is not installed yet, Switchback fetches missing icons on
    the dev server from <code>api.iconify.design</code> and caches them in
    <code>node_modules/.cache/switchback-icons/</code>. If you render a dynamic icon name not found
    by static scanning, dev mode loads it and prints a console warning telling you to add it to
    <code>icons.include</code> (or annotate it inline with
    <code>// @switchback-icon &lt;name&gt;</code>) before building for production.
  </p>
  <p>
    <strong>Dynamic runtime icons in production (opt-in):</strong> If your app renders user-chosen
    or CMS-driven icon names that cannot be known at build time, set
    <code>runtimeFallback: true</code> in
    <code>switchback(&#123; icons: &#123; ... &#125; &#125;)</code> (or
    <code>configureIcons(&#123; runtimeFallback: true &#125;)</code>). All statically scanned icons,
    <code>icons.include</code>, and built-in slots still bundle locally with zero network requests,
    while only unknown dynamic names fall back to <code>api.iconify.design</code> at runtime (cached
    in memory for the session, with zero layout shift).
  </p>
</Alert>

### One-Off Sets with `prefix:name`

Unprefixed names use your configured `defaultSet`. Prefix any icon with `set:` to pull a one-off icon from another Iconify collection—this works identically on `<Icon>` and icon-bearing props across Switchback (`Button`, `IconButton`, `Alert`, form adornments):

```svelte
<Icon name="home" />
<!-- resolves to tabler:home -->
<Icon name="home-filled" />
<!-- outline & filled in the same set -->
<Icon name="mdi:account-badge" />
<!-- one-off from Material Design Icons -->
<Icon name="bx:rocket" />
<!-- one-off from Boxicons -->
```

## Examples & Code

### Inline with Text & Inside Controls

Icons default to `1.25em` with optical baseline alignment (`vertical-align: -0.2em`) for running text, while flex containers (`Button`, `IconButton`, `Alert`, input adornments) center them geometrically without affecting control height.

<Demo component="DemoIconInline" />

### Sizes

Use named scale tokens (`xs`–`xl`), a pixel number, any CSS length string, or omit `size` to inherit the surrounding `font-size`.

<Demo component="DemoIconSizes" />

### Outline, Filled, Transforms & RTL

<Demo component="DemoIconTransforms" />

### Custom Inline SVG & Built-in Component Slots

Switchback ships 29 lightweight, zero-dependency fallback glyphs (sourced from MIT-licensed [Tabler Icons](https://tabler.io/icons)) for its internal UI chrome (`close`, `check`, `chevron-down`, `search`, `bug`, `tools`, `eye`, `eye-off`, `info`, `warning`, `danger`, `success`, `sun`, `moon`, etc.). When you set `defaultSet` to a supported preset (`tabler`, `lucide`, `mdi`, `ph`, `bi`, `bx`, `heroicons`, `fa6-solid`), those slots automatically map to your chosen set.

<Demo component="DemoIconCustom" />

## Manual Registration (Without the Vite Plugin)

Using Switchback UI without `switchback-ui/vite`? Call `configureIcons()` or `registerIcons()` at app startup:

```ts
import { configureIcons, registerIcons } from 'switchback-ui';

configureIcons({
  defaultSet: 'tabler',
  icons: {
    'tabler:home': {
      width: 24,
      height: 24,
      body: '<path fill="none" stroke="currentColor" stroke-width="2" d="..."/>'
    }
  }
});

registerIcons({
  'custom:spark': { width: 24, height: 24, body: '<circle cx="12" cy="12" r="6"/>' }
});
```

## Accessibility (WCAG 2.2)

- **Decorative by default:** When `label` is omitted, `<Icon>` sets `aria-hidden="true"` and `focusable="false"` so screen readers skip redundant graphics next to text or inside labeled buttons (`IconButton`).
- **Standalone semantic icons:** Pass `label="Verified"` when an icon conveys meaning on its own without visible text; Switchback switches to `role="img"` and `aria-label="Verified"`.
- **Reduced motion:** The `spin` animation automatically pauses when `prefers-reduced-motion: reduce` is active.

## API Reference

### Props

| Prop      | Type                                                       | Default     | Description                                                                                                                                                                    |
| :-------- | :--------------------------------------------------------- | :---------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `class`   | `ClassValue`                                               | `undefined` | Additional CSS classes merged after Switchback's `.icon` classes.                                                                                                              |
| `flip`    | `'horizontal' \| 'vertical' \| 'both'`                     | `undefined` | Mirrors the icon horizontally, vertically, or on both axes.                                                                                                                    |
| `label`   | `string`                                                   | `undefined` | Accessible label. Omitted = decorative (`aria-hidden="true"`); provided = semantic (`role="img"`, `aria-label`).                                                               |
| `name`    | `IconName \| IconData`                                     | _required_  | Unprefixed default-set name (`"home"`), one-off `prefix:name` (`"mdi:home"`), built-in slot, or inline `IconData`.                                                             |
| `ref`     | `SVGSVGElement \| null`                                    | `null`      | `$bindable` DOM `<svg>` element reference.                                                                                                                                     |
| `rotate`  | `90 \| 180 \| 270`                                         | `undefined` | Rotates the icon clockwise by 90°, 180°, or 270°.                                                                                                                              |
| `rtlFlip` | `boolean`                                                  | `false`     | Horizontally mirrors directional icons (arrows, chevrons, undo/redo, external-link) inside `[dir="rtl"]` contexts. Keep off for checkmarks, clocks, media controls, and logos. |
| `size`    | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string` | `'1.25em'`  | Named scale token, pixel number, or any CSS length. Defaults to `1.25em` to scale optically with surrounding typography.                                                       |
| `spin`    | `boolean`                                                  | `false`     | Continuous rotation animation (disabled automatically under `prefers-reduced-motion: reduce`).                                                                                 |
| `...rest` | `SVGAttributes<SVGSVGElement>`                             | —           | Forwarded to the root `<svg>` element.                                                                                                                                         |

### CSS Custom Properties

| Token                    | Default    | Purpose                                      |
| :----------------------- | :--------- | :------------------------------------------- |
| `--s-icon-size`          | `1.25em`   | Active inline/block size of `.icon`.         |
| `--s-icon-size-xs`       | `0.875rem` | Size for `size="xs"` (`.icon-xs`).           |
| `--s-icon-size-sm`       | `1rem`     | Size for `size="sm"` (`.icon-sm`).           |
| `--s-icon-size-md`       | `1.25rem`  | Size for `size="md"` (`.icon-md`).           |
| `--s-icon-size-lg`       | `1.5rem`   | Size for `size="lg"` (`.icon-lg`).           |
| `--s-icon-size-xl`       | `2rem`     | Size for `size="xl"` (`.icon-xl`).           |
| `--s-icon-spin-duration` | `1s`       | Rotation duration for `spin` (`.icon-spin`). |
