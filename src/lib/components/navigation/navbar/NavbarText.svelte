<script lang="ts">
  import type { NavbarTextProps } from '../../../types/navbar.js';

  let {
    as = 'span',
    children,
    class: className,
    ref = $bindable(null),
    ...rest
  }: NavbarTextProps = $props();
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={['navbar-text', className]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
