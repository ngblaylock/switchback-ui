<script lang="ts">
  import { IconButton } from 'switchback-ui';

  let syncing = $state(false);
  let liked = $state(false);

  function triggerSync() {
    syncing = true;
    setTimeout(() => {
      syncing = false;
    }, 1500);
  }
</script>

<div class="demo-row">
  <IconButton
    color="brand"
    icon="upload"
    label="Sync data"
    loading={syncing}
    onclick={triggerSync}
  />

  <IconButton
    color="info"
    variant="outline"
    icon="search"
    label="Searching"
    loading
  />

  <IconButton
    icon="copy"
    label="Copy unavailable"
    disabled
  />

  <IconButton
    color="danger"
    variant="ghost"
    icon={liked ? 'heart-filled' : 'heart'}
    label={liked ? 'Remove favorite' : 'Add favorite'}
    aria-pressed={liked}
    onclick={() => (liked = !liked)}
  />

  <IconButton
    href="/docs/components/button"
    variant="outline"
    color="brand"
    icon="external-link"
    label="Open Button documentation"
  />

  <IconButton
    color="inverse"
    icon="plus"
    label="Circular icon button"
    class="rounded-pill"
  />
</div>

<style>
  .demo-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--s-spacer-2);
  }
</style>
