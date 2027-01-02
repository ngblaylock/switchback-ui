<script lang="ts">
  import type { AlertContextualColor, AlertProps } from '../../types/alert.js';
  import type { IconData, IconName, IconSource } from '../../types/icon.js';
  import Icon from '../media/Icon.svelte';

  const CONTEXTUAL_COLORS = new Set<string>(['danger', 'info', 'success', 'warning']);

  let {
    as = 'div',
    children,
    class: className,
    color = 'surface',
    dismissLabel = 'Dismiss alert',
    icon,
    ondismiss,
    ref = $bindable(null),
    role,
    title,
    ...rest
  }: AlertProps = $props();

  const isContextual = $derived(CONTEXTUAL_COLORS.has(color));
  const isDismissible = $derived(ondismiss !== undefined);

  const resolvedIcon = $derived.by((): IconSource | null => {
    if (icon === false) return null;
    if (icon !== undefined) return icon;
    if (isContextual) return color as AlertContextualColor;
    return null;
  });

  const isSnippetIcon = $derived(typeof resolvedIcon === 'function');
  const iconValue = $derived(
    resolvedIcon && typeof resolvedIcon !== 'function'
      ? (resolvedIcon as IconName | IconData)
      : null
  );

  const resolvedRole = $derived.by(() => {
    if (role !== undefined) return role;
    if (color === 'danger' || color === 'warning') return 'alert';
    if (color === 'info' || color === 'success') return 'status';
    return undefined;
  });

  const classes = $derived([
    'alert',
    color !== 'surface' ? `alert-${color}` : undefined,
    {
      'alert-has-title': Boolean(title),
      'alert-dismissible': isDismissible
    },
    className
  ]);

  function handleDismiss(event: MouseEvent) {
    ondismiss?.(event);
  }
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={classes}
  role={resolvedRole}
  {...rest}
>
  {#if resolvedIcon}
    <span
      class="alert-icon"
      aria-hidden="true"
    >
      {#if isSnippetIcon && typeof resolvedIcon === 'function'}
        {@render resolvedIcon()}
      {:else if iconValue}
        <Icon name={iconValue} />
      {/if}
    </span>
  {/if}

  <div class="alert-content">
    {#if title}
      <div class="alert-title">
        {#if typeof title === 'function'}
          {@render title()}
        {:else}
          {title}
        {/if}
      </div>
    {/if}

    {#if children}
      <div class="alert-body">
        {@render children()}
      </div>
    {/if}
  </div>

  {#if isDismissible}
    <button
      type="button"
      class="alert-close"
      aria-label={dismissLabel}
      onclick={handleDismiss}
    >
      <Icon
        name="close"
        size="sm"
      />
    </button>
  {/if}
</svelte:element>
