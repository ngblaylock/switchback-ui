<script lang="ts">
  import { Badge, Card, Hstack, Vstack } from 'switchback-ui';
  import type { BadgeColor, BadgeSize, BadgeVariant } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  let color = $state<BadgeColor>('brand');
  let variant = $state<BadgeVariant>('solid');
  let size = $state<BadgeSize>('md');
  let dot = $state(false);
  let pill = $state(false);
  let label = $state('Beta');

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (variant !== 'solid') attrs.push(`variant="${variant}"`);
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (dot) {
      attrs.push('dot');
      attrs.push(`aria-label="${label}"`);
    }
    if (pill && !dot) attrs.push('class="rounded-pill"');

    if (dot) {
      return attrs.length > 1
        ? `<Badge\n  ${attrs.join('\n  ')}\n/>`
        : attrs.length === 1
          ? `<Badge ${attrs[0]} />`
          : '<Badge dot />';
    }

    const open =
      attrs.length > 1
        ? `<Badge\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<Badge ${attrs[0]}>`
          : '<Badge>';

    return `${open}${label}</Badge>`;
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
      aria-label="Badge playground controls"
    >
      <Vstack gap={1}>
        <label
          for="badge-variant"
          class="text-sm fw-semibold"
        >
          variant
        </label>
        <select
          id="badge-variant"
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
          for="badge-color"
          class="text-sm fw-semibold"
        >
          color
        </label>
        <select
          id="badge-color"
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
          for="badge-size"
          class="text-sm fw-semibold"
        >
          size
        </label>
        <select
          id="badge-size"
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
          for="badge-label"
          class="text-sm fw-semibold"
        >
          text
        </label>
        <input
          id="badge-label"
          class="control-input"
          type="text"
          bind:value={label}
        />
      </Vstack>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={dot}
        />
        dot
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={pill}
          disabled={dot}
        />
        rounded-pill
      </label>
    </Hstack>
  </Card.Header>

  <Card.Body>
    <div class="preview-stage">
      {#if dot}
        <Badge
          {color}
          {variant}
          {size}
          dot
          aria-label={label}
        />
      {:else}
        <Badge
          {color}
          {variant}
          {size}
          class={pill ? 'rounded-pill' : undefined}
        >
          {label}
        </Badge>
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
    inline-size: 8rem;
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
