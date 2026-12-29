<script lang="ts">
  import { allComponents, componentGroups } from '../navigation';
  import { tocState } from '../toc.svelte';

  function groupId(title: string): string {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  $effect(() => {
    tocState.set(
      componentGroups.map((group) => ({
        id: groupId(group.title),
        label: group.title
      }))
    );
  });
</script>

<svelte:head>
  <title>Components — Switchback UI</title>
</svelte:head>

<nav
  class="breadcrumb mb-3 text-sm"
  aria-label="Breadcrumb"
>
  <a href="/">Home</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Components</span>
</nav>

<h1>Components</h1>
<p>
  All {allComponents.length} planned Switchback UI components organized by group—one dedicated page per
  component.
</p>

{#each componentGroups as group}
  <section
    class="mb-5"
    aria-labelledby={groupId(group.title)}
  >
    <h2 id={groupId(group.title)}>{group.title}</h2>
    <ul>
      {#each group.items as item}
        <li class="mb-2">
          <a
            href={`/docs/components/${item.slug}`}
            class="fw-semibold"
          >
            {item.name}
          </a>
          {#if item.subpath}
            <span class="text-sm"> · <code>{item.subpath}</code></span>
          {/if}
          <br />
          <span class="text-sm">{item.summary}</span>
        </li>
      {/each}
    </ul>
  </section>
{/each}
