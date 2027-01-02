<script lang="ts">
  import type { BreadcrumbItemProps } from '../../../types/breadcrumb.js';
  import { getBreadcrumbContext } from './context.js';

  let {
    children,
    class: className,
    current = false,
    disabled = false,
    href,
    onclick,
    ref = $bindable(null),
    ...rest
  }: BreadcrumbItemProps = $props();

  const ctx = getBreadcrumbContext();
  const separator = $derived(ctx?.separator ?? '/');
  const isAnchor = $derived(href !== undefined);

  const classes = $derived([
    'breadcrumb-item',
    {
      'breadcrumb-item-current': current,
      'breadcrumb-item-disabled': disabled
    },
    className
  ]);

  function handleClick(event: MouseEvent): void {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    (onclick as ((e: MouseEvent) => void) | undefined)?.(event);
  }
</script>

<li
  bind:this={ref}
  class={classes}
>
  <span
    class="breadcrumb-separator"
    aria-hidden="true"
  >
    {#if typeof separator === 'string'}
      {separator}
    {:else}
      {@render separator()}
    {/if}
  </span>

  {#if isAnchor}
    <a
      class="breadcrumb-link"
      {...rest as Record<string, unknown>}
      href={disabled ? undefined : href}
      role={disabled ? 'link' : rest.role}
      aria-current={current ? 'page' : rest['aria-current']}
      aria-disabled={disabled ? 'true' : rest['aria-disabled']}
      tabindex={disabled ? -1 : rest.tabindex}
      onclick={handleClick}
    >
      {@render children?.()}
    </a>
  {:else}
    <span
      class={[current ? 'breadcrumb-current' : 'breadcrumb-text']}
      aria-current={current ? 'page' : undefined}
      data-disabled={disabled ? '' : undefined}
      {...rest as Record<string, unknown>}
    >
      {@render children?.()}
    </span>
  {/if}
</li>
