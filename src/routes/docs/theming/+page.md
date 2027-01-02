---
title: Colors & Themes
group: Foundations
status: In Progress
---

<script lang="ts">
	import { Alert, Hstack, Vstack } from 'switchback-ui';

	const semanticRoles = [
		{ role: 'brand', hex: '#382454', contrast: '13.56:1' },
		{ role: 'accent', hex: '#da3c10', contrast: '4.53:1' },
		{ role: 'success', hex: '#237c13', contrast: '5.30:1' },
		{ role: 'info', hex: '#0e66aa', contrast: '6.00:1' },
		{ role: 'warning', hex: '#a3630a', contrast: '4.83:1' },
		{ role: 'danger', hex: '#ac0c1c', contrast: '7.44:1' }
	];

	const shadeSteps = [100, 200, 300, 400, 500, 600, 700, 800, 900];

	const extendedPalette = [
		{ name: 'red', hex: '#ac0c1c' },
		{ name: 'orange', hex: '#da3c10' },
		{ name: 'amber', hex: '#a3630a' },
		{ name: 'yellow', hex: '#b89c04' },
		{ name: 'lime', hex: '#7ca705' },
		{ name: 'green', hex: '#237c13' },
		{ name: 'teal', hex: '#0f766e' },
		{ name: 'cyan', hex: '#067a9b' },
		{ name: 'blue', hex: '#0e66aa' },
		{ name: 'indigo', hex: '#4338ca' },
		{ name: 'violet', hex: '#6d28d9' },
		{ name: 'pink', hex: '#a60c4c' },
		{ name: 'slate', hex: '#475569' }
	];
</script>

# Colors & Themes

<p>
	Extensible <code>[data-theme="..."]</code> theming, six WCAG AA semantic roles with dynamic
	<code>100</code>–<code>900</code> shade ramps, a flipping <code>surface</code>–<code>surface-900</code>
	scale, and automatic contrasting foregrounds.
</p>

## Semantic Color Roles

All six core roles pass **WCAG AA (≥ 4.5:1)** against `#ffffff` out of the box. Each role emits its base token (`--s-<role>`), an automatically calculated contrasting foreground (`--s-<role>-on`), a fixed 9-step shade ramp (`--s-<role>-100` through `--s-<role>-900`, anchored at `600`), and three theme-adaptive tokens (`--s-<role>-subtle`, `--s-<role>-border`, and `--s-<role>-text`, shifting from `700` in light mode to `300` in dark mode).

