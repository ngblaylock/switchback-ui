---
title: Alerts
group: Overlays & Feedback
status: Ready
---

<script lang="ts">
  import { Alert } from 'switchback-ui';
  import Demo from '../../Demo.svelte';
  import PlaygroundAlert from './PlaygroundAlert.svelte';
</script>

# Alerts

A flat inline feedback banner accented by a thick start-edge `::before` bar — intentionally distinct from `Card` with no outer borders and no shadow, while using `border-radius` clipped cleanly over the accent bar. Contextual roles (`success`, `info`, `warning`, `danger`) automatically include their matching icon and ARIA live role, while regular color roles (`surface`, `inverse`, `brand`, `accent`, and custom `$colors`) render without an icon unless you pass one.

```ts
import { Alert } from 'switchback-ui';
```

<Alert color="info" title="Alert vs. Card" class="mb-4">
  Use <strong><code>Alert</code></strong> for transient or contextual feedback messages (validation
  summaries, status updates, notices). Use
  <strong><a href="/docs/components/card"><code>Card</code></a></strong> for general-purpose content
  containers.
</Alert>

## Interactive Playground

<PlaygroundAlert />

## Examples & Code

### Contextual Alerts

`success`, `info`, `warning`, and `danger` automatically display their matching built-in icon slot and set an appropriate ARIA live role (`status` for `info`/`success`, `alert` for `warning`/`danger`).

<Demo component="DemoAlertContextual" />

### Color Alerts

Regular color roles (`surface` default, `inverse`, `brand`, `accent`, and any custom `$colors` role) render cleanly without an icon so they work well for neutral callouts and branded notices.

<Demo component="DemoAlertColors" />

### Optional Title & Alignment

Pass `title` (as a string or snippet) to show a bold lead-in heading above the body copy — the icon and dismiss button align with the title row. Omit `title` and the icon and dismiss button align directly with the body text.

<Demo component="DemoAlertTitles" />

### Customizing or Hiding Icons

Use the `icon` prop to add an icon to any regular color alert, override the default icon on a contextual alert with an Iconify name / `IconData` / `Snippet`, or pass `icon={false}` to suppress the automatic icon.

<Demo component="DemoAlertIcons" />

### Dismissible Alerts

Pass an `ondismiss` callback to display a compact close button on the inline-end edge. Remove the alert in your handler (for example with `{#if}`), and customize the accessible button label with `dismissLabel`.

<Demo component="DemoAlertDismissible" />

## Plain HTML & CSS Usage

You can also apply `.alert` classes directly in plain HTML:

```html
<div
  class="alert alert-info"
  role="status"
>
  <div class="alert-content">
    <div class="alert-body">New updates are available for review.</div>
  </div>
</div>

<div
  class="alert alert-danger alert-has-title"
  role="alert"
>
  <div class="alert-content">
    <div class="alert-title">Payment failed</div>
    <div class="alert-body">Please update your billing details and try again.</div>
  </div>
</div>
```

## Accessibility (WCAG 2.2)

- **Smart live-region defaults:** `danger` and `warning` default to `role="alert"` (assertive); `info` and `success` default to `role="status"` (polite). Non-contextual colors omit `role` so decorative or static callouts don't interrupt screen readers. Override `role` at any time via `...rest`.
- **Don't rely on color alone:** Contextual alerts automatically pair color with a matching built-in icon (`aria-hidden="true"`). When adding important status messages with a regular color or `icon={false}`, include clear text explaining the state.
- **Keyboard-accessible dismissal:** The close control is a native `<button type="button">` with a customizable `aria-label` (`dismissLabel`, default `'Dismiss alert'`) and a native CSS `outline` focus ring via `:focus-visible`.
- **Theme-safe contrast & RTL:** All color roles meet WCAG AA (≥ 4.5:1) across `light`, `dark`, and custom `[data-theme]` scopes. Logical CSS properties (`inset-inline-start`, `padding-inline-start`, `text-align: start`) automatically flip the accent bar and layout for RTL.

## API Reference

### Props

