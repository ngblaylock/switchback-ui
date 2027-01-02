<script lang="ts">
  import type { NavbarProps } from '../../../types/navbar.js';
  import { setNavbarContext } from './context.js';

  let {
    as = 'nav',
    bordered = true,
    children,
    class: className,
    color = 'surface',
    elevation = 0,
    expand = 'lg',
    label = 'Main navigation',
    open = $bindable(false),
    placement = 'static',
    publishOffset = false,
    ref = $bindable(null),
    size = 'md',
    variant = 'solid',
    ...rest
  }: NavbarProps = $props();

  const uid = $props.id();
  const defaultCollapseId = `s-navbar-collapse-${uid}`;
  let customCollapseId = $state<string | undefined>(undefined);
  let togglerRef: HTMLButtonElement | null = null;

  function close(): void {
    open = false;
  }

  function toggle(): void {
    open = !open;
  }

  function registerCollapseId(id: string | undefined): void {
    customCollapseId = id;
  }

  function registerToggler(el: HTMLButtonElement | null): void {
    togglerRef = el;
  }

  setNavbarContext({
    close,
    get collapseId() {
      return customCollapseId ?? defaultCollapseId;
    },
    get open() {
      return open;
    },
    registerCollapseId,
    registerToggler,
    toggle
  });

  // Close open mobile menu on Escape and restore focus to the toggler
  $effect(() => {
    if (!open || typeof window === 'undefined') return;
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        open = false;
        togglerRef?.focus();
      }
    };
    window.addEventListener('keydown', onKeydown);
    return () => window.removeEventListener('keydown', onKeydown);
  });

  // Optionally publish --s-navbar-offset for sticky/fixed-top coordination
  $effect(() => {
    if (
      !publishOffset ||
      !ref ||
      typeof window === 'undefined' ||
      (placement !== 'sticky' && placement !== 'fixed-top')
    ) {
      return;
    }

    const root = document.documentElement;
    const updateOffset = () => {
      if (ref) {
        root.style.setProperty(
          '--s-navbar-offset',
          `${Math.round(ref.getBoundingClientRect().height)}px`
        );
      }
    };

    updateOffset();
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateOffset) : null;
    observer?.observe(ref);

    return () => {
      observer?.disconnect();
      root.style.removeProperty('--s-navbar-offset');
    };
  });

  const expandClass = $derived.by(() => {
    if (expand === true) return 'navbar-expand';
    if (expand === false) return undefined;
    return `navbar-expand-${expand}`;
  });

  const placementClass = $derived(placement !== 'static' ? `navbar-${placement}` : undefined);

  const classes = $derived([
    'navbar',
    `navbar-color-${color}`,
    {
      'navbar-bordered': bordered,
      'navbar-subtle': variant === 'subtle'
    },
    size !== 'md' ? `navbar-${size}` : undefined,
    elevation > 0 ? `navbar-elevation-${elevation}` : undefined,
    expandClass,
    placementClass,
    className
  ]);

  const ariaLabel = $derived(as === 'nav' ? (rest['aria-label'] ?? label) : rest['aria-label']);
</script>

<svelte:element
  this={as}
  bind:this={ref}
  class={classes}
  aria-label={ariaLabel}
  {...rest}
>
  {@render children?.()}
</svelte:element>
