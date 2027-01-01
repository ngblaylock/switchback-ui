<script lang="ts">
  import type { BadgeProps } from '../../types/badge.js';

  let {
    as = 'span',
    children,
    class: className,
    color = 'surface',
    dot = false,
    ref = $bindable(null),
    size = 'md',
    variant = 'solid',
    ...rest
  }: BadgeProps = $props();

  const classes = $derived([
    'badge',
    color !== 'surface' ? `badge-${color}` : undefined,
    variant !== 'solid' ? `badge-${variant}` : undefined,
    size !== 'md' ? `badge-${size}` : undefined,
    {
      'badge-dot': dot
    },
    className
  ]);
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={classes}
  {...rest}
>
  {@render children?.()}
</svelte:element>
