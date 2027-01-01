<script lang="ts">
  import type { BreadcrumbProps } from '../../../types/breadcrumb.js';
  import { setBreadcrumbContext } from './context.js';

  let {
    children,
    class: className,
    label = 'Breadcrumb',
    ref = $bindable(null),
    separator = '/',
    size = 'md',
    wrap = false,
    ...rest
  }: BreadcrumbProps = $props();

  let listEl = $state<HTMLOListElement | null>(null);
  let fadeStart = $state(false);
  let fadeEnd = $state(false);

  setBreadcrumbContext({
    get separator() {
      return separator;
    }
  });

  function updateFade(): void {
    if (!listEl || wrap) {
      fadeStart = false;
      fadeEnd = false;
      return;
    }
    const maxScroll = listEl.scrollWidth - listEl.clientWidth;
    if (maxScroll <= 1) {
      fadeStart = false;
      fadeEnd = false;
      return;
    }
    // `Math.abs(scrollLeft)` stays 0 at inline-start and reaches `maxScroll` at inline-end in both LTR and RTL.
    const pos = Math.abs(listEl.scrollLeft);
    fadeStart = pos > 1;
    fadeEnd = pos < maxScroll - 1;
  }

  $effect(() => {
    const el = listEl;
    if (!el || wrap) {
      fadeStart = false;
      fadeEnd = false;
      return;
    }

    updateFade();

    el.addEventListener('scroll', updateFade, { passive: true });
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateFade) : undefined;
    observer?.observe(el);

    return () => {
      el.removeEventListener('scroll', updateFade);
      observer?.disconnect();
    };
  });

  const classes = $derived([
    'breadcrumb',
    {
      'breadcrumb-sm': size === 'sm',
      'breadcrumb-lg': size === 'lg',
      'breadcrumb-wrap': wrap
    },
    className
  ]);
</script>

<nav
  bind:this={ref}
  class={classes}
  aria-label={label}
  data-fade-start={fadeStart || undefined}
  data-fade-end={fadeEnd || undefined}
  {...rest}
>
  <ol
    bind:this={listEl}
    class="breadcrumb-list"
  >
    {@render children?.()}
  </ol>
</nav>
