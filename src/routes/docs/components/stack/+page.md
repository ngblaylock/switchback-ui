---
title: Stacks
group: Layout & Grid
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundStack from './PlaygroundStack.svelte';
</script>

# Stacks

Lightweight vertical (`Vstack`) and horizontal (`Hstack`) flex layout primitives. Both default to a **2-spacer gap** (`--s-stack-gap: var(--s-spacer-2)`, `8px`) and **wrap automatically** so overflowing buttons, chips, or toolbars flow gracefully onto new lines without horizontal overflow. Pass `nowrap` to keep items on a single line, or `gap` / `gapX` / `gapY` to adjust spacing across breakpoints.

```ts
import { Hstack, Vstack } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundStack />

## Examples & Code

### Vertical Stacks (`Vstack`)

`Vstack` stacks children vertically with `flex-direction: column` and a 2-spacer default gap. Override spacing with `gap` using any spacer step (`0`–`8`).

<Demo component="DemoStackVertical" />

### Horizontal Stacks (`Hstack`)

`Hstack` arranges items horizontally with `align-items: center`, making it ideal for button groups, action bars, inline metadata, [`<Divider vertical />`](/docs/components/divider), and `.vr` vertical rules.

<Demo component="DemoStackHorizontal" />

### Automatic Wrapping & `nowrap`

Stacks wrap automatically by default (`flex-wrap: wrap`). Add `nowrap` to prevent wrapping when building horizontally scrolling bars or fixed single-row layouts.

<Demo component="DemoStackWrapping" />

### Responsive Gaps & Composition

Combine `Vstack`, `Hstack`, responsive `gap` / `gapX` / `gapY` maps, and semantic `as` tags to assemble structured UI layouts without custom flex CSS.

<Demo component="DemoStackNested" />

## API Reference

### `Hstack` & `Vstack` Props

Both components accept the same props (`HstackProps` / `VstackProps`).

| Prop       | Type                               | Default     | Description                                                                                              |
| :--------- | :--------------------------------- | :---------- | :------------------------------------------------------------------------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap`      | `'div'`     | HTML tag rendered for the stack (e.g. `'section'`, `'nav'`, `'ul'`, `'header'`).                         |
| `children` | `Snippet`                          | `undefined` | Stack items.                                                                                             |
| `class`    | `ClassValue`                       | `undefined` | Additional CSS classes merged after `.hstack` / `.vstack` and modifier classes.                          |
| `gap`      | `GapValue \| Responsive<GapValue>` | `undefined` | Sets both horizontal and vertical gaps (`0`–`8`, `.gap-*` / `.{bp}:gap-*`). Omit to use `--s-stack-gap`. |
| `gapX`     | `GapValue \| Responsive<GapValue>` | `undefined` | Sets horizontal `column-gap` (`0`–`8`, `.gap-x-*` / `.{bp}:gap-x-*`).                                    |
| `gapY`     | `GapValue \| Responsive<GapValue>` | `undefined` | Sets vertical `row-gap` (`0`–`8`, `.gap-y-*` / `.{bp}:gap-y-*`).                                         |
| `nowrap`   | `boolean`                          | `false`     | Adds `.stack-nowrap` (`flex-wrap: nowrap`) to prevent children from wrapping onto additional lines.      |
| `ref`      | `HTMLElement \| null`              | `null`      | `$bindable` DOM element reference.                                                                       |
| `...rest`  | `HTMLAttributes<HTMLElement>`      | —           | Forwarded to the root element.                                                                           |

### CSS Classes

| Class                                       | Layer                   | Effect                                                                         |
| :------------------------------------------ | :---------------------- | :----------------------------------------------------------------------------- |
| `.hstack`                                   | `switchback.components` | Horizontal flex container (`row`, `wrap`, `align-items: center`, default gap). |
| `.vstack`                                   | `switchback.components` | Vertical flex container (`column`, `wrap`, default gap).                       |
| `.stack-nowrap`                             | `switchback.components` | Sets `flex-wrap: nowrap` on a stack.                                           |
| `.gap-0` – `.gap-8`, `.gap-x-*`, `.gap-y-*` | `switchback.utilities`  | Overrides `--s-stack-gap` cleanly across breakpoints (`.{bp}:gap-*`).          |

### CSS Custom Properties

| Token           | Default                     | Purpose                                                                                             |
| :-------------- | :-------------------------- | :-------------------------------------------------------------------------------------------------- |
| `--s-stack-gap` | `var(--s-spacer-2)` (`8px`) | Default gap applied to `.hstack` and `.vstack` when no explicit `gap` utility or prop is specified. |
