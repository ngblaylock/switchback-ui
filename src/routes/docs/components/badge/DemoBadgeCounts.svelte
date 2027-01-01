<script lang="ts">
  import { Badge, Button, Hstack } from 'switchback-ui';
</script>

<Hstack gap={3}>
  <Button variant="outline">
    Inbox
    <Badge
      color="brand"
      size="sm"
      class="rounded-pill"
    >
      12
      <span class="visually-hidden"> unread messages</span>
    </Badge>
  </Button>

  <Button variant="ghost">
    Alerts
    <Badge
      color="danger"
      size="sm"
      class="rounded-pill"
    >
      3
      <span class="visually-hidden"> active alerts</span>
    </Badge>
  </Button>
</Hstack>
