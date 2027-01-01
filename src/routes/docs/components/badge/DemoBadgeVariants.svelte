<script lang="ts">
  import { Badge, Hstack, Vstack } from 'switchback-ui';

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
  <Hstack gap={2}>
    {#each colors as color}
      <Badge {color}>{color}</Badge>
    {/each}
  </Hstack>

  <Hstack gap={2}>
    {#each colors as color}
      <Badge
        {color}
        variant="subtle"
      >
        {color}
      </Badge>
    {/each}
  </Hstack>

  <Hstack gap={2}>
    {#each colors as color}
      <Badge
        {color}
        variant="outline"
      >
        {color}
      </Badge>
    {/each}
  </Hstack>
</Vstack>
