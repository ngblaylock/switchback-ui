<script lang="ts">
  import type { NavbarCollapseProps } from '../../../types/navbar.js';
  import { getNavbarContext } from './context.js';

  let {
    children,
    class: className,
    id,
    ref = $bindable(null),
    ...rest
  }: NavbarCollapseProps = $props();

  const ctx = getNavbarContext();

  $effect(() => {
    ctx?.registerCollapseId(id);
    return () => ctx?.registerCollapseId(undefined);
  });
</script>

<div
  bind:this={ref}
  id={id ?? ctx?.collapseId}
  class={['navbar-collapse', { show: ctx?.open ?? false }, className]}
  {...rest}
>
  <div class="navbar-collapse-inner">
    {@render children?.()}
  </div>
</div>
