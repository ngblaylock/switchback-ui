<script lang="ts">
  import { untrack, type Snippet } from 'svelte';
  import { setTocItems } from './toc.svelte';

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
  const tocItems = $derived(
    (plugin_data?.toc?.headings ?? []).map((h) => ({
      id: h.id,
      label: h.text
    }))
  );

  // Set synchronously during SSR so the initial HTML includes the table of contents
  setTocItems(untrack(() => tocItems));

  $effect(() => {
    setTocItems(tocItems);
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
