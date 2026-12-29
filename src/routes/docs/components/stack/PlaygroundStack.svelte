<script lang="ts">
  import { HStack, VStack } from 'switchback-ui';
  import type { GapValue } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  type Orientation = 'horizontal' | 'vertical';
  type GapChoice = 'default' | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';

  const items = ['Trailhead', 'Switchback', 'Ridge', 'Overlook', 'Canyon', 'Summit', 'Basecamp'];

  let orientation = $state<Orientation>('horizontal');
  let gapChoice = $state<GapChoice>('default');
  let nowrap = $state(false);

  const resolvedGap = $derived<GapValue | undefined>(
    gapChoice === 'default' ? undefined : (Number(gapChoice) as GapValue)
  );

  const codePreview = $derived.by(() => {
    const tag = orientation === 'horizontal' ? 'HStack' : 'VStack';
    const attrs: string[] = [];
    if (resolvedGap !== undefined) attrs.push(`gap={${resolvedGap}}`);
    if (nowrap) attrs.push('nowrap');

    const open =
      attrs.length > 1
        ? `<${tag}\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<${tag} ${attrs[0]}>`
          : `<${tag}>`;

    return `${open}\n  <div>Trailhead</div>\n  <div>Switchback</div>\n  <div>Ridge</div>\n  ...\n</${tag}>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <HStack
    gap={4}
    class="playground-controls p-3"
  >
    <VStack gap={1}>
      <label
        for="stack-orientation"
        class="text-sm fw-semibold"
      >
        Component
      </label>
      <select
        id="stack-orientation"
        class="control-select"
        bind:value={orientation}
      >
        <option value="horizontal">HStack (horizontal)</option>
        <option value="vertical">VStack (vertical)</option>
      </select>
    </VStack>

    <VStack gap={1}>
      <label
        for="stack-gap"
        class="text-sm fw-semibold"
      >
        gap
      </label>
      <select
        id="stack-gap"
        class="control-select"
        bind:value={gapChoice}
      >
        <option value="default">default (2 — 8px)</option>
        <option value="0">0 (0px)</option>
        <option value="1">1 (4px)</option>
        <option value="2">2 (8px)</option>
        <option value="3">3 (12px)</option>
        <option value="4">4 (16px)</option>
        <option value="5">5 (24px)</option>
        <option value="6">6 (32px)</option>
        <option value="7">7 (48px)</option>
        <option value="8">8 (64px)</option>
      </select>
    </VStack>

    <label class="control-check text-sm fw-semibold">
      <input
        type="checkbox"
        bind:checked={nowrap}
      />
      nowrap
    </label>
  </HStack>

  <div class="playground-preview p-4">
    <div class="preview-frame rounded-sm p-3">
      {#if orientation === 'horizontal'}
        <HStack
          gap={resolvedGap}
          {nowrap}
        >
          {#each items as item}
            <div class="stack-chip bg-brand-subtle fg-brand rounded-sm px-3 py-2 text-sm fw-medium">
              {item}
            </div>
          {/each}
        </HStack>
      {:else}
        <VStack
          gap={resolvedGap}
          {nowrap}
        >
          {#each items.slice(0, 4) as item}
            <div class="bg-brand-subtle fg-brand rounded-sm px-3 py-2 text-sm fw-medium">
              {item}
            </div>
          {/each}
        </VStack>
      {/if}
    </div>
  </div>

  <CodeBlock
    code={codePreview}
    lang="svelte"
    flush
  />
</div>

<style>
  .playground-card {
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color);
    background-color: var(--s-bg-subtle);
    overflow: hidden;
  }

  .playground-card :global(.playground-controls) {
    align-items: end;
    background-color: var(--s-bg-muted);
    border-block-end: var(--s-border-width) var(--s-border-style) var(--s-border-color);
  }

  .control-select {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color-strong);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  .control-check {
    display: inline-flex;
    align-items: center;
    gap: var(--s-spacer-2);
    padding-block: var(--s-spacer-1);
    cursor: pointer;
  }

  .preview-frame {
    max-inline-size: 420px;
    overflow-x: auto;
    border: var(--s-border-width) dashed var(--s-border-color-strong);
    background-color: var(--s-bg);
  }

  .stack-chip {
    flex-shrink: 0;
  }
</style>
