<script lang="ts">
	import { componentCategories, navGroups, semanticColors } from './outline-data';

	const totalComponents = componentCategories.reduce((sum, cat) => sum + cat.components.length, 0);
	const mvpCount = componentCategories.reduce(
		(sum, cat) => sum + cat.components.filter((c) => c.phase === 'MVP').length,
		0
	);

	const pillars = [
		{
			title: 'Svelte 5+ Runes & Snippets',
			body: 'Purpose-built for modern Svelte 5 without legacy wrappers or SvelteKit lock-in.'
		},
		{
			title: 'Sass & CSS-Native',
			body: 'Bootstrap-familiar ergonomics with modern Sass @use/@forward and CSS custom properties.'
		},
		{
			title: 'Full-App Components',
			body: 'DataTable, searchable Combobox, TreeView, temporal & currency inputs, and app shells.'
		},
		{
			title: 'WCAG 2.2 Strictly Enforced',
			body: 'Native semantics, native CSS outline focus rings, >= 4.5:1 AA contrast, and no floating labels.'
		},
		{
			title: 'First-Class Light & Dark Mode',
			body: 'Built-in semantic color roles plus a flipping surface-0..900 scale from day one.'
		},
		{
			title: 'Minimal Deps & Subpath Isolation',
			body: 'In-house core logic with optional heavy peers (Tiptap, Shiki) isolated to subpath exports.'
		}
	];
</script>

<svelte:head>
	<title>Switchback UI — Svelte 5+ Component Library Outline</title>
</svelte:head>

<main id="main-content" class="landing-wrap">
	<section class="hero" aria-labelledby="hero-title">
		<div class="hero-eyebrow">Svelte 5+ • TypeScript-First • WCAG 2.2</div>
		<h1 id="hero-title">A Sass-powered, full-app UI library built for Svelte 5.</h1>
		<p>
			Batteries-included components, accessible color &amp; surface tokens, and predictable
			ergonomics—inspired by Bootstrap, PrimeVue, Tailwind, and Vuetify, without Tailwind lock-in or
			paywalled Pro tiers.
		</p>
		<div class="hero-actions">
			<a href="/docs/philosophy" class="btn btn-brand">Explore Docs Outline</a>
			<a href="/docs/components" class="btn btn-surface">
				Browse Component Scope ({mvpCount} MVP / {totalComponents} total)
			</a>
		</div>
	</section>

	<section aria-labelledby="palette-heading">
		<h2 id="palette-heading">Semantic Color Baseline</h2>
		<p class="page-lead">
			All six core roles meet WCAG AA (&ge; 4.5:1) against white. Toggle Light / Dark in the top bar
			to inspect how the surface scale flips.
		</p>
		<div class="palette-strip">
			{#each semanticColors as item}
				<div class="swatch">
					<div
						class="swatch-chip"
						style:background-color={`var(${item.token})`}
						style:color={`var(${item.token}-on)`}
					>
						{item.role}
					</div>
					<div class="swatch-info">
						<span>{item.hex}</span>
						<span>{item.contrast}</span>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section aria-labelledby="pillars-heading">
		<h2 id="pillars-heading">Core Design Pillars</h2>
		<div class="card-grid">
			{#each pillars as pillar}
				<article class="card">
					<h3>{pillar.title}</h3>
					<p>{pillar.body}</p>
				</article>
			{/each}
		</div>
	</section>

	<section aria-labelledby="sitemap-heading">
		<h2 id="sitemap-heading">High-Level Site Navigation</h2>
		<p class="page-lead">
			Click into any section below to review the planned documentation structure and component
			roadmap.
		</p>
		<div class="card-grid">
			{#each navGroups as group}
				<article class="card">
					<h3>{group.title}</h3>
					<ul class="nav-list">
						{#each group.items as item}
							<li>
								<a href={item.href}>
									<span>{item.label}</span>
									{#if item.badge}
										<span class="badge badge-neutral">{item.badge}</span>
									{/if}
								</a>
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</section>
</main>
