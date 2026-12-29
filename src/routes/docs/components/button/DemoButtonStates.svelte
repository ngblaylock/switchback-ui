<script lang="ts">
  import { Button, Icon } from 'switchback-ui';

  let saving = $state(false);
  let bold = $state(false);

  function triggerSave() {
    saving = true;
    setTimeout(() => {
      saving = false;
    }, 1500);
  }
</script>

<div class="demo-row">
  <Button
    color="brand"
    loading={saving}
    onclick={triggerSave}
  >
    <Icon name="check" />
    Save changes
  </Button>

  <Button
    color="success"
    variant="outline"
    loading
  >
    Submitting
  </Button>

  <Button disabled>Disabled</Button>

  <Button
    variant="outline"
    aria-pressed={bold}
    onclick={() => (bold = !bold)}
  >
    Bold: {bold ? 'On' : 'Off'}
  </Button>

  <Button
    href="/docs/components/icon-button"
    variant="ghost"
    color="brand"
  >
    IconButton docs
    <Icon
      name="arrow-right"
      rtlFlip
    />
  </Button>

  <Button
    color="inverse"
    class="rounded-pill"
  >
    Pill utility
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
