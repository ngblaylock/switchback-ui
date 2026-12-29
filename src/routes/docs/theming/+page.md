---
title: Colors & Themes
group: Foundations
status: In Progress
---

<script lang="ts">
	const semanticRoles = [
		{ role: 'brand', hex: '#42395f', contrast: '10.59:1' },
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
		{ name: 'pink', hex: '#be185d' },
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

<div class="color-scale-list mb-3">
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
</div>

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

<div class="color-scale-list mb-5">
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
</div>

By default, the surface scale is generated in **OKLCH** using the hue of `brand`, keeping perceptual lightness—and WCAG contrast—consistent across any hue:

- **`--s-surface-hue`** (`$surface-hue` in Sass) — automatically extracted from `brand`'s OKLCH hue, or set to any `0`–`360` angle to decouple surfaces from `brand`.
- **`--s-surface-tint`** (`$surface-tint` in Sass) — tint multiplier controlling saturation (`0` = pure neutral grayscale, `1` = subtle default tint, higher values = richer tint). Automatically defaults to `0` if `brand` is grayscale.
- **Custom map (`$surface`)** — override individual `light`/`dark` stops directly in Sass or override `--s-surface*` directly in CSS.

## Extended Data-Viz Palette

Thirteen non-semantic hues (`--s-palette-*`, auto-computed `--s-palette-*-on`, and dynamic `100`–`900` shade ramps) are available for charts, categories, and tags without overloading semantic roles like `brand` or `danger`.

<div class="color-scale-list mb-5">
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
</div>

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

## Color Utility Classes

Color utilities follow the `bg-*` / `fg-*` / `fg-contrast-*` split (keeping `text-*` strictly for typography). Semantic `.fg-*` classes consume the theme-adaptive `--s-<role>-text` token (`700` in light mode, `300` in dark mode) so colored text and `.bg-*-subtle` pairs stay WCAG AA readable across themes:

<div class="utility-demo mb-5">
	<span class="bg-brand fg-contrast-brand px-3 py-1 rounded-sm text-sm">.bg-brand .fg-contrast-brand</span>
	<span class="bg-accent fg-contrast-accent px-3 py-1 rounded-sm text-sm">.bg-accent .fg-contrast-accent</span>
	<span class="bg-success-subtle fg-success px-3 py-1 rounded-sm text-sm">.bg-success-subtle .fg-success</span>
	<span class="bg-warning-subtle fg-warning px-3 py-1 rounded-sm text-sm">.bg-warning-subtle .fg-warning</span>
	<span class="bg-danger-subtle fg-danger px-3 py-1 rounded-sm text-sm">.bg-danger-subtle .fg-danger</span>
	<span class="bg-surface-100 fg-surface-900 px-3 py-1 rounded-sm text-sm">.bg-surface-100 .fg-surface-900</span>
</div>

## Customizing Colors

Switchback UI's out-of-the-box tokens pass **WCAG AA (≥ 4.5:1)** across light and dark modes. When customizing colors, **Sass is recommended** so contrast foregrounds and brand-tinted surfaces stay in sync automatically. Whenever you customize colors, you are responsible for verifying WCAG contrast in your app.

### Single-Entry-Point Sass (Recommended)

Overriding `brand` (or any semantic color) in Sass automatically computes its contrasting `--s-*-on` foreground, extracts `--s-surface-hue` from `brand`, and deep-merges partial map overrides:

```scss
@use 'switchback-ui/scss' as sb with (
  $colors: (
    'brand': #1e3a8a
  ),
  // 0 = pure neutral grayscale, 1 = subtle brand tint (default), > 1 = richer tint
  $surface-tint: 1,
  $themes: (
    'high-contrast': (
      'color-scheme': dark,
      'semantic-text-step': 200,
      'tokens': (
        'bg': #000000,
        'text': #ffffff,
        'text-muted': #e5e5e5,
        'border-color': #ffffff,
        'link': #ffd60a
      )
    )
  )
);
```

### Plain CSS (No Sass Required)

Because `100`–`900` shades and subtle/border tokens use `color-mix(in oklch, ...)` and surfaces use `oklch()`, you can also customize colors directly at runtime in CSS:

```css
:root {
  --s-brand: #1e3a8a;
  --s-brand-on: #ffffff;
  --s-surface-hue: 265.5;
  --s-surface-tint: 1; /* set to 0 for pure neutral grayscale */
}

[data-theme='high-contrast'] {
  color-scheme: dark;
  --s-bg: #000000;
  --s-text: #ffffff;
  --s-text-muted: #e5e5e5;
  --s-border-color: #ffffff;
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
	.color-scale-list {
		display: flex;
		flex-direction: column;
		gap: var(--s-spacer-2);
	}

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
		--s-text: #ffffff;
		--s-text-muted: #e5e5e5;
		--s-border-color-strong: #ffffff;
		--s-link: #ffd60a;
		--s-brand: #ffd60a;
		--s-brand-on: #000000;
		--s-accent: #70e000;
		--s-accent-on: #000000;
	}

	.utility-demo {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-spacer-2);
	}
</style>
