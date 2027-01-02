<script lang="ts">
  import { AspectRatio, Card, Col, Row } from 'switchback-ui';

  const items = [
    {
      title: '16:9 Landscape',
      description: 'Consistent 16:9 card media keeps adjacent titles and copy aligned.',
      src: '/images/example-4-800.jpg',
      alt: 'Leather hiking boots standing on a mossy rock in the forest',
      width: 800,
      height: 533,
      ratio: '16x9'
    },
    {
      title: '16:9 Portrait Source',
      description: 'A tall 2:3 portrait photo crops cleanly to match its landscape neighbor.',
      src: '/images/example-3-800.jpg',
      alt: 'Jagged sunlit alpine ridge beneath a blue sky',
      width: 800,
      height: 1200,
      ratio: '16x9'
    }
  ] as const;
</script>

<Row
  cols={{ xs: 1, md: 2 }}
  gap={4}
>
  {#each items as item (item.title)}
    <Col>
      <Card>
        <Card.Media>
          <AspectRatio ratio={item.ratio}>
            <img
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
            />
          </AspectRatio>
        </Card.Media>
        <Card.Body>
          <h3 class="h5 mt-0 mb-2">{item.title}</h3>
          <p class="text-sm fg-muted mb-0">{item.description}</p>
        </Card.Body>
      </Card>
    </Col>
  {/each}
</Row>
