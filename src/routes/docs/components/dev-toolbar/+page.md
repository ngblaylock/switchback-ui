---
title: Dev Toolbar
group: Developer Tools
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundDevToolbar from './PlaygroundDevToolbar.svelte';
</script>

# Dev Toolbar

Dev-only sticky top bar that collapses into a slim strip until hovered or focused, renders composed child actions/links (or an inline [`<DevMqHelper />`](/docs/components/dev-mq-helper)) at the end of the bar, and coordinates `--s-dev-toolbar-offset` with sticky navigation shells. Hidden automatically outside development builds unless `alwaysShow` is passed.

```ts
import { DevToolbar } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundDevToolbar />

## Examples & Code

### Collapsible & Always-Expanded Toolbars

Place any links, buttons, or controls directly inside `<DevToolbar>`—no wrapper schema required.

<Demo component="DemoDevToolbarBasic" />

### Custom Title Snippet

Pass a Svelte 5 `title` snippet to include icons, branch names, or environment badges at the start of the bar.

<Demo component="DemoDevToolbarCustomTitle" />

## Coordinating `--s-dev-toolbar-offset`

Whenever `DevToolbar` is visible (and `offset !== false`), it sets `--s-dev-toolbar-offset` on `:root` (`document.documentElement`) and cleans it up automatically on unmount. Sticky navbars, sidebars, and drawers can consume `var(--s-dev-toolbar-offset, 0px)` as their `inset-block-start` offset so app chrome never sits underneath the dev strip:

```css
.app-navbar {
  position: sticky;
  inset-block-start: var(--s-dev-toolbar-offset, 0px);
}
```

## Accessibility (WCAG 2.2)

- **Keyboard & touch reveal:** Collapsible toolbars include a native toggle button (`aria-expanded`), expand on `:focus-within` and `:hover`, tap to expand on touch devices, and collapse with `Escape`.
- **Reduced motion:** Collapse/expand transitions consume `--s-duration-base`, which automatically collapses to `0ms` under `prefers-reduced-motion: reduce`.

## API Reference

### Props

| Prop          | Type                             | Default                         | Description                                                                             |
| :------------ | :------------------------------- | :------------------------------ | :-------------------------------------------------------------------------------------- |
| `alwaysShow`  | `boolean`                        | `false`                         | Render outside development builds too (e.g. staging or docs; always visible in dev).    |
| `children`    | `Snippet`                        | `undefined`                     | Action links, buttons, or custom controls rendered at the end of the toolbar.           |
| `class`       | `ClassValue`                     | `undefined`                     | Additional CSS classes merged after the toolbar container classes.                      |
| `collapsible` | `boolean`                        | `true`                          | Collapses the bar into a slim strip until `:hover` or `:focus-within`.                  |
| `offset`      | `string \| false`                | `'var(--s-dev-toolbar-height)'` | Value written to `--s-dev-toolbar-offset` on `:root` while visible, or `false` to skip. |
| `ref`         | `HTMLDivElement \| null`         | `null`                          | `$bindable` DOM `<div>` element reference.                                              |
| `sticky`      | `boolean`                        | `true`                          | Sticks the toolbar to the top edge of the viewport (`.dev-toolbar-sticky`).             |
| `title`       | `string \| Snippet`              | `'Development'`                 | Label or custom snippet rendered at the start of the bar.                               |
| `zIndex`      | `number`                         | `undefined`                     | Optional inline `z-index` override (defaults to `--s-dev-z-index`).                     |
| `...rest`     | `HTMLAttributes<HTMLDivElement>` | —                               | Forwarded to the root toolbar container `<div>`.                                        |

### CSS Custom Properties

| Token                    | Default                    | Purpose                                                          |
| :----------------------- | :------------------------- | :--------------------------------------------------------------- |
| `--s-dev-color`          | `var(--s-palette-pink)`    | Toolbar background color.                                        |
| `--s-dev-on`             | `var(--s-palette-pink-on)` | Toolbar foreground text color.                                   |
| `--s-dev-toolbar-height` | `var(--s-spacer-4)`        | Collapsed strip height (`16px`).                                 |
| `--s-dev-toolbar-offset` | _set dynamically_          | Offset published on `:root` while visible for sticky nav shells. |
| `--s-dev-z-index`        | `900`                      | Default stacking order for sticky toolbars and `DevMqHelper`.    |
