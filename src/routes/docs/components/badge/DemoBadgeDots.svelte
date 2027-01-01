<script lang="ts">
  import { Badge, Hstack, Vstack } from 'switchback-ui';
</script>

<Vstack gap={2}>
  <Hstack gap={2}>
    <Badge
      dot
      color="success"
      aria-hidden="true"
    />
    <span class="text-sm">Operational</span>
  </Hstack>
  <Hstack gap={2}>
    <Badge
      dot
      color="warning"
      aria-hidden="true"
    />
    <span class="text-sm">Degraded performance</span>
  </Hstack>
  <Hstack gap={2}>
    <Badge
      dot
      color="danger"
      aria-hidden="true"
    />
    <span class="text-sm">Outage</span>
  </Hstack>
</Vstack>
