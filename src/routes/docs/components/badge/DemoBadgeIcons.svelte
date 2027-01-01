<script lang="ts">
  import { Badge, Hstack, Icon } from 'switchback-ui';
</script>

<Hstack gap={2}>
  <Badge
    color="success"
    variant="subtle"
  >
    <Icon name="check" />
    Verified
  </Badge>
  <Badge
    color="info"
    variant="subtle"
  >
    <Icon name="info" />
    In Review
  </Badge>
  <Badge
    color="danger"
    variant="outline"
  >
    <Icon name="close" />
    Blocked
  </Badge>
</Hstack>
