<script lang="ts">
  import { asset } from '$app/paths';
  import { page } from '$app/state';
  import {
    Badge,
    Button,
    DevMqHelper,
    DevToolbar,
    Divider,
    Hstack,
    Icon,
    IconButton,
    Navbar,
    Spacer,
    ThemeSwitcher
  } from 'switchback-ui';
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
    }
  ] as const;

  let { children }: LayoutProps = $props();

  const isDocsRoute = $derived(page.url.pathname.startsWith('/docs'));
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
  <Navbar
    variant="subtle"
    expand="md"
    label="Primary"
    elevation={1}
    placement="sticky"
    publishOffset
  >
    <Navbar.Brand href="/">
      <BrandLogo
        class="brand-logo"
        aria-hidden="true"
      />
      <span>Switchback UI</span>
      <Badge
        size="sm"
        variant="outline"
      >
        v0.0.1 outline
      </Badge>
    </Navbar.Brand>

    <Navbar.Toggler />

    <Navbar.Collapse>
      <Navbar.Nav>
        <Navbar.Link
          href="/docs/philosophy"
          active={isDocsRoute &&
            !page.url.pathname.startsWith('/docs/components') &&
            page.url.pathname !== '/docs/theming' &&
            page.url.pathname !== '/docs/changelog'}
        >
          Docs
        </Navbar.Link>
        <Navbar.Link
          href="/docs/components"
          active={page.url.pathname.startsWith('/docs/components')}
        >
          Components
        </Navbar.Link>
        <Navbar.Link
          href="/docs/theming"
          active={page.url.pathname === '/docs/theming'}
        >
          Theming
        </Navbar.Link>
        <Navbar.Link
          href="/docs/changelog"
          active={page.url.pathname === '/docs/changelog'}
        >
          Changelog
        </Navbar.Link>
      </Navbar.Nav>

      <Spacer />

      <Hstack
        gap={2}
        nowrap
      >
        <IconButton
          href="https://github.com/ngblaylock/switchback-ui"
          icon="brand-github"
          label="GitHub repository"
          size="sm"
          variant="ghost"
          target="_blank"
          rel="noopener noreferrer"
        />
        <Divider
          vertical
          decorative
        />
        <ThemeSwitcher size="sm" />
      </Hstack>
    </Navbar.Collapse>
  </Navbar>
</header>

{@render children()}

<footer class="site-footer">
  <div class="site-footer-inner">
    <span>Switchback UI — Svelte 5+ Component Library (Pre-release Outline)</span>
    <span>100% Free Forever • WCAG 2.2 • Built with SvelteKit 3 &amp; Sass</span>
  </div>
</footer>
