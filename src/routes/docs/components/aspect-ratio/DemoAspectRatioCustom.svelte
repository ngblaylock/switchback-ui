<script lang="ts">
  import { AspectRatio, Col, Row, Vstack } from 'switchback-ui';
</script>

<Row
  cols={{ xs: 1, md: 3 }}
  gap={4}
>
  <Col>
    <Vstack gap={2}>
      <AspectRatio
        ratio="3 / 2"
        class="rounded border bg-surface-200"
      >
        <img
          src="/images/example-1-800.jpg"
          alt="Snow-capped alpine peaks rising above a sea of clouds at sunset"
          width="800"
          height="533"
        />
      </AspectRatio>
      <span class="text-sm fg-muted">ratio="3 / 2" · fit="cover"</span>
    </Vstack>
  </Col>

  <Col>
    <Vstack gap={2}>
      <AspectRatio
        ratio={1.25}
        fit="contain"
        class="rounded border bg-surface-200"
      >
        <img
          src="/images/example-2-800.jpg"
          alt="Winding ski tracks leading to a snow-covered cabin in falling snow"
          width="800"
          height="533"
        />
      </AspectRatio>
      <span class="text-sm fg-muted">ratio=&#123;1.25&#125; · fit="contain"</span>
    </Vstack>
  </Col>

  <Col>
    <Vstack gap={2}>
      <AspectRatio
        ratio="4:3"
        position="top"
        class="rounded border bg-surface-200"
      >
        <img
          src="/images/example-3-800.jpg"
          alt="Jagged sunlit alpine ridge beneath a blue sky"
          width="800"
          height="1200"
        />
      </AspectRatio>
      <span class="text-sm fg-muted">ratio="4:3" · position="top"</span>
    </Vstack>
  </Col>
</Row>
