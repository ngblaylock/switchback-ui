<script lang="ts">
  import { Button, Icon } from 'switchback-ui';
</script>

<div class="demo-row">
  <Button color="brand">Text only</Button>

  <Button color="brand">
    <Icon name="plus" />
    New item
  </Button>

  <Button
    color="brand"
    variant="outline"
  >
    Continue
    <Icon
      name="arrow-right"
      rtlFlip
    />
  </Button>

  <Button
    color="accent"
    variant="ghost"
  >
    <Icon name="sparkles" />
    Upgrade
    <Icon
      name="external-link"
      rtlFlip
    />
  </Button>
</div>

<style>
  .demo-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--s-spacer-2);
  }
</style>
