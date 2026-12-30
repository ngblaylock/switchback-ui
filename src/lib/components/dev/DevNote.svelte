<script lang="ts">
  import Icon from '../media/Icon.svelte';
  import type { DevNoteProps } from '../../types/dev.js';

  let {
    alwaysShow = false,
    children,
    class: className,
    icon = 'tools',
    ref = $bindable(null),
    title = 'Dev Note',
    ...rest
  }: DevNoteProps = $props();

  const isVisible = $derived(Boolean(import.meta.env?.DEV) || alwaysShow);
</script>

{#if isVisible}
  <div
    bind:this={ref}
    class={['dev-note', className]}
    {...rest}
  >
    <div class="dev-note-header">
      {#if icon !== false}
        <Icon name={icon} />
      {/if}
      <span>{title}</span>
    </div>
    <div class="dev-note-body">
      {@render children?.()}
    </div>
  </div>
{/if}
