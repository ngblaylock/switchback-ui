<script lang="ts">
  import type { NavbarBrandProps } from '../../../types/navbar.js';

  let {
    as,
    children,
    class: className,
    href,
    ref = $bindable(null),
    ...rest
  }: NavbarBrandProps = $props();

  const resolvedTag = $derived(as ?? (href !== undefined ? 'a' : 'span'));
</script>

<svelte:element
  this={resolvedTag}
  bind:this={ref}
  class={['navbar-brand', className]}
  href={resolvedTag === 'a' ? href : undefined}
  {...rest}
>
  {@render children?.()}
</svelte:element>
