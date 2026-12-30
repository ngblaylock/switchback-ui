<script lang="ts">
  import { Icon } from 'switchback-ui';
  import { DevToolbar } from 'switchback-ui/dev';
</script>

<div class="demo-stage rounded-sm">
  <DevToolbar
    collapsible={false}
    sticky={false}
    offset={false}
    alwaysShow
  >
    {#snippet title()}
      <Icon name="tools" />
      <span>Staging · <code>v0.0.1</code></span>
    {/snippet}
  </DevToolbar>
</div>

<style>
  .demo-stage {
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color-strong);
    background-color: var(--s-bg);
    overflow: hidden;
  }
</style>
