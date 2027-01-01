<script lang="ts">
  import { page } from '$app/state';
  import { Badge, Col, Container, Row } from 'switchback-ui';
  import type { LayoutProps } from './$types';
  import { bottomDocGroups, componentGroups, getPager, topDocGroups } from './navigation';
  import { createTocContext } from './toc.svelte';

  let { children }: LayoutProps = $props();

  const toc = createTocContext();
  const pager = $derived(getPager(page.url.pathname));

  const docMarkdown = import.meta.glob('/src/routes/docs/**/+page.md', {
    query: '?raw',
    import: 'default',
    eager: true
  }) as Record<string, string>;

  const pageStatusByHref: Record<string, string> = {};
  for (const [filePath, source] of Object.entries(docMarkdown)) {
    const href = filePath.replace(/^\/src\/routes/, '').replace(/\/\+page\.md$/, '');
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const statusMatch = frontmatter?.[1].match(/^status:\s*(.+)$/m);
    if (statusMatch) {
      pageStatusByHref[href] = statusMatch[1].trim();
    }
  }

  function getNavBadge(href: string): {
    label: string;
    color: 'info' | 'surface' | 'warning';
    variant: 'outline' | 'subtle';
  } | null {
    const status = pageStatusByHref[href];
    if (!status) {
      return { label: 'TODO', color: 'warning', variant: 'subtle' };
    }
    if (status === 'Outline') {
      return { label: 'Outline', color: 'surface', variant: 'outline' };
    }
    if (status === 'In Progress') {
      return { label: 'WIP', color: 'info', variant: 'subtle' };
    }
    return null;
  }
</script>

<div class="docs-shell">
  <aside
    id="docs-sidebar"
    class="docs-sidebar"
    aria-label="Documentation navigation"
  >
    {#each topDocGroups as group}
      <section class="mb-4">
        <h2 class="h6 text-uppercase mb-2">{group.title}</h2>
        <ul class="sidebar-list mb-0">
          {#each group.items as item}
            <li class="sidebar-nav-item">
              <a
                href={item.href}
                aria-current={page.url.pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </a>
              {#if getNavBadge(item.href)}
                <Badge
                  color={getNavBadge(item.href)!.color}
                  variant={getNavBadge(item.href)!.variant}
                  size="sm"
                >
                  {getNavBadge(item.href)!.label}
                </Badge>
              {/if}
            </li>
          {/each}
        </ul>
      </section>
    {/each}

    <section class="mb-4">
      <h2 class="h6 text-uppercase mb-2">Components</h2>
      <p class="mb-2">
        <a
          href="/docs/components"
          aria-current={page.url.pathname === '/docs/components' ? 'page' : undefined}
        >
          All Components
        </a>
      </p>

      {#each componentGroups as group}
        <h3 class="text-sm fw-semibold mb-1">{group.title}</h3>
        <ul class="sidebar-component-list">
          {#each group.items as comp}
            <li class="sidebar-nav-item">
              <a
                href={`/docs/components/${comp.slug}`}
                aria-current={page.url.pathname === `/docs/components/${comp.slug}`
                  ? 'page'
                  : undefined}
              >
                {comp.name}
              </a>
              {#if getNavBadge(`/docs/components/${comp.slug}`)}
                <Badge
                  color={getNavBadge(`/docs/components/${comp.slug}`)!.color}
                  variant={getNavBadge(`/docs/components/${comp.slug}`)!.variant}
                  size="sm"
                >
                  {getNavBadge(`/docs/components/${comp.slug}`)!.label}
                </Badge>
              {/if}
            </li>
          {/each}
        </ul>
      {/each}
    </section>

    {#each bottomDocGroups as group}
      <section class="mb-4">
        <h2 class="h6 text-uppercase mb-2">{group.title}</h2>
        <ul class="sidebar-list mb-0">
          {#each group.items as item}
            <li class="sidebar-nav-item">
              <a
                href={item.href}
                aria-current={page.url.pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </a>
              {#if getNavBadge(item.href)}
                <Badge
                  color={getNavBadge(item.href)!.color}
                  variant={getNavBadge(item.href)!.variant}
                  size="sm"
                >
                  {getNavBadge(item.href)!.label}
                </Badge>
              {/if}
            </li>
          {/each}
        </ul>
      </section>
    {/each}
  </aside>

  <div class="docs-content">
    <Container
      cap="xl"
      class="py-5"
    >
      <Row gap={5}>
        <Col
          as="main"
          id="main-content"
          span={{ lg: 9 }}
        >
          {@render children()}

          {#if pager.prev || pager.next}
            <nav
              class="page-pager"
              aria-label="Pagination"
            >
              {#if pager.prev}
                <a href={pager.prev.href}>&larr; {pager.prev.label}</a>
              {:else}
                <span></span>
              {/if}
              {#if pager.next}
                <a href={pager.next.href}>{pager.next.label} &rarr;</a>
              {/if}
            </nav>
          {/if}
        </Col>

        <Col
          as="aside"
          span={{ lg: 3 }}
          aria-label="On this page"
        >
          <h2 class="h6 text-uppercase mb-2">On this page</h2>
          {#if toc.items.length > 0}
            <ul class="toc-list mb-0">
              {#each toc.items as item}
                <li>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              {/each}
            </ul>
          {:else}
            <p class="text-sm">No sections yet.</p>
          {/if}
        </Col>
      </Row>
    </Container>
  </div>
</div>

<style>
  .sidebar-nav-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--s-spacer-2);
    margin-block-end: var(--s-spacer-1);
  }

  .docs-content :global(main :is(h1, h2, h3, h4, h5, h6) > a[href^='#']) {
    color: inherit;
    text-decoration: none;
  }

  .docs-content :global(main :is(h1, h2, h3, h4, h5, h6) > a[href^='#']::after) {
    content: '#';
    margin-inline-start: var(--s-spacer-2);
    font-size: 0.65em;
    font-weight: var(--s-font-weight-normal);
    color: var(--s-border-color-strong);
    transition: color var(--s-duration-fast) var(--s-ease-standard);
  }

  .docs-content :global(main :is(h1, h2, h3, h4, h5, h6) > a[href^='#']:hover::after),
  .docs-content :global(main :is(h1, h2, h3, h4, h5, h6) > a[href^='#']:focus-visible::after) {
    color: var(--s-link);
  }

  .docs-content :global(main .code-block-actions) {
    inset-block-start: var(--s-spacer-2);
    inset-inline-end: var(--s-spacer-2);
    gap: var(--s-spacer-2);
    font-size: var(--s-font-size-xs);
  }

  .docs-content :global(main .code-block-copy),
  .docs-content :global(main .code-block-status) {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border-radius: var(--s-radius-sm);
    color: var(--s-code-block-color);
    background-color: var(--s-code-block-bg);
    border-color: var(--s-code-block-border);
  }

  .docs-content :global(main .code-block-copy) {
    font-weight: var(--s-font-weight-medium);
  }
</style>
