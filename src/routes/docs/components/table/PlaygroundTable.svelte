<script lang="ts">
  import { Card, Hstack, Table, Vstack } from 'switchback-ui';
  import type {
    TableBorders,
    TableCaptionSide,
    TableColor,
    TableSize,
    TableVariant
  } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  const colors: TableColor[] = [
    'surface',
    'inverse',
    'brand',
    'accent',
    'success',
    'info',
    'warning',
    'danger'
  ];

  let borders = $state<TableBorders>('rows');
  let captionSide = $state<TableCaptionSide>('top');
  let color = $state<TableColor>('surface');
  let fixed = $state(false);
  let hover = $state(true);
  let responsive = $state(true);
  let showCaption = $state(true);
  let size = $state<TableSize>('md');
  let stripedMode = $state<'none' | 'rows' | 'columns'>('none');
  let variant = $state<TableVariant>('subtle');

  const striped = $derived(
    stripedMode === 'rows' ? true : stripedMode === 'columns' ? 'columns' : false
  );

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (borders !== 'rows') attrs.push(`borders="${borders}"`);
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (variant !== 'subtle') attrs.push(`variant="${variant}"`);
    if (stripedMode === 'rows') attrs.push('striped');
    if (stripedMode === 'columns') attrs.push('striped="columns"');
    if (hover) attrs.push('hover');
    if (fixed) attrs.push('fixed');
    if (!responsive) attrs.push('responsive={false}');
    if (captionSide !== 'top') attrs.push(`captionSide="${captionSide}"`);

    const opening =
      attrs.length === 0
        ? '<Table>'
        : attrs.length === 1
          ? `<Table ${attrs[0]}>`
          : `<Table\n  ${attrs.join('\n  ')}\n>`;

    const caption = showCaption ? '\n  <caption>Team directory</caption>' : '';
    return `${opening}${caption}
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Role</th>
      <th scope="col" class="text-end">Projects</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Alex Rivera</td>
      <td>Product Designer</td>
      <td class="text-end tabular-nums">12</td>
    </tr>
  </tbody>
</Table>`;
  });
</script>

<Card class="playground-card mb-5">
  <Card.Header class="bg-surface-200">
    <Hstack
      gap={4}
      class="playground-controls flex-wrap"
      role="group"
      aria-label="Table playground controls"
    >
      <Vstack gap={1}>
        <label
          for="tbl-size"
          class="text-sm fw-semibold"
        >
          size
        </label>
        <select
          id="tbl-size"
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
          for="tbl-borders"
          class="text-sm fw-semibold"
        >
          borders
        </label>
        <select
          id="tbl-borders"
          class="control-select"
          bind:value={borders}
        >
          <option value="rows">rows (default)</option>
          <option value="all">all</option>
          <option value="none">none</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="tbl-color"
          class="text-sm fw-semibold"
        >
          color
        </label>
        <select
          id="tbl-color"
          class="control-select"
          bind:value={color}
        >
          {#each colors as option (option)}
            <option value={option}>
              {option}{option === 'surface' ? ' (default)' : ''}
            </option>
          {/each}
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="tbl-variant"
          class="text-sm fw-semibold"
        >
          variant
        </label>
        <select
          id="tbl-variant"
          class="control-select"
          bind:value={variant}
        >
          <option value="subtle">subtle (default)</option>
          <option value="solid">solid</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="tbl-striped"
          class="text-sm fw-semibold"
        >
          striped
        </label>
        <select
          id="tbl-striped"
          class="control-select"
          bind:value={stripedMode}
        >
          <option value="none">none (default)</option>
          <option value="rows">rows</option>
          <option value="columns">columns</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="tbl-caption"
          class="text-sm fw-semibold"
        >
          captionSide
        </label>
        <select
          id="tbl-caption"
          class="control-select"
          bind:value={captionSide}
        >
          <option value="top">top (default)</option>
          <option value="bottom">bottom</option>
        </select>
      </Vstack>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={hover}
        />
        hover
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={fixed}
        />
        fixed
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={responsive}
        />
        responsive
      </label>

      <label class="control-check text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={showCaption}
        />
        caption
      </label>
    </Hstack>
  </Card.Header>

  <Card.Body class="p-0">
    <Table
      {borders}
      {captionSide}
      {color}
      {fixed}
      {hover}
      {responsive}
      {size}
      {striped}
      {variant}
    >
      {#if showCaption}
        <caption>Team directory</caption>
      {/if}
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Role</th>
          <th scope="col">Email</th>
          <th
            scope="col"
            class="text-end"
          >
            Projects
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Alex Rivera</td>
          <td>Product Designer</td>
          <td>alex@example.com</td>
          <td class="text-end tabular-nums">12</td>
        </tr>
        <tr>
          <td>Jordan Lee</td>
          <td>Frontend Engineer</td>
          <td>jordan@example.com</td>
          <td class="text-end tabular-nums">8</td>
        </tr>
        <tr>
          <td>Sam Patel</td>
          <td>Design Systems</td>
          <td>sam@example.com</td>
          <td class="text-end tabular-nums">19</td>
        </tr>
        <tr>
          <td>Morgan Chen</td>
          <td>Accessibility Lead</td>
          <td>morgan@example.com</td>
          <td class="text-end tabular-nums">6</td>
        </tr>
      </tbody>
    </Table>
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
