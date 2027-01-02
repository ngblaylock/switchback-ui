<script lang="ts">
  import type { NavbarLinkProps } from '../../../types/navbar.js';
  import { getNavbarContext } from './context.js';

  let {
    active = false,
    children,
    class: className,
    closeOnClick = true,
    disabled = false,
    href,
    onclick,
    ref = $bindable(null),
    ...rest
  }: NavbarLinkProps = $props();

  const ctx = getNavbarContext();
  const isAnchor = $derived(href !== undefined);

  const classes = $derived([
    'navbar-link',
    {
      active
    },
    className
  ]);

  function handleClick(event: MouseEvent): void {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (closeOnClick) {
      ctx?.close();
    }
    (onclick as ((e: MouseEvent) => void) | undefined)?.(event);
  }
</script>

<li class="navbar-item">
  {#if isAnchor}
    <a
      bind:this={ref}
      class={classes}
      {...rest as Record<string, unknown>}
      href={disabled ? undefined : href}
      role={disabled ? 'link' : rest.role}
      aria-current={active ? 'page' : rest['aria-current']}
      aria-disabled={disabled ? 'true' : rest['aria-disabled']}
      tabindex={disabled ? -1 : rest.tabindex}
      onclick={handleClick}
    >
      {@render children?.()}
    </a>
  {:else}
    <button
      bind:this={ref}
      type="button"
      class={classes}
      disabled={disabled || undefined}
      aria-current={active ? 'page' : undefined}
      onclick={handleClick}
      {...rest as Record<string, unknown>}
    >
      {@render children?.()}
    </button>
  {/if}
</li>
