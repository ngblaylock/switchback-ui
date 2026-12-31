<script lang="ts">
  import { Button, Card, Hstack, Spacer, Vstack } from 'switchback-ui';
  import type { CardColor, CardElevation, CardVariant } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  let variant = $state<CardVariant>('solid');
  let color = $state<CardColor>('surface');
  let elevation = $state<CardElevation>(0);
  let showHeader = $state(true);
  let showMedia = $state(false);
  let showFooter = $state(true);

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (variant !== 'solid') attrs.push(`variant="${variant}"`);
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (elevation > 0) attrs.push(`elevation={${elevation}}`);

    const open =
      attrs.length > 1
        ? `<Card\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<Card ${attrs[0]}>`
          : '<Card>';

    const sections: string[] = [];
    if (showMedia) {
      sections.push(
        '  <Card.Media>\n    <img\n      src="/images/example-800.jpg"\n      alt="Snow-capped alpine peaks rising above a sea of clouds at sunset"\n      width="800"\n      height="533"\n    />\n  </Card.Media>'
      );
    }
    if (showHeader) {
      sections.push('  <Card.Header>\n    <strong>Trail report</strong>\n  </Card.Header>');
    }
    sections.push(
      '  <Card.Body>\n    <p>Clear skies and dry switchbacks all the way to the ridge.</p>\n  </Card.Body>'
    );
    if (showFooter) {
      sections.push(
        '  <Card.Footer>\n    <span>Updated 10m ago</span>\n    <Spacer />\n    <Button size="sm">Details</Button>\n  </Card.Footer>'
      );
    }

    return `${open}\n${sections.join('\n')}\n</Card>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <Hstack
    gap={4}
    class="playground-controls p-3"
    role="group"
    aria-label="Card playground controls"
  >
    <Vstack gap={1}>
      <label
        for="card-variant"
        class="text-sm fw-semibold"
      >
        variant
      </label>
      <select
        id="card-variant"
        class="control-select"
        bind:value={variant}
      >
        <option value="solid">solid (default)</option>
        <option value="subtle">subtle</option>
      </select>
    </Vstack>

    <Vstack gap={1}>
      <label
        for="card-color"
        class="text-sm fw-semibold"
      >
        color
      </label>
      <select
        id="card-color"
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
        for="card-elevation"
        class="text-sm fw-semibold"
      >
        elevation
      </label>
      <select
        id="card-elevation"
        class="control-select"
        bind:value={elevation}
      >
        <option value={0}>0 (none)</option>
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
        <option value={4}>4</option>
      </select>
    </Vstack>

    <label class="control-check text-sm fw-semibold">
      <input
        type="checkbox"
        bind:checked={showMedia}
      />
      Card.Media
    </label>

    <label class="control-check text-sm fw-semibold">
      <input
        type="checkbox"
        bind:checked={showHeader}
      />
      Card.Header
    </label>

    <label class="control-check text-sm fw-semibold">
      <input
        type="checkbox"
        bind:checked={showFooter}
      />
      Card.Footer
    </label>
  </Hstack>

  <div class="playground-preview p-4">
    <div class="preview-stage">
      <Card
        {variant}
        {color}
        {elevation}
      >
        {#if showMedia}
          <Card.Media>
            <img
              src="/images/example-800.jpg"
              alt="Snow-capped alpine peaks rising above a sea of clouds at sunset"
              width="800"
              height="533"
              loading="lazy"
            />
          </Card.Media>
        {/if}

        {#if showHeader}
          <Card.Header>
            <strong>Trail report</strong>
          </Card.Header>
        {/if}

        <Card.Body>
          <p>Clear skies and dry switchbacks all the way to the ridge.</p>
        </Card.Body>

        {#if showFooter}
          <Card.Footer>
            <span>Updated 10m ago</span>
            <Spacer />
            <Button size="sm">Details</Button>
          </Card.Footer>
        {/if}
      </Card>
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
