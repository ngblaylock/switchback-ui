<script lang="ts">
  import { page } from '$app/state';
  import favicon from '#lib/assets/favicon.svg';
  import '#lib/scss/index.scss';
  import type { LayoutProps } from './$types';
  import './styles/outline.css';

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
  <link
    rel="icon"
    href={favicon}
  />
  <title>Switchback UI — Webpage Outline</title>
</svelte:head>

<a
  href="#main-content"
  class="skip-link visually-hidden-focusable"
>
  Skip to content
</a>

<header class="site-header">
  <div class="site-header-inner">
    <div class="header-left">
      <a
        href="/"
        class="brand-link"
      >
        <svg
          class="brand-logo"
          viewBox="0 0 1247 936"
          aria-hidden="true"
        >
          <g transform="matrix(1,0,0,1,-2695.312532,-286)">
            <g transform="matrix(0.66971,0,0,0.502282,1841.432296,-436.282223)">
              <g transform="matrix(1.924619,0,0,2.566159,-1805.055007,-3273.590155)">
                <path
                  d="M1997.642,1884.644C2020.566,1862.284 2051.658,1849.722 2084.077,1849.722C2116.497,1849.722 2147.589,1862.284 2170.513,1884.644L2513.773,2219.462C2542.083,2247.076 2554.735,2286.462 2547.642,2324.895C2540.549,2363.329 2514.609,2395.939 2478.204,2412.189L2255.791,2511.468C2146.753,2560.14 2021.402,2560.14 1912.364,2511.468L1689.951,2412.189C1653.545,2395.939 1627.606,2363.329 1620.513,2324.895C1613.42,2286.462 1626.072,2247.076 1654.382,2219.462L1997.642,1884.644ZM2282.57,2034.419L2217.991,1971.429C2172.823,2007.254 2122.389,2036.397 2072.546,2061.091C1965.942,2113.906 1860.893,2146.804 1804.428,2176.08C1780.492,2188.49 1763.484,2201.477 1753.706,2213.604C1740.198,2230.356 1735.857,2247.85 1738.145,2265.301C1741.671,2292.194 1759.332,2315.397 1795.634,2327.987C1836.766,2342.253 1915.299,2342.032 2003.969,2335.332C2106.58,2327.578 2224.176,2312.839 2304.403,2313.994C2307.709,2314.041 2311.103,2314.191 2314.515,2314.416C2280.317,2336.298 2232.139,2366.686 2188.017,2392.948C2128.683,2428.265 2064.566,2468.521 2008.092,2511.935C2061.525,2522.474 2116.719,2521.782 2169.921,2509.858C2218.839,2479.065 2267.742,2451.073 2309.188,2426.678C2372.34,2389.507 2419.425,2357.687 2434.135,2337.486C2447.117,2319.659 2448.593,2302.804 2445.62,2289.352C2439.678,2262.464 2414.792,2237.14 2366.079,2228.418C2306.089,2217.677 2195.538,2227.381 2085.468,2237.476C2002.989,2245.041 1920.797,2252.619 1864.043,2248.696C1873.359,2244.014 1883.397,2239.277 1893.092,2235.28C1995.263,2193.156 2156.985,2136.683 2282.57,2034.419Z"
                />
              </g>
            </g>
          </g>
        </svg>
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
