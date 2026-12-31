<script lang="ts">
  import { Button, Hstack, Spacer, Vstack } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  type LayoutMode = 'toolbar' | 'centered' | 'vertical';

  let mode = $state<LayoutMode>('toolbar');

  const codePreview = $derived.by(() => {
    if (mode === 'toolbar') {
      return `<Hstack\n  gap={3}\n  nowrap\n>\n  <strong>Settings</strong>\n  <Spacer />\n  <Button\n    size="sm"\n    variant="ghost"\n  >\n    Cancel\n  </Button>\n  <Button\n    size="sm"\n    color="brand"\n  >\n    Save\n  </Button>\n</Hstack>`;
    }

    if (mode === 'centered') {
      return `<Hstack\n  gap={3}\n  nowrap\n>\n  <Button\n    size="sm"\n    variant="outline"\n  >\n    Back\n  </Button>\n  <Spacer />\n  <span>Step 2 of 4</span>\n  <Spacer />\n  <Button\n    size="sm"\n    color="brand"\n  >\n    Next\n  </Button>\n</Hstack>`;
    }

    return `<Vstack\n  gap={3}\n  style="min-block-size: 160px"\n>\n  <strong>Project notes</strong>\n  <p>Draft synced with team workspace.</p>\n  <Spacer />\n  <div>\n    <Button\n      size="sm"\n      color="brand"\n    >\n      Publish\n    </Button>\n  </div>\n</Vstack>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <Hstack
    gap={4}
    class="playground-controls p-3"
    role="group"
    aria-label="Spacer playground controls"
  >
    <Vstack gap={1}>
      <label
        for="spacer-mode"
        class="text-sm fw-semibold"
      >
        Layout pattern
      </label>
      <select
        id="spacer-mode"
        class="control-select"
        bind:value={mode}
      >
        <option value="toolbar">Toolbar split (Hstack + 1 Spacer)</option>
        <option value="centered">Centered item (Hstack + 2 Spacers)</option>
        <option value="vertical">Bottom footer (Vstack + 1 Spacer)</option>
      </select>
    </Vstack>
  </Hstack>

  <div class="playground-preview p-4">
    <div class="preview-frame rounded-sm p-4">
      {#if mode === 'toolbar'}
        <Hstack
          gap={3}
          nowrap
        >
          <strong>Settings</strong>
          <Spacer />
          <Button
            size="sm"
            variant="ghost"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            color="brand"
          >
            Save
          </Button>
        </Hstack>
      {:else if mode === 'centered'}
        <Hstack
          gap={3}
          nowrap
        >
          <Button
            size="sm"
            variant="outline"
          >
            Back
          </Button>
          <Spacer />
          <span>Step 2 of 4</span>
          <Spacer />
          <Button
            size="sm"
            color="brand"
          >
            Next
          </Button>
        </Hstack>
      {:else}
        <Vstack
          gap={3}
          class="vertical-frame"
        >
          <strong>Project notes</strong>
          <p class="mb-0 text-sm fg-muted">Draft synced with team workspace.</p>
          <Spacer />
          <div>
            <Button
              size="sm"
              color="brand"
            >
              Publish
            </Button>
          </div>
        </Vstack>
      {/if}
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

  .playground-card :global(.playground-controls) {
    align-items: end;
    background-color: var(--s-bg-muted);
    border-block-end: var(--s-border-width) var(--s-border-style) var(--s-border-color);
  }

  .control-select {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border: var(--s-border-width) var(--s-border-style) var(--s-surface-500);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  .preview-frame {
    border: var(--s-border-width) dashed var(--s-border-color-strong);
    background-color: var(--s-bg);
  }

  .preview-frame :global(.vertical-frame) {
    min-block-size: 160px;
  }
</style>
