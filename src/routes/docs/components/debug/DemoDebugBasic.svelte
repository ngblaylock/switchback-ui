<script lang="ts">
  import { Button, HStack } from 'switchback-ui';
  import { Debug } from 'switchback-ui/dev';

  let formState = $state({
    email: 'alex@example.com',
    count: 1,
    subscribed: true,
    tags: ['svelte-5', 'sass']
  });
</script>

<HStack
  gap={2}
  class="mb-3"
>
  <Button
    size="sm"
    color="brand"
    onclick={() => (formState.count += 1)}
  >
    Increment count
  </Button>
  <Button
    size="sm"
    variant="outline"
    onclick={() => (formState.subscribed = !formState.subscribed)}
  >
    Toggle subscribed
  </Button>
</HStack>

<Debug
  data={formState}
  title="Reactive State"
  alwaysShow
  class="mb-0"
/>
