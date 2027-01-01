<script lang="ts">
  import { Avatar, Chip, Hstack, Icon } from 'switchback-ui';
</script>

<Hstack>
  <Chip
    color="success"
    variant="subtle"
  >
    <Icon
      name="check"
      aria-hidden="true"
    />
    Verified
  </Chip>

  <Chip
    color="warning"
    variant="outline"
    dismissible
    dismissLabel="Remove Needs review"
  >
    <Icon
      name="warning"
      aria-hidden="true"
    />
    Needs review
  </Chip>

  <Chip
    variant="subtle"
    dismissible
    dismissLabel="Remove Alex Rivera"
  >
    <Avatar
      size="xs"
      label="AR"
      color="brand"
    />
    Alex Rivera
  </Chip>
</Hstack>
