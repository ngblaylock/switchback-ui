---
title: Container
group: Layout & Grid
status: Ready
---

<script lang="ts">
  import { Container } from '#lib';
  import ContainerPlayground from './ContainerPlayground.svelte';
</script>

# Container

Centers, horizontally pads, and constrains page content across responsive breakpoints. Supports Bootstrap 6-style fluid-until-breakpoint tiers (`.md:container`) and upper-bound caps (`.container-cap-lg`) that keep text-heavy layouts readable on ultra-wide screens.

```ts
import { Container } from 'switchback-ui';
```

## Interactive Playground

<ContainerPlayground />

## Examples & Code

### Default, Fluid & Capped Containers

<div class="demo-stage rounded-md p-3 mb-3 demo-stack">
  <Container class="demo-container rounded-sm py-2 text-sm">
    <code>&lt;Container&gt;</code> — stepped across all breakpoints
  </Container>
  <Container cap="sm" class="demo-container rounded-sm py-2 text-sm">
    <code>&lt;Container cap="sm"&gt;</code> — capped at 540px
  </Container>
  <Container fluid="md" cap="lg" class="demo-container rounded-sm py-2 text-sm">
    <code>&lt;Container fluid="md" cap="lg"&gt;</code> — fluid until <code>md</code>, capped at <code>lg</code> (960px)
  </Container>
  <Container fluid class="demo-container rounded-sm py-2 text-sm">
    <code>&lt;Container fluid&gt;</code> — 100% width at every viewport
  </Container>
</div>

```svelte
<Container>Stepped across all breakpoints</Container>

<Container cap="sm">Stepped up to sm, never wider than 540px</Container>

<Container fluid="md" cap="lg">Fluid until md, then stepped and capped at lg (960px)</Container>

<Container fluid as="main">Full-width semantic main container</Container>
```

## Responsive Width Matrix

| Classes                             | `<576px` | `≥576px (sm)` | `≥768px (md)` | `≥1024px (lg)` | `≥1280px (xl)` | `≥1536px (xxl)` |
| :---------------------------------- | :------- | :------------ | :------------ | :------------- | :------------- | :-------------- |
| `.container`                        | `100%`   | `540px`       | `720px`       | `960px`        | `1200px`       | `1440px`        |
| `.md:container`                     | `100%`   | `100%`        | `720px`       | `960px`        | `1200px`       | `1440px`        |
| `.container.container-cap-md`       | `100%`   | `540px`       | `720px`       | `720px`        | `720px`        | `720px`         |
| `.container-fluid.container-cap-lg` | `100%`   | `100%`        | `100%`        | `960px`        | `960px`        | `960px`         |
| `.md:container.container-cap-lg`    | `100%`   | `100%`        | `720px`       | `960px`        | `960px`        | `960px`         |

## API Reference

### Props

| Prop       | Type                          | Default     | Description                                                                                                    |
| :--------- | :---------------------------- | :---------- | :------------------------------------------------------------------------------------------------------------- |
| `fluid`    | `boolean \| Breakpoint`       | `false`     | `true` emits `.container-fluid`; a breakpoint (e.g. `'md'`) emits `.md:container`; `false` emits `.container`. |
| `cap`      | `Breakpoint`                  | `undefined` | Emits `.container-cap-<bp>` to cap `max-inline-size` at that breakpoint's container width.                     |
| `as`       | `keyof HTMLElementTagNameMap` | `'div'`     | HTML tag rendered for the container (e.g. `'main'`, `'section'`, `'header'`).                                  |
| `ref`      | `HTMLElement \| null`         | `null`      | `$bindable` DOM element reference.                                                                             |
| `class`    | `ClassValue`                  | `undefined` | Additional CSS classes merged after Switchback's container classes.                                            |
| `children` | `Snippet`                     | `undefined` | Container contents.                                                                                            |
| `...rest`  | `HTMLAttributes<HTMLElement>` | —           | Forwarded to the root element.                                                                                 |

### CSS Custom Properties

| Token                                    | Default                         | Purpose                                                                           |
| :--------------------------------------- | :------------------------------ | :-------------------------------------------------------------------------------- |
| `--s-container-padding-x`                | `var(--s-spacer-4)` (`16px`)    | Inline padding applied to all containers.                                         |
| `--s-container-sm` – `--s-container-xxl` | `540px` – `1440px`              | Breakpoint container max-widths (shared by stepped tiers and `.container-cap-*`). |
| `--s-container-size`                     | `100%` (stepped per breakpoint) | Active container width resolved by breakpoint rules.                              |
| `--s-container-cap`                      | `100%`                          | Active upper-bound cap set by `.container-cap-<bp>`.                              |

<style>
  .demo-stage {
    background-color: var(--s-bg-subtle);
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color);
  }

  .demo-stack {
    display: flex;
    flex-direction: column;
    gap: var(--s-spacer-3);
  }

  :global(.demo-container) {
    background-color: var(--s-brand-subtle);
    border: var(--s-border-width) var(--s-border-style) var(--s-brand-border);
  }
</style>
