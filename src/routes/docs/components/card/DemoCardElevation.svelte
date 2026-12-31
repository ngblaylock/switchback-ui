<script lang="ts">
  import { Card, Col, Row } from 'switchback-ui';
</script>

<Row
  cols={{ xs: 1, sm: 2, lg: 4 }}
  gap={4}
>
  <Col>
    <Card elevation={1}>
      <Card.Body>Elevation 1</Card.Body>
    </Card>
  </Col>
  <Col>
    <Card elevation={2}>
      <Card.Body>Elevation 2</Card.Body>
    </Card>
  </Col>
  <Col>
    <Card elevation={3}>
      <Card.Body>Elevation 3</Card.Body>
    </Card>
  </Col>
  <Col>
    <Card elevation={4}>
      <Card.Body>Elevation 4</Card.Body>
    </Card>
  </Col>
</Row>
