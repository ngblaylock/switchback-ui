<script lang="ts">
  import { Button, Hstack, Spacer, Vstack } from 'switchback-ui';
</script>

<Vstack
  gap={3}
  style="min-block-size: 160px"
>
  <strong>Project notes</strong>
  <p>Draft synced with team workspace.</p>
  <Spacer />
  <Hstack gap={2}>
    <Button
      size="sm"
      color="brand"
    >
      Publish
    </Button>
    <Button
      size="sm"
      variant="ghost"
    >
      Discard
    </Button>
  </Hstack>
</Vstack>
