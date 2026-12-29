<script lang="ts">
  import { Button, HStack, VStack } from 'switchback-ui';
</script>

<VStack
  as="section"
  gap={{ xs: 2, md: 4 }}
  class="bg-surface rounded-md p-4"
>
  <VStack gap={1}>
    <h4 class="mb-0">Release v0.0.1</h4>
    <p class="text-sm fg-muted mb-0">
      Stacks compose cleanly with semantic elements and responsive gap maps.
    </p>
  </VStack>

  <HStack
    as="nav"
    aria-label="Release actions"
    gapX={3}
    gapY={2}
  >
    <Button
      size="sm"
      color="brand"
    >
      Publish
    </Button>
    <Button
      size="sm"
      variant="outline"
    >
      View notes
    </Button>
    <Button
      size="sm"
      variant="ghost"
    >
      Dismiss
    </Button>
  </HStack>
</VStack>
