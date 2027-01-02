---
title: Containers
group: Layout & Grid
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundContainer from './PlaygroundContainer.svelte';
</script>

# Containers

Centers, horizontally pads, and constrains page content across responsive breakpoints. Supports Bootstrap 6-style fluid-until-breakpoint tiers (`.md:container`) and upper-bound caps (`.container-cap-lg`) that keep text-heavy layouts readable on ultra-wide screens.

```ts
import { Container } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundContainer />

## Examples & Code

### Default, Fluid & Capped Containers

<Demo component="DemoContainerVariants" />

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
| `as`       | `keyof HTMLElementTagNameMap` | `'div'`     | HTML tag rendered for the container (e.g. `'main'`, `'section'`, `'header'`).                                  |
| `cap`      | `Breakpoint`                  | `undefined` | Emits `.container-cap-<bp>` to cap `max-inline-size` at that breakpoint's container width.                     |
| `children` | `Snippet`                     | `undefined` | Container contents.                                                                                            |
| `class`    | `ClassValue`                  | `undefined` | Additional CSS classes merged after Switchback's container classes.                                            |
| `fluid`    | `boolean \| Breakpoint`       | `false`     | `true` emits `.container-fluid`; a breakpoint (e.g. `'md'`) emits `.md:container`; `false` emits `.container`. |
| `ref`      | `HTMLElement \| null`         | `null`      | `$bindable` DOM element reference.                                                                             |
| `...rest`  | `HTMLAttributes<HTMLElement>` | —           | Forwarded to the root element.                                                                                 |

### CSS Custom Properties

| Token                                    | Default                         | Purpose                                                                           |
| :--------------------------------------- | :------------------------------ | :-------------------------------------------------------------------------------- |
| `--s-container-cap`                      | `100%`                          | Active upper-bound cap set by `.container-cap-<bp>`.                              |
| `--s-container-padding-x`                | `var(--s-spacer-4)` (`16px`)    | Inline padding applied to all containers.                                         |
| `--s-container-size`                     | `100%` (stepped per breakpoint) | Active container width resolved by breakpoint rules.                              |
| `--s-container-sm` – `--s-container-xxl` | `540px` – `1440px`              | Breakpoint container max-widths (shared by stepped tiers and `.container-cap-*`). |
