<script lang="ts">
  import type { ColProps } from '../../types/layout.js';
  import { prefixBreakpoint, resolveResponsive } from './utils.js';

  let {
    as = 'div',
    children,
    class: className,
    offset,
    order,
    ref = $bindable(null),
    span,
    ...rest
  }: ColProps = $props();

  const spanClasses = $derived(
    resolveResponsive(span, (val, bp) =>
      val === 'fill' ? prefixBreakpoint(bp, 'col') : prefixBreakpoint(bp, `col-${val}`)
    )
  );

  const offsetClasses = $derived(
    resolveResponsive(offset, (val, bp) => {
      if (bp === 'xs' && val === 0) return null;
      return prefixBreakpoint(bp, `offset-${val}`);
    })
  );

  const orderClasses = $derived(
    resolveResponsive(order, (val, bp) => prefixBreakpoint(bp, `order-${val}`))
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={[
    spanClasses.length === 0 ? 'col' : undefined,
    ...spanClasses,
    ...offsetClasses,
    ...orderClasses,
    className
  ]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
