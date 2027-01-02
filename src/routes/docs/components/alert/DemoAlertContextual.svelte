<script lang="ts">
  import { Alert, Vstack } from 'switchback-ui';
</script>

<Vstack gap={3}>
  <Alert color="success">Your changes have been saved.</Alert>
  <Alert color="info">A new version of the workspace is ready to review.</Alert>
  <Alert color="warning">Your API token expires in 3 days.</Alert>
  <Alert color="danger">Could not connect to the billing service. Please try again.</Alert>
</Vstack>
