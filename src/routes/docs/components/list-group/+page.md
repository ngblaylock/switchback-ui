---
title: List Groups
group: Data Display
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundListGroup from './PlaygroundListGroup.svelte';
</script>

# List Groups

A flexible, compound vertical list designed for both standalone content lists and embedded navigation/menu lists (left sidebars, `Dropdown`, `Select`, and `TreeView`). Compose `ListGroup`, `ListGroup.Item`, `ListGroup.Header`, and `ListGroup.Divider` from a single import.

```ts
import { ListGroup } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundListGroup />

## Examples & Code

### Basic List

By default, `ListGroup` renders a semantic `<ul>` with bordered `<li>` items.

<Demo component="DemoListGroupBasic" />

### Interactive Items & Links

Pass `as="div"` on `ListGroup` for a flat DOM where `ListGroup.Item` renders `<button>` or `<a>` directly (Bootstrap-style). If you place an `href` or `onclick` item inside a `<ul>` or `<ol>`, Switchback automatically wraps it in `<li>` so the HTML stays valid.

<Demo component="DemoListGroupActions" />

### Descriptions, Leading & Trailing Slots

Pass `description` as a plain string **or** a Svelte 5 `Snippet` for secondary copy below the label. Use `leading` and `trailing` snippets for icons, badges, or metadata.

<Demo component="DemoListGroupDescriptions" />

### Colors & Variants

Apply `color` (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`) with `variant="subtle"` (default) or `variant="solid"`.

<Demo component="DemoListGroupColors" />

### Inside a Card, Headers & Dividers

`ListGroup` is borderless by default with rounded rows, so it drops directly into a `<Card>`, sidebar, `Dropdown`, or `Select`. Group items with `ListGroup.Header` and `ListGroup.Divider`.

<Demo component="DemoListGroupFlush" />

### Numbered List

Set `numbered` to render an ordered list (`<ol>`) with CSS counter prefixes.

<Demo component="DemoListGroupNumbered" />

## Accessibility (WCAG 2.2)

- **Valid HTML guaranteed:** Using `as="div"` renders flat `<a>`/`<button>` items directly; inside `<ul>` or `<ol>`, interactive items are automatically wrapped in `<li>`.
- **Disabled links:** When `href` and `disabled` are both set, `ListGroup.Item` removes `href`, sets `role="link"`, `aria-disabled="true"`, and `tabindex="-1"`, and prevents click activation.
- **ARIA state hooks:** `.list-group-item` styles `[aria-current="page"]`, `[aria-current="true"]`, `[aria-selected="true"]`, and `[data-highlighted]` directly so `Dropdown`, `Select`, and `TreeView` share consistent visual feedback.
- **Focus & contrast:** Uses native CSS `outline` via `@include mx.focus-ring` and meets ≥ 4.5:1 AA contrast across `light`, `dark`, and custom `[data-theme]` scopes.

## API Reference

### `ListGroup` Props

