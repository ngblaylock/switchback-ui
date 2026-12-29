<script lang="ts">
  import { Col, Row } from 'switchback-ui';
</script>

<Row
  gapY={3}
  class="mb-3"
>
  <Col
    span={{ md: 6 }}
    offset={{ md: 3 }}
  >
    <div class="bg-brand-subtle fg-brand rounded-sm p-2 text-sm text-center">
      Centered (md:col-6 md:offset-3)
    </div>
  </Col>
</Row>

<Row gapY={3}>
  <Col
    span={{ md: 6 }}
    order={{ xs: 'last', md: 'first' }}
  >
    <div class="bg-accent-subtle fg-accent rounded-sm p-2 text-sm text-center">
      First on desktop, last on mobile
    </div>
  </Col>
  <Col span={{ md: 6 }}>
    <div class="bg-brand-subtle fg-brand rounded-sm p-2 text-sm text-center">Second on desktop</div>
  </Col>
</Row>
