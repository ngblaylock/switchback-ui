<script lang="ts">
  import { asset } from '$app/paths';
  import { page } from '$app/state';
  import { Button, DevMqHelper, DevToolbar, Icon } from 'switchback-ui';
  import '#lib/scss/index.scss';
  import type { LayoutProps } from './$types';
  import BrandLogo from './BrandLogo.svelte';
  import './styles/outline.css';

  const devLinks = [
    { href: 'https://svelte.dev/docs', icon: 'brand-svelte', label: 'Svelte' },
    { href: 'https://getbootstrap.com/docs/', icon: 'brand-bootstrap', label: 'Bootstrap' },
    { href: 'https://tabler.io/icons', icon: 'brand-tabler', label: 'Tabler Icons' },
    {
      href: 'https://github.com/users/ngblaylock/projects/21',
      icon: 'layout-kanban',
      label: 'GitHub Project'
    },
    {
      href: 'https://github.com/ngblaylock/switchback-ui',
      icon: 'brand-github',
      label: 'GitHub Repo'
    }
  ] as const;

  type ThemeMode = 'light' | 'dark' | 'system';

  let { children }: LayoutProps = $props();

  let themeMode = $state<ThemeMode>('system');

  const isDocsRoute = $derived(page.url.pathname.startsWith('/docs'));

  function applyTheme(mode: ThemeMode) {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.theme = mode;
  }

  function readSavedTheme(): ThemeMode | null {
    try {
      const saved = localStorage.getItem('switchback-outline-theme');
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        return saved;
      }
    } catch {
      // Storage unavailable in restricted/sandboxed contexts
    }
    return null;
  }

  function writeSavedTheme(mode: ThemeMode) {
    try {
      localStorage.setItem('switchback-outline-theme', mode);
    } catch {
      // Storage unavailable in restricted/sandboxed contexts
    }
  }

  function setTheme(mode: ThemeMode) {
    themeMode = mode;
    if (typeof window !== 'undefined') {
      writeSavedTheme(mode);
    }
    applyTheme(mode);
  }

  $effect(() => {
    const saved = readSavedTheme();
    if (saved) {
      themeMode = saved;
    }
    applyTheme(themeMode);
  });
</script>

<svelte:head>
  {#if import.meta.env.DEV}
    <link
      rel="icon"
      type="image/svg+xml"
      href={asset('metadata/switchback-ui-dev.svg')}
    />
  {:else}
    <link
      rel="icon"
      type="image/png"
      href={asset('metadata/favicon-96x96.png')}
      sizes="96x96"
    />
    <link
      rel="icon"
      type="image/svg+xml"
      href={asset('metadata/favicon.svg')}
    />
    <link
      rel="shortcut icon"
      href={asset('favicon.ico')}
    />
  {/if}
  <link
    rel="apple-touch-icon"
    sizes="180x180"
    href={asset('metadata/apple-touch-icon.png')}
  />
  <meta
    name="apple-mobile-web-app-title"
    content="Switchback"
  />
  <link
    rel="manifest"
    href={asset('metadata/site.webmanifest')}
  />
  <title>Switchback UI</title>
</svelte:head>

<a
  href="#main-content"
  class="skip-link visually-hidden-focusable"
>
  Skip to content
</a>

<DevToolbar>
  {#each devLinks as link}
    <Button
      href={link.href}
      size="sm"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name={link.icon} />
      {link.label}
    </Button>
  {/each}
</DevToolbar>

<DevMqHelper position="bottom-end" />

<header class="site-header">
  <div class="site-header-inner">
    <div class="header-left">
      <a
        href="/"
        class="brand-link"
      >
        <BrandLogo
          class="brand-logo"
          aria-hidden="true"
        />
        <span>Switchback UI</span>
      </a>
      <span class="version-pill">v0.0.1 outline</span>

      <nav
        class="top-nav"
        aria-label="Primary"
      >
        <a
          href="/docs/philosophy"
          aria-current={isDocsRoute && !page.url.pathname.startsWith('/docs/components')
            ? 'page'
            : undefined}
        >
          Docs
        </a>
        <a
          href="/docs/components"
          aria-current={page.url.pathname.startsWith('/docs/components') ? 'page' : undefined}
        >
          Components
        </a>
        <a
          href="/docs/theming"
          aria-current={page.url.pathname === '/docs/theming' ? 'page' : undefined}
        >
          Theming
        </a>
        <a
          href="/docs/changelog"
          aria-current={page.url.pathname === '/docs/changelog' ? 'page' : undefined}
        >
          Changelog
        </a>
      </nav>
    </div>

    <div class="header-right">
      <div
        class="theme-segmented"
        role="group"
        aria-label="Color theme"
      >
        <button
          type="button"
          aria-pressed={themeMode === 'light'}
          onclick={() => setTheme('light')}
        >
          Light
        </button>
        <button
          type="button"
          aria-pressed={themeMode === 'dark'}
          onclick={() => setTheme('dark')}
        >
          Dark
        </button>
        <button
          type="button"
          aria-pressed={themeMode === 'system'}
          onclick={() => setTheme('system')}
        >
          System
        </button>
      </div>
    </div>
  </div>
</header>

{@render children()}

<footer class="site-footer">
  <div class="site-footer-inner">
    <span>Switchback UI — Svelte 5+ Component Library (Pre-release Outline)</span>
    <span>100% Free Forever • WCAG 2.2 • Built with SvelteKit 3 &amp; Sass</span>
  </div>
</footer>
