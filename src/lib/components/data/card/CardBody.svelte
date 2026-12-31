<script lang="ts">
  import type { CardBodyProps } from '../../../types/card.js';

  let {
    as = 'div',
    children,
    class: className,
    ref = $bindable(null),
    ...rest
  }: CardBodyProps = $props();
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={['card-body', className]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
