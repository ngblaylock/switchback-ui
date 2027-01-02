---
title: Accordions
group: Data Display
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundAccordion from './PlaygroundAccordion.svelte';
</script>

# Accordions

A flush-by-default compound disclosure component for organizing collapsible sections. By default, multiple items stay open independently; pass `single` to keep only one open at a time. Compose `Accordion`, `Accordion.Item`, `Accordion.Trigger`, and `Accordion.Panel` from a single import, and drop it inside a `<Card>` when you want an outer border.

```ts
import { Accordion } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundAccordion />

## Examples & Code

### Basic (Multi-Open Default)

Items stay open when another item is opened.

<Demo component="DemoAccordionBasic" />

### Single-Open Mode

Add `single` to automatically close other open items when a new item expands.

<Demo component="DemoAccordionSingle" />

### Custom Icons (Rotate, Swap, or Static)

Customize the indicator with `icon` (default `'chevron-down'`, or `null` to hide it).

- **Rotate (default):** Provide only `icon` and it rotates 180° when expanded.
- **Swap:** Provide a different `expandedIcon` to swap icons between collapsed and expanded states.
- **Static:** Pass the same icon to both `icon` and `expandedIcon` to keep it static without rotating.

<Demo component="DemoAccordionIcons" />

### Inside a Card

Because `Accordion` is flush by default with dividers only between items, it drops cleanly inside a `<Card>` with no double borders.

<Demo component="DemoAccordionCard" />

### Colors & Variants

Apply orthogonal `color` roles (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`) with `variant="subtle"` (default) or `variant="solid"`. Only the trigger header is colored; the content panel stays neutral for readability.

<Demo component="DemoAccordionColors" />

### Sizes

Use `size="sm"`, `"md"` (default), or `"lg"` to adjust padding, font size, gaps, and indicator icon size.

<Demo component="DemoAccordionSizes" />

### Leading & Trailing Slots

Use `leading` and `trailing` snippets on `Accordion.Trigger` to place icons, badges, or metadata cleanly around the label and expand/collapse indicator.

<Demo component="DemoAccordionSlots" />

### Controlled State & Disabled Items

Use `bind:open` on `Accordion.Item` to control expansion externally, and `disabled` to prevent toggling.

<Demo component="DemoAccordionControlled" />

## Accessibility (WCAG 2.2)

- **Native semantics:** Each `Accordion.Trigger` renders a native `<button type="button">` inside a semantic heading (`<h{level}>`, default `h3`).
- **ARIA wiring:** Auto-generated `id`, `aria-expanded`, and `aria-controls` on triggers pair with `role="region"` and `aria-labelledby` on panels.
- **Hidden panel safety:** Collapsed panels use `inert` and `visibility: hidden` so closed content cannot receive keyboard focus or be announced out of order.
- **Keyboard navigation:** `Enter` / `Space` toggle the focused trigger natively; `ArrowDown`, `ArrowUp`, `Home`, and `End` move focus between sibling triggers (skipping disabled items).
- **Reduced motion & contrast:** Honors `prefers-reduced-motion: reduce` via `--s-duration-*` tokens, uses native CSS `outline` via `@include mx.focus-ring`, and maintains ≥ 4.5:1 AA contrast across `light`, `dark`, and custom `[data-theme]` scopes.

## API Reference

### `Accordion` Props

| Prop           | Type                          | Default          | Description                                                                 |
| :------------- | :---------------------------- | :--------------- | :-------------------------------------------------------------------------- |
| `as`           | `keyof HTMLElementTagNameMap` | `'div'`          | HTML element tag for the root container.                                    |
| `children`     | `Snippet`                     | `undefined`      | `Accordion.Item` elements.                                                  |
| `class`        | `ClassValue`                  | `undefined`      | Additional CSS classes merged after `.accordion`.                           |
| `color`        | `AccordionColor`              | `'surface'`      | Surface, inverse, or semantic color role.                                   |
| `expandedIcon` | `IconSource`                  | `undefined`      | Icon shown when expanded (swaps if different from `icon`, static if equal). |
| `icon`         | `IconSource \| null`          | `'chevron-down'` | Indicator icon for collapsed items (`null` hides the indicator).            |
| `ref`          | `HTMLElement \| null`         | `null`           | `$bindable` DOM element reference.                                          |
| `single`       | `boolean`                     | `false`          | Keeps only one item open at a time when `true`.                             |
| `size`         | `'sm' \| 'md' \| 'lg'`        | `'md'`           | Padding, typography, and icon density tier.                                 |
| `variant`      | `'subtle' \| 'solid'`         | `'subtle'`       | Visual treatment for trigger headers (content panels remain uncolored).     |
| `...rest`      | `HTMLAttributes<HTMLElement>` | —                | Forwarded to the root element.                                              |

