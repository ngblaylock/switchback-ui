<script lang="ts">
  import Icon from '../../media/Icon.svelte';
  import type { AccordionTriggerProps } from '../../../types/accordion.js';
  import { getAccordionContext, getAccordionItemContext } from './context.js';

  let {
    children,
    class: className,
    disabled,
    expandedIcon,
    icon,
    leading,
    level = 3,
    onclick,
    onkeydown,
    ref = $bindable(null),
    trailing,
    ...rest
  }: AccordionTriggerProps = $props();

  const accordionCtx = getAccordionContext();
  const itemCtx = getAccordionItemContext();

  const headingTag = $derived(`h${level}` as const);
  const isOpen = $derived(itemCtx?.open ?? false);
  const isDisabled = $derived(disabled ?? itemCtx?.disabled ?? false);

  const resolvedIcon = $derived(
    icon !== undefined ? icon : accordionCtx !== undefined ? accordionCtx.icon : 'chevron-down'
  );
  const resolvedExpandedIcon = $derived(
    expandedIcon !== undefined
      ? expandedIcon
      : icon !== undefined
        ? undefined
        : accordionCtx?.expandedIcon
  );
  const hasExpandedIcon = $derived(resolvedExpandedIcon !== undefined && resolvedIcon !== null);
  const shouldRotate = $derived(!hasExpandedIcon);

  const activeIcon = $derived(hasExpandedIcon && isOpen ? resolvedExpandedIcon : resolvedIcon);

  $effect(() => {
    const id = itemCtx?.id;
    const el = ref;
    if (!accordionCtx || !id) return;
    accordionCtx.registerTrigger(id, el);
    return () => {
      accordionCtx.registerTrigger(id, null);
    };
  });

  function handleClick(event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
    onclick?.(event);
    if (event.defaultPrevented || isDisabled) return;
    itemCtx?.toggle();
  }

  function handleKeydown(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLButtonElement }
  ) {
    onkeydown?.(event);
    if (event.defaultPrevented || !accordionCtx || !itemCtx) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      accordionCtx.moveFocus(itemCtx.id, 'next');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      accordionCtx.moveFocus(itemCtx.id, 'prev');
    } else if (event.key === 'Home') {
      event.preventDefault();
      accordionCtx.moveFocus(itemCtx.id, 'first');
    } else if (event.key === 'End') {
      event.preventDefault();
      accordionCtx.moveFocus(itemCtx.id, 'last');
    }
  }
</script>

<svelte:element
  this={headingTag}
  class="accordion-header"
>
  <button
    bind:this={ref}
    id={itemCtx?.triggerId}
    type="button"
    disabled={isDisabled}
    aria-expanded={isOpen}
    aria-controls={itemCtx?.panelId}
    class={['accordion-trigger', className]}
    onclick={handleClick}
    onkeydown={handleKeydown}
    {...rest}
  >
    {#if leading}
      <span class="accordion-leading">
        {@render leading()}
      </span>
    {/if}
    <span class="accordion-label">
      {@render children?.()}
    </span>
    {#if trailing}
      <span class="accordion-trailing">
        {@render trailing()}
      </span>
    {/if}
    {#if activeIcon !== null && activeIcon !== undefined}
      <span
        class={[
          'accordion-icon',
          {
            'accordion-icon-rotate': shouldRotate,
            open: isOpen
          }
        ]}
        aria-hidden="true"
      >
        {#if typeof activeIcon === 'function'}
          {@render activeIcon()}
        {:else}
          <Icon name={activeIcon} />
        {/if}
      </span>
    {/if}
  </button>
</svelte:element>
