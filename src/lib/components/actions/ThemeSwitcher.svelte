<script lang="ts">
  import { untrack } from 'svelte';
  import {
    applyTheme,
    getTheme,
    onThemeChange,
    resolveTheme,
    setTheme
  } from '../../theme/index.js';
  import type { ThemePreference } from '../../theme/index.js';
  import type { ThemeName } from '../../types/config.js';
  import type { ThemeSwitcherItem, ThemeSwitcherProps } from '../../types/theme.js';
  import Icon from '../media/Icon.svelte';
  import Button from './Button.svelte';
  import {
    buildIconRules,
    DEFAULT_THEMES,
    defaultThemeIcon,
    defaultThemeLabel
  } from './theme-switcher.js';

  // TODO: add a `menu` mode (dropdown) for 4+ themes once Switchback has a Dropdown component.
  // TODO: restyle `toggle` to look and behave like a real switch once Switchback has a Switch component.
  // TODO: restyle `segmented` as an icon-only segmented control once Switchback has a SegmentedControl component.

  let {
    children,
    class: className,
    color = 'surface',
    icons,
    label = 'Color theme',
    labels,
    mode = 'cycle',
    onchange,
    ref = $bindable(null),
    size = 'md',
    storageKey,
    target = null,
    themes = DEFAULT_THEMES,
    value = $bindable(),
    variant = 'ghost',
    ...rest
  }: ThemeSwitcherProps = $props();

  let mounted = $state(false);
  let resolved = $state<ThemeName>('light');

  const options = $derived({ storageKey, target });

  /** Two themes used by `toggle` mode (the first two non-`system` themes). */
  const pair = $derived.by(() => {
    const names = themes.filter((theme) => theme !== 'system');
    return names.length >= 2 ? names.slice(0, 2) : ['light', 'dark'];
  });

  /** Themes whose icons are stacked inside the single `cycle` / `toggle` button. */
  const stacked = $derived(mode === 'toggle' ? pair : themes);

  /** The value that decides which stacked icon is visible after mount. */
  const activeKey = $derived(mounted ? (mode === 'toggle' ? resolved : value) : undefined);

  const stackedItems = $derived(stacked.map((theme) => itemFor(theme, activeKey === theme)));
  const segmentItems = $derived(themes.map((theme) => itemFor(theme, value === theme)));

  const iconRules = $derived(
    mode === 'toggle'
      ? buildIconRules(pair, 'data-theme-resolved', pair[0], 'toggle')
      : buildIconRules(
          themes,
          'data-theme-preference',
          themes.includes('system') ? 'system' : themes[0],
          'cycle'
        )
  );

  function itemFor(theme: ThemePreference, active: boolean): ThemeSwitcherItem {
    return {
      active,
      icon: icons?.[theme] ?? defaultThemeIcon(theme),
      label: labels?.[theme] ?? defaultThemeLabel(theme),
      theme
    };
  }

  function choose(theme: ThemePreference): void {
    setTheme(theme, options);
    value = theme;
    onchange?.(theme);
  }

  function cycle(): void {
    const index = value === undefined ? -1 : themes.indexOf(value);
    choose(themes[(index + 1) % themes.length]);
  }

  function toggle(): void {
    choose(resolved === pair[1] ? pair[0] : pair[1]);
  }

  const cycleLabel = $derived.by(() => {
    if (!mounted || value === undefined) return label;
    const index = themes.indexOf(value);
    const next = themes[(index + 1) % themes.length];
    return `${label}: ${itemFor(value, true).label}. Switch to ${itemFor(next, false).label}`;
  });

  const toggleLabel = $derived(`${label}: ${itemFor(pair[1], false).label}`);

  // Sync state from the DOM (set before first paint by the init script) and subscribe to changes.
  $effect(() => {
    const opts = options;
    const current = getTheme(opts);
    untrack(() => {
      value = current;
    });
    resolved = applyTheme(current, opts);
    mounted = true;

    return onThemeChange((theme, next) => {
      value = theme;
      resolved = next;
    }, opts);
  });

  // Apply externally bound `value` changes.
  $effect(() => {
    const next = value;
    if (!mounted || next === undefined) return;
    untrack(() => {
      if (getTheme(options) !== next) {
        setTheme(next, options);
        resolved = resolveTheme(next);
      }
    });
  });
</script>

{#snippet stackedIcons()}
  {#each stackedItems as item (item.theme)}
    <span
      class="theme-switcher-icon"
      data-theme-icon={item.theme}
      data-active={item.active ? '' : undefined}
      aria-hidden="true"
    >
      {#if children}
        {@render children(item)}
      {:else}
        <Icon name={item.icon} />
      {/if}
    </span>
  {/each}
{/snippet}

<svelte:head>
  {#if mode !== 'segmented' && !target}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html `<style>${iconRules}</style>`}
  {/if}
</svelte:head>

{#if mode === 'segmented'}
  <div
    {...rest}
    bind:this={ref}
    class={['theme-switcher', 'theme-switcher-segmented', className]}
    role="group"
    aria-label={label}
  >
    {#each segmentItems as item (item.theme)}
      <Button
        {color}
        {size}
        {variant}
        aria-pressed={item.active}
        onclick={() => choose(item.theme)}
      >
        {#if children}
          {@render children(item)}
        {:else}
          <Icon name={item.icon} />
          {item.label}
        {/if}
      </Button>
    {/each}
  </div>
{:else if mode === 'toggle'}
  <Button
    {...rest as Record<string, unknown>}
    {color}
    {size}
    {variant}
    bind:ref
    class={['theme-switcher', 'button-icon', className]}
    data-mode="toggle"
    role="switch"
    aria-checked={resolved === pair[1]}
    aria-label={toggleLabel}
    onclick={toggle}
  >
    {@render stackedIcons()}
  </Button>
{:else}
  <Button
    {...rest as Record<string, unknown>}
    {color}
    {size}
    {variant}
    bind:ref
    class={['theme-switcher', 'button-icon', className]}
    data-mode="cycle"
    aria-label={cycleLabel}
    onclick={cycle}
  >
    {@render stackedIcons()}
  </Button>
{/if}
