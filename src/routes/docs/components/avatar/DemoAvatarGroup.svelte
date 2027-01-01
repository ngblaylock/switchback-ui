<script lang="ts">
  import { Avatar, AvatarGroup, Vstack } from 'switchback-ui';
</script>

<Vstack gap={4}>
  <AvatarGroup aria-label="Design team">
    <Avatar
      src="/images/avatar-1.jpg"
      alt="Alex Rivera"
    />
    <Avatar
      src="/images/avatar-2.jpg"
      alt="Maya Jordan"
    />
    <Avatar
      src="/images/avatar-3.jpg"
      alt="Casey Brooks"
    />
    <Avatar
      label="TL"
      color="info"
      alt="Taylor Lee"
    />
    <Avatar
      label="+3"
      alt="3 more team members"
    />
  </AvatarGroup>

  <AvatarGroup
    size="sm"
    aria-label="Small team preview"
  >
    <Avatar
      label="AR"
      color="brand"
    />
    <Avatar
      label="MJ"
      color="info"
    />
    <Avatar
      label="CB"
      color="warning"
    />
    <Avatar label="+5" />
  </AvatarGroup>

  <AvatarGroup
    size="lg"
    aria-label="Large team preview"
  >
    <Avatar
      label="AR"
      color="inverse"
    />
    <Avatar
      label="MJ"
      color="danger"
      variant="subtle"
    />
    <Avatar
      label="CB"
      color="success"
      variant="subtle"
    />
    <Avatar
      label="+2"
      variant="outline"
    />
  </AvatarGroup>
</Vstack>
