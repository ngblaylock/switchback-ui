<script lang="ts">
  import { Alert, Button, Vstack } from 'switchback-ui';

  let showInfo = $state(true);
  let showWarning = $state(true);
</script>

<Vstack gap={3}>
  {#if showInfo}
    <Alert
      color="info"
      ondismiss={() => (showInfo = false)}
    >
      You can dismiss this alert and restore it below.
    </Alert>
  {/if}

  {#if showWarning}
    <Alert
      color="warning"
      title="Unsaved draft"
      dismissLabel="Dismiss unsaved draft warning"
      ondismiss={() => (showWarning = false)}
    >
      Alex Rivera left two review comments on your draft.
    </Alert>
  {/if}

  {#if !showInfo || !showWarning}
    <div>
      <Button
        size="sm"
        variant="outline"
        onclick={() => {
          showInfo = true;
          showWarning = true;
        }}
      >
        Restore dismissed alerts
      </Button>
    </div>
  {/if}
</Vstack>
