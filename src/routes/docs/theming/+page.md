---
title: Colors & Themes
group: Foundations
status: In Progress
---

# Colors & Themes

Extensible `[data-theme="..."]` theming, 6 WCAG AA semantic roles, a flipping `surface-0`–`surface-900` scale, and automatic contrast.

## Semantic color roles

All six core roles meet WCAG AA (≥ 4.5:1) against `#ffffff` and generate dynamic `100`–`900` shade ramps via `color-mix(in oklch, ...)`:

- `--s-brand`: `#22193e` (16.45:1)
- `--s-accent`: `#da3c10` (4.53:1)
- `--s-success`: `#237c13` (5.30:1)
- `--s-info`: `#0e66aa` (6.00:1)
- `--s-warning`: `#a3630a` (4.83:1)
- `--s-danger`: `#ac0c1c` (7.44:1)

## Surface scale & extensible themes

Switchback UI ships built-in `light` and `dark` themes (populated by either the `'tinted'` or `'neutral'` `$surface` preset) and lets you define any number of custom `[data-theme="<name>"]` themes globally on `<html>` or scoped to any subtree.

```css
[data-theme='high-contrast'] {
	color-scheme: dark;
	--s-bg: #000000;
	--s-text: #ffffff;
	--s-border-color: #ffffff;
}
```

## Interactive Theme Builder (planned)

An interactive theme builder will live here so you can customize semantic colors, preview live WCAG AA/AAA contrast ratios and light/dark surfaces, and copy CSS variables, Sass overrides, or Vite plugin config directly into your project.
