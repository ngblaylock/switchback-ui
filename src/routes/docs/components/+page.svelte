<script lang="ts">
	import { componentCategories, type Phase } from '../../outline-data';
	import { tocState } from '../toc.svelte';

	type Filter = 'All' | Phase;

	const filters: Filter[] = ['All', 'MVP', 'Post-MVP', 'Under Review'];
	let activeFilter = $state<Filter>('All');

	const allComponents = componentCategories.flatMap((cat) => cat.components);
	const counts = {
		All: allComponents.length,
		MVP: allComponents.filter((c) => c.phase === 'MVP').length,
		'Post-MVP': allComponents.filter((c) => c.phase === 'Post-MVP').length,
		'Under Review': allComponents.filter((c) => c.phase === 'Under Review').length
	};

	const filteredCategories = $derived(
		componentCategories
			.map((cat) => ({
				...cat,
				components:
					activeFilter === 'All'
						? cat.components
						: cat.components.filter((c) => c.phase === activeFilter)
			}))
			.filter((cat) => cat.components.length > 0)
	);

	function badgeClass(phase: Phase): string {
		if (phase === 'MVP') return 'badge badge-mvp';
		if (phase === 'Post-MVP') return 'badge badge-post-mvp';
		return 'badge badge-review';
	}

	$effect(() => {
		tocState.set(
			filteredCategories.map((cat) => ({
				id: cat.slug,
				label: cat.title
			}))
		);
	});
</script>

<svelte:head>
	<title>Components & Scope — Switchback UI</title>
</svelte:head>

<nav class="breadcrumb" aria-label="Breadcrumb">
	<a href="/">Home</a>
	<span aria-hidden="true">/</span>
	<span aria-current="page">Components</span>
</nav>

<h1>Components &amp; Scope</h1>
<p class="page-lead">
	High-level inventory of planned Switchback UI components grouped by family and rollout phase.
	Filter by phase or select a category to inspect its page blueprint.
</p>

<div class="filter-bar" role="group" aria-label="Filter components by phase">
	{#each filters as filter}
		<button
			type="button"
			class="filter-pill"
			aria-pressed={activeFilter === filter}
			onclick={() => (activeFilter = filter)}
		>
			{filter} ({counts[filter]})
		</button>
	{/each}
</div>

{#each filteredCategories as category}
	<section aria-labelledby={category.slug}>
		<h2 id={category.slug}>
			<a href={`/docs/components/${category.slug}`}>{category.title}</a>
		</h2>
		<p>{category.lead}</p>

		<div class="card-grid">
			{#each category.components as item}
				<a href={`/docs/components/${category.slug}`} class="card card-link">
					<div class="card-top">
						<h3>{item.name}</h3>
						<span class={badgeClass(item.phase)}>{item.phase}</span>
					</div>
					<p>{item.summary}</p>
				</a>
			{/each}
		</div>
	</section>
{/each}
