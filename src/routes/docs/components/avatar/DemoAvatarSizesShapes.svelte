<script lang="ts">
  import { Avatar, Hstack, Vstack } from 'switchback-ui';

  const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
</script>

<Vstack gap={4}>
  <Hstack
    gap={3}
    class="align-items-center"
  >
    {#each sizes as size}
      <Avatar
        {size}
        color="brand"
        label="AR"
        alt="Size {size} circle"
      />
    {/each}
  </Hstack>

  <Hstack
    gap={3}
    class="align-items-center"
  >
    {#each sizes as size}
      <Avatar
        {size}
        shape="square"
        color="accent"
        variant="subtle"
        label="MJ"
        alt="Size {size} square"
      />
    {/each}
  </Hstack>
</Vstack>
