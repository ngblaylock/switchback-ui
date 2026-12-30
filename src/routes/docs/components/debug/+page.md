---
title: Debug
group: Developer Tools
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundDebug from './PlaygroundDebug.svelte';
</script>

# Debug

Dev-only JSON state inspector on `switchback-ui/dev` that renders clean, formatted monospace JSON with zero required dependencies and progressively enhances with syntax highlighting when optional peer `shiki` is installed. Hidden automatically outside development builds unless `alwaysShow` is passed.

```ts
import { Debug } from 'switchback-ui/dev';
```

## Interactive Playground

<PlaygroundDebug />

## Examples & Code

### Reactive State Inspection

Pass any Svelte 5 `$state` or `$derived` value to `data` to inspect updates live as you interact with your UI.

<Demo component="DemoDebugBasic" />

### Circular References, BigInt & Functions

`Debug` uses a resilient serializer that safely displays `undefined`, `BigInt`, functions, symbols, and circular object references (`[Circular]`) without throwing.

<Demo component="DemoDebugEdgeCases" />

## Optional Shiki Syntax Highlighting

`Debug` works out of the box with zero extra dependencies by rendering clean `<pre><code>` markup on Switchback's `--s-code-block-bg` surface.

- **With `switchback-ui/vite` (automatic):** Simply install `shiki` (`npm install -D shiki`). The `switchback()` Vite plugin detects `shiki` at build time and wires up fine-grained dual light/dark JSON highlighting (`github-light` / `material-theme` by default, configurable via `switchback({ dev: { lightShikiTheme, darkShikiTheme } })`)—while emitting a zero-byte no-op when `shiki` is absent.
- **Without the Vite plugin:** Call `registerDebugHighlighter(fn)` from `switchback-ui/dev` once at app startup, or pass a custom `highlighter` prop to an individual `<Debug>` instance.

## Accessibility (WCAG 2.2)

- **High-contrast code panel:** Uses `--s-code-block-bg` and `--s-code-block-color` alongside `--s-dev-header-bg` / `--s-dev-header-on` for reliable ≥ 4.5:1 AA contrast in `light`, `dark`, and custom `[data-theme]` scopes.
- **Production safety:** Omitted from the DOM outside development builds by default (`alwaysShow = false`) so internal state never leaks to end users.

## API Reference

### Props

| Prop          | Type                             | Default            | Description                                                                              |
| :------------ | :------------------------------- | :----------------- | :--------------------------------------------------------------------------------------- |
| `alwaysShow`  | `boolean`                        | `false`            | Render outside development builds too (e.g. staging or docs; always visible in dev).     |
| `class`       | `ClassValue`                     | `undefined`        | Additional CSS classes merged after `.dev-debug`.                                        |
| `data`        | `unknown`                        | _required_         | Any JavaScript value to serialize and inspect.                                           |
| `highlighter` | `DebugHighlighter`               | `undefined`        | Optional per-instance async syntax highlighter overriding the registered `shiki` loader. |
| `icon`        | `IconName \| IconData \| false`  | `'bug'`            | Leading icon inside the header bar, or `false` to hide it.                               |
| `maxHeight`   | `string`                         | `'300px'`          | Maximum block size of the scrollable `<pre>` area (`--s-dev-debug-max-height`).          |
| `ref`         | `HTMLDivElement \| null`         | `null`             | `$bindable` DOM `<div>` element reference.                                               |
| `shikiTheme`  | `string`                         | `'material-theme'` | Shiki theme used when optional peer `shiki` is installed.                                |
| `title`       | `string`                         | `'Debug'`          | Header label shown at the start of the card.                                             |
| `...rest`     | `HTMLAttributes<HTMLDivElement>` | —                  | Forwarded to the root `.dev-debug` `<div>`.                                              |

### CSS Custom Properties

| Token                      | Default                        | Purpose                                                                               |
| :------------------------- | :----------------------------- | :------------------------------------------------------------------------------------ |
| `--s-code-block-bg`        | `var(--s-bg-subtle)`           | Background color of the JSON code panel and type badge (follows `$code-block-theme`). |
| `--s-code-block-color`     | `var(--s-text)`                | Default monospace text color of the JSON panel (follows `$code-block-theme`).         |
| `--s-dev-color`            | `var(--s-palette-pink)`        | Outer card border and dashed header divider color.                                    |
| `--s-dev-debug-max-height` | `300px`                        | Maximum scrollable block size for the `<pre>` code block.                             |
| `--s-dev-header-bg`        | `var(--s-palette-pink-800)`    | Header bar background color.                                                          |
| `--s-dev-header-on`        | `var(--s-palette-pink-800-on)` | Header bar text and icon foreground color.                                            |
