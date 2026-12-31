<script lang="ts">
  import type { DividerProps } from '../../types/layout.js';

  let {
    align = 'center',
    as,
    children,
    class: className,
    decorative = false,
    inset = false,
    ref = $bindable(null),
    variant = 'solid',
    vertical = false,
    ...rest
  }: DividerProps = $props();

  const isLabeled = $derived(Boolean(children));

  const resolvedTag = $derived(isLabeled ? (as && as !== 'hr' ? as : 'div') : (as ?? 'hr'));

  const classes = $derived([
    'divider',
    {
      'divider-vertical': vertical,
      'divider-labeled': isLabeled,
      'divider-inset': inset,
      'divider-dashed': variant === 'dashed',
      'divider-dotted': variant === 'dotted',
      'divider-align-start': isLabeled && align === 'start',
      'divider-align-end': isLabeled && align === 'end'
    },
    className
  ]);
</script>

{#if isLabeled}
  <svelte:element
    this={resolvedTag}
    bind:this={ref}
    class={classes}
    role={decorative ? undefined : 'separator'}
    aria-orientation={!decorative && vertical ? 'vertical' : undefined}
    aria-hidden={decorative ? 'true' : undefined}
    {...rest}
  >
    <span class="divider-label">
      {@render children?.()}
    </span>
  </svelte:element>
{:else}
  <svelte:element
    this={resolvedTag}
    bind:this={ref}
    class={classes}
    role={decorative || resolvedTag === 'hr' ? undefined : 'separator'}
    aria-orientation={!decorative && vertical ? 'vertical' : undefined}
    aria-hidden={decorative ? 'true' : undefined}
    {...rest}
  />
{/if}
