<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import Icon from '../media/Icon.svelte';
  import type { IconButtonProps } from '../../types/button.js';
  import { buildButtonClasses } from './utils.js';

  let {
    as,
    class: className,
    color = 'surface',
    disabled = false,
    href,
    icon,
    label,
    loading = false,
    ref = $bindable(null),
    size = 'md',
    variant = 'solid',
    ...rest
  }: IconButtonProps = $props();

  const isInactive = $derived(disabled || loading);
  const loadingAttr = $derived(loading ? '' : undefined);
  const classes = $derived(buildButtonClasses({ className, color, iconOnly: true, size, variant }));

  const ariaBusy = $derived(loading ? 'true' : (rest as HTMLAttributes<HTMLElement>)['aria-busy']);

  const isAnchor = $derived(href !== undefined && (!as || as === 'a'));
  const isNativeButton = $derived(!isAnchor && (!as || as === 'button'));

  const buttonRest = $derived(rest as HTMLButtonAttributes);
  const anchorRest = $derived(rest as HTMLAnchorAttributes);
  const elementRest = $derived(rest as HTMLAttributes<HTMLElement>);

  function handleInactiveClick(event: MouseEvent): void {
    if (isInactive) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    const userOnClick = (rest as HTMLAttributes<HTMLElement>).onclick;
    if (typeof userOnClick === 'function') {
      userOnClick(event as never);
    }
  }
</script>

{#if isAnchor}
  <a
    {...anchorRest}
    bind:this={ref}
    href={isInactive ? undefined : href}
    role={isInactive ? (anchorRest.role ?? 'link') : anchorRest.role}
    aria-label={label}
    aria-disabled={isInactive ? 'true' : anchorRest['aria-disabled']}
    aria-busy={ariaBusy}
    tabindex={isInactive ? -1 : anchorRest.tabindex}
    data-loading={loadingAttr}
    class={classes}
    onclick={handleInactiveClick}
  >
    <Icon name={icon} />
  </a>
{:else if isNativeButton}
  <button
    {...buttonRest}
    bind:this={ref}
    type={buttonRest.type ?? 'button'}
    disabled={isInactive}
    aria-label={label}
    aria-busy={ariaBusy}
    data-loading={loadingAttr}
    class={classes}
  >
    <Icon name={icon} />
  </button>
{:else}
  <svelte:element
    this={as ?? 'button'}
    {...elementRest}
    bind:this={ref}
    aria-label={label}
    aria-disabled={isInactive ? 'true' : elementRest['aria-disabled']}
    aria-busy={ariaBusy}
    data-loading={loadingAttr}
    class={classes}
    onclick={handleInactiveClick}
  >
    <Icon name={icon} />
  </svelte:element>
{/if}
