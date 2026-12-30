<script lang="ts">
  import { Button, Hstack, Vstack } from 'switchback-ui';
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

<Vstack gap={4}>
  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Solid (default)</p>
    <Hstack>
      {#each colors as color (color)}
        <Button {color}>{color}</Button>
      {/each}
    </Hstack>
  </div>

  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Outline</p>
    <Hstack>
      {#each colors as color (color)}
        <Button
          {color}
          variant="outline"
        >
          {color}
        </Button>
      {/each}
    </Hstack>
  </div>

  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Ghost</p>
    <Hstack>
      {#each colors as color (color)}
        <Button
          {color}
          variant="ghost"
        >
          {color}
        </Button>
      {/each}
    </Hstack>
  </div>
</Vstack>
