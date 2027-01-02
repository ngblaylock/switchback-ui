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
    dismissLabel="Remove Needs review"
    ondismiss={() => {}}
  >
    <Icon
      name="warning"
      aria-hidden="true"
    />
    Needs review
  </Chip>

  <Chip
    variant="subtle"
    dismissLabel="Remove Alex Rivera"
    ondismiss={() => {}}
  >
    <Avatar
      size="xs"
      label="AR"
      color="brand"
    />
    Alex Rivera
  </Chip>
</Hstack>
