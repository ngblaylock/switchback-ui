<script lang="ts">
  import type { ContainerProps } from '../../types/layout.js';

  let {
    as = 'div',
    cap,
    children,
    class: className,
    fluid = false,
    ref = $bindable(null),
    ...rest
  }: ContainerProps = $props();

  const containerClass = $derived.by(() => {
    if (fluid === true) return 'container-fluid';
    if (typeof fluid === 'string' && fluid !== '' && fluid !== 'xs') {
      return `${fluid}:container`;
    }
    return 'container';
  });

  const capClass = $derived(cap && cap !== 'xs' ? `container-cap-${cap}` : undefined);
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={[containerClass, capClass, className]}
  {...rest}
>
  {@render children?.()}
</svelte:element>
