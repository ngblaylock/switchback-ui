<script lang="ts">
  import { Hstack, Vstack } from 'switchback-ui';

  const tags = [
    'Accessibility',
    'Design Tokens',
    'Flexbox',
    'Logical CSS',
    'Svelte 5',
    'TypeScript',
    'WCAG 2.2'
  ];
</script>

<Vstack gap={4}>
  <div class="wrap-box rounded-sm p-3">
    <p class="text-sm fw-semibold mb-2">Default (wraps automatically)</p>
    <Hstack>
      {#each tags as tag}
        <span class="tag bg-brand-subtle fg-brand rounded-pill px-3 py-1 text-sm">{tag}</span>
      {/each}
    </Hstack>
  </div>

  <div class="wrap-box rounded-sm p-3">
    <p class="text-sm fw-semibold mb-2">With <code>nowrap</code> (single line)</p>
    <div class="scroll-x">
      <Hstack nowrap>
        {#each tags as tag}
          <span class="tag bg-info-subtle fg-info rounded-pill px-3 py-1 text-sm">{tag}</span>
        {/each}
      </Hstack>
    </div>
  </div>
</Vstack>

<style>
  .wrap-box {
    max-inline-size: 400px;
    border: var(--s-border-width) dashed var(--s-border-color-strong);
    background-color: var(--s-bg);
  }

  .scroll-x {
    overflow-x: auto;
  }

  .tag {
    flex-shrink: 0;
  }
</style>
