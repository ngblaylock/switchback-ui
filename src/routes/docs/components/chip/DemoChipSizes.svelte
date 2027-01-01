<script lang="ts">
  import { Chip, Hstack } from 'switchback-ui';
</script>

<Hstack>
  <Chip
    size="sm"
    color="brand"
    variant="subtle"
    dismissible
    dismissLabel="Remove Small"
  >
    Small
  </Chip>
  <Chip
    color="brand"
    variant="subtle"
    dismissible
    dismissLabel="Remove Medium"
  >
    Medium
  </Chip>
  <Chip
    size="lg"
    color="brand"
    variant="subtle"
    dismissible
    dismissLabel="Remove Large"
  >
    Large
  </Chip>
</Hstack>
