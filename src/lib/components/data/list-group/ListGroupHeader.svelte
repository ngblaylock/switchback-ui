<script lang="ts">
  import type { ListGroupHeaderProps } from '../../../types/list-group.js';
  import { getListGroupContext } from './context.js';

  let {
    as,
    children,
    class: className,
    ref = $bindable(null),
    ...rest
  }: ListGroupHeaderProps = $props();

  const context = getListGroupContext();
  const isListContainer = $derived(context?.isListContainer ?? false);
  const resolvedTag = $derived(as ?? (isListContainer ? 'li' : 'div'));
</script>

<svelte:element
  this={resolvedTag}
  bind:this={ref}
  class={['list-group-header', className]}
  role={rest.role ?? (resolvedTag === 'li' ? 'presentation' : undefined)}
  {...rest}
>
  {@render children?.()}
</svelte:element>
