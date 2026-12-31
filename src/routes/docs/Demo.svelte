<script lang="ts">
  import type { Component } from 'svelte';
  import { Card } from 'switchback-ui';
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

<Card
  variant="subtle"
  class="mb-5"
>
  <Card.Body>
    {#if DemoComponent}
      <DemoComponent />
    {:else}
      <p class="fg-danger text-sm">
        Missing demo component: <code>{component}.svelte</code>
      </p>
    {/if}
  </Card.Body>

  {#if sourceCode}
    <CodeBlock
      code={sourceCode}
      lang="svelte"
      flush
    />
  {/if}
</Card>
