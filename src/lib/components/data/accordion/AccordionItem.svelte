<script lang="ts">
  import type { AccordionItemProps } from '../../../types/accordion.js';
  import { getAccordionContext, setAccordionItemContext } from './context.js';

  const generatedId = $props.id();

  let {
    as = 'div',
    children,
    class: className,
    disabled = false,
    open = $bindable(false),
    ref = $bindable(null),
    value,
    ...rest
  }: AccordionItemProps = $props();

  const accordionCtx = getAccordionContext();
  const itemId = $derived(value ?? generatedId);
  const idPrefix = $derived(accordionCtx?.id ?? 'accordion');
  const triggerId = $derived(`${idPrefix}-trigger-${itemId}`);
  const panelId = $derived(`${idPrefix}-panel-${itemId}`);

  function close(): void {
    open = false;
  }

  function toggle(): void {
    if (disabled) return;
    const next = !open;
    open = next;
    if (next) {
      accordionCtx?.notifyOpen(itemId);
    }
  }

  $effect(() => {
    const id = itemId;
    if (!accordionCtx) return;
    return accordionCtx.registerItem(id, close);
  });

  let wasOpen = false;
  $effect(() => {
    if (open && !wasOpen) {
      accordionCtx?.notifyOpen(itemId);
    }
    wasOpen = open;
  });

  setAccordionItemContext({
    get disabled() {
      return disabled;
    },
    get id() {
      return itemId;
    },
    get open() {
      return open;
    },
    get panelId() {
      return panelId;
    },
    toggle,
    get triggerId() {
      return triggerId;
    }
  });

  const classes = $derived([
    'accordion-item',
    {
      open,
      disabled
    },
    className
  ]);
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={classes}
  data-state={open ? 'open' : 'closed'}
  {...rest}
>
  {@render children?.()}
</svelte:element>
