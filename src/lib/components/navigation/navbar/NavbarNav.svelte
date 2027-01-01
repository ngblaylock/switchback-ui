<script lang="ts">
  import type { NavbarNavProps } from '../../../types/navbar.js';

  let {
    as = 'ul',
    children,
    class: className,
    ref = $bindable(null),
    ...rest
  }: NavbarNavProps = $props();
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={['navbar-nav', className]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
