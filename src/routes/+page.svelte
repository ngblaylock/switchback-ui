<script lang="ts">
  import { Button, Col, Container, Hstack, Row } from 'switchback-ui';
  import { allComponents, bottomDocGroups, semanticColors, topDocGroups } from './docs/navigation';
  import HeroEmblem from './HeroEmblem.svelte';

  const totalComponents = allComponents.length;

  const pillars = [
    {
      title: 'Svelte 5+ Runes & Snippets',
      body: 'Purpose-built for modern Svelte 5 without legacy wrappers or SvelteKit lock-in.'
    },
    {
      title: 'Sass & CSS-Native',
      body: 'Bootstrap-familiar ergonomics with modern Sass @use/@forward and CSS custom properties.'
    },
    {
      title: 'Full-App Components',
      body: 'DataTable, searchable Select/Combobox, TreeView, temporal & currency inputs, and app shells.'
    },
    {
      title: 'WCAG 2.2 Strictly Enforced',
      body: 'Native semantics, native CSS outline focus rings, >= 4.5:1 AA contrast, and no floating labels.'
    },
    {
      title: 'Extensible Theming',
      body: 'Built-in light, dark, and system modes plus custom [data-theme="..."] support from day one.'
    },
    {
      title: 'Minimal Deps & Subpath Isolation',
      body: 'In-house core logic with optional heavy peers like Tiptap isolated to subpath exports.'
    }
  ];
</script>

<svelte:head>
  <title>Switchback UI — Svelte 5+ Component Library Outline</title>
</svelte:head>

<Container
  as="main"
  id="main-content"
  cap="lg"
  class="py-6"
>
  <section
    class="hero mb-6"
    aria-labelledby="hero-title"
  >
    <Row gap={6}>
      <Col span={{ xs: 12, md: 7 }}>
        <p class="text-xs text-uppercase mb-2">Svelte 5+ • TypeScript-First • WCAG 2.2</p>
        <h1 id="hero-title">A Sass-powered, full-app UI library built for Svelte 5.</h1>
        <p>
          Batteries-included components, accessible color &amp; surface tokens, and predictable
          ergonomics—inspired by Bootstrap, PrimeVue, Tailwind, and Vuetify, without Tailwind
          lock-in or paywalled Pro tiers.
          <strong>Made by Humans and AI, for Humans and AI</strong>: thoughtfully reviewed for
          real-world craft, with clear ergonomics for developers and strict TypeScript plus
          <code>llms.txt</code> for AI coding assistants.
        </p>
        <Hstack
          gap={3}
          class="mt-4"
        >
          <Button
            href="/docs/philosophy"
            color="brand"
          >
            Explore Docs
          </Button>
          <Button
            href="/docs/components"
            color="brand"
            variant="outline"
          >
            Browse Components ({totalComponents})
          </Button>
        </Hstack>
      </Col>
      <Col span={{ xs: 12, md: 5 }}>
        <HeroEmblem />
      </Col>
    </Row>
  </section>

  <section
    class="mb-6"
    aria-labelledby="palette-heading"
  >
    <h2 id="palette-heading">Semantic Color Baseline</h2>
    <p>
      All six core roles meet WCAG AA (&ge; 4.5:1) against white. Toggle Light / Dark / System in
      the top bar to inspect how the surface scale flips.
    </p>
    <div class="palette-strip">
      {#each semanticColors as item}
        <div class="swatch">
          <div
            class="swatch-chip"
            style:background-color={`var(${item.token})`}
            style:color={`var(${item.token}-on)`}
          >
            {item.role}
          </div>
          <div class="swatch-info">
            <span>{item.hex}</span>
            <span>{item.contrast}</span>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <section
    class="mb-6"
    aria-labelledby="pillars-heading"
  >
    <h2 id="pillars-heading">Core Design Pillars</h2>
    <dl>
      {#each pillars as pillar}
        <dt>{pillar.title}</dt>
        <dd>{pillar.body}</dd>
      {/each}
    </dl>
  </section>

  <section aria-labelledby="sitemap-heading">
    <h2 id="sitemap-heading">High-Level Site Navigation</h2>

    {#each [...topDocGroups, ...bottomDocGroups] as group}
      <h3>{group.title}</h3>
      <ul>
        {#each group.items as item}
          <li><a href={item.href}>{item.label}</a></li>
        {/each}
      </ul>
    {/each}
  </section>
</Container>

<style>
  .hero :global(.row) {
    align-items: center;
  }
</style>
