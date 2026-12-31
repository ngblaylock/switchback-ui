<script lang="ts">
  import { Button, Hstack, Spacer } from 'switchback-ui';
</script>

<Hstack
  gap={3}
  nowrap
>
  <strong>Settings</strong>
  <Spacer />
  <Button
    size="sm"
    variant="ghost"
  >
    Cancel
  </Button>
  <Button
    size="sm"
    color="brand"
  >
    Save
  </Button>
</Hstack>