### `Accordion.Item` Props

| Prop       | Type                          | Default     | Description                                                  |
| :--------- | :---------------------------- | :---------- | :----------------------------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap` | `'div'`     | HTML element tag for the item wrapper.                       |
| `children` | `Snippet`                     | `undefined` | `Accordion.Trigger` and `Accordion.Panel` elements.          |
| `class`    | `ClassValue`                  | `undefined` | Additional CSS classes merged after `.accordion-item`.       |
| `disabled` | `boolean`                     | `false`     | Disables toggling for this item.                             |
| `open`     | `boolean`                     | `false`     | `$bindable` expanded state of the item.                      |
| `ref`      | `HTMLElement \| null`         | `null`      | `$bindable` DOM element reference.                           |
| `value`    | `string`                      | auto ID     | Optional unique identifier for the item (auto-generated ID). |
| `...rest`  | `HTMLAttributes<HTMLElement>` | —           | Forwarded to the item element.                               |

### `Accordion.Trigger` Props

| Prop           | Type                         | Default     | Description                                                           |
| :------------- | :--------------------------- | :---------- | :-------------------------------------------------------------------- |
| `children`     | `Snippet`                    | `undefined` | Trigger label content.                                                |
| `class`        | `ClassValue`                 | `undefined` | Additional CSS classes merged after `.accordion-trigger`.             |
| `disabled`     | `boolean`                    | item value  | Optional override for the parent item's `disabled` state.             |
| `expandedIcon` | `IconSource`                 | inherited   | Per-item expanded icon override.                                      |
| `icon`         | `IconSource \| null`         | inherited   | Per-item collapsed icon override (`null` hides the indicator).        |
| `leading`      | `Snippet`                    | `undefined` | Optional content rendered before the label.                           |
| `level`        | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3`         | Heading level (`<h1>`–`<h6>`) wrapping the native `<button>`.         |
| `ref`          | `HTMLButtonElement \| null`  | `null`      | `$bindable` button element reference.                                 |
| `trailing`     | `Snippet`                    | `undefined` | Optional content rendered before the expand/collapse indicator.       |
| `...rest`      | `HTMLButtonAttributes`       | —           | Forwarded to the `<button type="button">` element (excluding `type`). |

### `Accordion.Panel` Props

| Prop       | Type                          | Default     | Description                                             |
| :--------- | :---------------------------- | :---------- | :------------------------------------------------------ |
| `as`       | `keyof HTMLElementTagNameMap` | `'div'`     | HTML element tag for the panel element.                 |
| `children` | `Snippet`                     | `undefined` | Collapsible content inside the panel.                   |
| `class`    | `ClassValue`                  | `undefined` | Additional CSS classes merged after `.accordion-panel`. |
| `ref`      | `HTMLElement \| null`         | `null`      | `$bindable` DOM element reference.                      |
| `...rest`  | `HTMLAttributes<HTMLElement>` | —           | Forwarded to the panel element.                         |

### CSS Custom Properties

| Token                             | Default                         | Description                                 |
| :-------------------------------- | :------------------------------ | :------------------------------------------ |
| `--s-accordion-bg`                | `transparent`                   | Background color of the root container.     |
| `--s-accordion-border-color`      | `var(--s-border-color)`         | Divider color between items.                |
| `--s-accordion-border-width`      | `var(--s-border-width)`         | Divider thickness between items.            |
| `--s-accordion-color`             | `var(--s-text)`                 | Default text color.                         |
| `--s-accordion-font-size`         | `var(--s-font-size-base)`       | Trigger font size for the active density.   |
| `--s-accordion-font-weight`       | `var(--s-font-weight-semibold)` | Trigger font weight.                        |
| `--s-accordion-gap`               | `var(--s-spacer-3)`             | Gap between leading, label, trailing, icon. |
| `--s-accordion-icon-size`         | `var(--s-icon-size-sm)`         | Indicator icon size for the active density. |
| `--s-accordion-panel-bg`          | `var(--s-bg)`                   | Neutral background color of panel content.  |
| `--s-accordion-panel-color`       | `var(--s-text)`                 | Text color of panel content.                |
| `--s-accordion-panel-font-size`   | `var(--s-font-size-sm)`         | Panel content font size.                    |
| `--s-accordion-panel-padding-x`   | `var(--s-spacer-4)`             | Panel inline padding.                       |
| `--s-accordion-panel-padding-y`   | `var(--s-spacer-3)`             | Panel block padding.                        |
| `--s-accordion-trigger-padding-x` | `var(--s-spacer-4)`             | Trigger inline padding.                     |
| `--s-accordion-trigger-padding-y` | `var(--s-spacer-3)`             | Trigger block padding.                      |
