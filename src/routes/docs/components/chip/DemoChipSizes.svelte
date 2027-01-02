<script lang="ts">
  import { Chip, Hstack } from 'switchback-ui';
</script>

<Hstack>
  <Chip
    size="sm"
    color="brand"
    variant="subtle"
    dismissLabel="Remove Small"
    ondismiss={() => {}}
  >
    Small
  </Chip>
  <Chip
    color="brand"
    variant="subtle"
    dismissLabel="Remove Medium"
    ondismiss={() => {}}
  >
    Medium
  </Chip>
  <Chip
    size="lg"
    color="brand"
    variant="subtle"
    dismissLabel="Remove Large"
    ondismiss={() => {}}
  >
    Large
  </Chip>
</Hstack>
