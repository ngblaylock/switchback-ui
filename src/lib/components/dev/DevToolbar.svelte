<script
  module
  lang="ts"
>
  const activeOffsets: Array<{ id: symbol; offset: string }> = [];

  function syncDevToolbarOffset(): void {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const last = activeOffsets[activeOffsets.length - 1];
    if (last) {
      root.style.setProperty('--s-dev-toolbar-offset', last.offset);
    } else {
      root.style.removeProperty('--s-dev-toolbar-offset');
    }
  }
</script>

<script lang="ts">
  import type { DevToolbarProps } from '../../types/dev.js';
  import Icon from '../media/Icon.svelte';

  let {
    alwaysShow = false,
    children,
    class: className,
    collapsible = true,
    offset = 'var(--s-dev-toolbar-height)',
    onkeydown,
    ref = $bindable(null),
    sticky = true,
    title = 'Development',
    zIndex,
    ...rest
  }: DevToolbarProps = $props();

  const instanceId = Symbol('dev-toolbar');
  const isVisible = $derived(Boolean(import.meta.env?.DEV) || alwaysShow);
  let expanded = $state(false);

  $effect(() => {
    if (typeof document === 'undefined' || !isVisible || offset === false) {
      return;
    }

    const existingIndex = activeOffsets.findIndex((entry) => entry.id === instanceId);
    if (existingIndex !== -1) {
      activeOffsets[existingIndex].offset = offset;
    } else {
      activeOffsets.push({ id: instanceId, offset });
    }
    syncDevToolbarOffset();

    return () => {
      const idx = activeOffsets.findIndex((entry) => entry.id === instanceId);
      if (idx !== -1) {
        activeOffsets.splice(idx, 1);
      }
      syncDevToolbarOffset();
    };
  });

  function handleKeydown(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLDivElement }
  ): void {
    if (collapsible && expanded && event.key === 'Escape') {
      expanded = false;
    }
    onkeydown?.(event);
  }
</script>

{#snippet toolbarContent()}
  <div class="dev-toolbar">
    <div class="dev-toolbar-body">
      <div class="dev-toolbar-title">
        {#if typeof title === 'string'}
          {title}
        {:else}
          {@render title()}
        {/if}
      </div>

      <div class="dev-toolbar-actions">
        {#if children}
          {@render children()}
        {/if}

        {#if collapsible}
          <button
            type="button"
            class="dev-toolbar-toggle"
            aria-expanded={expanded}
            aria-label={expanded ? 'Collapse developer toolbar' : 'Expand developer toolbar'}
            onclick={() => (expanded = !expanded)}
          >
            <Icon
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size="xs"
            />
          </button>
        {/if}
      </div>
    </div>
  </div>
{/snippet}

{#if isVisible}
  {#if collapsible}
    <div
      bind:this={ref}
      class={[
        'dev-toolbar-collapse-container',
        sticky ? 'dev-toolbar-sticky' : undefined,
        className
      ]}
      data-expanded={expanded ? '' : undefined}
      style:z-index={zIndex}
      onkeydown={handleKeydown}
      {...rest}
    >
      <div class="dev-toolbar-collapse">
        {@render toolbarContent()}
      </div>
    </div>
  {:else}
    <div
      bind:this={ref}
      class={[sticky ? 'dev-toolbar-sticky' : undefined, className]}
      style:z-index={zIndex}
      {onkeydown}
      {...rest}
    >
      {@render toolbarContent()}
    </div>
  {/if}
{/if}
