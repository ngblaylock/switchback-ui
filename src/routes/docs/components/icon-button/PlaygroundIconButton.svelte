<script lang="ts">
  import { IconButton } from 'switchback-ui';
  import type { ButtonSize, ButtonVariant, DefaultButtonColor } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  const iconChoices = [
    { icon: 'plus', label: 'Add item' },
    { icon: 'close', label: 'Close dialog' },
    { icon: 'search', label: 'Search' },
    { icon: 'copy', label: 'Copy to clipboard' },
    { icon: 'settings', label: 'Open settings' }, // @switchback-icon settings
    { icon: 'heart', label: 'Favorite' }, // @switchback-icon heart
    { icon: 'bell', label: 'Notifications' }, // @switchback-icon bell
    { icon: 'trash', label: 'Delete item' } // @switchback-icon trash
  ] as const;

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

  let iconIndex = $state(0);
  let color = $state<DefaultButtonColor>('brand');
  let variant = $state<ButtonVariant>('solid');
  let size = $state<ButtonSize>('md');
  let disabled = $state(false);
  let loading = $state(false);
  let pill = $state(false);

  const selectedIcon = $derived(iconChoices[iconIndex] ?? iconChoices[0]);

  const codePreview = $derived.by(() => {
    const attrs: string[] = [`icon="${selectedIcon.icon}"`, `label="${selectedIcon.label}"`];
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (variant !== 'solid') attrs.push(`variant="${variant}"`);
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (disabled) attrs.push('disabled');
    if (loading) attrs.push('loading');
    if (pill) attrs.push('class="rounded-pill"');
    return `<IconButton\n  ${attrs.join('\n  ')}\n/>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <div class="playground-controls p-3">
    <div class="control-field">
      <label
        for="icon-btn-icon"
        class="text-sm fw-semibold"
      >
        icon
      </label>
      <select
        id="icon-btn-icon"
        class="control-select"
        bind:value={iconIndex}
      >
        {#each iconChoices as choice, i (choice.icon)}
          <option value={i}>"{choice.icon}"</option>
        {/each}
      </select>
    </div>

    <div class="control-field">
      <label
        for="icon-btn-color"
        class="text-sm fw-semibold"
      >
        color
      </label>
      <select
        id="icon-btn-color"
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
        for="icon-btn-variant"
        class="text-sm fw-semibold"
      >
        variant
      </label>
      <select
        id="icon-btn-variant"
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
        for="icon-btn-size"
        class="text-sm fw-semibold"
      >
        size
      </label>
      <select
        id="icon-btn-size"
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
      <IconButton
        icon={selectedIcon.icon}
        label={selectedIcon.label}
        {color}
        {variant}
        {size}
        {disabled}
        {loading}
        class={pill ? 'rounded-pill' : undefined}
      />
      <span class="text-sm fg-muted">
        <code>aria-label="{selectedIcon.label}"</code>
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
