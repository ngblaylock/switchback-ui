---
title: Typography
group: Foundations
status: In Progress
---

<script lang="ts">
	import { Card, Table } from 'switchback-ui';

	const typographyTokens = [
		{
			token: '--s-font-sans',
			defaultVal: 'system-ui, -apple-system, ...',
			usage: 'Body & headings'
		},
		{
			token: '--s-font-mono',
			defaultVal: 'ui-monospace, SFMono-Regular, ...',
			usage: 'Code, kbd, pre'
		},
		{ token: '--s-font-size-xs', defaultVal: '0.75rem', usage: '.text-xs, kbd' },
		{ token: '--s-font-size-sm', defaultVal: '0.875rem', usage: '.text-sm, small, pre code' },
		{ token: '--s-font-size-base', defaultVal: '1rem', usage: 'html, body, .text-base' },
		{ token: '--s-font-size-lg', defaultVal: '1.125rem', usage: '.text-lg' },
		{
			token: '--s-font-size-h1 .. h6',
			defaultVal: '2.25rem → 0.875rem',
			usage: 'h1–h6 and .h1–.h6'
		},
		{ token: '--s-line-height-base', defaultVal: '1.5', usage: 'Body copy' },
		{ token: '--s-line-height-heading', defaultVal: '1.25', usage: 'Headings' }
	];
</script>

# Typography

<p>
	Switchback UI resets browser typography defaults to a flat baseline in <code>_reset.scss</code>,
	then layers token-driven semantic defaults in <code>_typography.scss</code>.
</p>

## Headings

Semantic `<h1>`–`<h6>` elements work out of the box. When visual size needs to differ from document outline level, use `.h1`–`.h6`.

<div class="mb-5">
	<p class="h1">Heading 1 — Switchback UI</p>
	<p class="h2">Heading 2 — Switchback UI</p>
	<p class="h3">Heading 3 — Switchback UI</p>
	<p class="h4">Heading 4 — Switchback UI</p>
	<p class="h5">Heading 5 — Switchback UI</p>
	<p class="h6 mb-0">Heading 6 — Switchback UI</p>
</div>

## Body & Scale

<p>
	Standard body copy uses the native system font stack (<code>--s-font-sans</code>) at
	<code>1rem</code> with a <code>1.5</code> line height.
</p>

<p class="text-sm">
	Smaller supporting text uses <code>.text-sm</code> (<code>0.875rem</code>) or <code>.text-xs</code> (<code>0.75rem</code>).
</p>

## Inline Elements

<p>
	Switchback styles <a href="#inline-elements">inline links</a> (with native
	<code>:focus-visible</code> outlines), <strong>strong emphasis</strong>,
	<em>italic emphasis</em>, <mark>highlighted text</mark>,
	<abbr title="Web Content Accessibility Guidelines">WCAG</abbr> abbreviations,
	<small>small print</small>, H<sub>2</sub>O subscripts, and E = mc<sup>2</sup> superscripts.
</p>

---

## Lists

### Unordered

- System font stack by default
- CSS custom properties first
  - Nested item inherits spacing cleanly
- Zero `!important` overrides

### Ordered

1. Reset browser defaults
2. Emit `--s-*` tokens
3. Layer semantic typography

### Description List

<dl>
	<dt><code>fg-*</code></dt>
	<dd>Foreground text colors</dd>
	<dt><code>text-*</code></dt>
	<dd>Typography size, alignment &amp; wrapping</dd>
</dl>

## Blockquotes

> Keep CSS custom properties at the core so developers can customize visual tokens without ever needing to touch Sass.

## Code & Keyboard

Inline code uses `--s-font-mono` with theme-adaptive `--s-code-color`, and keyboard shortcuts use <kbd>Cmd</kbd> + <kbd>K</kbd>. Fenced `<pre>` blocks follow the active theme (`light`, `dark`, or custom `[data-theme]`) by default, or can be locked to always-dark or always-light via `$code-block-theme` in Sass:

```scss
// Lock all <pre> and <Debug> code blocks to always-dark across every theme
@use 'switchback-ui/scss' as sb with (
  $code-block-theme: 'dark'
);
```

## Text Utilities

`text-*` classes are reserved strictly for typography and logical alignment (separate from `fg-*` foreground colors).

<p class="text-start"><code>.text-start</code> — Logical start alignment (LTR left / RTL right)</p>
<p class="text-center"><code>.text-center</code> — Centered text</p>
<p class="text-end"><code>.text-end</code> — Logical end alignment (LTR right / RTL left)</p>
<p>
	Weights: <span class="fw-normal">.fw-normal</span> ·
	<span class="fw-medium">.fw-medium</span> ·
	<span class="fw-semibold">.fw-semibold</span> ·
	<span class="fw-bold">.fw-bold</span>
</p>
<p class="text-uppercase text-xs"><code>.text-uppercase .text-xs</code> — Eyebrow label</p>
<p class="truncate" style="max-inline-size: 28rem;">
	<code>.truncate</code> — Long single-line text truncates cleanly with an ellipsis when constrained.
</p>

## CSS Custom Properties

<Card>
	<Table hover>
		<thead>
			<tr>
				<th scope="col">Token</th>
				<th scope="col">Default</th>
				<th scope="col">Used by</th>
			</tr>
		</thead>
		<tbody>
			{#each typographyTokens as row (row.token)}
				<tr>
					<td><code>{row.token}</code></td>
					<td>{row.defaultVal}</td>
					<td>{row.usage}</td>
				</tr>
			{/each}
		</tbody>
	</Table>
</Card>
