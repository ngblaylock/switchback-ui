<script lang="ts">
  import { Divider, Hstack, Icon, Vstack } from 'switchback-ui';
</script>

<Vstack gap={4}>
  <Divider>or</Divider>
  <Divider align="start">Account details</Divider>
  <Divider align="end">End of list</Divider>
  <Divider>
    <Icon
      name="info"
      size="xs"
    />
    Additional options
  </Divider>

  <Hstack gap={4}>
    <span>Sign in with email</span>
    <Divider vertical>or</Divider>
    <span>Continue with SSO</span>
  </Hstack>
</Vstack>
