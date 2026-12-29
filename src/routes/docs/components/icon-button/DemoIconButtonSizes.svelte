<script lang="ts">
  import { Button, IconButton } from 'switchback-ui';
</script>

<div class="demo-stack">
  <div class="demo-row">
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
  </div>

  <div class="demo-row">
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
  </div>

  <div class="demo-row">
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
  </div>
</div>

<style>
  .demo-stack {
    display: flex;
    flex-direction: column;
    gap: var(--s-spacer-3);
  }

  .demo-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--s-spacer-2);
  }
</style>
