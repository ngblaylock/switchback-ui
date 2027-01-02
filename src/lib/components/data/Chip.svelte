<script lang="ts">
  import type { ChipProps } from '../../types/chip.js';
  import Icon from '../media/Icon.svelte';

  let {
    as,
    children,
    class: className,
    color = 'surface',
    disabled = false,
    dismissLabel = 'Remove',
    href,
    onclick,
    ondismiss,
    ref = $bindable(null),
    selected = $bindable(undefined),
    size = 'md',
    variant = 'solid',
    ...rest
  }: ChipProps = $props();

  const isDismissible = $derived(ondismiss !== undefined);
  const isToggle = $derived(selected !== undefined);
  const isAnchor = $derived(href !== undefined && (!as || as === 'a'));
  const isInteractive = $derived(
    !isAnchor && (isToggle || onclick !== undefined || as === 'button')
  );
  const hasInnerAction = $derived(isDismissible && (isAnchor || isInteractive));

  const classes = $derived([
    'chip',
    color !== 'surface' ? `chip-${color}` : undefined,
    variant !== 'solid' ? `chip-${variant}` : undefined,
    size !== 'md' ? `chip-${size}` : undefined,
    {
      'chip-dismissible': isDismissible,
      'chip-has-action': hasInnerAction,
      'chip-selected': selected === true
    },
    className
  ]);

  function handleActionClick(event: MouseEvent): void {
    if (disabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    if (isToggle) {
      selected = !selected;
    }

    onclick?.(event);
  }

  function handleDismiss(event: MouseEvent): void {
    event.stopPropagation();
    if (disabled) return;
    ondismiss?.(event);
  }
</script>

{#if hasInnerAction}
  <svelte:element
    this={as && as !== 'button' && as !== 'a' ? as : 'span'}
    bind:this={ref}
    class={classes}
    aria-disabled={disabled ? 'true' : undefined}
    {...rest}
  >
    {#if isAnchor}
      <a
        class="chip-action"
        href={disabled ? undefined : href}
        role={disabled ? 'link' : undefined}
        aria-disabled={disabled ? 'true' : undefined}
        tabindex={disabled ? -1 : undefined}
        onclick={handleActionClick}
      >
        {@render children?.()}
      </a>
    {:else}
      <button
        type="button"
        class="chip-action"
        {disabled}
        aria-pressed={isToggle ? selected : undefined}
        onclick={handleActionClick}
      >
        {@render children?.()}
      </button>
    {/if}

    <button
      type="button"
      class="chip-close"
      aria-label={dismissLabel}
      {disabled}
      onclick={handleDismiss}
    >
      <Icon
        name="close"
        aria-hidden="true"
      />
    </button>
  </svelte:element>
{:else if isAnchor}
  <a
    bind:this={ref}
    class={classes}
    href={disabled ? undefined : href}
    role={disabled ? (rest.role ?? 'link') : rest.role}
    aria-disabled={disabled ? 'true' : rest['aria-disabled']}
    tabindex={disabled ? -1 : rest.tabindex}
    onclick={handleActionClick}
    {...rest}
  >
    {@render children?.()}
  </a>
{:else if isInteractive}
  <button
    type="button"
    bind:this={ref}
    class={classes}
    {disabled}
    aria-pressed={isToggle ? selected : undefined}
    onclick={handleActionClick}
    {...rest}
  >
    {@render children?.()}
  </button>
{:else}
  <svelte:element
    this={as ?? 'span'}
    bind:this={ref}
    class={classes}
    aria-disabled={disabled ? 'true' : rest['aria-disabled']}
    {...rest}
  >
    {@render children?.()}
    {#if isDismissible}
      <button
        type="button"
        class="chip-close"
        aria-label={dismissLabel}
        {disabled}
        onclick={handleDismiss}
      >
        <Icon
          name="close"
          aria-hidden="true"
        />
      </button>
    {/if}
  </svelte:element>
{/if}
