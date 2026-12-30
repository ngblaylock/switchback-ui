<script lang="ts">
  import { Debug } from 'switchback-ui/dev';
  import CodeBlock from '../../CodeBlock.svelte';

  type SampleKey = 'object' | 'array' | 'special' | 'null';

  const circularSample: Record<string, unknown> = {
    id: 42n,
    handler: function saveDraft() {},
    token: Symbol('session')
  };
  circularSample.self = circularSample;

  const samples: Record<SampleKey, { label: string; value: unknown }> = {
    object: {
      label: 'User object',
      value: {
        id: 'usr_01',
        name: 'Alex Rivera',
        role: 'maintainer',
        theme: 'dark',
        features: ['buttons', 'dev-tools', 'icons']
      }
    },
    array: {
      label: 'Items array',
      value: [
        { id: 1, status: 'ready', component: 'Button' },
        { id: 2, status: 'ready', component: 'IconButton' },
        { id: 3, status: 'in-progress', component: 'Debug' }
      ]
    },
    special: {
      label: 'Circular / BigInt / fn',
      value: circularSample
    },
    null: {
      label: 'null',
      value: null
    }
  };

  let sampleKey = $state<SampleKey>('object');
  let title = $state('Debug');
  let maxHeight = $state('240px');
  let showIcon = $state(true);
  let alwaysShow = $state(true);

  const selectedSample = $derived(samples[sampleKey]);

  const codePreview = $derived.by(() => {
    const attrs: string[] = ['data={state}'];
    if (title !== 'Debug') attrs.push(`title="${title}"`);
    if (!showIcon) attrs.push('icon={false}');
    if (maxHeight !== '300px') attrs.push(`maxHeight="${maxHeight}"`);
    if (alwaysShow) attrs.push('alwaysShow');

    if (attrs.length > 1) {
      return `<Debug\n  ${attrs.join('\n  ')}\n/>`;
    }
    return `<Debug ${attrs[0]} />`;
  });
</script>

<div class="playground-card rounded-md mb-5">
  <div class="playground-controls p-3">
    <div class="control-field">
      <label
        for="debug-sample"
        class="text-sm fw-semibold"
      >
        data
      </label>
      <select
        id="debug-sample"
        class="control-select"
        bind:value={sampleKey}
      >
        {#each Object.entries(samples) as [key, entry] (key)}
          <option value={key}>{entry.label}</option>
        {/each}
      </select>
    </div>

    <div class="control-field">
      <label
        for="debug-title"
        class="text-sm fw-semibold"
      >
        title
      </label>
      <select
        id="debug-title"
        class="control-select"
        bind:value={title}
      >
        <option value="Debug">"Debug" (default)</option>
        <option value="Form State">"Form State"</option>
        <option value="API Response">"API Response"</option>
      </select>
    </div>

    <div class="control-field">
      <label
        for="debug-height"
        class="text-sm fw-semibold"
      >
        maxHeight
      </label>
      <select
        id="debug-height"
        class="control-select"
        bind:value={maxHeight}
      >
        <option value="140px">"140px"</option>
        <option value="240px">"240px"</option>
        <option value="300px">"300px" (default)</option>
      </select>
    </div>

    <div class="control-toggles">
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={showIcon}
        />
        <span>icon</span>
      </label>
      <label class="control-check text-sm">
        <input
          type="checkbox"
          bind:checked={alwaysShow}
        />
        <span>alwaysShow</span>
      </label>
    </div>
  </div>

  <div class="playground-preview p-4">
    <Debug
      data={selectedSample.value}
      {title}
      icon={showIcon ? 'bug' : false}
      {maxHeight}
      {alwaysShow}
      class="mb-0"
    />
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
    align-items: end;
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

  .control-toggles {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--s-spacer-3);
    padding-block: var(--s-spacer-1);
  }

  .control-check {
    display: inline-flex;
    align-items: center;
    gap: var(--s-spacer-1);
    cursor: pointer;
  }
</style>
