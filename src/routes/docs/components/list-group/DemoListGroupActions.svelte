<script lang="ts">
  import { Badge, ListGroup, Spacer } from 'switchback-ui';

  let selected = $state('overview');
</script>

<ListGroup as="div">
  <ListGroup.Item
    active={selected === 'overview'}
    onclick={() => (selected = 'overview')}
  >
    Overview
    <Spacer />
    <Badge
      color="brand"
      size="sm"
      class="rounded-pill"
    >
      4
    </Badge>
  </ListGroup.Item>
  <ListGroup.Item
    active={selected === 'activity'}
    onclick={() => (selected = 'activity')}
  >
    Activity
  </ListGroup.Item>
  <ListGroup.Item href="/docs/components/badge">View Badge docs</ListGroup.Item>
  <ListGroup.Item
    disabled
    onclick={() => {}}
  >
    Archived items
  </ListGroup.Item>
</ListGroup>
