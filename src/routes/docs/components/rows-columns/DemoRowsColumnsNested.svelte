<script lang="ts">
  import { Col, Row } from 'switchback-ui';
</script>

<Row gap={6}>
  <Col span={{ md: 6 }}>
    <div class="bg-brand-subtle fg-brand rounded-sm p-3 text-sm">
      <div class="fw-semibold mb-2">Outer Col (gap=6)</div>
      <Row gap={2}>
        <Col span={6}>
          <div class="bg-info-subtle fg-info rounded-sm p-2 text-xs text-center">Inner 6</div>
        </Col>
        <Col span={6}>
          <div class="bg-info-subtle fg-info rounded-sm p-2 text-xs text-center">Inner 6</div>
        </Col>
      </Row>
    </div>
  </Col>
  <Col span={{ md: 6 }}>
    <div class="bg-brand-subtle fg-brand rounded-sm p-3 text-sm text-center">Outer Col (gap=6)</div>
  </Col>
</Row>
