<script lang="ts">
  import { AspectRatio, Col, Row } from 'switchback-ui';

  const presets = ['1x1', '4x3', '16x9', '21x9'] as const;
</script>

<Row
  cols={{ xs: 2, md: 4 }}
  gap={3}
>
  {#each presets as preset (preset)}
    <Col>
      <AspectRatio
        ratio={preset}
        class="rounded border bg-surface-200"
      >
        <div class="d-flex align-items-center justify-content-center h-100 fw-semibold">
          {preset}
        </div>
      </AspectRatio>
    </Col>
  {/each}
</Row>
