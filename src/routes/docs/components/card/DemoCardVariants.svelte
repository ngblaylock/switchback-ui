<script lang="ts">
  import { Card, Col, Row } from 'switchback-ui';
</script>

<Row
  cols={{ xs: 1, md: 2 }}
  gap={4}
>
  <Col>
    <Card>
      <Card.Body>
        <strong>Solid surface (default)</strong>
        <p>Base canvas with a crisp 1px border.</p>
      </Card.Body>
    </Card>
  </Col>

  <Col>
    <Card variant="subtle">
      <Card.Body>
        <strong>Subtle surface</strong>
        <p>Soft tinted background for secondary panels.</p>
      </Card.Body>
    </Card>
  </Col>

  <Col>
    <Card color="brand">
      <Card.Body>
        <strong>Solid brand</strong>
        <p>Filled semantic surface with WCAG AA contrast text.</p>
      </Card.Body>
    </Card>
  </Col>

  <Col>
    <Card
      variant="subtle"
      color="brand"
    >
      <Card.Body>
        <strong>Subtle brand</strong>
        <p>Soft tinted semantic surface with matching border.</p>
      </Card.Body>
    </Card>
  </Col>
</Row>
