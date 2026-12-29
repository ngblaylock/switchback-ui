<script lang="ts">
  import type { RowProps } from '../../types/layout.js';
  import { prefixBreakpoint, resolveResponsive } from './utils.js';

  let {
    cols,
    gap,
    gapX,
    gapY,
    as = 'div',
    ref = $bindable(null),
    class: className,
    children,
    ...rest
  }: RowProps = $props();

  const colsClasses = $derived(
    resolveResponsive(cols, (val, bp) => prefixBreakpoint(bp, `row-cols-${val}`))
  );

  const gapClasses = $derived(
    resolveResponsive(gap, (val, bp) => prefixBreakpoint(bp, `gap-${val}`))
  );

  const gapXClasses = $derived(
    resolveResponsive(gapX, (val, bp) => prefixBreakpoint(bp, `gap-x-${val}`))
  );

  const gapYClasses = $derived(
    resolveResponsive(gapY, (val, bp) => prefixBreakpoint(bp, `gap-y-${val}`))
  );
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={['row', ...colsClasses, ...gapClasses, ...gapXClasses, ...gapYClasses, className]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
