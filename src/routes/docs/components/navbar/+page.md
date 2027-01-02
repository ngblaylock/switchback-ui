---
title: Navbars
group: Navigation & Shells
status: Ready
---

<script lang="ts">
  import { DevNote } from 'switchback-ui';
  import Demo from '../../Demo.svelte';
  import PlaygroundNavbar from './PlaygroundNavbar.svelte';
</script>

# Navbars

<DevNote title="TODO">
  <p>
    Add <strong>dropdown</strong> menu and <strong>megamenu</strong> support inside
    <code>Navbar.Nav</code> once Switchback's <code>Dropdown</code> component lands.
  </p>
</DevNote>

A responsive top bar for site navigation, branding, and actions. Built with compound subcomponents — `Navbar.Brand`, `Navbar.Toggler`, `Navbar.Collapse`, `Navbar.Nav`, `Navbar.Link`, and `Navbar.Text` — from a single `Navbar` import. Below the `expand` breakpoint, links collapse cleanly inline beneath the header.

```ts
import { Navbar } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundNavbar />

## Examples & Code

### Basic Navbar

Pair `Navbar.Brand`, `Navbar.Toggler`, and `Navbar.Collapse` with `Navbar.Nav` and `Navbar.Link`. Set `expand` to control when links expand inline (`'lg'` by default, or `true`/`false` to lock open or collapsed).

<Demo component="DemoNavbarBasic" />

### Colors & Variants

Combine `color` (`surface`, `inverse`, `brand`, `accent`, `success`, `info`, `warning`, `danger`) with `variant` (`solid` default or `subtle`). All combinations meet WCAG AA contrast across `light`, `dark`, and custom `[data-theme]` scopes.

<Demo component="DemoNavbarColors" />

### Actions & Text

Place `<Spacer />` inside `Navbar.Collapse` to push `Navbar.Text`, `<Button>`, or `<ThemeSwitcher />` to the inline end of the bar.

<Demo component="DemoNavbarActions" />

### With `<Container>`

Drop a Switchback `<Container>` directly inside `<Navbar>` to align brand and links with your page grid. `Navbar` automatically removes duplicate horizontal padding when a direct `<Container>` child is present.

<Demo component="DemoNavbarContainer" />

## Plain HTML & CSS Usage

You can also use the `.navbar` classes directly in plain HTML:

```html
<nav
  class="navbar navbar-color-surface navbar-bordered navbar-expand-lg"
  aria-label="Main navigation"
>
  <a
    href="/"
    class="navbar-brand"
  >
    Switchback
  </a>
  <button
    type="button"
    class="navbar-toggler"
    aria-label="Toggle navigation"
    aria-expanded="false"
    aria-controls="main-nav"
  >
    ☰
  </button>
  <div
    id="main-nav"
    class="navbar-collapse"
  >
    <div class="navbar-collapse-inner">
      <ul class="navbar-nav">
        <li class="navbar-item">
          <a
            href="/"
            class="navbar-link active"
            aria-current="page"
          >
            Home
          </a>
        </li>
        <li class="navbar-item">
          <a
            href="/docs"
            class="navbar-link"
          >
            Docs
          </a>
        </li>
      </ul>
    </div>
  </div>
</nav>
```

## Sticky & Offset Coordination

When `placement` is `'sticky'` or `'fixed-top'`, `Navbar` automatically clears `--s-dev-toolbar-offset` published by [`<DevToolbar />`](/docs/components/dev-toolbar). Pass `publishOffset` to have `Navbar` measure itself with `ResizeObserver` and write `--s-navbar-offset` to `:root` so sticky sidebars and anchors can sit cleanly underneath.

```svelte
<Navbar
  placement="sticky"
  publishOffset
>
  ...
