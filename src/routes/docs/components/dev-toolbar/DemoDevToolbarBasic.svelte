<script lang="ts">
  import { Button, Icon, VStack } from 'switchback-ui';
  import { DevMqHelper, DevToolbar } from 'switchback-ui/dev';

  let cleared = $state(false);
</script>

<VStack gap={4}>
  <div class="demo-stage rounded-sm">
    <DevToolbar
      title="Collapsible (hover or focus strip)"
      sticky={false}
      offset={false}
      alwaysShow
    >
      <Button
        href="http://localhost:4000"
        size="sm"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name="external-link" />
        API Inspector
      </Button>
      <Button
        href="/docs/philosophy"
        size="sm"
      >
        Docs
      </Button>
    </DevToolbar>
    <div class="p-3 text-sm fg-muted">Hover or tab onto the bar above to expand quick actions.</div>
  </div>

  <div class="demo-stage rounded-sm">
    <DevToolbar
      title="Always Expanded"
      collapsible={false}
      sticky={false}
      offset={false}
      alwaysShow
    >
      <DevMqHelper alwaysShow />
      <Button
        href="/docs/philosophy"
        size="sm"
      >
        Docs
      </Button>
      <Button
        size="sm"
        color="inverse"
        onclick={() => (cleared = !cleared)}
      >
        {cleared ? 'Cache cleared' : 'Clear cache'}
      </Button>
    </DevToolbar>
    <div class="p-3 text-sm fg-muted">
      Set <code>collapsible=&#123;false&#125;</code> to keep actions visible at all times.
    </div>
  </div>
</VStack>

<style>
  .demo-stage {
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color-strong);
    background-color: var(--s-bg);
    overflow: hidden;
  }
</style>
