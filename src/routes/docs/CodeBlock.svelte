<script lang="ts">
  import type { ClassValue } from 'svelte/elements';
  import { highlightCode } from './shiki';

  interface Props {
    class?: ClassValue;
    code: string;
    copyable?: boolean;
    flush?: boolean;
    lang?: string;
  }

  let { class: className, code, copyable = true, flush = false, lang = 'svelte' }: Props = $props();

  const trimmed = $derived(code.trim());
  let highlightedHtml = $state<string | null>(null);
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;

  $effect(() => {
    let cancelled = false;
    const source = trimmed;
    const language = lang;

    highlightCode(source, language)
      .then((html) => {
        if (!cancelled) {
          highlightedHtml = html;
        }
      })
      .catch(() => {
        if (!cancelled) {
          highlightedHtml = null;
        }
      });

    return () => {
      cancelled = true;
    };
  });

  $effect(() => {
    return () => {
      clearTimeout(copyTimer);
    };
  });

  async function copyCode() {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(trimmed);
      copied = true;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copied = false;
      }, 1800);
    } catch {
      copied = false;
    }
  }
</script>

<div class={['sb-code-block', { 'sb-code-block-flush': flush }, className]}>
  {#if copyable}
    <div class="sb-code-actions">
      <span
        class="sb-code-status"
        role="status"
      >
        {copied ? 'Copied' : ''}
      </span>
      <button
        type="button"
        class="sb-code-copy"
        onclick={copyCode}
      >
        Copy
      </button>
    </div>
  {/if}

  {#if highlightedHtml}
    {@html highlightedHtml}
  {:else}
    <pre><code>{trimmed}</code></pre>
  {/if}
</div>

<style>
  .sb-code-block {
    position: relative;
  }

  .sb-code-actions {
    position: absolute;
    inset-block-start: var(--s-spacer-2);
    inset-inline-end: var(--s-spacer-2);
    z-index: 1;
    display: flex;
    align-items: center;
    gap: var(--s-spacer-2);
    font-size: var(--s-font-size-xs);
  }

  .sb-code-status {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-code-block-bg);
    color: var(--s-code-block-color);
  }

  .sb-code-status:empty {
    padding: 0;
    opacity: 0;
    pointer-events: none;
  }

  .sb-code-copy {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border: var(--s-border-width) var(--s-border-style) var(--s-code-block-border);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-code-block-bg);
    color: var(--s-code-block-color);
    font: inherit;
    font-weight: var(--s-font-weight-medium);
    cursor: pointer;
  }

  .sb-code-block-flush :global(pre) {
    margin-block-end: 0;
    border: 0;
    border-radius: 0;
    border-block-start: var(--s-border-width) var(--s-border-style) var(--s-code-block-border);
  }
</style>
