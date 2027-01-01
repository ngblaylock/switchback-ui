<script lang="ts">
  import { Accordion, Card, Hstack, Vstack } from 'switchback-ui';
  import type { AccordionColor, AccordionSize, AccordionVariant } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  let color = $state<AccordionColor>('surface');
  let iconMode = $state<'chevron-rotate' | 'plus-swap' | 'arrow-static' | 'none'>('chevron-rotate');
  let single = $state(false);
  let size = $state<AccordionSize>('md');
  let variant = $state<AccordionVariant>('subtle');
  let inCard = $state(false);

  const icon = $derived.by(() => {
    if (iconMode === 'none') return null;
    if (iconMode === 'plus-swap') return 'plus';
    if (iconMode === 'arrow-static') return 'arrow-right';
    return 'chevron-down';
  });

  const expandedIcon = $derived.by(() => {
    if (iconMode === 'plus-swap') return 'minus';
    if (iconMode === 'arrow-static') return 'arrow-right';
    return undefined;
  });

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (iconMode === 'none') attrs.push('icon={null}');
    if (iconMode === 'plus-swap') {
      attrs.push('icon="plus"');
      attrs.push('expandedIcon="minus"');
    }
    if (iconMode === 'arrow-static') {
      attrs.push('icon="arrow-right"');
      attrs.push('expandedIcon="arrow-right"');
    }
    if (single) attrs.push('single');
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (variant !== 'subtle') attrs.push(`variant="${variant}"`);

    const openTag =
      attrs.length > 1
        ? `<Accordion\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<Accordion ${attrs[0]}>`
          : '<Accordion>';

    const body = `${openTag}
  <Accordion.Item open>
    <Accordion.Trigger>What is Switchback UI?</Accordion.Trigger>
    <Accordion.Panel>
      A Svelte 5, TypeScript-first, Sass-powered UI component library.
    </Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item>
    <Accordion.Trigger>Can multiple panels stay open?</Accordion.Trigger>
    <Accordion.Panel>
      Yes by default. Add the single prop to keep only one open at a time.
    </Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item>
    <Accordion.Trigger>How do I add a border?</Accordion.Trigger>
    <Accordion.Panel>
      Accordion is flush by default. Place it directly inside a Card for an outer border.
    </Accordion.Panel>
  </Accordion.Item>
</Accordion>`;

    if (inCard) {
      const cardAttrs: string[] = [];
      if (color !== 'surface') cardAttrs.push(`color="${color}"`);
      if (variant !== 'solid') cardAttrs.push(`variant="${variant}"`);

      const cardOpen =
        cardAttrs.length > 1
          ? `<Card\n  ${cardAttrs.join('\n  ')}\n>`
          : cardAttrs.length === 1
            ? `<Card ${cardAttrs[0]}>`
            : '<Card>';

      const indented = body
        .split('\n')
        .map((line) => `  ${line}`)
        .join('\n');
      return `${cardOpen}\n${indented}\n</Card>`;
    }

    return body;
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
      aria-label="Accordion playground controls"
    >
      <Vstack gap={1}>
        <label
          for="acc-color"
          class="text-sm fw-semibold"
        >
          color
        </label>
        <select
          id="acc-color"
          bind:value={color}
          class="control-select"
        >
          <option value="surface">surface</option>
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
          for="acc-variant"
          class="text-sm fw-semibold"
        >
          variant
        </label>
        <select
          id="acc-variant"
          bind:value={variant}
          class="control-select"
        >
          <option value="subtle">subtle</option>
          <option value="solid">solid</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="acc-size"
          class="text-sm fw-semibold"
        >
          size
        </label>
        <select
          id="acc-size"
          bind:value={size}
          class="control-select"
        >
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="acc-icon"
          class="text-sm fw-semibold"
        >
          icon mode
        </label>
        <select
          id="acc-icon"
          bind:value={iconMode}
          class="control-select"
        >
          <option value="chevron-rotate">chevron-down (rotate)</option>
          <option value="plus-swap">plus / minus (swap)</option>
          <option value="arrow-static">arrow-right (static)</option>
          <option value="none">hidden (null)</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <span class="text-sm fw-semibold">behavior</span>
        <Hstack gap={3}>
          <label class="control-check text-sm">
            <input
              type="checkbox"
              bind:checked={single}
            />
            single
          </label>
          <label class="control-check text-sm">
            <input
              type="checkbox"
              bind:checked={inCard}
            />
            inside Card
          </label>
        </Hstack>
      </Vstack>
    </Hstack>
  </Card.Header>

  <Card.Body class="bg-surface">
    {#if inCard}
      <Card
        {color}
        {variant}
      >
        <Accordion
          {color}
          {expandedIcon}
          {icon}
          {single}
          {size}
          {variant}
        >
          <Accordion.Item open>
            <Accordion.Trigger>What is Switchback UI?</Accordion.Trigger>
            <Accordion.Panel>
              A Svelte 5, TypeScript-first, Sass-powered UI component library.
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item>
            <Accordion.Trigger>Can multiple panels stay open?</Accordion.Trigger>
            <Accordion.Panel>
              Yes by default. Add the <code>single</code> prop to keep only one open at a time.
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item>
            <Accordion.Trigger>How do I add a border?</Accordion.Trigger>
            <Accordion.Panel>
              Accordion is flush by default. Place it directly inside a <code>Card</code> for an outer
              border.
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </Card>
    {:else}
      <Accordion
        {color}
        {expandedIcon}
        {icon}
        {single}
        {size}
        {variant}
      >
        <Accordion.Item open>
          <Accordion.Trigger>What is Switchback UI?</Accordion.Trigger>
          <Accordion.Panel>
            A Svelte 5, TypeScript-first, Sass-powered UI component library.
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Trigger>Can multiple panels stay open?</Accordion.Trigger>
          <Accordion.Panel>
            Yes by default. Add the <code>single</code> prop to keep only one open at a time.
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Trigger>How do I add a border?</Accordion.Trigger>
          <Accordion.Panel>
            Accordion is flush by default. Place it directly inside a <code>Card</code> for an outer border.
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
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
</style>
