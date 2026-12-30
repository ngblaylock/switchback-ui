<script lang="ts">
  import type { ButtonProps, IconButtonProps } from '../../types/button.js';
  import Icon from '../media/Icon.svelte';
  import Button from './Button.svelte';

  let {
    as,
    class: className,
    color = 'surface',
    disabled = false,
    href,
    icon,
    label,
    loading = false,
    ref = $bindable(null),
    size = 'md',
    variant = 'solid',
    ...rest
  }: IconButtonProps = $props();

  // Reassemble discriminated union props so IconButton delegates its polymorphic shell to Button
  const buttonProps = $derived(
    (href !== undefined && (!as || as === 'a')
      ? { ...rest, as: 'a' as const, href }
      : !as || as === 'button'
        ? { ...rest, as: 'button' as const, href: undefined }
        : { ...rest, as, href: undefined }) as ButtonProps
  );
</script>

<Button
  {...buttonProps}
  {color}
  {disabled}
  {loading}
  {size}
  {variant}
  bind:ref
  aria-label={label}
  class={['button-icon', className]}
>
  <Icon name={icon} />
</Button>
