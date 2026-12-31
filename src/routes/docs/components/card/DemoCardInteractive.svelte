<script lang="ts">
  import { Card, Col, Row } from 'switchback-ui';
</script>

<Row
  cols={{ xs: 1, md: 2 }}
  gap={4}
>
  <Col>
    <Card href="/docs/components/button">
      <Card.Body>
        <strong>Link card</strong>
        <p>Whole card renders as an anchor element.</p>
      </Card.Body>
    </Card>
  </Col>

  <Col>
    <Card as="article">
      <Card.Body>
        <h3 class="h5">
          <a
            href="/docs/components/divider"
            class="stretched-link"
          >
            Stretched-link card
          </a>
        </h3>
        <p>Keeps screen-reader link text concise while making the full card clickable.</p>
      </Card.Body>
    </Card>
  </Col>
</Row>
