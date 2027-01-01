<script lang="ts">
  import { Breadcrumb } from 'switchback-ui';
  import type { PageProps } from './$types';
  import { setTocItems } from '../../toc.svelte';

  let { data }: PageProps = $props();

  const tocItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'playground', label: 'Interactive Playground' },
    { id: 'examples', label: 'Examples & Code' },
    { id: 'api-reference', label: 'API Reference' }
  ];

  setTocItems(tocItems);
</script>

<svelte:head>
  <title>{data.component.name} — Switchback UI</title>
</svelte:head>

<Breadcrumb class="mb-3">
  <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
  <Breadcrumb.Item href="/docs/components">Components</Breadcrumb.Item>
  <Breadcrumb.Item>{data.component.group}</Breadcrumb.Item>
  <Breadcrumb.Item current>{data.component.name}</Breadcrumb.Item>
</Breadcrumb>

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
