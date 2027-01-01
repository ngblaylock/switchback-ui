<script lang="ts">
  import { Avatar, Card, Hstack, Vstack } from 'switchback-ui';
  import type { AvatarColor, AvatarShape, AvatarSize, AvatarVariant } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  let color = $state<AvatarColor>('brand');
  let variant = $state<AvatarVariant>('solid');
  let size = $state<AvatarSize>('md');
  let shape = $state<AvatarShape>('circle');
  let label = $state('AR');

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (label) attrs.push(`label="${label}"`);
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (variant !== 'solid') attrs.push(`variant="${variant}"`);
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (shape !== 'circle') attrs.push(`shape="${shape}"`);

    return attrs.length > 1
      ? `<Avatar\n  ${attrs.join('\n  ')}\n/>`
      : attrs.length === 1
        ? `<Avatar ${attrs[0]} />`
        : '<Avatar />';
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
      aria-label="Avatar playground controls"
    >
      <Vstack gap={1}>
        <label
          for="avatar-variant"
          class="text-sm fw-semibold"
        >
          variant
        </label>
        <select
          id="avatar-variant"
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
          for="avatar-color"
          class="text-sm fw-semibold"
        >
          color
        </label>
        <select
          id="avatar-color"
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
          for="avatar-size"
          class="text-sm fw-semibold"
        >
          size
        </label>
        <select
          id="avatar-size"
          class="control-select"
          bind:value={size}
        >
          <option value="xs">xs</option>
          <option value="sm">sm</option>
          <option value="md">md (default)</option>
          <option value="lg">lg</option>
          <option value="xl">xl</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="avatar-shape"
          class="text-sm fw-semibold"
        >
          shape
        </label>
        <select
          id="avatar-shape"
          class="control-select"
          bind:value={shape}
        >
          <option value="circle">circle (default)</option>
          <option value="square">square</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="avatar-label"
          class="text-sm fw-semibold"
        >
          label
        </label>
        <input
          id="avatar-label"
          class="control-input"
          type="text"
          maxlength="3"
          bind:value={label}
        />
      </Vstack>
    </Hstack>
  </Card.Header>

  <Card.Body>
    <div class="preview-stage">
      <Avatar
        {color}
        {label}
        {shape}
        {size}
        {variant}
      />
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
    inline-size: 5rem;
  }

  .preview-stage {
    display: flex;
    align-items: center;
    justify-content: center;
    min-block-size: 5.5rem;
  }
</style>
