---
title: Theme Switcher
group: Navigation & Shells
status: Ready
---

<script lang="ts">
  import { DevNote } from 'switchback-ui';
  import Demo from '../../Demo.svelte';
  import PlaygroundThemeSwitcher from './PlaygroundThemeSwitcher.svelte';
</script>

# Theme Switcher

Color theme control for `light`, `dark`, `system`, and any custom `[data-theme="..."]` theme. Choose from a single `cycle` button, a `segmented` group, or a light/dark `toggle`. It persists the choice in `localStorage`, syncs across tabs and across multiple switchers, and swaps icons per theme.

<DevNote title="Mode TODOs">
  <ul>
    <li>
      <code>toggle</code>: look and behave like a real switch once Switchback UI has a Switch
      component. Today it is an icon button with <code>role="switch"</code>.
    </li>
    <li>
      <code>segmented</code>: become an icon-only segmented control once Switchback UI has a
      segmented control component. Today it shows icons with text labels.
    </li>
    <li>
      <code>menu</code>: add a dropdown mode for four or more themes once Switchback UI has a
      dropdown component.
    </li>
  </ul>
</DevNote>

```ts
import { ThemeSwitcher } from 'switchback-ui';
```

## Setup: Prevent the Theme Flash

**Required:** Add this script to the `<head>` of your page, **before any deferred or module scripts and before hydration**. Without it, a returning visitor who chose `dark` sees the light theme first, then a sudden switch once JavaScript loads.

A component can't do this on its own, because it runs after the page has already painted. The snippet below runs synchronously and sets the theme attributes on `<html>` before first paint:

```html
<script>
  (function () {
    try {
      var d = document.documentElement;
      var t = localStorage.getItem('switchback-theme') || 'system';
      d.dataset.theme = t;
      d.dataset.themePreference = t;
      d.dataset.themeResolved =
        t === 'system'
          ? matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
          : t;
    } catch (e) {}
  })();
</script>
```

Where to put it:

- **SvelteKit:** inside `<head>` in `src/app.html`, before `%sveltekit.head%`.
- **Vite SPA:** inside `<head>` in `index.html`.
- **Other frameworks (Astro, etc.):** inline it in your base layout's `<head>`. Check how your framework handles inline scripts (for example, Astro needs `is:inline`).

Notes:

- `system` works without JavaScript, because the CSS already follows `prefers-color-scheme`. The script only matters for an explicit choice.
- Use the same `storageKey` in the snippet and on `<ThemeSwitcher>` if you change it from `'switchback-theme'`.
- The component also shows the right icon before hydration by reading `<html data-theme-preference>`, so the icon doesn't flash either.

## Interactive Playground

<PlaygroundThemeSwitcher />

## Examples & Code

### Modes

