<script lang="ts">
  import { Button, HStack, Icon } from 'switchback-ui';
</script>

<HStack>
  <Button color="brand">Text only</Button>

  <Button color="brand">
    <Icon name="plus" />
    New item
  </Button>

  <Button
    color="brand"
    variant="outline"
  >
    Continue
    <Icon
      name="arrow-right"
      rtlFlip
    />
  </Button>

  <Button
    color="accent"
    variant="ghost"
  >
    <Icon name="sparkles" />
    Upgrade
    <Icon
      name="external-link"
      rtlFlip
    />
  </Button>
</HStack>
