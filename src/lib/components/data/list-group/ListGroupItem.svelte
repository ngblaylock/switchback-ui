<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import type { ListGroupItemProps } from '../../../types/list-group.js';
  import { getListGroupContext } from './context.js';

  let {
    active = false,
    as,
    children,
    class: className,
    color = 'surface',
    description,
    disabled = false,
    href,
    leading,
    ref = $bindable(null),
    trailing,
    variant = 'subtle',
    ...rest
  }: ListGroupItemProps = $props();

  const context = getListGroupContext();
  const isListContainer = $derived(context?.isListContainer ?? false);

  const hasOnClick = $derived(typeof (rest as HTMLAttributes<HTMLElement>).onclick === 'function');
  const isAnchor = $derived(href !== undefined && (!as || as === 'a'));
  const isButton = $derived(!isAnchor && (as === 'button' || (!as && hasOnClick)));
  const isInteractive = $derived(isAnchor || isButton || hasOnClick);

  const resolvedTag = $derived(
    isAnchor ? 'a' : isButton ? 'button' : (as ?? (isListContainer ? 'li' : 'div'))
  );

  const needsListWrapper = $derived(isListContainer && (isAnchor || isButton));

  const classes = $derived([
    'list-group-item',
    color !== 'surface' ? `list-group-item-${color}` : undefined,
    {
      'list-group-item-action': isInteractive,
      'list-group-item-solid': variant === 'solid'
    },
    className
  ]);

  const anchorRest = $derived(rest as HTMLAnchorAttributes);
  const buttonRest = $derived(rest as HTMLButtonAttributes);
  const elementRest = $derived(rest as HTMLAttributes<HTMLElement>);

  const resolvedAriaCurrent = $derived(
    elementRest['aria-current'] ?? (active ? (isAnchor ? 'page' : 'true') : undefined)
  );

  function handleDisabledAnchorClick(event: MouseEvent) {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    anchorRest.onclick?.(event as Parameters<NonNullable<HTMLAnchorAttributes['onclick']>>[0]);
  }
</script>

{#snippet itemContent()}
  {#if leading}
    <span class="list-group-item-leading">
      {@render leading()}
    </span>
  {/if}

  {#if description !== undefined}
    <div class="list-group-item-content">
      <div class="list-group-item-label">
        {@render children?.()}
      </div>
      <div class="list-group-item-description">
        {#if typeof description === 'string'}
          {description}
        {:else}
          {@render description()}
        {/if}
      </div>
    </div>
  {:else}
    {@render children?.()}
  {/if}

  {#if trailing}
    <span class="list-group-item-trailing">
      {@render trailing()}
    </span>
  {/if}
{/snippet}

{#snippet itemElement()}
  {#if isAnchor}
    <a
      bind:this={ref}
      class={classes}
      {...anchorRest}
      href={disabled ? undefined : href}
      role={disabled ? 'link' : anchorRest.role}
      aria-current={resolvedAriaCurrent}
      aria-disabled={disabled ? 'true' : anchorRest['aria-disabled']}
      tabindex={disabled ? -1 : anchorRest.tabindex}
      data-active={active ? '' : undefined}
      onclick={handleDisabledAnchorClick}
    >
      {@render itemContent()}
    </a>
  {:else if isButton}
    <button
      bind:this={ref}
      class={classes}
      type={buttonRest.type ?? 'button'}
      {disabled}
      aria-current={resolvedAriaCurrent}
      data-active={active ? '' : undefined}
      {...buttonRest}
    >
      {@render itemContent()}
    </button>
  {:else}
    <svelte:element
      this={resolvedTag}
      bind:this={ref}
      class={classes}
      aria-current={resolvedAriaCurrent}
      aria-disabled={disabled ? 'true' : elementRest['aria-disabled']}
      data-active={active ? '' : undefined}
      {...elementRest}
    >
      {@render itemContent()}
    </svelte:element>
  {/if}
{/snippet}

{#if needsListWrapper}
  <li class="list-group-item-wrapper">
    {@render itemElement()}
  </li>
{:else}
  {@render itemElement()}
{/if}
