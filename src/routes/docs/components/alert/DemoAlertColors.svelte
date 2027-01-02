<script lang="ts">
  import { Alert, Vstack } from 'switchback-ui';
</script>

<Vstack gap={3}>
  <Alert>Default surface alert without an icon.</Alert>
  <Alert color="inverse">Inverse alert for high-contrast notices without an icon.</Alert>
  <Alert color="brand">Brand alert for product announcements and highlights.</Alert>
  <Alert color="accent">Accent alert for secondary callouts and tips.</Alert>
</Vstack>
