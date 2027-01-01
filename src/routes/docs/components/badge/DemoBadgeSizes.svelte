<script lang="ts">
  import { Badge, Hstack } from 'switchback-ui';
</script>

<Hstack gap={3}>
  <Badge
    color="brand"
    size="sm"
  >
    Small
  </Badge>
  <Badge color="brand">Medium</Badge>
  <Badge
    color="brand"
    size="lg"
  >
    Large
  </Badge>
  <Badge
    color="accent"
    variant="subtle"
    class="rounded-pill"
  >
    Pill
  </Badge>
</Hstack>
