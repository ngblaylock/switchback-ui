<script lang="ts">
  import { Avatar, Badge, Hstack } from 'switchback-ui';
</script>

<Hstack
  gap={4}
  class="align-items-center"
>
  <div class="position-relative d-inline-flex">
    <Avatar
      label="AR"
      alt="Alex Rivera"
      color="brand"
      size="lg"
    />
    <Badge
      dot
      color="success"
      aria-label="Online"
      class="position-absolute bottom-0 end-0"
    />
  </div>

  <div class="position-relative d-inline-flex">
    <Avatar
      label="MJ"
      alt="Maya Jordan"
      color="info"
      variant="subtle"
      size="lg"
      shape="square"
    />
    <Badge
      color="danger"
      size="sm"
      class="rounded-pill position-absolute top-0 start-100 translate-middle"
    >
      4
      <span class="visually-hidden">unread notifications</span>
    </Badge>
  </div>
</Hstack>
