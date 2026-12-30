<script lang="ts">
  import type { VstackProps } from '../../types/layout.js';
  import { prefixBreakpoint, resolveResponsive } from './utils.js';

  let {
    as = 'div',
    children,
    class: className,
    gap,
    gapX,
    gapY,
    nowrap = false,
    ref = $bindable(null),
    ...rest
  }: VstackProps = $props();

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
  class={[
    'vstack',
    { 'stack-nowrap': nowrap },
    ...gapClasses,
    ...gapXClasses,
    ...gapYClasses,
    className
  ]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
