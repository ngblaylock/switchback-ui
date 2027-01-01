<script lang="ts">
  import { Avatar, Hstack } from 'switchback-ui';
</script>

<Hstack
  gap={3}
  class="align-items-center"
>
  <Avatar
    src="/images/avatar-1.jpg"
    alt="Alex Rivera"
    size="lg"
  />
  <Avatar
    src="/images/avatar-2.jpg"
    alt="Maya Jordan"
    size="lg"
  />
  <Avatar
    src="/images/avatar-3.jpg"
    alt="Casey Brooks"
    size="lg"
    shape="square"
  />
  <Avatar
    src="/missing-avatar.png"
    label="TL"
    alt="Taylor Lee fallback initials"
    color="success"
    size="lg"
  />
  <Avatar
    alt="Anonymous user"
    size="lg"
  />
</Hstack>
