<script lang="ts">
  import type { DevMqHelperProps } from '../../types/dev.js';

  let {
    alwaysShow = false,
    class: className,
    position = 'inline',
    ref = $bindable(null),
    ...rest
  }: DevMqHelperProps = $props();

  const isVisible = $derived(Boolean(import.meta.env?.DEV) || alwaysShow);
  const positionClass = $derived(position !== 'inline' ? `dev-mq-helper-${position}` : undefined);
</script>

{#if isVisible}
  <div
    bind:this={ref}
    class={['dev-mq-helper', positionClass, className]}
    aria-hidden="true"
    {...rest}
  ></div>
{/if}
