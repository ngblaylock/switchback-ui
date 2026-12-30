---
title: DevMqHelper
group: Developer Tools
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundDevMqHelper from './PlaygroundDevMqHelper.svelte';
</script>

# DevMqHelper

Dev-only active breakpoint pill on `switchback-ui/dev` that displays the currently active Switchback UI responsive tier (`XS`–`XXL`, plus any custom `$breakpoints` configured in Sass). Renders inline by default or floats fixed to any viewport corner or edge via `position`. Hidden automatically outside development builds unless `alwaysShow` is passed.

```ts
import { DevMqHelper } from 'switchback-ui/dev';
```

## Interactive Playground

<PlaygroundDevMqHelper />

## Examples & Code

### Active Breakpoint Pill

By default, `<DevMqHelper />` renders inline so you can drop it into any bar or container (such as inside [`<DevToolbar />`](/docs/components/dev-toolbar)). Resize the browser window to watch the pill below update live:

<Demo component="DemoDevMqHelperBasic" />

## Positioning

Pass `position` to float `DevMqHelper` fixed to any viewport corner or edge with `pointer-events: none` (top placements automatically clear `--s-dev-toolbar-offset` when [`<DevToolbar />`](/docs/components/dev-toolbar) is active):

```svelte
<script lang="ts">
  import { DevMqHelper } from 'switchback-ui/dev';
</script>

<!-- Default: inline in normal flow -->
<DevMqHelper />

<!-- Corners -->
<!-- <DevMqHelper position="bottom-end" /> -->
<!-- <DevMqHelper position="bottom-start" /> -->
<!-- <DevMqHelper position="top-end" /> -->
<!-- <DevMqHelper position="top-start" /> -->

<!-- Centered edges -->
<!-- <DevMqHelper position="top" /> -->
<!-- <DevMqHelper position="bottom" /> -->
<!-- <DevMqHelper position="start" /> -->
<!-- <DevMqHelper position="end" /> -->
```

## Breakpoint Tiers

`DevMqHelper` uses pure CSS `@media` queries generated from `$breakpoints` in Sass—zero JavaScript resize listeners:

| Label | Min Viewport Width |
| :---- | :----------------- |
| `XS`  | `0`                |
| `SM`  | `576px`            |
| `MD`  | `768px`            |
| `LG`  | `1024px`           |
| `XL`  | `1280px`           |
| `XXL` | `1536px`           |

## Accessibility (WCAG 2.2)

- **Non-intrusive overlay:** Sets `aria-hidden="true"` and `pointer-events: none` so screen readers and pointer/touch users are never interrupted.
- **Logical corner & edge placement:** Uses logical `inset-block-*` and `inset-inline-*` properties (plus RTL-aware centering) so `start`/`end` placements flip cleanly in `[dir="rtl"]` layouts.

## API Reference

### Props

| Prop         | Type                             | Default     | Description                                                                                                                          |
| :----------- | :------------------------------- | :---------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| `alwaysShow` | `boolean`                        | `false`     | Render outside development builds too (e.g. staging or docs; always visible in dev).                                                 |
| `class`      | `ClassValue`                     | `undefined` | Additional CSS classes merged after `.dev-mq-helper`.                                                                                |
| `position`   | `DevMqHelperPosition`            | `'inline'`  | Placement: `'inline'` (flow), `'bottom-end'`, `'bottom'`, `'bottom-start'`, `'top-end'`, `'top'`, `'top-start'`, `'start'`, `'end'`. |
| `ref`        | `HTMLDivElement \| null`         | `null`      | `$bindable` DOM `<div>` element reference.                                                                                           |
| `...rest`    | `HTMLAttributes<HTMLDivElement>` | —           | Forwarded to the root `.dev-mq-helper` `<div>`.                                                                                      |

### CSS Custom Properties

| Token                  | Default                    | Purpose                                                          |
| :--------------------- | :------------------------- | :--------------------------------------------------------------- |
| `--s-breakpoint-<key>` | `0px` – `1536px`           | Individual compiled breakpoint min-width tokens on `:root`.      |
| `--s-breakpoints`      | `xs, sm, md, lg, xl, xxl`  | Ordered list of compiled breakpoint names on `:root` for JS use. |
| `--s-dev-color`        | `var(--s-palette-pink)`    | Pill background color.                                           |
| `--s-dev-on`           | `var(--s-palette-pink-on)` | Pill text foreground color.                                      |
| `--s-dev-z-index`      | `900`                      | Stacking order for fixed floating placements.                    |
