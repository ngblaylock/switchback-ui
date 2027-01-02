<script lang="ts">
  import { AspectRatio, Card, Hstack, Vstack } from 'switchback-ui';
  import type { AspectRatioFit } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  let ratio = $state('16x9');
  let customRatio = $state('3 / 2');
  let fit = $state<AspectRatioFit>('cover');
  let position = $state('center');

  const effectiveRatio = $derived(ratio === 'custom' ? customRatio : ratio);

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (effectiveRatio !== '16x9') attrs.push(`ratio="${effectiveRatio}"`);
    if (fit !== 'cover') attrs.push(`fit="${fit}"`);
    if (position !== 'center') attrs.push(`position="${position}"`);

    const openTag =
      attrs.length > 1
        ? `<AspectRatio\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<AspectRatio ${attrs[0]}>`
          : '<AspectRatio>';

    return `${openTag}\n  <img\n    src="/images/example-1-800.jpg"\n    alt="Snow-capped alpine peaks rising above a sea of clouds at sunset"\n    width="800"\n    height="533"\n  />\n</AspectRatio>`;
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
      aria-label="AspectRatio playground controls"
    >
      <Vstack gap={1}>
        <label
          for="aspect-ratio-preset"
          class="text-sm fw-semibold"
        >
          ratio
        </label>
        <select
          id="aspect-ratio-preset"
          class="control-select"
          bind:value={ratio}
        >
          <option value="16x9">16x9 (default)</option>
          <option value="1x1">1x1</option>
          <option value="4x3">4x3</option>
          <option value="21x9">21x9</option>
          <option value="auto">auto</option>
          <option value="custom">custom</option>
        </select>
      </Vstack>

      {#if ratio === 'custom'}
        <Vstack gap={1}>
          <label
            for="aspect-ratio-custom"
            class="text-sm fw-semibold"
          >
            custom ratio
          </label>
          <input
            id="aspect-ratio-custom"
            class="control-select"
            type="text"
            bind:value={customRatio}
            placeholder="e.g. 3 / 2 or 4:5"
          />
        </Vstack>
      {/if}

      <Vstack gap={1}>
        <label
          for="aspect-ratio-fit"
          class="text-sm fw-semibold"
        >
          fit
        </label>
        <select
          id="aspect-ratio-fit"
          class="control-select"
          bind:value={fit}
        >
          <option value="cover">cover (default)</option>
          <option value="contain">contain</option>
          <option value="fill">fill</option>
          <option value="scale-down">scale-down</option>
          <option value="none">none</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="aspect-ratio-position"
          class="text-sm fw-semibold"
        >
          position
        </label>
        <select
          id="aspect-ratio-position"
          class="control-select"
          bind:value={position}
        >
          <option value="center">center (default)</option>
          <option value="top">top</option>
          <option value="bottom">bottom</option>
          <option value="left">left</option>
          <option value="right">right</option>
        </select>
      </Vstack>
    </Hstack>
  </Card.Header>

  <Card.Body class="d-flex justify-content-center p-5">
    <div style="inline-size: min(100%, 420px);">
      <AspectRatio
        ratio={effectiveRatio}
        {fit}
        {position}
        class="rounded border bg-surface-200"
      >
        <img
          src="/images/example-1-800.jpg"
          alt="Snow-capped alpine peaks rising above a sea of clouds at sunset"
          width="800"
          height="533"
        />
      </AspectRatio>
    </div>
  </Card.Body>

  <CodeBlock code={codePreview} />
</Card>
