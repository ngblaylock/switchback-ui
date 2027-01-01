<script lang="ts">
  import { Avatar, Hstack, Vstack } from 'switchback-ui';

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
      <Avatar
        {color}
        label={color.slice(0, 2).toUpperCase()}
        alt="{color} solid avatar"
      />
    {/each}
  </Hstack>

  <Hstack gap={2}>
    {#each colors as color}
      <Avatar
        {color}
        variant="subtle"
        label={color.slice(0, 2).toUpperCase()}
        alt="{color} subtle avatar"
      />
    {/each}
  </Hstack>

  <Hstack gap={2}>
    {#each colors as color}
      <Avatar
        {color}
        variant="outline"
        label={color.slice(0, 2).toUpperCase()}
        alt="{color} outline avatar"
      />
    {/each}
  </Hstack>
</Vstack>
