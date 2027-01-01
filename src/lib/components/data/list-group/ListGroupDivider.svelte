<script lang="ts">
  import type { ListGroupDividerProps } from '../../../types/list-group.js';
  import { getListGroupContext } from './context.js';

  let { as, class: className, ref = $bindable(null), ...rest }: ListGroupDividerProps = $props();

  const context = getListGroupContext();
  const isListContainer = $derived(context?.isListContainer ?? false);
  const resolvedTag = $derived(as ?? (isListContainer ? 'li' : 'div'));
</script>

<svelte:element
  this={resolvedTag}
  bind:this={ref}
  class={['list-group-divider', className]}
  role={rest.role ?? (isListContainer ? 'presentation' : 'separator')}
  aria-hidden={isListContainer ? 'true' : undefined}
  {...rest}
></svelte:element>
