<script lang="ts">
  import type { AvatarGroupProps } from '../../types/avatar.js';

  let {
    as = 'div',
    children,
    class: className,
    ref = $bindable(null),
    role = 'group',
    size,
    ...rest
  }: AvatarGroupProps = $props();

  const classes = $derived([
    'avatar-group',
    size && size !== 'md' ? `avatar-group-${size}` : undefined,
    className
  ]);
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={classes}
  {role}
  {...rest}
>
  {@render children?.()}
</svelte:element>
