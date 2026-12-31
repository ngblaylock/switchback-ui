<script lang="ts">
  import { Divider, Hstack, Vstack } from 'switchback-ui';
  import type { DividerAlign, DividerColor, DividerVariant } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  type LabelPreset = 'none' | 'or' | 'Section';

  let vertical = $state(false);
  let color = $state<DividerColor>('surface');
  let variant = $state<DividerVariant>('solid');
  let align = $state<DividerAlign>('center');
  let labelPreset = $state<LabelPreset>('or');
  let inset = $state(false);
  let decorative = $state(false);

  const hasLabel = $derived(labelPreset !== 'none');

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (vertical) attrs.push('vertical');
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (variant !== 'solid') attrs.push(`variant="${variant}"`);
    if (hasLabel && align !== 'center') attrs.push(`align="${align}"`);
    if (inset) attrs.push('inset');
    if (!hasLabel && decorative) attrs.push('decorative');

    if (!hasLabel) {
      return attrs.length > 1
        ? `<Divider\n  ${attrs.join('\n  ')}\n/>`
        : attrs.length === 1
          ? `<Divider ${attrs[0]} />`
          : '<Divider />';
    }

    const open =
      attrs.length > 1
        ? `<Divider\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<Divider ${attrs[0]}>`
          : '<Divider>';

    return `${open}\n  ${labelPreset}\n</Divider>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <Hstack
    gap={4}
    class="playground-controls p-3"
    role="group"
    aria-label="Divider playground controls"
  >
    <Vstack gap={1}>
      <label
        for="divider-color"
        class="text-sm fw-semibold"
      >
        color
      </label>
      <select
        id="divider-color"
        class="control-select"
        bind:value={color}
      >
        <option value="surface">surface (default)</option>
        <option value="inverse">inverse</option>
        <option value="brand">brand</option>
        <option value="accent">accent</option>
        <option value="success">success</option>
        <option value="info">info</option>
        <option value="warning">warning</option>
        <option value="danger">danger</option>
      </select>
    </Vstack>

    <Vstack gap={1}>
      <label
        for="divider-variant"
        class="text-sm fw-semibold"
      >
        variant
      </label>
      <select
        id="divider-variant"
        class="control-select"
        bind:value={variant}
      >
        <option value="solid">solid (default)</option>
        <option value="dashed">dashed</option>
        <option value="dotted">dotted</option>
      </select>
    </Vstack>

    <Vstack gap={1}>
      <label
        for="divider-label"
        class="text-sm fw-semibold"
      >
        children
      </label>
      <select
        id="divider-label"
        class="control-select"
        bind:value={labelPreset}
      >
        <option value="none">None (unlabeled)</option>
        <option value="or">"or"</option>
        <option value="Section">"Section"</option>
      </select>
    </Vstack>

    <Vstack gap={1}>
      <label
        for="divider-align"
        class="text-sm fw-semibold"
      >
        align
      </label>
      <select
        id="divider-align"
        class="control-select"
        disabled={!hasLabel}
        bind:value={align}
      >
        <option value="start">start</option>
        <option value="center">center (default)</option>
        <option value="end">end</option>
      </select>
    </Vstack>

    <label class="control-check text-sm fw-semibold">
      <input
        type="checkbox"
        bind:checked={vertical}
      />
      vertical
    </label>

    <label class="control-check text-sm fw-semibold">
      <input
        type="checkbox"
        bind:checked={inset}
      />
      inset
    </label>

    <label class="control-check text-sm fw-semibold">
      <input
        type="checkbox"
        disabled={hasLabel}
        bind:checked={decorative}
      />
      decorative
    </label>
  </Hstack>

  <div class="playground-preview p-4">
    <div class="preview-frame rounded-sm p-4">
      {#if vertical}
        <Hstack
          gap={4}
          class="vertical-preview"
        >
          <div class="preview-pane rounded-sm p-3 text-sm fg-muted">First panel</div>
          {#if hasLabel}
            <Divider
              vertical
              {color}
              {variant}
              {align}
              {inset}
            >
              {labelPreset}
            </Divider>
          {:else}
            <Divider
              vertical
              {color}
              {variant}
              {inset}
              {decorative}
            />
          {/if}
          <div class="preview-pane rounded-sm p-3 text-sm fg-muted">Second panel</div>
        </Hstack>
      {:else}
        <div class="preview-block rounded-sm p-3 text-sm fg-muted">First section</div>
        {#if hasLabel}
          <Divider
            {color}
            {variant}
            {align}
            {inset}
          >
            {labelPreset}
          </Divider>
        {:else}
          <Divider
            {color}
            {variant}
            {inset}
            {decorative}
          />
        {/if}
        <div class="preview-block rounded-sm p-3 text-sm fg-muted">Second section</div>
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
    border: var(--s-border-width) var(--s-border-style) var(--s-surface-500);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  .control-select:disabled {
    opacity: var(--s-disabled-opacity);
    cursor: not-allowed;
  }

  .control-check {
    display: inline-flex;
    align-items: center;
    gap: var(--s-spacer-2);
    padding-block: var(--s-spacer-1);
    cursor: pointer;
  }

  .control-check:has(input:disabled) {
    opacity: var(--s-disabled-opacity);
    cursor: not-allowed;
  }

  .preview-frame {
    border: var(--s-border-width) dashed var(--s-border-color-strong);
    background-color: var(--s-bg);
  }

  .preview-block,
  .preview-pane {
    background-color: var(--s-bg-subtle);
    text-align: center;
  }

  .preview-pane {
    flex: 1 1 0%;
    min-inline-size: 0;
  }

  .preview-frame :global(.vertical-preview) {
    min-block-size: 120px;
    align-items: stretch;
  }
</style>
