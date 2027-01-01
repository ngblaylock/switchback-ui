<script lang="ts">
  import { ListGroup, Vstack } from 'switchback-ui';
</script>

<Vstack gap={4}>
  <ListGroup as="div">
    <ListGroup.Header>Subtle (ghost-like hover &amp; soft active)</ListGroup.Header>
    <ListGroup.Item
      as="button"
      active
      color="brand"
    >
      Brand (active)
    </ListGroup.Item>
    <ListGroup.Item
      as="button"
      color="success"
    >
      Success (hover me)
    </ListGroup.Item>
    <ListGroup.Item
      as="button"
      active
      color="warning"
    >
      Warning (active)
    </ListGroup.Item>
    <ListGroup.Item
      as="button"
      color="danger"
    >
      Danger (hover me)
    </ListGroup.Item>
  </ListGroup>

  <ListGroup as="div">
    <ListGroup.Header>Solid (ghost-like hover &amp; solid active)</ListGroup.Header>
    <ListGroup.Item
      as="button"
      active
      color="brand"
      variant="solid"
    >
      Brand (active)
    </ListGroup.Item>
    <ListGroup.Item
      as="button"
      color="info"
      variant="solid"
    >
      Info (hover me)
    </ListGroup.Item>
    <ListGroup.Item
      as="button"
      active
      color="inverse"
      variant="solid"
    >
      Inverse (active)
    </ListGroup.Item>
  </ListGroup>
</Vstack>
