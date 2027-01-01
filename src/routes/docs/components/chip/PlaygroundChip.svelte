<script lang="ts">
  import { Button, Card, Chip, Hstack, Vstack } from 'switchback-ui';
  import type { ChipColor, ChipSize, ChipVariant } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  let color = $state<ChipColor>('brand');
  let variant = $state<ChipVariant>('subtle');
  let size = $state<ChipSize>('md');
  let dismissible = $state(true);
  let selectable = $state(false);
  let selected = $state(false);
  let disabled = $state(false);
  let dismissed = $state(false);
  let label = $state('TypeScript');

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (variant !== 'solid') attrs.push(`variant="${variant}"`);
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (selectable) attrs.push('bind:selected');
    if (dismissible) {
      attrs.push('dismissible');
      attrs.push(`dismissLabel="Remove ${label}"`);
      attrs.push('ondismiss={handleDismiss}');
    }
    if (disabled) attrs.push('disabled');

    const open =
      attrs.length > 1
        ? `<Chip\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<Chip ${attrs[0]}>`
          : '<Chip>';

    return `${open}${label}</Chip>`;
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
      role="group"
      aria-label="Chip playground controls"
    >
      <Vstack gap={1}>
        <label
          for="chip-variant"
          class="text-sm fw-semibold"
        >
          variant
        </label>
        <select
          id="chip-variant"
          class="control-select"
          bind:value={variant}
        >
          <option value="solid">solid (default)</option>
          <option value="subtle">subtle</option>
          <option value="outline">outline</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="chip-color"
          class="text-sm fw-semibold"
        >
          color
        </label>
        <select
          id="chip-color"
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
          for="chip-size"
          class="text-sm fw-semibold"
        >
          size
        </label>
        <select
          id="chip-size"
          class="control-select"
          bind:value={size}
        >
          <option value="sm">sm</option>
          <option value="md">md (default)</option>
          <option value="lg">lg</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="chip-label"
          class="text-sm fw-semibold"
        >
          text
        </label>
        <input
          id="chip-label"
          class="control-input"
          type="text"
          bind:value={label}
        />
      </Vstack>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={selectable}
        />
        selectable
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={dismissible}
        />
        dismissible
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={disabled}
        />
        disabled
      </label>
    </Hstack>
  </Card.Header>

  <Card.Body>
    <div class="preview-stage">
      {#if dismissed}
        <Button
          size="sm"
          variant="outline"
          onclick={() => (dismissed = false)}
        >
          Restore chip
        </Button>
      {:else if selectable}
        <Chip
          {color}
          {variant}
          {size}
          {dismissible}
          {disabled}
          dismissLabel={`Remove ${label}`}
          bind:selected
          ondismiss={() => (dismissed = true)}
        >
          {label}
        </Chip>
      {:else}
        <Chip
          {color}
          {variant}
          {size}
          {dismissible}
          {disabled}
          dismissLabel={`Remove ${label}`}
          ondismiss={() => (dismissed = true)}
        >
          {label}
        </Chip>
      {/if}
    </div>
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

  .control-select,
  .control-input {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border: var(--s-border-width) var(--s-border-style) var(--s-surface-500);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  .control-input {
    inline-size: 9rem;
  }

  .control-check {
    display: inline-flex;
    align-items: center;
    gap: var(--s-spacer-2);
    padding-block: var(--s-spacer-1);
    cursor: pointer;
  }

  .preview-stage {
    display: flex;
    align-items: center;
    justify-content: center;
    min-block-size: 4rem;
  }
</style>
