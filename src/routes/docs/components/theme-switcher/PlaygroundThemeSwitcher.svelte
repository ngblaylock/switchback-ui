<script lang="ts">
  import { Card, Hstack, ThemeSwitcher, Vstack } from 'switchback-ui';
  import type {
    ButtonSize,
    ButtonVariant,
    DefaultButtonColor,
    ThemeSwitcherMode
  } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  const modes: ThemeSwitcherMode[] = ['cycle', 'segmented', 'toggle'];
  const colors: DefaultButtonColor[] = ['surface', 'inverse', 'brand', 'accent'];
  const variants: ButtonVariant[] = ['solid', 'outline', 'ghost'];
  const sizes: ButtonSize[] = ['sm', 'md', 'lg'];

  let color = $state<DefaultButtonColor>('surface');
  let mode = $state<ThemeSwitcherMode>('cycle');
  let size = $state<ButtonSize>('md');
  let variant = $state<ButtonVariant>('ghost');

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (mode !== 'cycle') attrs.push(`mode="${mode}"`);
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (variant !== 'ghost') attrs.push(`variant="${variant}"`);
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (attrs.length === 0) return '<ThemeSwitcher />';
    if (attrs.length === 1) return `<ThemeSwitcher ${attrs[0]} />`;
    return `<ThemeSwitcher\n  ${attrs.join('\n  ')}\n/>`;
  });
</script>

<Card
  variant="subtle"
  class="playground-card mb-5"
>
  <Card.Header class="bg-surface-200">
    <Hstack
      gap={4}
      class="playground-controls"
    >
      <Vstack gap={1}>
        <label
          for="ts-mode"
          class="text-sm fw-semibold"
        >
          mode
        </label>
        <select
          id="ts-mode"
          class="control-select"
          bind:value={mode}
        >
          {#each modes as item (item)}
            <option value={item}>{item === 'cycle' ? '"cycle" (default)' : `"${item}"`}</option>
          {/each}
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="ts-color"
          class="text-sm fw-semibold"
        >
          color
        </label>
        <select
          id="ts-color"
          class="control-select"
          bind:value={color}
        >
          {#each colors as item (item)}
            <option value={item}>{item === 'surface' ? '"surface" (default)' : `"${item}"`}</option>
          {/each}
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="ts-variant"
          class="text-sm fw-semibold"
        >
          variant
        </label>
        <select
          id="ts-variant"
          class="control-select"
          bind:value={variant}
        >
          {#each variants as item (item)}
            <option value={item}>{item === 'ghost' ? '"ghost" (default)' : `"${item}"`}</option>
          {/each}
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="ts-size"
          class="text-sm fw-semibold"
        >
          size
        </label>
        <select
          id="ts-size"
          class="control-select"
          bind:value={size}
        >
          {#each sizes as item (item)}
            <option value={item}>{item === 'md' ? '"md" (default)' : `"${item}"`}</option>
          {/each}
        </select>
      </Vstack>
    </Hstack>
  </Card.Header>

  <Card.Body>
    <Hstack class="preview-stage">
      {#key mode}
        <ThemeSwitcher
          {color}
          {mode}
          {size}
          {variant}
        />
      {/key}
    </Hstack>
  </Card.Body>

  <CodeBlock
    code={codePreview}
    lang="svelte"
    flush
  />
</Card>

<style>
  :global(.playground-card .playground-controls) {
    align-items: end;
  }

  .control-select {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border: var(--s-border-width) var(--s-border-style) var(--s-surface-500);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  :global(.playground-card .preview-stage) {
    min-block-size: 48px;
  }
</style>
