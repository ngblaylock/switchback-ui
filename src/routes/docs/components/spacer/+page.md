---
title: Spacers
group: Layout & Grid
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundSpacer from './PlaygroundSpacer.svelte';
</script>

# Spacers

An empty box that grows to fill extra space inside a flex container. Drop `<Spacer />` between items in [`<Hstack>`](/docs/components/stack), [`<Vstack>`](/docs/components/stack), toolbars, or cards to push siblings apart.

```ts
import { Spacer } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundSpacer />

## Examples & Code

### Toolbar & Navbar Split

Place `<Spacer />` inside `<Hstack nowrap>` to push trailing actions to the end of a bar.

<Demo component="DemoSpacerToolbar" />

### Centering with Multiple Spacers

Add two `<Spacer />` elements to split space evenly and center a middle item.

<Demo component="DemoSpacerMultiple" />

### Vertical Flex Fill

Inside a tall `<Vstack>`, `<Spacer />` pushes footer content to the bottom.

<Demo component="DemoSpacerVertical" />

## Plain CSS Usage (`.spacer`)

You can also use the `.spacer` class directly in plain HTML inside any flex container:

```html
<div class="hstack stack-nowrap gap-3">
  <span>Switchback</span>
  <div
    class="spacer"
    aria-hidden="true"
  ></div>
  <button
    type="button"
    class="button button-brand button-sm"
  >
    Save
  </button>
</div>
```

## Accessibility (WCAG 2.2)

- **Hidden from screen readers:** `<Spacer />` renders `aria-hidden="true"` by default because it has no semantic content.
- **Empty by design:** TypeScript sets `children?: never` so interactive or readable content is never placed inside an `aria-hidden` spacer.
- **No keyboard impact:** `<Spacer />` is not focusable and does not affect tab order.

## API Reference

### Props

| Prop       | Type                          | Default     | Description                               |
| :--------- | :---------------------------- | :---------- | :---------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap` | `'div'`     | HTML tag rendered for the spacer.         |
| `children` | `never`                       | —           | Disallowed; `<Spacer />` is always empty. |
| `class`    | `ClassValue`                  | `undefined` | Extra CSS classes added after `.spacer`.  |
| `ref`      | `HTMLElement \| null`         | `null`      | `$bindable` DOM element reference.        |
| `...rest`  | `HTMLAttributes<HTMLElement>` | —           | Forwarded to the root element.            |

### CSS Classes

| Class     | Layer                   | Effect                                                            |
| :-------- | :---------------------- | :---------------------------------------------------------------- |
| `.spacer` | `switchback.components` | Applies `flex: 1 1 auto; min-inline-size: 0; min-block-size: 0;`. |
