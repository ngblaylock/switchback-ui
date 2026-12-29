<script lang="ts">
  import { HStack, IconButton, VStack } from 'switchback-ui';
  import type { DefaultButtonColor } from 'switchback-ui';

  const items: Array<{ color: DefaultButtonColor; icon: string; label: string }> = [
    { color: 'surface', icon: 'menu', label: 'Open menu' },
    { color: 'inverse', icon: 'search', label: 'Search' },
    { color: 'brand', icon: 'plus', label: 'Create new' },
    { color: 'accent', icon: 'sparkles', label: 'Highlights' },
    { color: 'success', icon: 'check', label: 'Approve' },
    { color: 'info', icon: 'info', label: 'More information' },
    { color: 'warning', icon: 'warning', label: 'Review warning' },
    { color: 'danger', icon: 'trash', label: 'Delete' }
  ];
</script>

<VStack gap={4}>
  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Solid (default)</p>
    <HStack>
      {#each items as item (item.color)}
        <IconButton
          color={item.color}
          icon={item.icon}
          label={item.label}
        />
      {/each}
    </HStack>
  </div>

  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Outline</p>
    <HStack>
      {#each items as item (item.color)}
        <IconButton
          color={item.color}
          variant="outline"
          icon={item.icon}
          label={item.label}
        />
      {/each}
    </HStack>
  </div>

  <div>
    <p class="text-xs fw-semibold text-uppercase fg-muted mb-2">Ghost</p>
    <HStack>
      {#each items as item (item.color)}
        <IconButton
          color={item.color}
          variant="ghost"
          icon={item.icon}
          label={item.label}
        />
      {/each}
    </HStack>
  </div>
</VStack>
