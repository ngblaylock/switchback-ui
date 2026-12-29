<script lang="ts">
  import { Icon } from 'switchback-ui';
  import type { IconData } from 'switchback-ui';

  const switchbackTrail: IconData = {
    width: 24,
    height: 24,
    body: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 19h10a3 3 0 0 0 0-6H10a3 3 0 0 1 0-6h10m-3-3 3 3-3 3"/>'
  };
</script>

<div class="d-flex flex-wrap align-items-center gap-4">
  <span class="d-inline-flex align-items-center gap-2">
    <Icon
      name={switchbackTrail}
      size="xl"
      class="fg-brand"
    />
    <span class="text-sm">Inline <code>IconData</code> custom glyph</span>
  </span>

  <span class="d-inline-flex align-items-center gap-2">
    <Icon
      name="success"
      size="lg"
      class="fg-success"
    />
    <Icon
      name="warning"
      size="lg"
      class="fg-warning"
    />
    <Icon
      name="danger"
      size="lg"
      class="fg-danger"
    />
    <Icon
      name="info"
      size="lg"
      class="fg-info"
    />
    <span class="text-sm fg-muted">Built-in semantic slots (mapped to Tabler)</span>
  </span>
</div>
