---
title: Icon Buttons
group: Buttons & Actions
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundIconButton from './PlaygroundIconButton.svelte';
</script>

# Icon Buttons

Dedicated 1:1 square icon-only button that enforces a required WCAG 2.2 `label` (`aria-label`) in TypeScript, matches `Button` and text-input heights (`28px`, `36px`, `44px`), and shares the exact same `solid`, `outline`, and `ghost` styling system.

```ts
import { IconButton } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundIconButton />

## Examples & Code

### Variants & Colors

Like `Button`, `IconButton` defaults to `color="surface"`, `variant="solid"`, and Switchback's standard button border radius (`--s-button-radius`). Switch treatments orthogonally with `variant="outline"` or `variant="ghost"`.

<Demo component="DemoIconButtonVariants" />

### Sizes & 1:1 Height Parity

`IconButton` renders an exact square matching `--s-control-height-sm` (`28px`), `--s-control-height-md` (`36px`), and `--s-control-height-lg` (`44px`), aligning 1:1 alongside `Button` and form inputs.

<Demo component="DemoIconButtonSizes" />

### Loading, Toggle, Links & Pill Shape

<Demo component="DemoIconButtonStates" />

## Customizing Shape Per App

By default, `IconButton` inherits `--s-button-radius` (`var(--s-radius-md)`). To make icon buttons circular across your entire app—or inside a specific toolbar—override `--s-button-icon-radius` in CSS or `$buttons` in Sass, or add `.rounded-pill` per instance:

```css
/* Plain CSS: circular icon buttons globally */
:root {
  --s-button-icon-radius: var(--s-radius-pill);
}
```

```scss
// Sass: single configuration entry point
@use 'switchback-ui/scss' as sb with (
  $buttons: (
    'icon-radius': var(--s-radius-pill)
  )
);
```

## Accessibility (WCAG 2.2)

- **Required accessible name:** `label: string` is required in TypeScript and wired directly to `aria-label`, preventing unlabeled icon-only controls from reaching production.
- **Strictly icon-only:** `IconButton` accepts `icon: IconName | IconData` only (no `children` or snippets), rendering `<Icon name={icon} />` as decorative (`aria-hidden="true"`) inside the labeled button.
- **Target sizes:** All three size tiers (`28px`, `36px`, `44px`) exceed WCAG 2.2 Target Size (Minimum) `24×24px`, and `size="lg"` meets the `44×44px` AAA recommendation.
- **Native focus & reduced motion:** Uses native CSS `outline` on `:focus-visible` and slows the loading spinner under `prefers-reduced-motion: reduce`.

## API Reference

### Props

| Prop       | Type                                           | Default     | Description                                                                                                       |
| :--------- | :--------------------------------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap`                  | `'button'`  | Overrides the rendered HTML tag (defaults to `'a'` when `href` is set, `'button'` otherwise).                     |
| `class`    | `ClassValue`                                   | `undefined` | Additional CSS classes merged after `.button.button-icon` (e.g. `rounded-pill`).                                  |
| `color`    | `ButtonColor`                                  | `'surface'` | Color role: `'surface'`, `'inverse'`, `'brand'`, `'accent'`, `'success'`, `'info'`, `'warning'`, `'danger'`, etc. |
| `disabled` | `boolean`                                      | `false`     | Disables interaction and applies `--s-disabled-opacity`.                                                          |
| `href`     | `string`                                       | `undefined` | When provided, renders an `<a>` element styled as an icon button.                                                 |
| `icon`     | `IconName \| IconData`                         | _required_  | Icon name (`"close"`, `"mdi:home"`, built-in slot) or inline `IconData`. Snippets and `children` are disallowed.  |
| `label`    | `string`                                       | _required_  | Required WCAG 2.2 accessible name applied as `aria-label`.                                                        |
| `loading`  | `boolean`                                      | `false`     | Replaces the icon with a centered loading spinner, sets `aria-busy="true"`, and disables interaction.             |
| `ref`      | `HTMLElement \| null`                          | `null`      | `$bindable` DOM element reference.                                                                                |
| `size`     | `'sm' \| 'md' \| 'lg'`                         | `'md'`      | Square control size: `'sm'` (`28×28px`), `'md'` (`36×36px`), `'lg'` (`44×44px`).                                  |
| `variant`  | `'solid' \| 'outline' \| 'ghost'`              | `'solid'`   | Visual treatment (`solid` filled, Bootstrap-style `outline`, or Vuetify-style `ghost`).                           |
| `...rest`  | `HTMLButtonAttributes \| HTMLAnchorAttributes` | —           | Forwarded to the root `<button>`, `<a>`, or custom element (e.g. `type`, `onclick`, `target`, `aria-pressed`).    |

### CSS Custom Properties

`IconButton` shares all `--s-button-*` tokens documented on [Button](/docs/components/button#css-custom-properties), plus:

| Token                          | Default                  | Purpose                                                                          |
| :----------------------------- | :----------------------- | :------------------------------------------------------------------------------- |
| `--s-button-icon-only-size-lg` | `var(--s-icon-size-lg)`  | Icon size for `size="lg"` icon buttons (`1.5rem` / `24px`).                      |
| `--s-button-icon-only-size-md` | `var(--s-icon-size-md)`  | Icon size for `size="md"` icon buttons (`1.25rem` / `20px`).                     |
| `--s-button-icon-only-size-sm` | `var(--s-icon-size-sm)`  | Icon size for `size="sm"` icon buttons (`1rem` / `16px`).                        |
| `--s-button-icon-radius`       | `var(--s-button-radius)` | Border radius override specific to `.button-icon` (e.g. `var(--s-radius-pill)`). |
