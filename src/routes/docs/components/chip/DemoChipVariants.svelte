<script lang="ts">
  import { Chip, Hstack, Vstack } from 'switchback-ui';

  const colors = [
    'surface',
    'inverse',
    'brand',
    'accent',
    'success',
    'info',
    'warning',
    'danger'
  ] as const;
</script>

<Vstack gap={3}>
  <Hstack>
    {#each colors as color}
      <Chip {color}>{color}</Chip>
    {/each}
  </Hstack>

  <Hstack>
    {#each colors as color}
      <Chip
        {color}
        variant="subtle"
      >
        {color}
      </Chip>
    {/each}
  </Hstack>

  <Hstack>
    {#each colors as color}
      <Chip
        {color}
        variant="outline"
      >
        {color}
      </Chip>
    {/each}
  </Hstack>
</Vstack>
