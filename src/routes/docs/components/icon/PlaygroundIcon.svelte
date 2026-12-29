<script lang="ts">
  import { Icon } from 'switchback-ui';
  import type { IconFlip, IconRotate, IconSize } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  const iconChoices = [
    'home', // @switchback-icon home
    'home-filled', // @switchback-icon home-filled
    'heart', // @switchback-icon heart
    'heart-filled', // @switchback-icon heart-filled
    'star', // @switchback-icon star
    'star-filled', // @switchback-icon star-filled
    'bell', // @switchback-icon bell
    'bell-filled', // @switchback-icon bell-filled
    'bolt', // @switchback-icon bolt
    'bolt-filled', // @switchback-icon bolt-filled
    'arrow-right', // @switchback-icon arrow-right
    'sparkles', // @switchback-icon sparkles
    'rocket', // @switchback-icon rocket
    'loader-2' // @switchback-icon loader-2
  ] as const;

  type SizeChoice = 'inherit' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '32';
  type RotateChoice = 'none' | '90' | '180' | '270';
  type FlipChoice = 'none' | IconFlip;

  let name = $state<(typeof iconChoices)[number]>('sparkles');
  let sizeChoice = $state<SizeChoice>('xl');
  let rotateChoice = $state<RotateChoice>('none');
  let flipChoice = $state<FlipChoice>('none');
  let spin = $state(false);
  let rtlFlip = $state(false);
  let semanticLabel = $state(false);

  const resolvedSize = $derived<IconSize | undefined>(
    sizeChoice === 'inherit' ? undefined : sizeChoice === '32' ? 32 : sizeChoice
  );

  const resolvedRotate = $derived<IconRotate | undefined>(
    rotateChoice === 'none' ? undefined : (Number(rotateChoice) as IconRotate)
  );

  const resolvedFlip = $derived<IconFlip | undefined>(
    flipChoice === 'none' ? undefined : flipChoice
  );

  const resolvedLabel = $derived(semanticLabel ? `${name} icon` : undefined);

  const codePreview = $derived.by(() => {
    const attrs: string[] = [`name="${name}"`];
    if (sizeChoice === '32') attrs.push('size={32}');
    else if (sizeChoice !== 'inherit') attrs.push(`size="${sizeChoice}"`);
    if (resolvedRotate) attrs.push(`rotate={${resolvedRotate}}`);
    if (resolvedFlip) attrs.push(`flip="${resolvedFlip}"`);
    if (spin) attrs.push('spin');
    if (rtlFlip) attrs.push('rtlFlip');
    if (resolvedLabel) attrs.push(`label="${resolvedLabel}"`);
    if (attrs.length > 1) {
      return `<Icon\n  ${attrs.join('\n  ')}\n/>`;
    }
    return `<Icon ${attrs[0]} />`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <div class="playground-controls p-3">
    <div class="control-field">
      <label
        for="icon-name"
        class="text-sm fw-semibold"
      >
        name
      </label>
      <select
        id="icon-name"
        class="control-select"
        bind:value={name}
      >
        {#each iconChoices as choice (choice)}
          <option value={choice}>{choice}</option>
        {/each}
      </select>
    </div>

    <div class="control-field">
      <label
        for="icon-size"
        class="text-sm fw-semibold"
      >
        size
      </label>
      <select
        id="icon-size"
        class="control-select"
        bind:value={sizeChoice}
      >
        <option value="inherit">inherit (1em)</option>
        <option value="xs">"xs" (0.75rem)</option>
        <option value="sm">"sm" (0.875rem)</option>
        <option value="md">"md" (1rem)</option>
        <option value="lg">"lg" (1.25rem)</option>
        <option value="xl">"xl" (1.5rem)</option>
        <option value="32">{'{32}'} (32px)</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="icon-rotate"
        class="text-sm fw-semibold"
      >
        rotate
      </label>
      <select
        id="icon-rotate"
        class="control-select"
        bind:value={rotateChoice}
      >
        <option value="none">none</option>
        <option value="90">90</option>
        <option value="180">180</option>
        <option value="270">270</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="icon-flip"
        class="text-sm fw-semibold"
      >
        flip
      </label>
      <select
        id="icon-flip"
        class="control-select"
        bind:value={flipChoice}
      >
        <option value="none">none</option>
        <option value="horizontal">"horizontal"</option>
        <option value="vertical">"vertical"</option>
        <option value="both">"both"</option>
      </select>
    </div>

    <div class="control-toggles">
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={spin}
        />
        <span>spin</span>
      </label>
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={rtlFlip}
        />
        <span>rtlFlip</span>
      </label>
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={semanticLabel}
        />
        <span>label</span>
      </label>
    </div>
  </div>

  <div class="playground-preview p-4">
    <div class="preview-stage">
      <Icon
        {name}
        size={resolvedSize}
        rotate={resolvedRotate}
        flip={resolvedFlip}
        {spin}
        {rtlFlip}
        label={resolvedLabel}
      />
      <span class="text-sm fg-muted">
        {#if semanticLabel}
          <code>role="img" aria-label="{resolvedLabel}"</code>
        {:else}
          <code>aria-hidden="true"</code> (decorative)
        {/if}
      </span>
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

  .playground-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    gap: var(--s-spacer-4);
    background-color: var(--s-bg-muted);
    border-block-end: var(--s-border-width) var(--s-border-style) var(--s-border-color);
  }

  .control-field {
    display: flex;
    flex-direction: column;
    gap: var(--s-spacer-1);
  }

  .control-select {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color-strong);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  .control-toggles {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--s-spacer-3);
    padding-block: var(--s-spacer-1);
  }

  .control-check {
    display: inline-flex;
    align-items: center;
    gap: var(--s-spacer-1);
    cursor: pointer;
  }

  .preview-stage {
    display: flex;
    align-items: center;
    gap: var(--s-spacer-3);
    min-block-size: 48px;
  }
</style>
