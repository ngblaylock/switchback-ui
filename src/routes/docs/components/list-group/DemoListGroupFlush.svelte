<script lang="ts">
  import { Card, ListGroup } from 'switchback-ui';
</script>

<Card>
  <Card.Header>
    <strong>Workspace Navigation</strong>
  </Card.Header>
  <Card.Body class="p-2">
    <ListGroup
      as="div"
      size="sm"
    >
      <ListGroup.Header>General</ListGroup.Header>
      <ListGroup.Item
        active
        href="#profile"
      >
        Profile
      </ListGroup.Item>
      <ListGroup.Item href="#security">Security</ListGroup.Item>
      <ListGroup.Divider />
      <ListGroup.Header>Danger Zone</ListGroup.Header>
      <ListGroup.Item
        as="button"
        color="danger"
      >
        Delete workspace
      </ListGroup.Item>
    </ListGroup>
  </Card.Body>
</Card>
