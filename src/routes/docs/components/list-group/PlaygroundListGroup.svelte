<script lang="ts">
  import { Badge, Card, Hstack, Icon, ListGroup, Vstack } from 'switchback-ui';
  import type { ListGroupColor, ListGroupSize, ListGroupVariant } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  let size = $state<ListGroupSize>('md');
  let numbered = $state(false);
  let interactive = $state(true);
  let showDescription = $state(true);
  let showLeading = $state(true);
  let showTrailing = $state(true);
  let color = $state<ListGroupColor>('surface');
  let variant = $state<ListGroupVariant>('subtle');

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (interactive && !numbered) attrs.push('as="div"');
    if (numbered) attrs.push('numbered');
    if (size !== 'md') attrs.push(`size="${size}"`);

    const open =
      attrs.length > 1
        ? `<ListGroup\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<ListGroup ${attrs[0]}>`
          : '<ListGroup>';

    const sharedAttrs: string[] = [];
    if (interactive) sharedAttrs.push('as="button"');
    if (color !== 'surface') sharedAttrs.push(`color="${color}"`);
    if (variant !== 'subtle') sharedAttrs.push(`variant="${variant}"`);

    const firstAttrs = ['active', ...sharedAttrs];
    if (showDescription) firstAttrs.push('description="Configure keys and webhooks"');

    const secondAttrs = [...sharedAttrs];
    if (showDescription) secondAttrs.push('description="Manage team roles and invites"');

    const thirdAttrs = [...sharedAttrs, 'disabled'];

    const formatOpen = (list: string[]) =>
      list.length > 1
        ? `<ListGroup.Item\n    ${list.join('\n    ')}\n  >`
        : list.length === 1
          ? `<ListGroup.Item ${list[0]}>`
          : '<ListGroup.Item>';

    const firstBody: string[] = [];
    if (showLeading) {
      firstBody.push('    {#snippet leading()}\n      <Icon name="settings" />\n    {/snippet}');
    }
    firstBody.push('    API Settings');
    if (showTrailing) {
      firstBody.push(
        '    {#snippet trailing()}\n      <Badge\n        color="brand"\n        size="sm"\n      >\n        Active\n      </Badge>\n    {/snippet}'
      );
    }

    const secondBody: string[] = [];
    if (showLeading) {
      secondBody.push('    {#snippet leading()}\n      <Icon name="user" />\n    {/snippet}');
    }
    secondBody.push('    Team Members');

    return `${open}
  <ListGroup.Header>Account</ListGroup.Header>
  ${formatOpen(firstAttrs)}
${firstBody.join('\n')}
  </ListGroup.Item>
  ${formatOpen(secondAttrs)}
${secondBody.join('\n')}
  </ListGroup.Item>
  <ListGroup.Divider />
  ${formatOpen(thirdAttrs)}
    Billing (Locked)
  </ListGroup.Item>
</ListGroup>`;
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
      aria-label="ListGroup playground controls"
    >
      <Vstack gap={1}>
        <label
          for="lg-size"
          class="text-sm fw-semibold"
        >
          size
        </label>
        <select
          id="lg-size"
          class="control-select"
          bind:value={size}
        >
          <option value="sm">sm</option>
          <option value="md">md (default)</option>
          <option value="lg">lg</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="lg-color"
          class="text-sm fw-semibold"
        >
          color
        </label>
        <select
          id="lg-color"
          class="control-select"
          bind:value={color}
        >
          <option value="surface">surface (default)</option>
          <option value="inverse">inverse</option>
          <option value="brand">brand</option>
          <option value="accent">accent</option>
          <option value="success">success</option>
          <option value="info">info</option>
          <option value="warning">warning</option>
          <option value="danger">danger</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="lg-variant"
          class="text-sm fw-semibold"
        >
          variant
        </label>
        <select
          id="lg-variant"
          class="control-select"
          bind:value={variant}
        >
          <option value="subtle">subtle (default)</option>
          <option value="solid">solid</option>
        </select>
      </Vstack>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={numbered}
        />
        numbered
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={interactive}
        />
        as="button"
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={showDescription}
        />
        description
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={showLeading}
        />
        leading
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={showTrailing}
        />
        trailing
      </label>
    </Hstack>
  </Card.Header>

  <Card.Body>
    <div class="preview-stage">
      <ListGroup
        as={numbered ? 'ol' : interactive ? 'div' : 'ul'}
        {numbered}
        {size}
      >
        <ListGroup.Header>Account</ListGroup.Header>
        <ListGroup.Item
          active
          as={interactive ? 'button' : undefined}
          {color}
          {variant}
          description={showDescription ? 'Configure keys and webhooks' : undefined}
        >
          {#snippet leading()}
            {#if showLeading}
              <Icon name="settings" />
            {/if}
          {/snippet}
          API Settings
          {#snippet trailing()}
            {#if showTrailing}
              <Badge
                color="brand"
                size="sm"
              >
                Active
              </Badge>
            {/if}
          {/snippet}
        </ListGroup.Item>
        <ListGroup.Item
          as={interactive ? 'button' : undefined}
          {color}
          {variant}
          description={showDescription ? 'Manage team roles and invites' : undefined}
        >
          {#snippet leading()}
            {#if showLeading}
              <Icon name="user" />
            {/if}
          {/snippet}
          Team Members
        </ListGroup.Item>
        <ListGroup.Divider />
        <ListGroup.Item
          as={interactive ? 'button' : undefined}
          {color}
          {variant}
          disabled
        >
          Billing (Locked)
        </ListGroup.Item>
      </ListGroup>
    </div>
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

  .control-select {
    padding-block: var(--s-spacer-1);
    padding-inline: var(--s-spacer-2);
    border: var(--s-border-width) var(--s-border-style) var(--s-surface-500);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
  }

  .control-check {
    display: inline-flex;
    align-items: center;
    gap: var(--s-spacer-2);
    padding-block: var(--s-spacer-1);
    cursor: pointer;
  }

  .preview-stage {
    max-inline-size: 420px;
    margin-inline: auto;
  }
</style>
