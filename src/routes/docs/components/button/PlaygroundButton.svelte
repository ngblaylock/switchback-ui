<script lang="ts">
  import { Button, Icon } from 'switchback-ui';
  import type { ButtonSize, ButtonVariant, DefaultButtonColor } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  const colors: DefaultButtonColor[] = [
    'surface',
    'inverse',
    'brand',
    'accent',
    'success',
    'info',
    'warning',
    'danger'
  ];

  const variants: ButtonVariant[] = ['solid', 'outline', 'ghost'];
  const sizes: ButtonSize[] = ['sm', 'md', 'lg'];

  type IconLayout = 'none' | 'start' | 'end' | 'both';

  let color = $state<DefaultButtonColor>('brand');
  let variant = $state<ButtonVariant>('solid');
  let size = $state<ButtonSize>('md');
  let iconLayout = $state<IconLayout>('none');
  let disabled = $state(false);
  let loading = $state(false);
  let pill = $state(false);

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (variant !== 'solid') attrs.push(`variant="${variant}"`);
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (disabled) attrs.push('disabled');
    if (loading) attrs.push('loading');
    if (pill) attrs.push('class="rounded-pill"');

    const multiline = attrs.length > 1;
    const open = multiline
      ? `<Button\n  ${attrs.join('\n  ')}\n>`
      : attrs.length === 1
        ? `<Button ${attrs[0]}>`
        : '<Button>';

    if (iconLayout === 'start') {
      return `${open}\n  <Icon name="plus" />\n  Save changes\n</Button>`;
    }
    if (iconLayout === 'end') {
      return `${open}\n  Continue\n  <Icon\n    name="arrow-right"\n    rtlFlip\n  />\n</Button>`;
    }
    if (iconLayout === 'both') {
      return `${open}\n  <Icon name="sparkles" />\n  Launch\n  <Icon\n    name="arrow-right"\n    rtlFlip\n  />\n</Button>`;
    }
    return multiline ? `${open}\n  Save changes\n</Button>` : `${open}Save changes</Button>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <div class="playground-controls p-3">
    <div class="control-field">
      <label
        for="btn-color"
        class="text-sm fw-semibold"
      >
        color
      </label>
      <select
        id="btn-color"
        class="control-select"
        bind:value={color}
      >
        {#each colors as item (item)}
          <option value={item}>{item === 'surface' ? '"surface" (default)' : `"${item}"`}</option>
        {/each}
      </select>
    </div>

    <div class="control-field">
      <label
        for="btn-variant"
        class="text-sm fw-semibold"
      >
        variant
      </label>
      <select
        id="btn-variant"
        class="control-select"
        bind:value={variant}
      >
        {#each variants as item (item)}
          <option value={item}>{item === 'solid' ? '"solid" (default)' : `"${item}"`}</option>
        {/each}
      </select>
    </div>

    <div class="control-field">
      <label
        for="btn-size"
        class="text-sm fw-semibold"
      >
        size
      </label>
      <select
        id="btn-size"
        class="control-select"
        bind:value={size}
      >
        {#each sizes as item (item)}
          <option value={item}>
            {item === 'sm' ? '"sm" (28px)' : item === 'md' ? '"md" (36px, default)' : '"lg" (44px)'}
          </option>
        {/each}
      </select>
    </div>

    <div class="control-field">
      <label
        for="btn-icons"
        class="text-sm fw-semibold"
      >
        icons (children)
      </label>
      <select
        id="btn-icons"
        class="control-select"
        bind:value={iconLayout}
      >
        <option value="none">none</option>
        <option value="start">leading icon</option>
        <option value="end">trailing icon</option>
        <option value="both">leading + trailing</option>
      </select>
    </div>

    <div class="control-toggles">
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={disabled}
        />
        <span>disabled</span>
      </label>
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={loading}
        />
        <span>loading</span>
      </label>
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={pill}
        />
        <span>.rounded-pill</span>
      </label>
    </div>
  </div>

  <div class="playground-preview p-4">
    <div class="preview-stage">
      <Button
        {color}
        {variant}
        {size}
        {disabled}
        {loading}
        class={pill ? 'rounded-pill' : undefined}
      >
        {#if iconLayout === 'start'}
          <Icon name="plus" />
          Save changes
        {:else if iconLayout === 'end'}
          Continue
          <Icon
            name="arrow-right"
            rtlFlip
          />
        {:else if iconLayout === 'both'}
          <Icon name="sparkles" />
          Launch
          <Icon
            name="arrow-right"
            rtlFlip
          />
        {:else}
          Save changes
        {/if}
      </Button>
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
    min-block-size: 48px;
  }
</style>
