<script lang="ts">
  import { Button } from 'switchback-ui';
</script>

<div class="demo-stack">
  <div class="demo-row">
    <input
      type="text"
      class="demo-input demo-input-sm"
      value="Small input (28px)"
      readonly
    />
    <Button
      size="sm"
      color="brand"
    >
      Small
    </Button>
    <Button
      size="sm"
      variant="outline"
    >
      Cancel
    </Button>
  </div>

  <div class="demo-row">
    <input
      type="text"
      class="demo-input demo-input-md"
      value="Medium input (36px)"
      readonly
    />
    <Button
      size="md"
      color="brand"
    >
      Medium
    </Button>
    <Button
      size="md"
      variant="outline"
    >
      Cancel
    </Button>
  </div>

  <div class="demo-row">
    <input
      type="text"
      class="demo-input demo-input-lg"
      value="Large input (44px)"
      readonly
    />
    <Button
      size="lg"
      color="brand"
    >
      Large
    </Button>
    <Button
      size="lg"
      variant="outline"
    >
      Cancel
    </Button>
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

  .demo-input {
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color-strong);
    border-radius: var(--s-radius-md);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  .demo-input-sm {
    block-size: var(--s-control-height-sm);
    padding-inline: var(--s-control-padding-x-sm);
    font-size: var(--s-font-size-xs);
  }

  .demo-input-md {
    block-size: var(--s-control-height-md);
    padding-inline: var(--s-control-padding-x-md);
    font-size: var(--s-font-size-sm);
  }

  .demo-input-lg {
    block-size: var(--s-control-height-lg);
    padding-inline: var(--s-control-padding-x-lg);
    font-size: var(--s-font-size-base);
  }
</style>