<Vstack class="mb-3">
	{#each semanticRoles as item}
		<div class="color-scale-row">
			<div
				class="color-tile rounded-sm px-3 py-2"
				style:background-color={`var(--s-${item.role})`}
				style:color={`var(--s-${item.role}-on)`}
			>
				<span class="fw-semibold text-sm">{item.role}</span>
				<span class="font-mono text-xs">{item.hex}</span>
			</div>
			<div class="shade-ramp rounded-sm" aria-label={`${item.role} 100 to 900 shade ramp`}>
				{#each shadeSteps as step}
					<div
						class="shade-stop font-mono text-xs"
						style:background-color={`var(--s-${item.role}-${step})`}
						style:color={`var(--s-${item.role}-${step}-on)`}
					>
						<span>{step}</span>
					</div>
				{/each}
			</div>
		</div>
	{/each}
</Vstack>

<div class="subtle-strip mb-5" aria-label="Semantic subtle fill, border, and adaptive text tokens">
	{#each semanticRoles as item}
		<div
			class="subtle-chip rounded-sm px-2 py-1 font-mono text-xs"
			style:background-color={`var(--s-${item.role}-subtle)`}
			style:color={`var(--s-${item.role}-text)`}
			style:border={`var(--s-border-width) var(--s-border-style) var(--s-${item.role}-border)`}
		>
			<span>{item.role}-subtle</span>
		</div>
	{/each}
</div>

## Surface Scale (`surface`–`surface-900`)

The surface scale flips cleanly between light and dark modes: `surface` is always the canvas background and `surface-900` is always primary foreground text. Toggle **Light / Dark / System** in the top bar to watch the entire scale invert live.

<Vstack class="mb-5">
	<div class="color-scale-row">
		<div
			class="color-tile rounded-sm px-3 py-2"
			style:background-color="var(--s-surface)"
			style:color="var(--s-surface-900)"
		>
			<span class="fw-semibold text-sm">surface</span>
			<span class="font-mono text-xs">base</span>
		</div>
		<div class="shade-ramp rounded-sm" aria-label="surface 100 to 900 scale">
			{#each shadeSteps as step}
				<div
					class="shade-stop font-mono text-xs"
					style:background-color={`var(--s-surface-${step})`}
					style:color={step >= 600 ? 'var(--s-surface)' : 'var(--s-surface-900)'}
				>
					<span>{step}</span>
				</div>
			{/each}
		</div>
	</div>
</Vstack>

By default, the surface scale is generated in **OKLCH** using the hue of `brand`, keeping perceptual lightness—and WCAG contrast—consistent across any hue:

- **`--s-surface-hue`** (`$surface-hue` in Sass) — automatically extracted from `brand`'s OKLCH hue, or set to any `0`–`360` angle to decouple surfaces from `brand`.
- **`--s-surface-tint`** (`$surface-tint` in Sass) — tint multiplier controlling saturation (`0` = pure neutral grayscale, `1` = subtle default tint, higher values = richer tint). Automatically defaults to `0` if `brand` is grayscale.
- **Custom map (`$surface`)** — override individual `light`/`dark` stops directly in Sass or override `--s-surface*` directly in CSS.
- **Locking a single element across themes** — add `data-theme="light"` (or `data-theme="dark"`) directly to the element so its surface and foreground stay fixed regardless of the page theme. See [Locking an Element to a Surface](#locking-an-element-to-a-surface).

## Extended Data-Viz Palette

Thirteen non-semantic hues (`--s-palette-*`, auto-computed `--s-palette-*-on`, and dynamic `100`–`900` shade ramps) are enabled by default for charts, categories, and tags without overloading semantic roles like `brand` or `danger`. To trim CSS when you don't need them, turn off the ramps with `$enable-palette-shades: false` (or remove the palette entirely with `$enable-palette: false`):

```scss
@use 'switchback-ui/scss' with (
  $enable-palette-shades: false
);
```

<Vstack class="mb-5">
	{#each extendedPalette as item}
		<div class="color-scale-row">
			<div
				class="color-tile rounded-sm px-3 py-2"
				style:background-color={`var(--s-palette-${item.name})`}
				style:color={`var(--s-palette-${item.name}-on)`}
			>
				<span class="fw-semibold text-sm">{item.name}</span>
				<span class="font-mono text-xs">{item.hex}</span>
			</div>
			<div class="shade-ramp rounded-sm" aria-label={`${item.name} 100 to 900 shade ramp`}>
				{#each shadeSteps as step}
					<div
						class="shade-stop font-mono text-xs"
						style:background-color={`var(--s-palette-${item.name}-${step})`}
						style:color={`var(--s-palette-${item.name}-${step}-on)`}
					>
						<span>{step}</span>
					</div>
				{/each}
			</div>
		</div>
	{/each}
</Vstack>

## Scoped & Custom Themes (`[data-theme]`)

Themes are never locked to only `light`, `dark`, and `system`. Any element can scope a built-in or custom `[data-theme="<name>"]` subtree independently of the page theme:

<div class="theme-demos mb-5">
	<div class="theme-demo rounded-md p-4" data-theme="light">
		<p class="fw-bold mb-1">Light Scope (<code>data-theme="light"</code>)</p>
		<p class="text-sm mb-2">
			Canvas uses <code>surface</code>; links use <a href="#scoped-custom-themes-data-theme">brand-600</a>.
		</p>
		<span class="bg-brand fg-contrast-brand px-2 py-1 rounded-sm text-xs fw-semibold">brand</span>
		<span class="bg-accent fg-contrast-accent px-2 py-1 rounded-sm text-xs fw-semibold ms-1">accent</span>
	</div>

    <div class="theme-demo rounded-md p-4" data-theme="dark">
    	<p class="fw-bold mb-1">Dark Scope (<code>data-theme="dark"</code>)</p>
    	<p class="text-sm mb-2">
    		Surface scale flips; links lift to <a href="#scoped-custom-themes-data-theme">brand-200</a>.
    	</p>
    	<span class="bg-brand fg-contrast-brand px-2 py-1 rounded-sm text-xs fw-semibold">brand</span>
    	<span class="bg-accent fg-contrast-accent px-2 py-1 rounded-sm text-xs fw-semibold ms-1">accent</span>
    </div>

    <div class="theme-demo rounded-md p-4" data-theme="high-contrast-demo">
    	<p class="fw-bold mb-1">Custom Scope (<code>data-theme="high-contrast"</code>)</p>
    	<p class="text-sm mb-2">
    		Any custom theme overrides just the <a href="#scoped-custom-themes-data-theme">--s-* tokens</a> it needs.
    	</p>
    	<span class="bg-brand fg-contrast-brand px-2 py-1 rounded-sm text-xs fw-semibold">brand</span>
    	<span class="bg-accent fg-contrast-accent px-2 py-1 rounded-sm text-xs fw-semibold ms-1">accent</span>
    </div>

</div>

### Locking an Element to a Surface

When an element needs to keep the same surface color no matter which theme the user selects (for example, a print-style preview, document card, or hero section), set `data-theme="light"` (or `data-theme="dark"`) directly on that element.

Because Switchback UI scopes the entire surface scale, text, borders, elevations, subtle mixes, and native `color-scheme` under `[data-theme]`, child elements automatically stay readable with proper WCAG contrast:

```svelte
<!-- Always renders on a light surface with dark text, even in dark mode -->
<div
  data-theme="light"
  class="bg-surface-100 border rounded-md p-4"
>
  <h3 class="h5 mb-1">Receipt Preview</h3>
  <p class="fg-muted text-sm mb-0">Stays light regardless of the page theme.</p>
</div>
```

<Alert color="info" title="Tip" class="mb-4">
  Prefer <code>data-theme="light"</code> / <code>data-theme="dark"</code> over referencing a token
  like <code>var(--s-surface-800)</code> directly in a rule, since <code>--s-surface-*</code> values
  invert when the root theme changes.
</Alert>

## Color Utility Classes

Color utilities follow the `bg-*` / `fg-*` / `fg-contrast-*` split (keeping `text-*` strictly for typography). Semantic `.fg-*` classes consume the theme-adaptive `--s-<role>-text` token (`700` in light mode, `300` in dark mode) so colored text and `.bg-*-subtle` pairs stay WCAG AA readable across themes:

<Hstack class="mb-5">
	<span class="bg-brand fg-contrast-brand px-3 py-1 rounded-sm text-sm">.bg-brand .fg-contrast-brand</span>
	<span class="bg-accent fg-contrast-accent px-3 py-1 rounded-sm text-sm">.bg-accent .fg-contrast-accent</span>
	<span class="bg-success-subtle fg-success px-3 py-1 rounded-sm text-sm">.bg-success-subtle .fg-success</span>
	<span class="bg-warning-subtle fg-warning px-3 py-1 rounded-sm text-sm">.bg-warning-subtle .fg-warning</span>
	<span class="bg-danger-subtle fg-danger px-3 py-1 rounded-sm text-sm">.bg-danger-subtle .fg-danger</span>
	<span class="bg-surface-100 fg-surface-900 px-3 py-1 rounded-sm text-sm">.bg-surface-100 .fg-surface-900</span>
</Hstack>

## Customizing Colors

Switchback UI's out-of-the-box tokens pass **WCAG AA (≥ 4.5:1)** across light and dark modes. When customizing colors, **Sass is recommended** so contrast foregrounds and brand-tinted surfaces stay in sync automatically. Whenever you customize colors, you are responsible for verifying WCAG contrast in your app.

### Default Sass Configuration (Full Reference)

Passing these exact values into `@use 'switchback-ui/scss' with (...)` produces Switchback UI's default colors, surfaces, elevations, and `light` / `dark` themes. Partial maps are deep-merged with defaults, and setting any key to `null` excludes it:

```scss
@use 'switchback-ui/scss' as sb with (
  // CSS custom property prefix (`--s-*`)
  $prefix: 's',

  // Primary role driving default surface tint hue, links, and focus rings
  $brand-role: 'brand',

  // Core semantic color roles (WCAG AA >= 4.5:1 against #ffffff)
  $colors: (
    'brand': #382454,
    'accent': #da3c10,
    'success': #237c13,
    'info': #0e66aa,
    'warning': #a3630a,
    'danger': #ac0c1c
  ),

  // Extended non-semantic data-viz palette (`--s-palette-*`)
  $palette: (
    'red': #ac0c1c,
    'orange': #da3c10,
    'amber': #a3630a,
    'yellow': #b89c04,
    'lime': #7ca705,
    'green': #237c13,
    'teal': #0f766e,
    'cyan': #067a9b,
    'blue': #0e66aa,
    'indigo': #4338ca,
    'violet': #6d28d9,
    'pink': #a60c4c,
    'slate': #475569
  ),

  // OKLCH surface tint controls
  // Angle 0-360 (defaults to `null`, auto-extracted from `$brand-role` -> 300.8 for #382454)
  $surface-hue: 293.9,
  // 0 = pure neutral grayscale, 1 = subtle tint, > 1 = richer tint
  // (defaults to `null`, resolving to 1, or 0 if `$brand-role` is grayscale/removed)
  $surface-tint: 1,

  // Surface stops (auto-generated in OKLCH from `$surface-hue` & `$surface-tint`;
  // pass explicit hex/color values here to lock individual stops)
  $surface: (
    'light': (
      'base': #ffffff,
      100: #f8f8fc,
      200: #edecf4,
      300: #dcdbe5,
      400: #c0bdcb,
      500: #9491a1,
      600: #615e6e,
      700: #3f3c49,
      800: #222029,
      900: #0d0c12
    ),
    'dark': (
      'base': #0d0c12,
      100: #15141c,
      200: #201e28,
      300: #2f2d3a,
      400: #474453,
      500: #6e6b7a,
      600: #9c99a6,
      700: #c1bfca,
      800: #e0dee6,
      900: #f8f8fc
    )
  ),

  // Material-inspired elevation shadows (0-4)
  $elevation: (
    'light': (
      0: none,
      1: (
        0 1px 2px rgb(6 5 6 / 0.06),
        0 1px 3px rgb(6 5 6 / 0.08)
      ),
      2: (
        0 3px 6px rgb(6 5 6 / 0.08),
        0 2px 4px rgb(6 5 6 / 0.06)
      ),
      3: (
        0 8px 16px rgb(6 5 6 / 0.1),
        0 3px 6px rgb(6 5 6 / 0.06)
      ),
      4: (
        0 16px 32px rgb(6 5 6 / 0.14),
        0 6px 12px rgb(6 5 6 / 0.08)
      )
    ),
    'dark': (
      0: none,
      1: (
        0 1px 2px rgb(0 0 0 / 0.35),
        0 0 0 1px rgb(255 255 255 / 0.04)
      ),
      2: (
        0 4px 10px rgb(0 0 0 / 0.45),
        0 0 0 1px rgb(255 255 255 / 0.06)
      ),
      3: (
        0 10px 22px rgb(0 0 0 / 0.55),
        0 0 0 1px rgb(255 255 255 / 0.08)
      ),
      4: (
        0 18px 38px rgb(0 0 0 / 0.65),
        0 0 0 1px rgb(255 255 255 / 0.1)
      )
    )
  ),

  // Built-in light & dark theme definitions (add custom `[data-theme="..."]` keys here too)
  $themes: (
    'light': (
      'color-scheme': light,
      'semantic-text-step': 700,
      'tokens': (
        'bg': var(--s-surface),
        'bg-subtle': var(--s-surface-100),
        'bg-muted': var(--s-surface-200),
        'border-color': var(--s-surface-300),
        'border-color-strong': var(--s-surface-400),
        'text': var(--s-surface-900),
        'text-muted': var(--s-surface-600),
        'link': var(--s-brand-600, #0e66aa),
        'focus-color': var(--s-brand-600, #0e66aa),
        'code-color': var(--s-palette-pink-600, #a60c4c),
        'mark-bg': var(--s-warning-subtle),
        'subtle-mix': 12%,
        'subtle-border-mix': 30%
      )
    ),
    'dark': (
      'color-scheme': dark,
      'semantic-text-step': 300,
      'tokens': (
        'bg': var(--s-surface),
        'bg-subtle': var(--s-surface-100),
        'bg-muted': var(--s-surface-200),
        'border-color': var(--s-surface-300),
        'border-color-strong': var(--s-surface-400),
        'text': var(--s-surface-900),
        'text-muted': var(--s-surface-600),
        'link': var(--s-brand-200, #a7c2e2),
        'focus-color': var(--s-brand-200, #a7c2e2),
        'code-color': var(--s-palette-pink-300, #dd95a5),
        'mark-bg': var(--s-warning-subtle),
        'subtle-mix': 20%,
        'subtle-border-mix': 40%
      )
    )
  )
);
```

### Adding a Custom Theme in Sass

Because maps deep-merge, you only need to pass the values you want to change or add:

```scss
@use 'switchback-ui/scss' as sb with (
  $colors: (
    'brand': #1e3a8a
  ),
  $surface-tint: 1,
  $themes: (
    'high-contrast': (
      'color-scheme': dark,
      'semantic-text-step': 200,
      'tokens': (
        'bg': #000000,
        'bg-subtle': #111111,
        'bg-muted': #1f1f1f,
        'text': #ffffff,
        'text-muted': #e5e5e5,
        'border-color': #ffffff,
        'border-color-strong': #ffffff,
        'link': #ffd60a
      )
    )
  )
);
```

### Plain CSS Defaults & Overrides (No Sass Required)

Because `100`–`900` shades and subtle/border tokens use `color-mix(in oklch, ...)` and surfaces use `oklch()`, you can inspect or override the exact default CSS custom properties directly at runtime:

```css
/* Default root & light theme tokens */
:root,
[data-theme='light'] {
  color-scheme: light;
  --s-brand: #382454;
  --s-brand-on: #ffffff;
  --s-accent: #da3c10;
  --s-accent-on: #ffffff;
  --s-success: #237c13;
  --s-success-on: #ffffff;
  --s-info: #0e66aa;
  --s-info-on: #ffffff;
  --s-warning: #a3630a;
  --s-warning-on: #ffffff;
  --s-danger: #ac0c1c;
  --s-danger-on: #ffffff;

  --s-surface-hue: 293.9;
  --s-surface-tint: 1; /* set to 0 for pure neutral grayscale */

  --s-bg: var(--s-surface);
  --s-bg-subtle: var(--s-surface-100);
  --s-bg-muted: var(--s-surface-200);
  --s-border-color: var(--s-surface-300);
  --s-border-color-strong: var(--s-surface-400);
  --s-text: var(--s-surface-900);
  --s-text-muted: var(--s-surface-600);
  --s-link: var(--s-brand-600);
  --s-focus-color: var(--s-brand-600);
  --s-code-color: var(--s-palette-pink-600);
  --s-mark-bg: var(--s-warning-subtle);
  --s-subtle-mix: 12%;
  --s-subtle-border-mix: 30%;
}

/* Custom theme override example */
[data-theme='high-contrast'] {
  color-scheme: dark;
  --s-bg: #000000;
  --s-bg-subtle: #111111;
  --s-bg-muted: #1f1f1f;
  --s-text: #ffffff;
  --s-text-muted: #e5e5e5;
  --s-border-color: #ffffff;
  --s-border-color-strong: #ffffff;
  --s-code-color: var(--s-palette-pink-200);
  --s-link: #ffd60a;
}
```

When overriding colors in plain CSS instead of Sass, pay closer attention to these edge cases:

- **Contrasting foregrounds (`--s-<role>-on`):** Updating `--s-brand` (or any semantic role) in CSS does not automatically recompute `--s-<role>-on`, so update it manually if switching between dark and light colors.
- **Surface tint hue (`--s-surface-hue`):** Plain CSS cannot extract a hue angle from `--s-brand` without relative color syntax, so set `--s-surface-hue` (`0`–`360`) to match your brand—or set `--s-surface-tint: 0` for neutral grayscale.
- **High tint values & dark mode contrast:** Increasing `--s-surface-tint` significantly or choosing lower-contrast brand/accent colors can affect readability; verify WCAG AA (≥ 4.5:1) in both light and dark modes.

## Interactive Theme Builder (Planned)

Tracked in [Issue #74](https://github.com/ngblaylock/switchback-ui/issues/74): an interactive builder right on this page where you can edit semantic colors live, verify WCAG AA/AAA contrast ratios across light/dark and tinted/neutral surfaces, preview live Switchback UI components, and copy CSS variables, Sass overrides, or Vite config.

<style>
	.color-scale-row {
		display: grid;
		grid-template-columns: 11rem minmax(0, 1fr);
		gap: var(--s-spacer-2);
		align-items: stretch;
	}

	.color-tile {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--s-spacer-2);
		border: var(--s-border-width) var(--s-border-style) var(--s-border-color);
	}

	.shade-ramp {
		display: grid;
		grid-template-columns: repeat(9, minmax(0, 1fr));
		overflow: hidden;
		border: var(--s-border-width) var(--s-border-style) var(--s-border-color);
	}

	.shade-stop {
		display: flex;
		align-items: center;
		justify-content: center;
		padding-block: var(--s-spacer-2);
	}

	.subtle-strip {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: var(--s-spacer-2);
	}

	.subtle-chip {
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
	}

	.theme-demos {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--s-spacer-3);
	}

	.theme-demo {
		background-color: var(--s-bg);
		color: var(--s-text);
		border: var(--s-border-width) var(--s-border-style) var(--s-border-color-strong);
	}

	.theme-demo[data-theme='high-contrast-demo'] {
		color-scheme: dark;
		--s-bg: #000000;
		--s-bg-subtle: #111111;
		--s-bg-muted: #1f1f1f;
		--s-text: #ffffff;
		--s-text-muted: #e5e5e5;
		--s-border-color: #ffffff;
		--s-border-color-strong: #ffffff;
		--s-code-color: var(--s-palette-pink-200);
		--s-link: #ffd60a;
		--s-brand: #ffd60a;
		--s-brand-on: #000000;
		--s-accent: #70e000;
		--s-accent-on: #000000;
	}
</style>
