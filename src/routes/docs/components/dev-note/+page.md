---
title: DevNote
group: Developer Tools
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundDevNote from './PlaygroundDevNote.svelte';
</script>

# DevNote

Inline dev-only callout card on `switchback-ui/dev` for leaving temporary TODOs, QA notes, or local setup reminders directly in your UI during development. Hidden automatically outside development builds unless `alwaysShow` is passed.

```ts
import { DevNote } from 'switchback-ui/dev';
```

## Interactive Playground

<PlaygroundDevNote />

## Examples & Code

### Default, Custom Title & Iconless Notes

<Demo component="DemoDevNoteBasic" />

## Accessibility (WCAG 2.2)

- **High-contrast header & body:** Pairs `--s-dev-header-bg` / `--s-dev-header-on` on the header with `--s-bg` / `--s-text` on the body, keeping ≥ 4.5:1 AA contrast across `light`, `dark`, and custom `[data-theme]` scopes.
- **Decorative header icon:** The leading `<Icon>` is rendered with `aria-hidden="true"` so screen readers announce the title cleanly without redundant icon noise.

## API Reference

### Props

| Prop         | Type                             | Default      | Description                                                                          |
| :----------- | :------------------------------- | :----------- | :----------------------------------------------------------------------------------- |
| `alwaysShow` | `boolean`                        | `false`      | Render outside development builds too (e.g. staging or docs; always visible in dev). |
| `children`   | `Snippet`                        | `undefined`  | Body content rendered inside `.dev-note-body`.                                       |
| `class`      | `ClassValue`                     | `undefined`  | Additional CSS classes merged after `.dev-note`.                                     |
| `icon`       | `IconName \| IconData \| false`  | `'tools'`    | Leading icon inside the header bar, or `false` to hide it.                           |
| `ref`        | `HTMLDivElement \| null`         | `null`       | `$bindable` DOM `<div>` element reference.                                           |
| `title`      | `string`                         | `'Dev Note'` | Header label shown at the top of the callout.                                        |
| `...rest`    | `HTMLAttributes<HTMLDivElement>` | —            | Forwarded to the root `.dev-note` `<div>`.                                           |

### CSS Custom Properties

| Token               | Default                        | Purpose                                    |
| :------------------ | :----------------------------- | :----------------------------------------- |
| `--s-dev-color`     | `var(--s-palette-pink)`        | Outer border and dashed header divider.    |
| `--s-dev-header-bg` | `var(--s-palette-pink-800)`    | Header bar background color.               |
| `--s-dev-header-on` | `var(--s-palette-pink-800-on)` | Header bar text and icon foreground color. |
