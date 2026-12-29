<script lang="ts">
  import type { PageProps } from './$types';
  import { tocState } from '../../toc.svelte';

  let { data }: PageProps = $props();

  $effect(() => {
    tocState.set([
      { id: 'overview', label: 'Overview' },
      { id: 'playground', label: 'Interactive Playground' },
      { id: 'examples', label: 'Examples & Code' },
      { id: 'api-reference', label: 'API Reference' }
    ]);
  });
</script>

<svelte:head>
  <title>{data.component.name} — Switchback UI</title>
</svelte:head>

<nav
  class="breadcrumb mb-3 text-sm"
  aria-label="Breadcrumb"
>
  <a href="/">Home</a>
  <span aria-hidden="true">/</span>
  <a href="/docs/components">Components</a>
  <span aria-hidden="true">/</span>
  <span>{data.component.group}</span>
  <span aria-hidden="true">/</span>
  <span aria-current="page">{data.component.name}</span>
</nav>

<h1>{data.component.name}</h1>
<p class="text-sm mb-3">
  Group: <strong>{data.component.group}</strong>
  {#if data.component.subpath}
    · Import: <code>{data.component.subpath}</code>
  {:else}
    · Import: <code>switchback-ui</code>
  {/if}
</p>

<section aria-labelledby="overview">
  <h2 id="overview">Overview</h2>
  <p>{data.component.summary}</p>
</section>

<section aria-labelledby="playground">
  <h2 id="playground">Interactive Playground</h2>
  <div class="wireframe-box">
    Planned live control panel for <code>&lt;{data.component.name} /&gt;</code> once implemented.
  </div>
</section>

<section aria-labelledby="examples">
  <h2 id="examples">Examples &amp; Code</h2>
  <div class="wireframe-box">
    Runnable Svelte 5 examples paired with copyable source code for <code>
      {data.component.name}
    </code>.
  </div>
</section>

<section aria-labelledby="api-reference">
  <h2 id="api-reference">API Reference</h2>
  <div class="wireframe-box">
    Props, <code>Snippet</code> slots, bindable state, <code>--s-*</code> CSS custom properties, and
    WCAG 2.2 keyboard interactions for <code>{data.component.name}</code>.
  </div>
</section>
