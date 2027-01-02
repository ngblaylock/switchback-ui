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

  let articleEl = $state<HTMLElement | null>(null);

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

  // Automatically enhance raw mdsvex Markdown tables with Switchback's .card + .table-responsive + .table
  $effect(() => {
    void children;
    if (!articleEl) return;
    const rawTables = articleEl.querySelectorAll<HTMLTableElement>(':scope > table:not(.table)');
    const usedLabels = new Map<string, number>();

    for (let i = 0; i < rawTables.length; i++) {
      const table = rawTables[i];
      table.classList.add('table', 'table-hover');
      const card = document.createElement('div');
      card.className = 'card mb-5';
      const wrapper = document.createElement('div');
      wrapper.className = 'table-responsive';
      wrapper.setAttribute('role', 'region');
      wrapper.setAttribute('tabindex', '0');

      let baseLabel = `Scrollable reference table ${i + 1}`;
      let sibling = table.previousElementSibling;
      while (sibling) {
        if (/^H[2-6]$/.test(sibling.tagName)) {
          const headingText = sibling.textContent?.replace(/#$/, '').trim();
          if (headingText) {
            baseLabel = `${headingText} table`;
          }
          break;
        }
        sibling = sibling.previousElementSibling;
      }

      const count = (usedLabels.get(baseLabel) ?? 0) + 1;
      usedLabels.set(baseLabel, count);
      wrapper.setAttribute('aria-label', count > 1 ? `${baseLabel} (${count})` : baseLabel);

      table.parentNode?.insertBefore(card, table);
      wrapper.appendChild(table);
      card.appendChild(wrapper);
    }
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

<article
  bind:this={articleEl}
  class="docs-article"
>
  {@render children()}
</article>

<style>
  /* SSR styling match before hydration wraps raw mdsvex tables in .card > .table-responsive */
  :global(.docs-article > table) {
    inline-size: 100%;
    margin-block-end: var(--s-spacer-5);
    border-collapse: collapse;
    font-size: var(--s-table-font-size-md);
    border: var(--s-card-border-width) var(--s-border-style) var(--s-border-color);
  }

  :global(.docs-article > table > thead > tr > th),
  :global(.docs-article > table > tbody > tr > td) {
    box-sizing: border-box;
    block-size: var(--s-table-row-height-md);
    padding-block: var(--s-table-padding-y);
    padding-inline: var(--s-table-padding-x-md);
    border-block-end: var(--s-table-border-width) var(--s-border-style) var(--s-border-color);
  }

  :global(.docs-article > table > thead > tr > th) {
    font-weight: var(--s-table-header-font-weight);
    background-color: var(--s-bg-subtle);
    border-block-end-color: var(--s-border-color-strong);
  }
</style>
