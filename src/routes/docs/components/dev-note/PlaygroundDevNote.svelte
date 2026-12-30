<script lang="ts">
  import { DevNote } from 'switchback-ui/dev';
  import CodeBlock from '../../CodeBlock.svelte';

  type IconChoice = 'tools' | 'bug' | 'warning' | 'info' | 'none';

  let title = $state('Dev Note');
  let iconChoice = $state<IconChoice>('tools');
  let alwaysShow = $state(true);

  const resolvedIcon = $derived(iconChoice === 'none' ? false : iconChoice);

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (title !== 'Dev Note') attrs.push(`title="${title}"`);
    if (iconChoice === 'none') attrs.push('icon={false}');
    else if (iconChoice !== 'tools') attrs.push(`icon="${iconChoice}"`);
    if (alwaysShow) attrs.push('alwaysShow');

    const open =
      attrs.length > 1
        ? `<DevNote\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<DevNote ${attrs[0]}>`
          : '<DevNote>';

    return `${open}\n  <p>Remember to swap mock fixture data before shipping.</p>\n</DevNote>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <div class="playground-controls p-3">
    <div class="control-field">
      <label
        for="dev-note-title"
        class="text-sm fw-semibold"
      >
        title
      </label>
      <select
        id="dev-note-title"
        class="control-select"
        bind:value={title}
      >
        <option value="Dev Note">"Dev Note" (default)</option>
        <option value="API Todo">"API Todo"</option>
        <option value="QA Checklist">"QA Checklist"</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="dev-note-icon"
        class="text-sm fw-semibold"
      >
        icon
      </label>
      <select
        id="dev-note-icon"
        class="control-select"
        bind:value={iconChoice}
      >
        <option value="tools">"tools" (default)</option>
        <option value="bug">"bug"</option>
        <option value="warning">"warning"</option>
        <option value="info">"info"</option>
        <option value="none">false (hidden)</option>
      </select>
    </div>

    <div class="control-toggles">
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
    <DevNote
      {title}
      icon={resolvedIcon}
      {alwaysShow}
      class="mb-0"
    >
      <p>Remember to swap mock fixture data before shipping.</p>
    </DevNote>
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
</style>
