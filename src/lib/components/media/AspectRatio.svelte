<script lang="ts">
  import type { AspectRatioProps } from '../../types/aspect-ratio.js';

  const DEFAULT_RATIO = '16 / 9';
  const BUILTIN_PRESETS = new Set(['auto', '1x1', '4x3', '16x9', '21x9']);
  const COLON_RATIO_RE = /^(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)$/;
  const PRESET_KEY_RE = /^[a-z0-9-]+$/i;

  let {
    as = 'div',
    children,
    class: className,
    fit,
    position,
    ratio = DEFAULT_RATIO,
    ref = $bindable(null),
    ...rest
  }: AspectRatioProps = $props();

  const resolvedRatio = $derived.by((): { presetClass?: string; customValue?: string } => {
    if (ratio === undefined || ratio === null || ratio === DEFAULT_RATIO) {
      return {};
    }

    if (typeof ratio === 'number') {
      return Number.isFinite(ratio) && ratio > 0 ? { customValue: String(ratio) } : {};
    }

    const trimmed = ratio.trim();
    if (!trimmed || trimmed === DEFAULT_RATIO) {
      return {};
    }

    if (BUILTIN_PRESETS.has(trimmed)) {
      return { presetClass: `aspect-ratio-${trimmed}` };
    }

    const colonMatch = COLON_RATIO_RE.exec(trimmed);
    if (colonMatch) {
      return { customValue: `${colonMatch[1]} / ${colonMatch[2]}` };
    }

    // Numeric string (e.g. '1.5') or CSS ratio expression (e.g. '3 / 2', '4/3')
    if (trimmed.includes('/') || !Number.isNaN(Number(trimmed))) {
      return { customValue: trimmed };
    }

    // Custom Sass `$aspect-ratios` preset key (e.g. '3x2', 'golden')
    if (PRESET_KEY_RE.test(trimmed)) {
      return { presetClass: `aspect-ratio-${trimmed}` };
    }

    return { customValue: trimmed };
  });

  const classes = $derived(['aspect-ratio', resolvedRatio.presetClass, className]);

  const inlineStyle = $derived.by(() => {
    const declarations: string[] = [];

    if (resolvedRatio.customValue) {
      declarations.push(`--s-aspect-ratio: ${resolvedRatio.customValue}`);
    }
    if (fit) {
      declarations.push(`--s-aspect-ratio-fit: ${fit}`);
    }
    if (position) {
      declarations.push(`--s-aspect-ratio-position: ${position}`);
    }

    const baseStyle = typeof rest.style === 'string' ? rest.style.trim() : '';
    if (declarations.length === 0) {
      return baseStyle || undefined;
    }

    return baseStyle ? `${declarations.join('; ')}; ${baseStyle}` : declarations.join('; ');
  });
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={classes}
  {...rest}
  style={inlineStyle}
>
  {@render children?.()}
</svelte:element>
