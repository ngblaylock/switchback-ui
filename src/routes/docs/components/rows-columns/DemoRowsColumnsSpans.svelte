<script lang="ts">
  import { Col, Row } from 'switchback-ui';
</script>

<Row gapY={3}>
  <Col span={{ md: 8, lg: 9 }}>
    <div class="bg-brand-subtle fg-brand rounded-sm p-2 text-sm text-center">Main (md:8, lg:9)</div>
  </Col>
  <Col span={{ md: 4, lg: 3 }}>
    <div class="bg-brand-subtle fg-brand rounded-sm p-2 text-sm text-center">
      Sidebar (md:4, lg:3)
    </div>
  </Col>
</Row>
