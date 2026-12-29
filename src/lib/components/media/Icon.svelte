<script lang="ts">
  import { requestFallbackIcon, resolveIcon } from '../../icons/registry.svelte.js';
  import type { IconData, IconProps, IconSizeToken } from '../../types/icon.js';

  const SIZE_TOKENS = new Set<IconSizeToken>(['xs', 'sm', 'md', 'lg', 'xl']);

  function isSizeToken(value: unknown): value is IconSizeToken {
    return typeof value === 'string' && SIZE_TOKENS.has(value as IconSizeToken);
  }

  function buildInnerTransform(icon: IconData, width: number, height: number): string | undefined {
    const transforms: string[] = [];

    if (icon.rotate) {
      const angle = (icon.rotate % 4) * 90;
      if (angle !== 0) {
        transforms.push(`rotate(${angle} ${width / 2} ${height / 2})`);
      }
    }

    if (icon.hFlip && icon.vFlip) {
      transforms.push(`translate(${width} ${height}) scale(-1 -1)`);
    } else if (icon.hFlip) {
      transforms.push(`translate(${width} 0) scale(-1 1)`);
    } else if (icon.vFlip) {
      transforms.push(`translate(0 ${height}) scale(1 -1)`);
    }

    return transforms.length > 0 ? transforms.join(' ') : undefined;
  }

  let {
    class: className,
    flip,
    label,
    name,
    ref = $bindable(null),
    rotate,
    rtlFlip = false,
    size,
    spin = false,
    ...rest
  }: IconProps = $props();

  const resolved = $derived(resolveIcon(name));

  // Fallback for dynamically computed icon names not statically bundled
  // (no-op in production unless `runtimeFallback: true` is configured)
  $effect(() => {
    if (typeof name === 'string' && !resolved) {
      requestFallbackIcon(name);
    }
  });

  const left = $derived(resolved?.left ?? 0);
  const top = $derived(resolved?.top ?? 0);
  const width = $derived(resolved?.width ?? 24);
  const height = $derived(resolved?.height ?? 24);
  const viewBox = $derived(`${left} ${top} ${width} ${height}`);
  const innerTransform = $derived(
    resolved ? buildInnerTransform(resolved, width, height) : undefined
  );

  const sizeClass = $derived(isSizeToken(size) ? `icon-${size}` : undefined);

  const customSize = $derived.by(() => {
    if (size === undefined || isSizeToken(size)) return undefined;
    if (typeof size === 'number') return `${size}px`;
    return size;
  });

  const flipClass = $derived(
    flip === 'horizontal'
      ? 'icon-flip-h'
      : flip === 'vertical'
        ? 'icon-flip-v'
        : flip === 'both'
          ? 'icon-flip-both'
          : undefined
  );

  const rotateClass = $derived(rotate ? `icon-rotate-${rotate}` : undefined);
</script>

<svg
  bind:this={ref}
  xmlns="http://www.w3.org/2000/svg"
  {viewBox}
  focusable="false"
  role={label ? 'img' : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : 'true'}
  style:--s-icon-size={customSize}
  class={[
    'icon',
    sizeClass,
    flipClass,
    rotateClass,
    {
      'icon-rtl-flip': rtlFlip,
      'icon-spin': spin
    },
    className
  ]}
  {...rest}
>
  {#if resolved}
    {#if innerTransform}
      <g transform={innerTransform}>
        {@html resolved.body}
      </g>
    {:else}
      {@html resolved.body}
    {/if}
  {/if}
</svg>
