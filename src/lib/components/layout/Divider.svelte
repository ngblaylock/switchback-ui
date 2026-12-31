<script lang="ts">
  import type { DividerProps } from '../../types/layout.js';

  let {
    align = 'center',
    as,
    children,
    class: className,
    color = 'surface',
    decorative = false,
    inset = false,
    ref = $bindable(null),
    variant = 'solid',
    vertical = false,
    ...rest
  }: DividerProps = $props();

  const isLabeled = $derived(Boolean(children));

  const resolvedTag = $derived(isLabeled ? (as && as !== 'hr' ? as : 'div') : (as ?? 'hr'));

  const classes = $derived([
    'divider',
    color !== 'surface' ? `divider-${color}` : undefined,
    {
      'divider-vertical': vertical,
      'divider-labeled': isLabeled,
      'divider-inset': inset,
      'divider-dashed': variant === 'dashed',
      'divider-dotted': variant === 'dotted',
      'divider-align-start': isLabeled && align === 'start',
      'divider-align-end': isLabeled && align === 'end'
    },
    className
  ]);
</script>

<!-- Separate branches so void `<hr>` never wraps children during SSR/hydration.
     Labeled dividers omit `role="separator"` and `aria-hidden` so text, headings,
     and interactive children keep their native semantics (lines are CSS pseudo-elements). -->
{#if isLabeled}
  <svelte:element
    this={resolvedTag}
    bind:this={ref}
    class={classes}
    {...rest}
  >
    <span class="divider-label">
      {@render children?.()}
    </span>
  </svelte:element>
{:else}
  <svelte:element
    this={resolvedTag}
    bind:this={ref}
    class={classes}
    role={decorative || resolvedTag === 'hr' ? undefined : 'separator'}
    aria-orientation={!decorative && vertical ? 'vertical' : undefined}
    aria-hidden={decorative ? 'true' : undefined}
    {...rest}
  />
{/if}
