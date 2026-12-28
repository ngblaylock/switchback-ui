<script lang="ts">
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import { getPager, navGroups } from '../outline-data';
	import { tocState } from './toc.svelte';

	let { children }: LayoutProps = $props();

	const pager = $derived(getPager(page.url.pathname));
</script>

<div class="docs-shell">
	<aside id="docs-sidebar" class="docs-sidebar" aria-label="Documentation navigation">
		{#each navGroups as group}
			<section class="nav-group">
				<h2 class="nav-group-title">{group.title}</h2>
				<ul class="nav-list">
					{#each group.items as item}
						<li>
							<a
								href={item.href}
								aria-current={page.url.pathname === item.href ? 'page' : undefined}
							>
								<span>{item.label}</span>
								{#if item.badge}
									<span class="badge badge-neutral">{item.badge}</span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</aside>

	<main id="main-content" class="docs-main">
		{@render children()}

		{#if pager.prev || pager.next}
			<nav class="page-pager" aria-label="Pagination">
				{#if pager.prev}
					<a href={pager.prev.href} class="pager-link prev">
						<span class="pager-label">&larr; Previous</span>
						<span class="pager-title">{pager.prev.label}</span>
					</a>
				{/if}
				{#if pager.next}
					<a href={pager.next.href} class="pager-link next">
						<span class="pager-label">Next &rarr;</span>
						<span class="pager-title">{pager.next.label}</span>
					</a>
				{/if}
			</nav>
		{/if}
	</main>

	<aside class="docs-toc" aria-label="On this page">
		<div class="toc-inner">
			<h2 class="toc-title">On this page</h2>
			{#if tocState.items.length > 0}
				<ul class="toc-list">
					{#each tocState.items as item}
						<li>
							<a href={`#${item.id}`}>{item.label}</a>
						</li>
					{/each}
				</ul>
			{:else}
				<p>No sections yet.</p>
			{/if}
		</div>
	</aside>
</div>
