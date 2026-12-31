<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
  import type { CardProps } from '../../../types/card.js';

  let {
    as,
    children,
    class: className,
    color = 'surface',
    elevation = 0,
    href,
    ref = $bindable(null),
    variant = 'solid',
    ...rest
  }: CardProps = $props();

  const isAnchor = $derived(href !== undefined && (!as || as === 'a'));
  const resolvedTag = $derived(isAnchor ? 'a' : (as ?? 'div'));

  const classes = $derived([
    'card',
    color !== 'surface' ? `card-${color}` : undefined,
    elevation > 0 ? `card-elevation-${elevation}` : undefined,
    {
      'card-subtle': variant === 'subtle'
    },
    className
  ]);

  const anchorRest = $derived(rest as HTMLAnchorAttributes);
  const elementRest = $derived(rest as HTMLAttributes<HTMLElement>);
</script>

{#if isAnchor}
  <a
    bind:this={ref}
    class={classes}
    {href}
    {...anchorRest}
  >
    {@render children?.()}
  </a>
{:else}
  <svelte:element
    this={resolvedTag}
    bind:this={ref}
    class={classes}
    {...elementRest}
  >
    {@render children?.()}
  </svelte:element>
{/if}
