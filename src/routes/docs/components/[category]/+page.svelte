<script lang="ts">
	import type { Phase } from '../../../outline-data';
	import type { PageProps } from './$types';
	import { tocState } from '../../toc.svelte';

	let { data }: PageProps = $props();

	function badgeClass(phase: Phase): string {
		if (phase === 'MVP') return 'badge badge-mvp';
		if (phase === 'Post-MVP') return 'badge badge-post-mvp';
		return 'badge badge-review';
	}

	$effect(() => {
		tocState.set([
			{ id: 'scoped-components', label: 'Scoped Components' },
			{ id: 'playground-blueprint', label: 'Interactive Playground' },
			{ id: 'examples-blueprint', label: 'Examples & Code' },
			{ id: 'api-reference-blueprint', label: 'API Reference' }
		]);
	});
</script>

<svelte:head>
	<title>{data.category.title} — Switchback UI</title>
</svelte:head>

<nav class="breadcrumb" aria-label="Breadcrumb">
	<a href="/">Home</a>
	<span aria-hidden="true">/</span>
	<a href="/docs/components">Components</a>
	<span aria-hidden="true">/</span>
	<span aria-current="page">{data.category.title}</span>
</nav>

<div class="page-meta-row">
	<span class="badge badge-neutral">Component Family Outline</span>
	{#if data.category.subpath}
		<span class="badge badge-post-mvp">Subpath: {data.category.subpath}</span>
	{/if}
</div>

<h1>{data.category.title}</h1>
<p class="page-lead">{data.category.lead}</p>

<section aria-labelledby="scoped-components">
	<h2 id="scoped-components">Scoped Components</h2>
	<div class="outline-table-wrap">
		<table class="outline-table">
			<thead>
				<tr>
					<th>Component</th>
					<th>Phase</th>
					<th>Scope &amp; Key Requirements</th>
				</tr>
			</thead>
			<tbody>
				{#each data.category.components as item}
					<tr>
						<td><code>{item.name}</code></td>
						<td><span class={badgeClass(item.phase)}>{item.phase}</span></td>
						<td>{item.summary}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<section aria-labelledby="playground-blueprint">
	<h2 id="playground-blueprint">Interactive Playground</h2>
	<div class="wireframe-box">
		Planned live control panel (variant, size, disabled/loading, dark mode preview) updating a live
		instance of each component in this family.
	</div>
</section>

<section aria-labelledby="examples-blueprint">
	<h2 id="examples-blueprint">Examples &amp; Code</h2>
	<div class="wireframe-box">
		Dedicated runnable examples paired with the exact Svelte 5 source code snippet that produces
		each example.
	</div>
</section>

<section aria-labelledby="api-reference-blueprint">
	<h2 id="api-reference-blueprint">API Reference</h2>
	<div class="wireframe-box">
		Generated TypeScript props, <code>Snippet</code> slots, bindable state, CSS custom properties (<code>
			--s-*
		</code>), and WCAG 2.2 keyboard behavior tables for each component in this family.
	</div>
</section>
