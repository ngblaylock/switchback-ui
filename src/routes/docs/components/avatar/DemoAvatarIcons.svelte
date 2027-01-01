<script lang="ts">
  import { Avatar, Hstack, Icon } from 'switchback-ui';
</script>

<Hstack
  gap={3}
  class="align-items-center"
>
  <Avatar
    size="sm"
    color="brand"
    variant="subtle"
    alt="Verified account"
  >
    <Icon name="check" />
  </Avatar>
  <Avatar
    color="info"
    variant="subtle"
    alt="Information"
  >
    <Icon name="info" />
  </Avatar>
  <Avatar
    size="lg"
    color="warning"
    variant="subtle"
    shape="square"
    alt="Tools"
  >
    <Icon name="tools" />
  </Avatar>
</Hstack>
