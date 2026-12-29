<script lang="ts">
  import { Icon } from 'switchback-ui';
</script>

<div class="d-flex flex-wrap align-items-center gap-4">
  <div class="d-flex align-items-center gap-2">
    <Icon
      name="bell"
      size="lg"
    />
    <Icon
      name="bell-filled"
      size="lg"
      class="fg-brand"
    />
    <span class="text-sm fg-muted">Outline &amp; filled</span>
  </div>

  <div class="d-flex align-items-center gap-2">
    <Icon
      name="arrow-right"
      size="lg"
    />
    <Icon
      name="arrow-right"
      size="lg"
      rotate={90}
    />
    <Icon
      name="arrow-right"
      size="lg"
      rotate={180}
    />
    <Icon
      name="arrow-right"
      size="lg"
      rotate={270}
    />
    <span class="text-sm fg-muted">rotate</span>
  </div>

  <div class="d-flex align-items-center gap-2">
    <Icon
      name="loader-2"
      size="lg"
      spin
      class="fg-info"
    />
    <span class="text-sm fg-muted">spin</span>
  </div>

  <div
    class="d-flex align-items-center gap-2"
    dir="rtl"
  >
    <Icon
      name="arrow-right"
      size="lg"
      rtlFlip
      class="fg-success"
    />
    <span class="text-sm fg-muted">dir="rtl" + rtlFlip</span>
  </div>
</div>
