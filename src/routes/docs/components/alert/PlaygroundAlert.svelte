<script lang="ts">
  import { Alert, Button, Card, Hstack, Vstack } from 'switchback-ui';
  import type { AlertColor } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  let color = $state<AlertColor>('info');
  let title = $state('Heads up');
  let message = $state('Changes you save here take effect immediately for your workspace.');
  let dismissible = $state(false);
  let hideIcon = $state(false);
  let open = $state(true);

  const isContextual = $derived(
    color === 'danger' || color === 'info' || color === 'success' || color === 'warning'
  );

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (title.trim()) attrs.push(`title="${title.trim()}"`);
    if (dismissible) attrs.push('ondismiss={handleDismiss}');
    if (hideIcon && isContextual) attrs.push('icon={false}');

    const openTag =
      attrs.length > 1
        ? `<Alert\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<Alert ${attrs[0]}>`
          : '<Alert>';

    return `${openTag}\n  ${message}\n</Alert>`;
  });
</script>

<Card
  variant="subtle"
  class="playground-card mb-5"
>
  <Card.Header class="bg-surface-200">
    <Hstack
      gap={4}
      class="playground-controls"
      role="group"
      aria-label="Alert playground controls"
    >
      <Vstack gap={1}>
        <label
          for="alert-color"
          class="text-sm fw-semibold"
        >
          color
        </label>
        <select
          id="alert-color"
          class="control-select"
          bind:value={color}
        >
          <option value="surface">surface (default)</option>
          <option value="inverse">inverse</option>
          <option value="brand">brand</option>
          <option value="accent">accent</option>
          <option value="success">success (icon)</option>
          <option value="info">info (icon)</option>
          <option value="warning">warning (icon)</option>
          <option value="danger">danger (icon)</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="alert-title"
          class="text-sm fw-semibold"
        >
          title (optional)
        </label>
        <input
          id="alert-title"
          class="control-input"
          type="text"
          placeholder="No title"
          bind:value={title}
        />
      </Vstack>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={dismissible}
        />
        ondismiss
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={hideIcon}
          disabled={!isContextual}
        />
        icon={'{false}'}
      </label>
    </Hstack>
  </Card.Header>

  <Card.Body class="bg-surface">
    {#if open}
      <Alert
        {color}
        title={title.trim() || undefined}
        ondismiss={dismissible ? () => (open = false) : undefined}
        icon={hideIcon && isContextual ? false : undefined}
      >
        {message}
      </Alert>
    {:else}
      <Hstack
        gap={3}
        class="items-center"
      >
        <span class="text-sm fg-muted">Alert dismissed.</span>
        <Button
          size="sm"
          variant="outline"
          onclick={() => (open = true)}
        >
          Reset alert
        </Button>
      </Hstack>
    {/if}
  </Card.Body>

  <CodeBlock
    code={codePreview}
    lang="svelte"
    flush
  />
</Card>

<style>
  :global(.playground-card .playground-controls) {
    align-items: end;
  }

  .control-select,
  .control-input {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border: var(--s-border-width) var(--s-border-style) var(--s-surface-500);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  .control-input {
    inline-size: 11rem;
  }

  .control-check {
    display: inline-flex;
    align-items: center;
    gap: var(--s-spacer-2);
    padding-block: var(--s-spacer-1);
    cursor: pointer;
  }
</style>
