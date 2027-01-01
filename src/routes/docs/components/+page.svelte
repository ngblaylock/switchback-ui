<script lang="ts">
  import { Breadcrumb } from 'switchback-ui';
  import { allComponents, componentGroups } from '../navigation';
  import { setTocItems } from '../toc.svelte';

  function groupId(title: string): string {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  const tocItems = componentGroups.map((group) => ({
    id: groupId(group.title),
    label: group.title
  }));

  setTocItems(tocItems);
</script>

<svelte:head>
  <title>Components — Switchback UI</title>
</svelte:head>

<Breadcrumb class="mb-3">
  <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
  <Breadcrumb.Item current>Components</Breadcrumb.Item>
</Breadcrumb>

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
