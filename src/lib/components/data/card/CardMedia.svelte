<script lang="ts">
  import type { CardMediaProps } from '../../../types/card.js';

  let {
    as = 'div',
    children,
    class: className,
    ref = $bindable(null),
    ...rest
  }: CardMediaProps = $props();
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={['card-media', className]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