| Prop       | Type                          | Default         | Description                                                                       |
| :--------- | :---------------------------- | :-------------- | :-------------------------------------------------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap` | `'ul'` / `'ol'` | HTML element tag override (`'ol'` when `numbered` is true).                       |
| `children` | `Snippet`                     | `undefined`     | `ListGroup.Item`, `ListGroup.Header`, `ListGroup.Divider`, or nested `ListGroup`. |
| `class`    | `ClassValue`                  | `undefined`     | Extra CSS classes merged after `.list-group`.                                     |
| `numbered` | `boolean`                     | `false`         | Adds CSS counter numbers before each item.                                        |
| `ref`      | `HTMLElement \| null`         | `null`          | `$bindable` DOM element reference.                                                |
| `size`     | `'sm' \| 'md' \| 'lg'`        | `'md'`          | Padding and font density tier.                                                    |
| `...rest`  | `HTMLAttributes<HTMLElement>` | —               | Forwarded to the root element.                                                    |

### `ListGroup.Item` Props

| Prop          | Type                                                               | Default     | Description                                                                          |
| :------------ | :----------------------------------------------------------------- | :---------- | :----------------------------------------------------------------------------------- |
| `active`      | `boolean`                                                          | `false`     | Marks the item active/current (`aria-current="page"` for links, `"true"` otherwise). |
| `as`          | `keyof HTMLElementTagNameMap`                                      | auto        | Element override (`'a'`, `'button'`, `'li'`, or `'div'`).                            |
| `children`    | `Snippet`                                                          | `undefined` | Primary item content.                                                                |
| `class`       | `ClassValue`                                                       | `undefined` | Extra CSS classes merged after `.list-group-item`.                                   |
| `color`       | `ListGroupColor`                                                   | `'surface'` | Color role (`surface`, `inverse`, or semantic `$colors` role).                       |
| `description` | `string \| Snippet`                                                | `undefined` | Secondary descriptive text or custom snippet below the label.                        |
| `disabled`    | `boolean`                                                          | `false`     | Disables interaction and applies muted styling.                                      |
| `href`        | `string`                                                           | `undefined` | Renders a polymorphic `<a>` element.                                                 |
| `leading`     | `Snippet`                                                          | `undefined` | Optional leading slot (e.g., `<Icon>`).                                              |
| `ref`         | `HTMLElement \| null`                                              | `null`      | `$bindable` DOM element reference.                                                   |
| `trailing`    | `Snippet`                                                          | `undefined` | Optional trailing slot (e.g., `<Badge>`).                                            |
| `variant`     | `'solid' \| 'subtle'`                                              | `'subtle'`  | Visual treatment for colored or active items.                                        |
| `...rest`     | `HTMLAttributes` / `HTMLAnchorAttributes` / `HTMLButtonAttributes` | —           | Forwarded to the item element.                                                       |

### `ListGroup.Header` & `ListGroup.Divider` Props

| Prop       | Type                          | Default          | Description                                |
| :--------- | :---------------------------- | :--------------- | :----------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap` | `'li'` / `'div'` | HTML element tag override.                 |
| `children` | `Snippet`                     | `undefined`      | Header contents (`ListGroup.Header` only). |
| `class`    | `ClassValue`                  | `undefined`      | Extra CSS classes.                         |
| `ref`      | `HTMLElement \| null`         | `null`           | `$bindable` DOM element reference.         |
| `...rest`  | `HTMLAttributes<HTMLElement>` | —                | Forwarded to the root element.             |

### CSS Custom Properties

| Token                              | Default                                | Purpose                                           |
| :--------------------------------- | :------------------------------------- | :------------------------------------------------ |
| `--s-list-group-bg`                | `transparent`                          | Container background color.                       |
| `--s-list-group-border-color`      | `var(--s-border-color)`                | Divider border color (`ListGroup.Divider`).       |
| `--s-list-group-border-width`      | `var(--s-border-width)` (`1px`)        | Divider border thickness.                         |
| `--s-list-group-color`             | `var(--s-text)`                        | Default item text color.                          |
| `--s-list-group-gap`               | `2px`                                  | Vertical gap between list rows.                   |
| `--s-list-group-indent`            | `var(--s-spacer-4)` (`16px`)           | Extra start padding for nested `.list-group`.     |
| `--s-list-group-item-active-bg`    | `var(--s-surface-900)` (role-adaptive) | Background for active/selected items.             |
| `--s-list-group-item-active-color` | `var(--s-surface)` (role-adaptive)     | Text color for active/selected items.             |
| `--s-list-group-item-gap`          | size-dependent (`var(--s-spacer-2)`)   | Gap between leading, content, and trailing slots. |
| `--s-list-group-item-hover-bg`     | `var(--s-surface-200)` (role-adaptive) | Hover and `[data-highlighted]` background.        |
| `--s-list-group-item-padding-x`    | size-dependent (`var(--s-spacer-3)`)   | Inline padding for items and headers.             |
| `--s-list-group-item-padding-y`    | size-dependent (`var(--s-spacer-2)`)   | Block padding for items.                          |
| `--s-list-group-item-radius`       | `var(--s-radius-md)`                   | Corner radius for each list item.                 |
