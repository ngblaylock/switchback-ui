<script lang="ts">
  import { Button, Icon } from 'switchback-ui';
  import { DevToolbar } from 'switchback-ui/dev';
  import CodeBlock from '../../CodeBlock.svelte';

  let title = $state('Development');
  let collapsible = $state(true);
  let sticky = $state(true);
  let alwaysShow = $state(true);

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (title !== 'Development') attrs.push(`title="${title}"`);
    if (!collapsible) attrs.push('collapsible={false}');
    if (!sticky) attrs.push('sticky={false}');
    if (alwaysShow) attrs.push('alwaysShow');

    const open =
      attrs.length > 1
        ? `<DevToolbar\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<DevToolbar ${attrs[0]}>`
          : '<DevToolbar>';

    return `${open}\n  <Button\n    href="/docs/philosophy"\n    size="sm"\n  >\n    <Icon name="external-link" />\n    Docs\n  </Button>\n  <Button\n    size="sm"\n    color="inverse"\n  >\n    Seed DB\n  </Button>\n</DevToolbar>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <div class="playground-controls p-3">
    <div class="control-field">
      <label
        for="dev-tb-title"
        class="text-sm fw-semibold"
      >
        title
      </label>
      <select
        id="dev-tb-title"
        class="control-select"
        bind:value={title}
      >
        <option value="Development">"Development" (default)</option>
        <option value="Staging">"Staging"</option>
        <option value="Local Preview">"Local Preview"</option>
      </select>
    </div>

    <div class="control-toggles">
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={collapsible}
        />
        <span>collapsible</span>
      </label>
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={sticky}
        />
        <span>sticky</span>
      </label>
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={alwaysShow}
        />
        <span>alwaysShow</span>
      </label>
    </div>
  </div>

  <div class="playground-preview p-4">
    <div class="toolbar-stage rounded-sm">
      <DevToolbar
        {title}
        {collapsible}
        sticky={false}
        offset={false}
        {alwaysShow}
      >
        <Button
          href="/docs/philosophy"
          size="sm"
        >
          <Icon name="external-link" />
          Docs
        </Button>
        <Button
          href="/docs/theming"
          size="sm"
        >
          Theming
        </Button>
        <Button
          size="sm"
          color="inverse"
          onclick={() => {}}
        >
          Seed DB
        </Button>
      </DevToolbar>

      <div class="stage-body p-4">
        <p class="text-sm fg-muted mb-0">
          {#if collapsible}
            Hover over (or tab into) the strip at the top of this preview to reveal the toolbar.
          {:else}
            Toolbar stays expanded at the top of the container.
          {/if}
        </p>
      </div>
    </div>
  </div>

  <CodeBlock
    code={codePreview}
    lang="svelte"
    flush
  />
</div>

<style>
  .playground-card {
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color);
    background-color: var(--s-bg-subtle);
    overflow: hidden;
  }

  .playground-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    gap: var(--s-spacer-4);
    background-color: var(--s-bg-muted);
    border-block-end: var(--s-border-width) var(--s-border-style) var(--s-border-color);
  }

  .control-field {
    display: flex;
    flex-direction: column;
    gap: var(--s-spacer-1);
  }

  .control-select {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color-strong);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  .control-toggles {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--s-spacer-3);
    padding-block: var(--s-spacer-1);
  }

  .control-check {
    display: inline-flex;
    align-items: center;
    gap: var(--s-spacer-1);
    cursor: pointer;
  }

  .toolbar-stage {
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color-strong);
    background-color: var(--s-bg);
    overflow: hidden;
    min-block-size: 96px;
  }
</style>
