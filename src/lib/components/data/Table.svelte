<script lang="ts">
  import type { TableProps } from '../../types/table.js';

  let {
    borders = 'rows',
    captionSide = 'top',
    children,
    class: className,
    color = 'surface',
    fixed = false,
    hover = false,
    ref = $bindable(null),
    responsive = true,
    size = 'md',
    stickyHeader = false,
    striped = false,
    variant = 'subtle',
    ...rest
  }: TableProps = $props();

  const tableClasses = $derived([
    'table',
    size !== 'md' ? `table-${size}` : undefined,
    borders !== 'rows' ? `table-borders-${borders}` : undefined,
    captionSide === 'bottom' ? 'table-caption-bottom' : undefined,
    color !== 'surface' ? `table-${color}` : undefined,
    variant !== 'subtle' ? `table-${variant}` : undefined,
    {
      'table-fixed': fixed,
      'table-hover': hover,
      'table-sticky-header': stickyHeader,
      'table-striped': striped === true,
      'table-striped-columns': striped === 'columns'
    },
    className
  ]);

  const responsiveClass = $derived(
    responsive === true
      ? 'table-responsive'
      : typeof responsive === 'string'
        ? `table-responsive-${responsive}`
        : undefined
  );

  const regionLabelledBy = $derived(
    typeof rest['aria-labelledby'] === 'string' && rest['aria-labelledby'].trim()
      ? rest['aria-labelledby']
      : undefined
  );

  const regionLabel = $derived(
    typeof rest['aria-label'] === 'string' && rest['aria-label'].trim()
      ? rest['aria-label']
      : regionLabelledBy
        ? undefined
        : 'Scrollable table'
  );
</script>

{#if responsiveClass}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    class={responsiveClass}
    role="region"
    tabindex="0"
    aria-label={regionLabel}
    aria-labelledby={regionLabelledBy}
  >
    <table
      bind:this={ref}
      class={tableClasses}
      {...rest}
    >
      {@render children?.()}
    </table>
  </div>
{:else}
  <table
    bind:this={ref}
    class={tableClasses}
    {...rest}
  >
    {@render children?.()}
  </table>
{/if}
