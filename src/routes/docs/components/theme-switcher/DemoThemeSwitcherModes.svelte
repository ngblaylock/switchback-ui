<script lang="ts">
  import { Hstack, ThemeSwitcher, Vstack } from 'switchback-ui';
</script>

<Vstack gap={3}>
  <Hstack gap={3}>
    <ThemeSwitcher />
    <span class="text-sm fg-muted"><code>mode="cycle"</code> (default)</span>
  </Hstack>

  <Hstack gap={3}>
    <ThemeSwitcher mode="toggle" />
    <span class="text-sm fg-muted"><code>mode="toggle"</code> (light / dark only)</span>
  </Hstack>

  <Hstack gap={3}>
    <ThemeSwitcher
      mode="segmented"
      variant="outline"
    />
    <span class="text-sm fg-muted"><code>mode="segmented"</code></span>
  </Hstack>
</Vstack>