`cycle` (default) is one icon button stepping through `themes` and announcing the current and next theme. `segmented` shows one pressed-state button per theme with its label. `toggle` is a `role="switch"` for exactly two themes (the first two that aren't `system`).

<Demo component="DemoThemeSwitcherModes" />

### Custom Themes & Scoped Targets

Add custom theme names to `themes`. Each theme needs a matching `[data-theme="name"]` block (see [Colors & Themes](/docs/theming)). Themes without an entry in `icons` get a palette icon. Pass `target` to scope the switcher to one element instead of `<html>`, and `storageKey={null}` to skip persistence.

<Demo component="DemoThemeSwitcherCustomThemes" />

### Icons & Custom Rendering

Override any theme's icon with `icons` (an icon name or `IconData`), rename themes with `labels`, or take over rendering with the `children` snippet.

<Demo component="DemoThemeSwitcherIcons" />

## Build Your Own Switcher

You don't have to use the component. Keep the init script above, then write the same attributes yourself. The component does exactly this:

```js
const KEY = 'switchback-theme';

function setTheme(theme) {
  const resolved =
    theme === 'system'
      ? matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme;
  const d = document.documentElement;
  d.dataset.theme = theme;
  d.dataset.themePreference = theme;
  d.dataset.themeResolved = resolved;
  localStorage.setItem(KEY, theme);
}

document.querySelector('#my-switcher').addEventListener('click', () => setTheme('dark'));
```

If you use a framework, `switchback-ui/theme` ships the same logic as framework-free helpers:

```ts
import { getTheme, onThemeChange, resolveTheme, setTheme } from 'switchback-ui/theme';

setTheme('dark'); // applies, persists, and notifies subscribers
getTheme(); // 'light' | 'dark' | 'system' | any custom theme
resolveTheme('system'); // 'light' | 'dark', following the OS

const stop = onThemeChange((theme, resolved) => {
  console.log(theme, resolved);
});
// Later: stop();
```

`onThemeChange` also fires for changes from other tabs and, while the preference is `system`, for OS color scheme changes.

## Accessibility (WCAG 2.2)

- **Named controls:** `cycle` sets `aria-label` to `Color theme: Dark. Switch to System` after mount (and updates it on every change). `toggle` uses `role="switch"` with `aria-checked`. `segmented` is a labeled `role="group"` of buttons using `aria-pressed`.
- **Decorative icons:** Icons are `aria-hidden`. In `segmented` mode the visible text label names each button.
- **Native buttons:** Every control is a native `<button type="button">`, with focus rings from native CSS `outline` on `:focus-visible`.
- **Contrast & targets:** Uses `Button` colors and heights (`--s-control-height-*`), so contrast follows the same theme-aware tokens in `light`, `dark`, and custom themes.
- **Motion:** The component adds no animation of its own.

## API Reference

### Props

| Prop         | Type                                                     | Default                       | Description                                                                         |
| :----------- | :------------------------------------------------------- | :---------------------------- | :---------------------------------------------------------------------------------- |
| `children`   | `Snippet<[ThemeSwitcherItem]>`                           | —                             | Custom icon (and label) per theme. Receives `{ active, icon, label, theme }`.       |
| `class`      | `ClassValue`                                             | —                             | Extra CSS classes on the root element.                                              |
| `color`      | `ButtonColor`                                            | `'surface'`                   | Button color role.                                                                  |
| `icons`      | `Partial<Record<ThemePreference, IconName \| IconData>>` | sun, moon, monitor, palette   | Per-theme icon overrides.                                                           |
| `label`      | `string`                                                 | `'Color theme'`               | Accessible name for the control.                                                    |
| `labels`     | `Partial<Record<ThemePreference, string>>`               | Title-cased theme name        | Per-theme label overrides.                                                          |
| `mode`       | `'cycle' \| 'segmented' \| 'toggle'`                     | `'cycle'`                     | Layout.                                                                             |
| `onchange`   | `(theme: ThemePreference) => void`                       | —                             | Called after the user picks a theme.                                                |
| `ref`        | `HTMLElement \| null`                                    | `null` (`$bindable`)          | Reference to the root element.                                                      |
| `size`       | `'sm' \| 'md' \| 'lg'`                                   | `'md'`                        | Control height tier.                                                                |
| `storageKey` | `string \| null`                                         | `'switchback-theme'`          | `localStorage` key. `null` disables persistence (the default when `target` is set). |
| `target`     | `HTMLElement \| null`                                    | `<html>`                      | Element receiving `data-theme*` attributes.                                         |
| `themes`     | `ThemePreference[]`                                      | `['light', 'dark', 'system']` | Themes offered, in order. Include custom theme names.                               |
| `value`      | `ThemePreference`                                        | current theme (`$bindable`)   | Current theme preference.                                                           |
| `variant`    | `'solid' \| 'outline' \| 'ghost'`                        | `'ghost'`                     | Button visual variant.                                                              |
| `...rest`    | `HTMLAttributes<HTMLElement>`                            | —                             | Forwarded to the root element.                                                      |

### Attributes Written to the Target

| Attribute               | Value                           | Purpose                                                   |
| :---------------------- | :------------------------------ | :-------------------------------------------------------- |
| `data-theme`            | Preference (including `system`) | Drives the theme tokens in CSS.                           |
| `data-theme-preference` | Preference                      | What the user chose. Used for icons and the stored value. |
| `data-theme-resolved`   | `light`, `dark`, or custom      | The effective theme, with `system` resolved from the OS.  |

### CSS Custom Properties

| Property                 | Default             | Description                              |
| :----------------------- | :------------------ | :--------------------------------------- |
| `--s-theme-switcher-gap` | `var(--s-spacer-1)` | Gap between buttons in `segmented` mode. |
