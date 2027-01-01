<script lang="ts">
  import { Breadcrumb, Card, Hstack, Icon, Vstack } from 'switchback-ui';
  import type { BreadcrumbSize } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  type SeparatorOption = 'slash' | 'chevron' | 'dot' | 'arrow';

  let separatorMode = $state<SeparatorOption>('slash');
  let showIcons = $state(false);
  let size = $state<BreadcrumbSize>('md');
  let wrap = $state(false);

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (separatorMode === 'dot') attrs.push('separator="·"');
    else if (separatorMode === 'arrow') attrs.push('separator="→"');
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (wrap) attrs.push('wrap');

    const openTag =
      attrs.length > 1
        ? `<Breadcrumb\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<Breadcrumb ${attrs[0]}>`
          : '<Breadcrumb>';

    const sepSnippet =
      separatorMode === 'chevron'
        ? `\n  {#snippet separator()}\n    <Icon name="chevron-right" />\n  {/snippet}\n`
        : '';

    const homeLabel = showIcons ? `\n    <Icon name="home" />\n    Home\n  ` : 'Home';

    return `${openTag}${sepSnippet}
  <Breadcrumb.Item href="#home">${homeLabel}</Breadcrumb.Item>
  <Breadcrumb.Item href="#products">Products</Breadcrumb.Item>
  <Breadcrumb.Item href="#audio">Audio</Breadcrumb.Item>
  <Breadcrumb.Item current>Wireless Headphones</Breadcrumb.Item>
</Breadcrumb>`;
  });
</script>

{#snippet chevronSeparator()}
  <Icon name="chevron-right" />
{/snippet}

<Card
  variant="subtle"
  class="playground-card mb-5"
>
  <Card.Header class="bg-surface-200">
    <Hstack
      gap={4}
      class="playground-controls"
      role="group"
      aria-label="Breadcrumb playground controls"
    >
      <Vstack gap={1}>
        <label
          for="breadcrumb-separator"
          class="text-sm fw-semibold"
        >
          separator
        </label>
        <select
          id="breadcrumb-separator"
          class="control-select"
          bind:value={separatorMode}
        >
          <option value="slash">/ (default)</option>
          <option value="chevron">chevron icon snippet</option>
          <option value="dot">·</option>
          <option value="arrow">→</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="breadcrumb-size"
          class="text-sm fw-semibold"
        >
          size
        </label>
        <select
          id="breadcrumb-size"
          class="control-select"
          bind:value={size}
        >
          <option value="sm">sm</option>
          <option value="md">md (default)</option>
          <option value="lg">lg</option>
        </select>
      </Vstack>

      <Hstack
        gap={3}
        class="pt-4"
      >
        <label class="d-inline-flex align-items-center gap-2 text-sm">
          <input
            type="checkbox"
            bind:checked={showIcons}
          />
          Icon
        </label>
        <label class="d-inline-flex align-items-center gap-2 text-sm">
          <input
            type="checkbox"
            bind:checked={wrap}
          />
          wrap
        </label>
      </Hstack>
    </Hstack>
  </Card.Header>

  <Card.Body class="py-5">
    <Breadcrumb
      separator={separatorMode === 'chevron'
        ? chevronSeparator
        : separatorMode === 'dot'
          ? '·'
          : separatorMode === 'arrow'
            ? '→'
            : '/'}
      {size}
      {wrap}
    >
      <Breadcrumb.Item href="#home">
        {#if showIcons}
          <Icon name="home" />
        {/if}
        Home
      </Breadcrumb.Item>
      <Breadcrumb.Item href="#products">Products</Breadcrumb.Item>
      <Breadcrumb.Item href="#audio">Audio</Breadcrumb.Item>
      <Breadcrumb.Item current>Wireless Headphones</Breadcrumb.Item>
    </Breadcrumb>
  </Card.Body>

  <CodeBlock
    code={codePreview}
    lang="svelte"
  />
</Card>
