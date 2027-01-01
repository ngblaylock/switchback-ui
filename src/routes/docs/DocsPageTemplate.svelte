<script lang="ts">
  import { untrack, type Snippet } from 'svelte';
  import { Breadcrumb } from 'switchback-ui';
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

<div class="d-flex align-items-center gap-2 mb-3">
  <Breadcrumb>
    <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
    {#if group}
      <Breadcrumb.Item>{group}</Breadcrumb.Item>
    {/if}
    <Breadcrumb.Item current>{resolvedTitle}</Breadcrumb.Item>
  </Breadcrumb>
  {#if status}
    <span class="text-sm text-muted flex-shrink-0">({status})</span>
  {/if}
</div>

<article class="docs-article">
  {@render children()}
</article>
