<script lang="ts">
  import { DevMqHelper } from 'switchback-ui/dev';
  import type { DevMqHelperPosition } from 'switchback-ui/dev';
  import CodeBlock from '../../CodeBlock.svelte';

  const positions: DevMqHelperPosition[] = [
    'inline',
    'bottom-end',
    'bottom',
    'bottom-start',
    'top-end',
    'top',
    'top-start',
    'end',
    'start'
  ];

  let position = $state<DevMqHelperPosition>('inline');
  let floatOnViewport = $state(false);
  let alwaysShow = $state(true);

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (position !== 'inline') attrs.push(`position="${position}"`);
    if (alwaysShow) attrs.push('alwaysShow');

    if (attrs.length > 1) {
      return `<DevMqHelper\n  ${attrs.join('\n  ')}\n/>`;
    }
    if (attrs.length === 1) {
      return `<DevMqHelper ${attrs[0]} />`;
    }
    return '<DevMqHelper />';
  });
</script>

<div class="playground-card rounded-md mb-5">
  <div class="playground-controls p-3">
    <div class="control-field">
      <label
        for="mq-position"
        class="text-sm fw-semibold"
      >
        position
      </label>
      <select
        id="mq-position"
        class="control-select"
        bind:value={position}
      >
        {#each positions as item (item)}
          <option value={item}>
            {item === 'inline' ? '"inline" (default)' : `"${item}"`}
          </option>
        {/each}
      </select>
    </div>

    <div class="control-toggles">
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={alwaysShow}
        />
        <span>alwaysShow</span>
      </label>

      {#if position !== 'inline'}
        <label class="control-check text-sm">
          <input
            type="checkbox"
            bind:checked={floatOnViewport}
          />
          <span>Float on full viewport</span>
        </label>
      {/if}
    </div>
  </div>

  <div class="playground-preview p-4">
    <div class={['preview-stage rounded-sm', { 'preview-stage-bounded': position !== 'inline' }]}>
      {#if position === 'inline'}
        <span class="text-sm fg-muted">Inline pill:</span>
        <DevMqHelper
          position="inline"
          {alwaysShow}
        />
      {:else if !floatOnViewport}
        <span class="text-sm fg-muted">
          Positioned at <code>{position}</code> (resize window to watch breakpoint change)
        </span>
        <DevMqHelper
          {position}
          {alwaysShow}
        />
      {:else}
        <span class="text-sm fg-muted">
          Floating at viewport <code>{position}</code> — look at that edge/corner of your browser window.
        </span>
      {/if}
    </div>
  </div>

  <CodeBlock
    code={codePreview}
    lang="svelte"
    flush
  />
</div>

{#if floatOnViewport && position !== 'inline'}
  <DevMqHelper
    {position}
    {alwaysShow}
  />
{/if}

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
  }

  .preview-stage-bounded {
    justify-content: center;
    min-block-size: 160px;
    padding: var(--s-spacer-6);
    border: var(--s-border-width) dashed var(--s-border-color-strong);
    background-color: var(--s-bg);
    /* Establishes a containing block so the real `position: fixed` classes preview inside this frame */
    transform: translateZ(0);
  }
</style>
