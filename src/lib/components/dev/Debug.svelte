<script lang="ts">
  import Icon from '../media/Icon.svelte';
  import type { DebugProps } from '../../types/dev.js';
  import { highlightDebugJson } from './shiki.js';

  let {
    alwaysShow = false,
    class: className,
    data,
    highlighter,
    icon = 'bug',
    maxHeight = '300px',
    ref = $bindable(null),
    shikiTheme = 'material-theme',
    title = 'Debug',
    ...rest
  }: DebugProps = $props();

  const isVisible = $derived(Boolean(import.meta.env?.DEV) || alwaysShow);

  function safeStringify(value: unknown): string {
    if (value === undefined) return 'undefined';
    if (typeof value === 'function') return `[Function: ${value.name || 'anonymous'}]`;
    if (typeof value === 'symbol') return value.toString();

    const seen = new WeakSet<object>();
    try {
      const result = JSON.stringify(
        value,
        (_key, val) => {
          if (typeof val === 'bigint') return `${val.toString()}n`;
          if (typeof val === 'function') return `[Function: ${val.name || 'anonymous'}]`;
          if (typeof val === 'symbol') return val.toString();
          if (val !== null && typeof val === 'object') {
            if (seen.has(val)) return '[Circular]';
            seen.add(val);
          }
          return val;
        },
        2
      );
      return result ?? String(value);
    } catch {
      return String(value);
    }
  }

  const formatted = $derived(safeStringify(data));
  const typeLabel = $derived(
    Array.isArray(data) ? `array(${data.length})` : data === null ? 'null' : typeof data
  );

  let highlightedHtml = $state<string | null>(null);

  $effect(() => {
    if (!isVisible || typeof window === 'undefined') {
      highlightedHtml = null;
      return;
    }

    let cancelled = false;
    const source = formatted;
    const theme = shikiTheme;
    const custom = highlighter;

    highlightDebugJson(source, theme, custom).then((html) => {
      if (!cancelled) {
        highlightedHtml = html;
      }
    });

    return () => {
      cancelled = true;
    };
  });
</script>

{#if isVisible}
  <div
    bind:this={ref}
    class={['dev-debug', className]}
    style:--s-dev-debug-max-height={maxHeight}
    {...rest}
  >
    <div class="dev-debug-header">
      <span class="dev-debug-title">
        {#if icon !== false}
          <Icon name={icon} />
        {/if}
        <span>{title}</span>
      </span>
      <span class="dev-debug-badge">{typeLabel}</span>
    </div>

    <div class="dev-debug-code">
      {#if highlightedHtml}
        {@html highlightedHtml}
      {:else}
        <pre><code>{formatted}</code></pre>
      {/if}
    </div>
  </div>
{/if}
