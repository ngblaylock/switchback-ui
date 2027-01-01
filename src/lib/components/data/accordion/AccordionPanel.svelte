<script lang="ts">
  import type { AccordionPanelProps } from '../../../types/accordion.js';
  import { getAccordionItemContext } from './context.js';

  let {
    as = 'div',
    children,
    class: className,
    ref = $bindable(null),
    ...rest
  }: AccordionPanelProps = $props();

  const itemCtx = getAccordionItemContext();
  const isOpen = $derived(itemCtx?.open ?? false);
</script>

<svelte:element
  this={as}
  bind:this={ref}
  id={itemCtx?.panelId}
  role="region"
  aria-labelledby={itemCtx?.triggerId}
  inert={!isOpen}
  class={['accordion-panel', { open: isOpen }, className]}
  {...rest}
>
  <div class="accordion-panel-inner">
    <div class="accordion-panel-content">
      {@render children?.()}
    </div>
  </div>
</svelte:element>
