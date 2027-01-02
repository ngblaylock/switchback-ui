---
title: Buttons
group: Buttons & Actions
status: Ready
---

<script lang="ts">
  import { DevNote } from 'switchback-ui';
  import Demo from '../../Demo.svelte';
  import PlaygroundButton from './PlaygroundButton.svelte';
</script>

# Buttons

Action button with `solid`, Bootstrap-style `outline`, and Vuetify-style `ghost` variants, `surface`, `inverse`, and semantic colors, text-input height parity, direct-child `<Icon>` support, width-preserving loading state, and polymorphic `href` rendering.

<DevNote title="Variant TODO">
  <p>
    Evaluate button variants before <code>0.1.0</code>: decide whether to keep or drop
    <code>outline</code> buttons, and whether to add a tinted <code>subtle</code> variant (matching
    <code>Card</code>'s <code>solid</code> / <code>subtle</code> surface language) alongside
    <code>ghost</code>.
  </p>
</DevNote>

```ts
import { Button } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundButton />

## Examples & Code

### Variants & Colors

`Button` defaults to `color="surface"` and `variant="solid"`. Switch treatments orthogonally with `variant="outline"` (transparent background, colored border/text, solid fill on hover) or `variant="ghost"` (borderless colored text with a translucent tinted hover/active fill).

<Demo component="DemoButtonVariants" />

### Sizes & Input Height Parity

Buttons share `--s-control-height-sm` (`28px`), `--s-control-height-md` (`36px`), and `--s-control-height-lg` (`44px`) with Switchback UI form controls so buttons and inputs align 1:1 on the same row.

<Demo component="DemoButtonSizes" />

### Icons as Direct Children

Place `<Icon>` (or any inline SVG) directly inside `<Button>`—leading, trailing, or multiple icons anywhere in the button. Flex alignment and inherited `--s-icon-size` preserve exact button height automatically.

<Demo component="DemoButtonIcons" />

### Loading, Disabled, Toggle & Links

- **`loading`:** Overlays a centered spinner while keeping exact button width/height, setting `aria-busy="true"`, and preventing double clicks.
- **`aria-pressed`:** Native toggle buttons automatically receive active styling when `aria-pressed="true"`.
- **`href`:** Renders a semantic `<a>` element styled as a button (and removes `href` + sets `aria-disabled="true"` when `disabled` or `loading`).
- **Utilities:** Compose Switchback utilities like `.rounded-pill` directly via `class`, or override `--s-button-radius` globally for app-wide pill buttons.

<Demo component="DemoButtonStates" />

## Plain HTML & CSS Usage

All button styling is available as orthogonal CSS classes in `@layer switchback.components`:

```html
<button
  type="button"
  class="button"
>
  Surface solid
</button>
<button
  type="button"
  class="button button-brand"
>
  Brand solid
</button>
<button
  type="button"
  class="button button-danger button-outline"
>
  Danger outline
</button>
<button
  type="button"
  class="button button-inverse button-ghost button-sm"
>
  Small ghost
</button>
<button
  type="button"
  class="button button-brand"
  data-loading
  aria-busy="true"
  disabled
>
  Saving
</button>
```

## Accessibility (WCAG 2.2)

- **Safe button default:** Native `<button>` elements default to `type="button"` to prevent accidental form submission; pass `type="submit"` or `type="reset"` explicitly when needed.
- **Readable across themes:** Outline and ghost variants use theme-adaptive `--s-<role>-text` tokens (`700` in light mode, `300` in dark mode) to maintain ≥ 4.5:1 AA contrast across `light`, `dark`, and custom `[data-theme]` scopes.
- **Focus & motion:** Focus rings use native CSS `outline` on `:focus-visible`, and the loading spinner slows automatically under `prefers-reduced-motion: reduce`.
- **Disabled links:** When `href` is combined with `disabled` or `loading`, `Button` removes `href`, sets `role="link"`, `aria-disabled="true"`, and `tabindex="-1"`, and prevents activation.

## API Reference

### Props

| Prop       | Type                                           | Default     | Description                                                                                                       |
| :--------- | :--------------------------------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap`                  | `'button'`  | Overrides the rendered HTML tag (defaults to `'a'` when `href` is set, `'button'` otherwise).                     |
| `children` | `Snippet`                                      | `undefined` | Button label, `<Icon>` components, or arbitrary child markup.                                                     |
| `class`    | `ClassValue`                                   | `undefined` | Additional CSS classes merged after Switchback's `.button` classes (e.g. `rounded-pill`).                         |
| `color`    | `ButtonColor`                                  | `'surface'` | Color role: `'surface'`, `'inverse'`, `'brand'`, `'accent'`, `'success'`, `'info'`, `'warning'`, `'danger'`, etc. |
| `disabled` | `boolean`                                      | `false`     | Disables interaction and applies `--s-disabled-opacity`.                                                          |
| `href`     | `string`                                       | `undefined` | When provided, renders an `<a>` element styled as a button.                                                       |
| `loading`  | `boolean`                                      | `false`     | Shows a width-preserving centered loading spinner, sets `aria-busy="true"`, and disables interaction.             |
| `ref`      | `HTMLElement \| null`                          | `null`      | `$bindable` DOM element reference.                                                                                |
| `size`     | `'sm' \| 'md' \| 'lg'`                         | `'md'`      | Control height tier: `'sm'` (`28px`), `'md'` (`36px`), `'lg'` (`44px`).                                           |
| `variant`  | `'solid' \| 'outline' \| 'ghost'`              | `'solid'`   | Visual treatment (`solid` filled, Bootstrap-style `outline`, or Vuetify-style `ghost`).                           |
| `...rest`  | `HTMLButtonAttributes \| HTMLAnchorAttributes` | —           | Forwarded to the root `<button>`, `<a>`, or custom element (e.g. `type`, `onclick`, `target`, `aria-pressed`).    |

### CSS Custom Properties

| Token                             | Default                         | Purpose                                                                              |
| :-------------------------------- | :------------------------------ | :----------------------------------------------------------------------------------- |
| `--s-button-active-bg`            | _role/variant token_            | Background color when active or `[aria-pressed="true"]`.                             |
| `--s-button-active-border-color`  | _role/variant token_            | Border color when active or `[aria-pressed="true"]`.                                 |
| `--s-button-active-color`         | _role/variant token_            | Foreground color when active or `[aria-pressed="true"]`.                             |
| `--s-button-bg`                   | _role/variant token_            | Resting background color.                                                            |
| `--s-button-border-color`         | _role/variant token_            | Resting border color.                                                                |
| `--s-button-border-width`         | `var(--s-border-width)`         | Border thickness (`1px`).                                                            |
| `--s-button-color`                | _role/variant token_            | Resting text and icon color.                                                         |
| `--s-button-font-size`            | `var(--s-button-font-size-md)`  | Active font size (`xs` / `sm` / `base` by size tier).                                |
| `--s-button-font-weight`          | `var(--s-font-weight-medium)`   | Button label font weight.                                                            |
| `--s-button-gap`                  | `var(--s-spacer-2)`             | Spacing between child elements (text and icons).                                     |
| `--s-button-height`               | `var(--s-control-height-md)`    | Active minimum block size (`28px` / `36px` / `44px`).                                |
| `--s-button-hover-bg`             | _role/variant token_            | Background color on hover.                                                           |
| `--s-button-hover-border-color`   | _role/variant token_            | Border color on hover.                                                               |
| `--s-button-hover-color`          | _role/variant token_            | Foreground color on hover.                                                           |
| `--s-button-icon-size`            | `var(--s-button-icon-size-md)`  | Inherited `--s-icon-size` for child `<Icon>` components.                             |
| `--s-button-loading-opacity`      | `0.8`                           | Overall button opacity while `loading` is active.                                    |
| `--s-button-loading-text-opacity` | `20%`                           | Inner content opacity while `loading` is active (e.g. `0%` to hide text completely). |
| `--s-button-padding-x`            | `var(--s-control-padding-x-md)` | Active inline padding (`8px` / `12px` / `16px`).                                     |
| `--s-button-radius`               | `var(--s-radius-md)`            | Border radius shared by buttons (and inherited by `IconButton`).                     |
| `--s-button-spinner-border-width` | `2px`                           | Loading spinner stroke thickness.                                                    |
| `--s-button-spinner-size`         | `1em`                           | Loading spinner width and height.                                                    |
| `--s-button-spinner-speed`        | `0.75s`                         | Loading spinner rotation duration.                                                   |
