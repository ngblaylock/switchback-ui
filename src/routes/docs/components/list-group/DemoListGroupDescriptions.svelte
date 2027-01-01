<script lang="ts">
  import { Badge, Icon, ListGroup } from 'switchback-ui';
</script>

<ListGroup as="div">
  <ListGroup.Item
    as="button"
    description="Review and rotate API tokens for Alex Rivera's workspace."
  >
    {#snippet leading()}
      <Icon name="settings" />
    {/snippet}
    API Access
    {#snippet trailing()}
      <Badge
        color="success"
        variant="subtle"
        size="sm"
      >
        Active
      </Badge>
    {/snippet}
  </ListGroup.Item>

  <ListGroup.Item as="button">
    {#snippet leading()}
      <Icon name="info" />
    {/snippet}
    Audit Log
    {#snippet description()}
      Last export completed <strong>12 minutes ago</strong> by <code>alex@example.com</code>.
    {/snippet}
  </ListGroup.Item>
</ListGroup>
