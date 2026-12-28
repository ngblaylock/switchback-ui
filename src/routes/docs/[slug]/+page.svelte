<script lang="ts">
	import type { PageProps } from './$types';
	import { tocState } from '../toc.svelte';

	let { data }: PageProps = $props();

	$effect(() => {
		tocState.set(
			data.spec.sections.map((section) => ({
				id: section.id,
				label: section.heading
			}))
		);
	});
</script>

<svelte:head>
	<title>{data.spec.title} — Switchback UI</title>
</svelte:head>

<nav class="breadcrumb" aria-label="Breadcrumb">
	<a href="/">Home</a>
	<span aria-hidden="true">/</span>
	<span>{data.spec.group}</span>
	<span aria-hidden="true">/</span>
	<span aria-current="page">{data.spec.title}</span>
</nav>

<div class="page-meta-row">
	<span class="badge badge-neutral">{data.spec.status}</span>
</div>

<h1>{data.spec.title}</h1>
<p class="page-lead">{data.spec.lead}</p>

<div class="callout">
	<strong>Outline Placeholder</strong>
	<p>
		This page scopes the high-level content and structure before authoring full Markdown (<code>
			mdsvex
		</code>) docs and generating <code>llms.txt</code>.
	</p>
</div>

{#each data.spec.sections as section}
	<section aria-labelledby={section.id}>
		<h2 id={section.id}>{section.heading}</h2>
		<p>{section.summary}</p>
		<ul>
			{#each section.bullets as bullet}
				<li>{bullet}</li>
			{/each}
		</ul>
	</section>
{/each}
