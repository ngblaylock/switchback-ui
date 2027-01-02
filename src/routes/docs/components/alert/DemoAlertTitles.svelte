<script lang="ts">
  import { Alert, Vstack } from 'switchback-ui';
</script>

<Vstack gap={3}>
  <Alert
    color="info"
    title="Scheduled maintenance"
  >
    The dashboard will be read-only on Sunday from 02:00 to 04:00 UTC while we upgrade storage.
  </Alert>

  <Alert color="warning">
    Without a title, the leading icon and dismiss button align cleanly with the first line of the
    message text — even when the text wraps across multiple lines.
  </Alert>

  <Alert
    color="success"
    title="Export complete"
  >
    Your CSV report is ready to download.
  </Alert>
</Vstack>
