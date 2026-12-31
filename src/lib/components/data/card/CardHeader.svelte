<script lang="ts">
  import type { CardHeaderProps } from '../../../types/card.js';

  let {
    as = 'div',
    children,
    class: className,
    ref = $bindable(null),
    ...rest
  }: CardHeaderProps = $props();
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={['card-header', className]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
