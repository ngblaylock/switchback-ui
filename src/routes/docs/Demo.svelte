<script lang="ts">
  import type { Component } from 'svelte';
  import CodeBlock from './CodeBlock.svelte';

  const demoModules = import.meta.glob<{ default: Component }>(
    '/src/routes/docs/components/**/Demo*.svelte',
    { eager: true }
  );

  const demoRawSources = import.meta.glob<string>('/src/routes/docs/components/**/Demo*.svelte', {
    eager: true,
    query: '?raw',
    import: 'default'
  });

  interface Props {
    /** Filename (without `.svelte`) of a `Demo*.svelte` component under `/src/routes/docs/components/`. */
    component: string;
  }

  let { component }: Props = $props();

  const matchedPath = $derived(
    Object.keys(demoModules).find((path) => path.endsWith(`/${component}.svelte`))
  );

  const DemoComponent = $derived(matchedPath ? demoModules[matchedPath]?.default : undefined);

  const sourceCode = $derived.by(() => {
    if (!matchedPath) return '';
    return (demoRawSources[matchedPath] ?? '').trim();
  });
</script>

<div class="demo-card rounded-md mb-5">
  <div class="demo-preview p-4">
    {#if DemoComponent}
      <DemoComponent />
    {:else}
      <p class="fg-danger mb-0 text-sm">
        Missing demo component: <code>{component}.svelte</code>
      </p>
    {/if}
  </div>

  {#if sourceCode}
    <CodeBlock
      code={sourceCode}
      lang="svelte"
      flush
    />
  {/if}
</div>

<style>
  .demo-card {
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color);
    background-color: var(--s-bg-subtle);
    overflow: hidden;
  }
</style>
