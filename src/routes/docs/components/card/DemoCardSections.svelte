<script lang="ts">
  import { Button, Card, Spacer } from 'switchback-ui';
</script>

<Card as="article">
  <Card.Header>
    <strong>Team billing</strong>
  </Card.Header>
  <Card.Body>
    <p>Next invoice is scheduled for the first of the month.</p>
  </Card.Body>
  <Card.Footer>
    <Spacer />
    <Button
      size="sm"
      variant="ghost"
    >
      Download PDF
    </Button>
    <Button
      size="sm"
      color="brand"
    >
      Manage plan
    </Button>
  </Card.Footer>
</Card>
