<script lang="ts">
  import { Container } from 'switchback-ui';
  import type { DefaultBreakpoint } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  type FluidChoice = 'default' | 'true' | DefaultBreakpoint;
  type CapChoice = 'none' | DefaultBreakpoint;

  let fluidChoice = $state<FluidChoice>('default');
  let capChoice = $state<CapChoice>('none');

  const resolvedFluid = $derived<boolean | DefaultBreakpoint>(
    fluidChoice === 'default' ? false : fluidChoice === 'true' ? true : fluidChoice
  );

  const resolvedCap = $derived<DefaultBreakpoint | undefined>(
    capChoice === 'none' ? undefined : capChoice
  );

  const emittedClasses = $derived.by(() => {
    const base =
      resolvedFluid === true
        ? 'container-fluid'
        : typeof resolvedFluid === 'string'
          ? `${resolvedFluid}:container`
          : 'container';
    return resolvedCap ? `${base} container-cap-${resolvedCap}` : base;
  });

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (resolvedFluid === true) attrs.push('fluid');
    else if (typeof resolvedFluid === 'string') attrs.push(`fluid="${resolvedFluid}"`);
    if (resolvedCap) attrs.push(`cap="${resolvedCap}"`);
    const open =
      attrs.length > 1
        ? `<Container\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<Container ${attrs[0]}>`
          : '<Container>';
    return `${open}\n  ...\n</Container>`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <div class="playground-controls p-3">
    <div class="control-field">
      <label
        for="container-fluid"
        class="text-sm fw-semibold"
      >
        fluid
      </label>
      <select
        id="container-fluid"
        class="control-select"
        bind:value={fluidChoice}
      >
        <option value="default">false (default stepped)</option>
        <option value="true">true (always 100%)</option>
        <option value="sm">"sm" (fluid until 576px)</option>
        <option value="md">"md" (fluid until 768px)</option>
        <option value="lg">"lg" (fluid until 1024px)</option>
        <option value="xl">"xl" (fluid until 1280px)</option>
        <option value="xxl">"xxl" (fluid until 1536px)</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="container-cap"
        class="text-sm fw-semibold"
      >
        cap
      </label>
      <select
        id="container-cap"
        class="control-select"
        bind:value={capChoice}
      >
        <option value="none">undefined (no cap)</option>
        <option value="sm">"sm" (max 540px)</option>
        <option value="md">"md" (max 720px)</option>
        <option value="lg">"lg" (max 960px)</option>
        <option value="xl">"xl" (max 1200px)</option>
        <option value="xxl">"xxl" (max 1440px)</option>
      </select>
    </div>
  </div>

  <div class="playground-preview p-4">
    <Container
      fluid={resolvedFluid}
      cap={resolvedCap}
      class="bg-brand-subtle fg-brand rounded-sm py-3"
    >
      <div class="fw-semibold text-sm">
        Active classes: <code>.{emittedClasses.replace(' ', ' .')}</code>
      </div>
      <p class="text-sm fg-muted mb-0">
        Resize your browser window to watch this container respond.
      </p>
    </Container>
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