| Prop           | Type                          | Default           | Description                                                                                                                |
| :------------- | :---------------------------- | :---------------- | :------------------------------------------------------------------------------------------------------------------------- |
| `as`           | `keyof HTMLElementTagNameMap` | `'div'`           | HTML element tag override.                                                                                                 |
| `children`     | `Snippet`                     | `undefined`       | Alert body content.                                                                                                        |
| `class`        | `ClassValue`                  | `undefined`       | Extra CSS classes added after `.alert` classes.                                                                            |
| `color`        | `AlertColor`                  | `'surface'`       | Color role (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`, or custom `$colors`).         |
| `dismissLabel` | `string`                      | `'Dismiss alert'` | Accessible `aria-label` for the dismiss button.                                                                            |
| `icon`         | `IconSource \| false`         | `undefined`       | Overrides the leading icon (`IconName`, `IconData`, or `Snippet`) or passes `false` to hide the automatic contextual icon. |
| `ondismiss`    | `(event: MouseEvent) => void` | `undefined`       | Callback fired when the dismiss button is clicked. Providing this prop automatically shows the close button.               |
| `ref`          | `HTMLElement \| null`         | `null`            | `$bindable` DOM element reference.                                                                                         |
| `title`        | `string \| Snippet`           | `undefined`       | Optional bold lead-in heading rendered above the body content.                                                             |
| `...rest`      | `HTMLAttributes<HTMLElement>` | —                 | Forwarded to the root element (including `role` overrides).                                                                |

### CSS Classes

| Class                | Layer                   | Effect                                                                  |
| :------------------- | :---------------------- | :---------------------------------------------------------------------- |
| `.alert`             | `switchback.components` | Base flat surface banner with start-edge `::before` accent bar.         |
| `.alert-body`        | `switchback.components` | Alert body content wrapper.                                             |
| `.alert-close`       | `switchback.components` | Compact ghost dismiss button on the inline-end edge.                    |
| `.alert-content`     | `switchback.components` | Flex wrapper containing optional `.alert-title` and `.alert-body`.      |
| `.alert-dismissible` | `switchback.components` | Modifier applied when `ondismiss` is provided.                          |
| `.alert-has-title`   | `switchback.components` | Aligns `.alert-icon` and `.alert-close` with the `.alert-title` row.    |
| `.alert-icon`        | `switchback.components` | Leading decorative icon slot aligned with the title or first body line. |
| `.alert-inverse`     | `switchback.components` | High-contrast inverse polarity role.                                    |
| `.alert-surface`     | `switchback.components` | Explicit default surface role.                                          |
| `.alert-title`       | `switchback.components` | Optional bold lead-in heading.                                          |
| `.alert-<role>`      | `switchback.components` | Applies a semantic color role (`brand`, `accent`, `success`, etc.).     |

### CSS Custom Properties

| Token                         | Default                         | Purpose                                                  |
| :---------------------------- | :------------------------------ | :------------------------------------------------------- |
| `--s-alert-accent-color`      | role / `var(--s-surface-500)`   | Color of the start-edge `::before` accent bar.           |
| `--s-alert-accent-width`      | `var(--s-alert-radius)` (`8px`) | Thickness of the start-edge `::before` accent bar.       |
| `--s-alert-bg`                | role / `var(--s-bg-subtle)`     | Override alert background color.                         |
| `--s-alert-close-hover-bg`    | `color-mix(in oklab, ...)`      | Hover background tint for the dismiss button.            |
| `--s-alert-close-radius`      | `var(--s-radius-sm)`            | Corner radius for the dismiss button.                    |
| `--s-alert-close-size`        | `1.75rem`                       | Inline and block size of the dismiss button.             |
| `--s-alert-color`             | role / `var(--s-text)`          | Override alert text color.                               |
| `--s-alert-font-size`         | `var(--s-font-size-sm)`         | Alert body font size.                                    |
| `--s-alert-gap`               | `var(--s-spacer-3)` (`12px`)    | Gap between icon, content, and dismiss button.           |
| `--s-alert-icon-color`        | role / `var(--s-text-muted)`    | Color of the leading icon.                               |
| `--s-alert-icon-size`         | `var(--s-icon-size-md)`         | Size wired to `--s-icon-size` inside `.alert-icon`.      |
| `--s-alert-padding-x`         | `var(--s-spacer-4)` (`16px`)    | Inline padding (added after `--s-alert-accent-width`).   |
| `--s-alert-padding-y`         | `var(--s-spacer-3)` (`12px`)    | Block start and end padding.                             |
| `--s-alert-radius`            | `var(--s-radius-md)` (`8px`)    | Corner radius (clips the start-edge `::before` bar).     |
| `--s-alert-title-font-size`   | `var(--s-font-size-base)`       | Font size of the optional `.alert-title`.                |
| `--s-alert-title-font-weight` | `var(--s-font-weight-semibold)` | Font weight of the optional `.alert-title`.              |
| `--s-alert-title-gap`         | `var(--s-spacer-1)` (`4px`)     | Vertical space between `.alert-title` and `.alert-body`. |
