<script lang="ts">
  import { Button } from 'switchback-ui';
  import type { DefaultButtonColor } from 'switchback-ui';

  const colors: DefaultButtonColor[] = [
    'surface',
    'inverse',
    'brand',
    'accent',
    'success',
    'info',
    'warning',
    'danger'
  ];
</script>

<div class="demo-stack">
  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Solid (default)</p>
    <div class="demo-row">
      {#each colors as color (color)}
        <Button {color}>{color}</Button>
      {/each}
    </div>
  </div>

  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Outline</p>
    <div class="demo-row">
      {#each colors as color (color)}
        <Button
          {color}
          variant="outline"
        >
          {color}
        </Button>
      {/each}
    </div>
  </div>

  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Ghost</p>
    <div class="demo-row">
      {#each colors as color (color)}
        <Button
          {color}
          variant="ghost"
        >
          {color}
        </Button>
      {/each}
    </div>
  </div>
</div>

<style>
  .demo-stack {
    display: flex;
    flex-direction: column;
    gap: var(--s-spacer-4);
  }

  .demo-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--s-spacer-2);
  }
</style>
