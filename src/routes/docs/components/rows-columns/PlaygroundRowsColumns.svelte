<script lang="ts">
  import { Col, Row } from 'switchback-ui';
  import type {
    ColOffsetValue,
    ColOrderValue,
    ColSpanValue,
    GapValue,
    RowColsValue
  } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  type ColsChoice = 'none' | 'auto' | '1' | '2' | '3' | '4' | '6';
  type GapChoice = 'default' | '0' | '1' | '2' | '3' | '4' | '5' | '6';
  type SpanChoice = 'default' | 'auto' | '3' | '4' | '6' | '8' | '12';
  type OffsetChoice = '0' | '1' | '2' | '3' | '4';
  type OrderChoice = 'none' | 'first' | 'last' | '0' | '1' | '2';

  let colsChoice = $state<ColsChoice>('none');
  let gapXChoice = $state<GapChoice>('default');
  let gapYChoice = $state<GapChoice>('3');
  let spanChoice = $state<SpanChoice>('6');
  let offsetChoice = $state<OffsetChoice>('0');
  let orderChoice = $state<OrderChoice>('none');

  const resolvedCols = $derived<RowColsValue | undefined>(
    colsChoice === 'none'
      ? undefined
      : colsChoice === 'auto'
        ? 'auto'
        : (Number(colsChoice) as RowColsValue)
  );

  const resolvedGapX = $derived<GapValue | undefined>(
    gapXChoice === 'default' ? undefined : (Number(gapXChoice) as GapValue)
  );

  const resolvedGapY = $derived<GapValue | undefined>(
    gapYChoice === 'default' ? undefined : (Number(gapYChoice) as GapValue)
  );

  const resolvedSpan = $derived<ColSpanValue | undefined>(
    spanChoice === 'default'
      ? undefined
      : spanChoice === 'auto'
        ? 'auto'
        : (Number(spanChoice) as ColSpanValue)
  );

  const resolvedOffset = $derived<ColOffsetValue | undefined>(
    offsetChoice === '0' ? undefined : (Number(offsetChoice) as ColOffsetValue)
  );

  const resolvedOrder = $derived<ColOrderValue | undefined>(
    orderChoice === 'none'
      ? undefined
      : orderChoice === 'first' || orderChoice === 'last'
        ? orderChoice
        : (Number(orderChoice) as ColOrderValue)
  );

  const codePreview = $derived.by(() => {
    const rowAttrs: string[] = [];
    if (resolvedCols !== undefined) {
      rowAttrs.push(resolvedCols === 'auto' ? 'cols="auto"' : `cols={${resolvedCols}}`);
    }
    if (resolvedGapX !== undefined) rowAttrs.push(`gapX={${resolvedGapX}}`);
    if (resolvedGapY !== undefined) rowAttrs.push(`gapY={${resolvedGapY}}`);

    const colAttrs: string[] = [];
    if (resolvedSpan !== undefined) {
      colAttrs.push(resolvedSpan === 'auto' ? 'span="auto"' : `span={${resolvedSpan}}`);
    }
    if (resolvedOffset !== undefined) colAttrs.push(`offset={${resolvedOffset}}`);
    if (resolvedOrder !== undefined) {
      colAttrs.push(
        typeof resolvedOrder === 'string' ? `order="${resolvedOrder}"` : `order={${resolvedOrder}}`
      );
    }

    const rowOpen =
      rowAttrs.length > 1
        ? `<Row\n  ${rowAttrs.join('\n  ')}\n>`
        : rowAttrs.length === 1
          ? `<Row ${rowAttrs[0]}>`
          : '<Row>';
    const colBlock =
      colAttrs.length > 1
        ? `  <Col\n    ${colAttrs.join('\n    ')}\n  >\n    Active Col\n  </Col>`
        : colAttrs.length === 1
          ? `  <Col ${colAttrs[0]}>Active Col</Col>`
          : '  <Col>Active Col</Col>';
    return `${rowOpen}\n${colBlock}\n  <Col>Col 2</Col>\n  <Col>Col 3</Col>\n</Row>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <div class="playground-controls p-3">
    <div class="control-field">
      <label
        for="rc-cols"
        class="text-sm fw-semibold"
      >
        Row: cols
      </label>
      <select
        id="rc-cols"
        class="control-select"
        bind:value={colsChoice}
      >
        <option value="none">undefined</option>
        <option value="auto">"auto"</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="6">6</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="rc-gap-x"
        class="text-sm fw-semibold"
      >
        Row: gapX
      </label>
      <select
        id="rc-gap-x"
        class="control-select"
        bind:value={gapXChoice}
      >
        <option value="default">default (16px)</option>
        <option value="0">0 (0px)</option>
        <option value="1">1 (4px)</option>
        <option value="2">2 (8px)</option>
        <option value="3">3 (12px)</option>
        <option value="4">4 (16px)</option>
        <option value="5">5 (24px)</option>
        <option value="6">6 (32px)</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="rc-gap-y"
        class="text-sm fw-semibold"
      >
        Row: gapY
      </label>
      <select
        id="rc-gap-y"
        class="control-select"
        bind:value={gapYChoice}
      >
        <option value="default">default (0px)</option>
        <option value="0">0 (0px)</option>
        <option value="1">1 (4px)</option>
        <option value="2">2 (8px)</option>
        <option value="3">3 (12px)</option>
        <option value="4">4 (16px)</option>
        <option value="5">5 (24px)</option>
        <option value="6">6 (32px)</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="rc-span"
        class="text-sm fw-semibold"
      >
        Active Col: span
      </label>
      <select
        id="rc-span"
        class="control-select"
        bind:value={spanChoice}
      >
        <option value="default">undefined (.col)</option>
        <option value="auto">"auto"</option>
        <option value="3">3 (25%)</option>
        <option value="4">4 (33%)</option>
        <option value="6">6 (50%)</option>
        <option value="8">8 (67%)</option>
        <option value="12">12 (100%)</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="rc-offset"
        class="text-sm fw-semibold"
      >
        Active Col: offset
      </label>
      <select
        id="rc-offset"
        class="control-select"
        bind:value={offsetChoice}
      >
        <option value="0">0 (none)</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="rc-order"
        class="text-sm fw-semibold"
      >
        Active Col: order
      </label>
      <select
        id="rc-order"
        class="control-select"
        bind:value={orderChoice}
      >
        <option value="none">undefined</option>
        <option value="first">"first" (-1)</option>
        <option value="last">"last" (6)</option>
        <option value="0">0</option>
        <option value="1">1</option>
        <option value="2">2</option>
      </select>
    </div>
  </div>

  <div class="playground-preview p-4">
    <Row
      cols={resolvedCols}
      gapX={resolvedGapX}
      gapY={resolvedGapY}
    >
      <Col
        span={resolvedSpan}
        offset={resolvedOffset}
        order={resolvedOrder}
      >
        <div class="bg-accent-subtle fg-accent rounded-sm p-2 text-sm text-center fw-semibold">
          Active Col
        </div>
      </Col>
      <Col>
        <div class="bg-brand-subtle fg-brand rounded-sm p-2 text-sm text-center">Col 2</div>
      </Col>
      <Col>
        <div class="bg-brand-subtle fg-brand rounded-sm p-2 text-sm text-center">Col 3</div>
      </Col>
    </Row>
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
</style>
