<script lang="ts">
  import type { DevToolbarProps } from '../../types/dev.js';

  let {
    alwaysShow = false,
    children,
    class: className,
    collapsible = true,
    offset = 'var(--s-dev-toolbar-height)',
    ref = $bindable(null),
    sticky = true,
    title = 'Development',
    zIndex,
    ...rest
  }: DevToolbarProps = $props();

  const isVisible = $derived(Boolean(import.meta.env?.DEV) || alwaysShow);

  $effect(() => {
    if (typeof document === 'undefined' || !isVisible || offset === false) {
      return;
    }

    const root = document.documentElement;
    const previous = root.style.getPropertyValue('--s-dev-toolbar-offset');
    root.style.setProperty('--s-dev-toolbar-offset', offset);

    return () => {
      if (previous) {
        root.style.setProperty('--s-dev-toolbar-offset', previous);
      } else {
        root.style.removeProperty('--s-dev-toolbar-offset');
      }
    };
  });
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

      {#if children}
        <div class="dev-toolbar-actions">
          {@render children()}
        </div>
      {/if}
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
      style:z-index={zIndex}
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
      {...rest}
    >
      {@render toolbarContent()}
    </div>
  {/if}
{/if}
