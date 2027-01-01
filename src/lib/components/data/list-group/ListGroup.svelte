<script lang="ts">
  import type { ListGroupProps } from '../../../types/list-group.js';
  import { setListGroupContext } from './context.js';

  let {
    as,
    children,
    class: className,
    numbered = false,
    ref = $bindable(null),
    size = 'md',
    ...rest
  }: ListGroupProps = $props();

  const resolvedTag = $derived(as ?? (numbered ? 'ol' : 'ul'));

  setListGroupContext({
    get isListContainer() {
      return resolvedTag === 'ul' || resolvedTag === 'ol' || resolvedTag === 'menu';
    }
  });

  const classes = $derived([
    'list-group',
    {
      'list-group-numbered': numbered
    },
    size !== 'md' ? `list-group-${size}` : undefined,
    className
  ]);
</script>

<svelte:element
  this={resolvedTag}
  bind:this={ref}
  class={classes}
  {...rest}
>
  {@render children?.()}
</svelte:element>
