<script lang="ts">
  import type { AvatarProps } from '../../types/avatar.js';

  let {
    alt = '',
    as = 'span',
    children,
    class: className,
    color = 'surface',
    label,
    loading = 'eager',
    onimageerror,
    ref = $bindable(null),
    shape = 'circle',
    size = 'md',
    src,
    variant = 'solid',
    ...rest
  }: AvatarProps = $props();

  let failedSrc = $state<string | undefined>(undefined);
  const showImage = $derived(Boolean(src) && src !== failedSrc);

  function handleImageError(event: Event) {
    failedSrc = src;
    onimageerror?.(event);
  }

  const showPlaceholder = $derived(!showImage && !children && !label);

  const classes = $derived([
    'avatar',
    color !== 'surface' ? `avatar-${color}` : undefined,
    variant !== 'solid' ? `avatar-${variant}` : undefined,
    size !== 'md' ? `avatar-${size}` : undefined,
    shape === 'square' ? 'avatar-square' : undefined,
    showPlaceholder ? 'avatar-placeholder' : undefined,
    className
  ]);

  const roleAttr = $derived(rest.role ?? (!showImage && alt ? 'img' : undefined));
  const ariaLabelAttr = $derived(rest['aria-label'] ?? (!showImage && alt ? alt : undefined));
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={classes}
  {...rest}
  role={roleAttr}
  aria-label={ariaLabelAttr}
>
  {#if showImage}
    <img
      {src}
      {alt}
      class="avatar-image"
      {loading}
      onerror={handleImageError}
    />
  {:else if children}
    {@render children()}
  {:else if label}
    <span class="avatar-label">{label}</span>
  {/if}
</svelte:element>