</Navbar>
```

## Accessibility (WCAG 2.2)

- **Landmarks:** Defaults to `<nav aria-label="Main navigation">`. Always pass a unique `label` when rendering more than one navbar on the same page.
- **Toggler wiring:** `Navbar.Toggler` automatically links `aria-controls` and `aria-expanded` to `Navbar.Collapse`, uses a built-in accessible `<Icon>` (`menu`/`close`), and includes a default `aria-label="Toggle navigation"`.
- **Keyboard & Escape:** Pressing `Escape` closes an open mobile menu and restores focus to `Navbar.Toggler`. Collapsed links use `visibility: hidden` so they stay out of the tab order and accessibility tree on mobile.
- **Current & disabled links:** `active` sets `aria-current="page"`. Disabled `href` links omit `href` and apply `role="link"`, `aria-disabled="true"`, and `tabindex="-1"`.
- **Focus & motion:** Every interactive control uses Switchback's native `:focus-visible` outline, and collapse transitions collapse to `0ms` under `prefers-reduced-motion: reduce`.

## API Reference

### `Navbar` Props

| Prop            | Type                                                    | Default             | Description                                                                        |
| :-------------- | :------------------------------------------------------ | :------------------ | :--------------------------------------------------------------------------------- |
| `as`            | `'header' \| 'nav'`                                     | `'nav'`             | Root landmark element tag.                                                         |
| `bordered`      | `boolean`                                               | `true`              | Adds a border on the bottom edge (or top edge for `fixed-bottom`).                 |
| `children`      | `Snippet`                                               | `undefined`         | Navbar content (`Container`, `Navbar.Brand`, `Navbar.Toggler`, `Navbar.Collapse`). |
| `class`         | `ClassValue`                                            | `undefined`         | Extra CSS classes merged after `.navbar` classes.                                  |
| `color`         | `NavbarColor`                                           | `'surface'`         | Color role (`surface`, `inverse`, semantic roles, or custom `$colors`).            |
| `elevation`     | `0 \| 1 \| 2 \| 3 \| 4`                                 | `0`                 | Shadow elevation level (`--s-elevation-1` through `--s-elevation-4`).              |
| `expand`        | `boolean \| Breakpoint`                                 | `'lg'`              | Breakpoint where links expand inline (`true` always open, `false` collapsed).      |
| `label`         | `string`                                                | `'Main navigation'` | Accessible `aria-label` when rendered as `<nav>`.                                  |
| `open`          | `boolean`                                               | `false`             | `$bindable` visibility state for the mobile collapse region.                       |
| `placement`     | `'fixed-bottom' \| 'fixed-top' \| 'static' \| 'sticky'` | `'static'`          | Bar positioning mode (`sticky`/`fixed-top` clear `--s-dev-toolbar-offset`).        |
| `publishOffset` | `boolean`                                               | `false`             | Writes `--s-navbar-offset` to `:root` while `sticky` or `fixed-top`.               |
| `ref`           | `HTMLElement \| null`                                   | `null`              | `$bindable` DOM element reference.                                                 |
| `size`          | `'lg' \| 'md' \| 'sm'`                                  | `'md'`              | Height and padding density tier.                                                   |
| `variant`       | `'solid' \| 'subtle'`                                   | `'solid'`           | Surface fill treatment.                                                            |
| `...rest`       | `HTMLAttributes<HTMLElement>`                           | —                   | Forwarded to the root element.                                                     |

### Subcomponent Props

| Component         | Key Props                                                                           | Default Tag    |
| :---------------- | :---------------------------------------------------------------------------------- | :------------- |
| `Navbar.Brand`    | `as`, `children`, `class`, `href`, `ref`, `...rest`                                 | `'a'`/`'span'` |
| `Navbar.Collapse` | `children`, `class`, `id`, `ref`, `...rest`                                         | `'div'`        |
| `Navbar.Link`     | `active`, `children`, `class`, `closeOnClick`, `disabled`, `href`, `ref`, `...rest` | `'a'`/`button` |
| `Navbar.Nav`      | `as`, `children`, `class`, `ref`, `...rest`                                         | `'ul'`         |
| `Navbar.Text`     | `as`, `children`, `class`, `ref`, `...rest`                                         | `'span'`       |
| `Navbar.Toggler`  | `children` (receives `{ open }`), `class`, `label`, `onclick`, `ref`, `...rest`     | `'button'`     |

### CSS Custom Properties

| Token                        | Default                         | Purpose                                            |
| :--------------------------- | :------------------------------ | :------------------------------------------------- |
| `--s-navbar-active-bg`       | role / `var(--s-bg-muted)`      | Background for active (`aria-current="page"`) link |
| `--s-navbar-bg`              | role / `var(--s-bg)`            | Bar background color                               |
| `--s-navbar-border-color`    | role / `var(--s-border-color)`  | Divider border color                               |
| `--s-navbar-border-width`    | `var(--s-border-width)` (`1px`) | Divider border thickness                           |
| `--s-navbar-brand-font-size` | `var(--s-font-size-lg)`         | Brand font size (scales with `size`)               |
| `--s-navbar-brand-gap`       | `var(--s-spacer-2)` (`8px`)     | Gap between logo/icon and text in `Navbar.Brand`   |
| `--s-navbar-color`           | role / `var(--s-text)`          | Bar foreground text/icon color                     |
| `--s-navbar-gap`             | `var(--s-spacer-3)` (`12px`)    | Horizontal gap between top-level bar sections      |
| `--s-navbar-hover-bg`        | role / `var(--s-bg-subtle)`     | Hover background for links and toggler             |
| `--s-navbar-link-padding-x`  | `var(--s-spacer-3)` (`12px`)    | Inline padding on `Navbar.Link`                    |
| `--s-navbar-link-padding-y`  | `var(--s-spacer-2)` (`8px`)     | Block padding on `Navbar.Link`                     |
| `--s-navbar-link-radius`     | `var(--s-radius-md)`            | Corner radius on `Navbar.Link`                     |
| `--s-navbar-min-height-lg`   | `68px`                          | Minimum height for `size="lg"`                     |
| `--s-navbar-min-height-md`   | `56px`                          | Minimum height for `size="md"`                     |
| `--s-navbar-min-height-sm`   | `44px`                          | Minimum height for `size="sm"`                     |
| `--s-navbar-offset`          | _set dynamically_               | Published on `:root` when `publishOffset` is set   |
| `--s-navbar-padding-x`       | `var(--s-spacer-4)` (`16px`)    | Inline padding on `.navbar` (without `Container`)  |
| `--s-navbar-toggler-radius`  | `var(--s-radius-md)`            | Corner radius on `Navbar.Toggler`                  |
