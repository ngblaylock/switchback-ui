---
title: Aspect Ratios
group: Media
status: Ready
---

<script lang="ts">
  import Demo from '../../Demo.svelte';
  import PlaygroundAspectRatio from './PlaygroundAspectRatio.svelte';
</script>

# Aspect Ratios

Reserve responsive container proportions for images, videos, embeds, and custom media without layout shift using native CSS `aspect-ratio`. Supports Switchback's built-in preset keys (`1x1`, `4x3`, `16x9`, `21x9`, `auto`), numeric values, CSS ratio strings, and `object-fit` / `object-position` controls.

```ts
import { AspectRatio } from 'switchback-ui';
```

## Interactive Playground

<PlaygroundAspectRatio />

## Examples & Code

### Built-in Presets

Pass a preset key matching Switchback's `$aspect-ratios` Sass map (`1x1`, `4x3`, `16x9`, `21x9`, or `auto`) to apply the corresponding `.aspect-ratio-*` class with no inline style. Omit `ratio` for the default `16 / 9`.

<Demo component="DemoAspectRatioPresets" />

### Custom Ratios, Fit & Position

Pass any numeric ratio (`16 / 9`, `1.5`), CSS ratio string (`'3 / 2'`, `'4:3'`), or custom `$aspect-ratios` key. Combine with `fit` and `position` to control how direct media children fill the frame.

<Demo component="DemoAspectRatioCustom" />

### Responsive Embeds

Direct `<iframe>` children automatically fill the container with `border: 0`. Always include a descriptive `title` attribute on embedded frames.

<Demo component="DemoAspectRatioEmbed" />

### Composing with Card

Wrap media inside `<Card.Media>` with `<AspectRatio>` to keep card grids visually aligned regardless of source image dimensions.

<Demo component="DemoAspectRatioCard" />

## Plain HTML & CSS Usage

You can also use `.aspect-ratio` classes directly in plain HTML:

```html
<div class="aspect-ratio aspect-ratio-16x9">
  <img
    src="/images/example-1-800.jpg"
    alt="Snow-capped alpine peaks rising above a sea of clouds at sunset"
    width="800"
    height="533"
  />
</div>
```

For quick ad-hoc ratio locking on an element without a wrapper, use the [aspect ratio utilities](/docs/utilities/sizing-position) (`aspect-1x1`, `aspect-4x3`, `aspect-16x9`, `aspect-21x9`, `aspect-auto`).

## Accessibility (WCAG 2.2)

- **Image alternatives:** Provide concise `alt` text on meaningful `<img>` elements, or `alt=""` for purely decorative visuals.
- **Frame titles:** Always give embedded `<iframe>` elements a clear, unique `title` attribute so screen reader users know what the frame contains.
- **Captions outside the clip box:** `AspectRatio` sets `overflow: hidden`. When using `as="figure"`, place `<figcaption>` as a sibling **outside** the `AspectRatio` element so captions are never clipped.
- **Zero layout shift:** Reserving space with native `aspect-ratio` prevents cumulative layout shift (CLS) as media loads.

## API Reference

### Props

| Prop       | Type                                                       | Default     | Description                                                                                                                      |
| :--------- | :--------------------------------------------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------- |
| `as`       | `keyof HTMLElementTagNameMap`                              | `'div'`     | HTML element tag override.                                                                                                       |
| `children` | `Snippet`                                                  | `undefined` | Media or custom content rendered inside the container.                                                                           |
| `class`    | `ClassValue`                                               | `undefined` | Extra CSS classes merged after `.aspect-ratio`.                                                                                  |
| `fit`      | `'contain' \| 'cover' \| 'fill' \| 'none' \| 'scale-down'` | `undefined` | Sets `--s-aspect-ratio-fit` (`object-fit`) on direct media children. CSS default is `'cover'`.                                   |
| `position` | `string`                                                   | `undefined` | Sets `--s-aspect-ratio-position` (`object-position`) on direct media children. CSS default is `'center'`.                        |
| `ratio`    | `AspectRatioValue`                                         | `'16 / 9'`  | Target aspect ratio: preset (`'auto'`, `'1x1'`, `'4x3'`, `'16x9'`, `'21x9'`), number (`16 / 9`), or string (`'3 / 2'`, `'4:3'`). |
| `ref`      | `HTMLElement \| null`                                      | `null`      | `$bindable` DOM element reference.                                                                                               |
| `...rest`  | `HTMLAttributes<HTMLElement>`                              | —           | Forwarded to the root element. Consumer `style` declarations merge after component custom properties.                            |

### CSS Custom Properties

| Property                    | Default  | Description                                                                                   |
| :-------------------------- | :------- | :-------------------------------------------------------------------------------------------- |
| `--s-aspect-ratio`          | `16 / 9` | Applied to `aspect-ratio` on `.aspect-ratio`. Overridden by preset classes or custom `ratio`. |
| `--s-aspect-ratio-fit`      | `cover`  | Applied to `object-fit` on direct `img`, `picture > img`, `video`, `iframe`, `canvas`, `svg`. |
| `--s-aspect-ratio-position` | `center` | Applied to `object-position` on direct media children.                                        |
