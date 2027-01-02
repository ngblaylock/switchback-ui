<script lang="ts">
  import type { AccordionProps } from '../../../types/accordion.js';
  import { setAccordionContext } from './context.js';

  let {
    as = 'div',
    children,
    class: className,
    color = 'surface',
    expandedIcon,
    icon = 'chevron-down',
    ref = $bindable(null),
    single = false,
    size = 'md',
    variant = 'subtle',
    ...rest
  }: AccordionProps = $props();

  const accordionId = $props.id();
  const items = new Map<string, () => void>();
  const triggers = new Map<string, HTMLButtonElement>();
  let activeSingleId: string | null = null;

  function registerItem(id: string, close: () => void): () => void {
    items.set(id, close);
    return () => {
      items.delete(id);
      if (activeSingleId === id) {
        activeSingleId = null;
      }
    };
  }

  function registerTrigger(id: string, el: HTMLButtonElement | null): void {
    if (el) {
      triggers.set(id, el);
    } else {
      triggers.delete(id);
    }
  }

  function notifyOpen(id: string): void {
    if (!single) return;
    if (activeSingleId !== null && activeSingleId !== id) {
      // Close previously open item
      items.get(activeSingleId)?.();
    }
    activeSingleId = id;
    for (const [otherId, close] of items) {
      if (otherId !== id) {
        close();
      }
    }
  }

  function moveFocus(fromId: string, direction: 'next' | 'prev' | 'first' | 'last'): void {
    const ordered = Array.from(triggers.entries())
      .map(([id, el]) => ({ id, el }))
      .filter(({ el }) => el.isConnected && !el.disabled);

    if (ordered.length === 0) return;

    // Sort in actual DOM order so dynamically toggled items stay accurate
    ordered.sort((a, b) => {
      const pos = a.el.compareDocumentPosition(b.el);
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
      if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
      return 0;
    });

    const currentIndex = ordered.findIndex((entry) => entry.id === fromId);
    let targetIndex = 0;

    if (direction === 'first') {
      targetIndex = 0;
    } else if (direction === 'last') {
      targetIndex = ordered.length - 1;
    } else if (direction === 'next') {
      targetIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % ordered.length;
    } else {
      targetIndex =
        currentIndex === -1
          ? ordered.length - 1
          : (currentIndex - 1 + ordered.length) % ordered.length;
    }

    ordered[targetIndex]?.el.focus();
  }

  setAccordionContext({
    get expandedIcon() {
      return expandedIcon;
    },
    get icon() {
      return icon;
    },
    id: accordionId,
    moveFocus,
    notifyOpen,
    registerItem,
    registerTrigger,
    get single() {
      return single;
    }
  });

  const classes = $derived([
    'accordion',
    color !== 'surface' ? `accordion-${color}` : undefined,
    size !== 'md' ? `accordion-${size}` : undefined,
    variant === 'solid' ? 'accordion-solid' : undefined,
    className
  ]);
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={classes}
  {...rest}
>
  {@render children?.()}
</svelte:element>
