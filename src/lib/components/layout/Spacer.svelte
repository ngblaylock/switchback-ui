<script lang="ts">
  import type { SpacerProps } from '../../types/layout.js';

  let { as = 'div', class: className, ref = $bindable(null), ...rest }: SpacerProps = $props();
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={['spacer', className]}
  aria-hidden="true"
  {...rest}
/>
