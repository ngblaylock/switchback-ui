<script lang="ts">
  import { Button, Hstack, Spacer } from 'switchback-ui';
</script>

<Hstack
  gap={3}
  nowrap
>
  <Button
    size="sm"
    variant="outline"
  >
    Back
  </Button>
  <Spacer />
  <span>Step 2 of 4</span>
  <Spacer />
  <Button
    size="sm"
    color="brand"
  >
    Next
  </Button>
</Hstack>
