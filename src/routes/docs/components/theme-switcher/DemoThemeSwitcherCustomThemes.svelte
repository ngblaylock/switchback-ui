<script lang="ts">
  import { Card, ThemeSwitcher } from 'switchback-ui';

  let scope = $state<HTMLElement | null>(null);
</script>

<!-- `target` scopes the theme to this box instead of the whole page -->
<div
  bind:this={scope}
  class="theme-scope rounded-md p-4"
  data-theme="light"
>
  <Card class="mb-3">
    <Card.Body>
      Custom themes plug into <code>themes</code>. This box is the switcher's <code>target</code>.
    </Card.Body>
  </Card>

  {#if scope}
    <ThemeSwitcher
      mode="segmented"
      size="sm"
      storageKey={null}
      target={scope}
      themes={['light', 'dark', 'sepia', 'ocean']}
      icons={{ sepia: 'eye' }}
      labels={{ ocean: 'Ocean (default icon)' }}
    />
  {/if}
</div>

<style>
  .theme-scope {
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  :global(.theme-scope[data-theme='sepia']) {
    --s-bg: #f4ecd8;
    --s-bg-subtle: #eadfc4;
    --s-text: #433422;
    --s-border-color: #cdbd98;
    color-scheme: light;
  }

  :global(.theme-scope[data-theme='ocean']) {
    --s-bg: #0b2536;
    --s-bg-subtle: #123a52;
    --s-text: #e0f2fe;
    --s-border-color: #1e5a7a;
    color-scheme: dark;
  }
</style>
