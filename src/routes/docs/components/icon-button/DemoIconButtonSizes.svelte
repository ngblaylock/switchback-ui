<script lang="ts">
  import { Button, Hstack, IconButton, Vstack } from 'switchback-ui';
</script>

<Vstack gap={3}>
  <Hstack>
    <Button
      size="sm"
      color="brand"
    >
      Small (28px)
    </Button>
    <IconButton
      size="sm"
      color="brand"
      icon="plus"
      label="Add small item"
    />
    <IconButton
      size="sm"
      variant="outline"
      icon="settings"
      label="Small settings"
    />
    <IconButton
      size="sm"
      variant="ghost"
      icon="close"
      label="Close small panel"
    />
  </Hstack>

  <Hstack>
    <Button
      size="md"
      color="brand"
    >
      Medium (36px)
    </Button>
    <IconButton
      size="md"
      color="brand"
      icon="plus"
      label="Add medium item"
    />
    <IconButton
      size="md"
      variant="outline"
      icon="settings"
      label="Medium settings"
    />
    <IconButton
      size="md"
      variant="ghost"
      icon="close"
      label="Close medium panel"
    />
  </Hstack>

  <Hstack>
    <Button
      size="lg"
      color="brand"
    >
      Large (44px)
    </Button>
    <IconButton
      size="lg"
      color="brand"
      icon="plus"
      label="Add large item"
    />
    <IconButton
      size="lg"
      variant="outline"
      icon="settings"
      label="Large settings"
    />
    <IconButton
      size="lg"
      variant="ghost"
      icon="close"
      label="Close large panel"
    />
  </Hstack>
</Vstack>
