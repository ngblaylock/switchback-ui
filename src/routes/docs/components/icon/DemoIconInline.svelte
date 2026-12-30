<script lang="ts">
  import { Icon } from 'switchback-ui';
</script>

<div class="d-flex flex-column gap-3">
  <h3 class="mb-0">
    <Icon
      name="rocket"
      class="fg-brand"
    /> Ready for launch
  </h3>

  <p class="mb-0">
    Icons default to <code>1.25em</code> with optical baseline alignment, so
    <Icon
      name="sparkles"
      class="fg-accent"
    /> inline badges,
    <Icon
      name="heart-filled"
      class="fg-danger"
    /> status accents, and
    <a href="#examples--code">
      external links <Icon name="external-link" />
    </a>
    sit cleanly alongside running prose.
  </p>

  <div class="d-flex flex-wrap align-items-center gap-3">
    <button
      type="button"
      class="demo-btn"
    >
      <Icon name="plus" />
      <span>Add item</span>
    </button>

    <button
      type="button"
      class="demo-btn"
    >
      <span>Continue</span>
      <Icon
        name="arrow-right"
        rtlFlip
      />
    </button>

    <button
      type="button"
      class="demo-icon-btn"
      aria-label="Settings"
    >
      <Icon name="settings" />
    </button>
  </div>
</div>

<style>
  .demo-btn,
  .demo-icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--s-spacer-2);
    block-size: var(--s-control-height-md);
    padding-inline: var(--s-control-padding-x-md);
    border: var(--s-border-width) var(--s-border-style) var(--s-border-color-strong);
    border-radius: var(--s-radius-sm);
    background-color: var(--s-bg);
    color: var(--s-text);
    font: inherit;
    font-size: var(--s-font-size-sm);
    cursor: pointer;
  }

  .demo-icon-btn {
    inline-size: var(--s-control-height-md);
    padding-inline: 0;
  }
</style>
