<script lang="ts">
  import { Chip, Hstack, Icon, Vstack } from 'switchback-ui';

  let filters = $state([
    { id: 'design', label: 'Design', selected: true },
    { id: 'engineering', label: 'Engineering', selected: false },
    { id: 'accessibility', label: 'Accessibility', selected: true },
    { id: 'docs', label: 'Docs', selected: false }
  ]);
</script>

<Vstack gap={3}>
  <Hstack>
    {#each filters as filter (filter.id)}
      <Chip
        color="brand"
        variant="outline"
        bind:selected={filter.selected}
      >
        {#if filter.selected}
          <Icon
            name="check"
            aria-hidden="true"
          />
        {/if}
        {filter.label}
      </Chip>
    {/each}
  </Hstack>

  <Hstack>
    <Chip
      color="info"
      variant="subtle"
      href="/docs/components/badge"
    >
      Compare with Badge
    </Chip>
    <Chip
      disabled
      variant="outline"
      onclick={() => {}}
    >
      Disabled action
    </Chip>
  </Hstack>
</Vstack>
