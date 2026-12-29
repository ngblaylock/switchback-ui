<script lang="ts">
  import type { Snippet } from 'svelte';
  import { tocState } from './toc.svelte';

  interface TocHeading {
    id: string;
    text: string;
    depth: number;
  }

  interface Props {
    title?: string;
    group?: string;
    status?: string;
    plugin_data?: {
      page?: { title?: string };
      toc?: { headings?: TocHeading[] };
    };
    children: Snippet;
  }

  let { title, group, status, plugin_data, children }: Props = $props();

  const resolvedTitle = $derived(title ?? plugin_data?.page?.title ?? 'Docs');

  $effect(() => {
    const headings = plugin_data?.toc?.headings ?? [];
    tocState.set(
      headings.map((h) => ({
        id: h.id,
        label: h.text
      }))
    );
  });
</script>

<svelte:head>
  <title>{resolvedTitle} — Switchback UI</title>
</svelte:head>

<nav
  class="breadcrumb mb-3 text-sm"
  aria-label="Breadcrumb"
>
  <a href="/">Home</a>
  {#if group}
    <span aria-hidden="true">/</span>
    <span>{group}</span>
  {/if}
  <span aria-hidden="true">/</span>
  <span aria-current="page">{resolvedTitle}</span>
  {#if status}
    <span class="ms-2">({status})</span>
  {/if}
</nav>

<article class="docs-article">
  {@render children()}
</article>
