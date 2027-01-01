<script lang="ts">
  import type { NavbarTogglerProps } from '../../../types/navbar.js';
  import Icon from '../../media/Icon.svelte';
  import { getNavbarContext } from './context.js';

  let {
    children,
    class: className,
    label = 'Toggle navigation',
    onclick,
    ref = $bindable(null),
    ...rest
  }: NavbarTogglerProps = $props();

  const ctx = getNavbarContext();

  $effect(() => {
    ctx?.registerToggler(ref);
    return () => ctx?.registerToggler(null);
  });

  function handleClick(
    event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }
  ): void {
    ctx?.toggle();
    onclick?.(event);
  }
</script>

<button
  bind:this={ref}
  type="button"
  class={['navbar-toggler', className]}
  aria-controls={ctx?.collapseId}
  aria-expanded={ctx?.open ?? false}
  aria-label={label}
  onclick={handleClick}
  {...rest}
>
  {#if children}
    {@render children({ open: ctx?.open ?? false })}
  {:else}
    <Icon
      name={ctx?.open ? 'close' : 'menu'}
      size="md"
    />
  {/if}
</button>
