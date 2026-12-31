<script lang="ts">
  import type { CardFooterProps } from '../../../types/card.js';

  let {
    as = 'div',
    children,
    class: className,
    ref = $bindable(null),
    ...rest
  }: CardFooterProps = $props();
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={['card-footer', className]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
