<script lang="ts">
  import { Alert, Vstack } from 'switchback-ui';
</script>

<Vstack gap={3}>
  <Alert
    color="brand"
    icon="calendar"
  >
    Add a custom icon to a regular color alert.
  </Alert>

  <Alert
    color="info"
    icon="external-link"
  >
    Override the default icon on a contextual alert.
  </Alert>

  <Alert
    color="danger"
    icon={false}
  >
    Suppress the default icon on a contextual alert with icon={'{false}'}.
  </Alert>
</Vstack>
