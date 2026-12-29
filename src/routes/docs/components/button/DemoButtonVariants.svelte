<script lang="ts">
  import { Button, HStack, VStack } from 'switchback-ui';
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

<VStack gap={4}>
  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Solid (default)</p>
    <HStack>
      {#each colors as color (color)}
        <Button {color}>{color}</Button>
      {/each}
    </HStack>
  </div>

  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Outline</p>
    <HStack>
      {#each colors as color (color)}
        <Button
          {color}
          variant="outline"
        >
          {color}
        </Button>
      {/each}
    </HStack>
  </div>

  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Ghost</p>
    <HStack>
      {#each colors as color (color)}
        <Button
          {color}
          variant="ghost"
        >
          {color}
        </Button>
      {/each}
    </HStack>
  </div>
</VStack>
