<script lang="ts">
  import { VStack } from 'switchback-ui';
</script>

<VStack gap={4}>
  <VStack>
    <div class="bg-brand-subtle fg-brand rounded-sm p-2 text-sm">Default gap item 1 (8px)</div>
    <div class="bg-brand-subtle fg-brand rounded-sm p-2 text-sm">Default gap item 2 (8px)</div>
    <div class="bg-brand-subtle fg-brand rounded-sm p-2 text-sm">Default gap item 3 (8px)</div>
  </VStack>

  <VStack gap={4}>
    <div class="bg-accent-subtle fg-accent rounded-sm p-2 text-sm">Custom gap 4 item 1 (16px)</div>
    <div class="bg-accent-subtle fg-accent rounded-sm p-2 text-sm">Custom gap 4 item 2 (16px)</div>
  </VStack>
</VStack>
