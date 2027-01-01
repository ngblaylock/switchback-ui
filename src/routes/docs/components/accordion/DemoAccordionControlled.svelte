<script lang="ts">
  import { Accordion, Button, Hstack, Vstack } from 'switchback-ui';

  let detailsOpen = $state(false);
</script>

<Vstack gap={3}>
  <Hstack gap={2}>
    <Button
      size="sm"
      variant="outline"
      onclick={() => (detailsOpen = !detailsOpen)}
    >
      {detailsOpen ? 'Close' : 'Open'} details externally
    </Button>
  </Hstack>

  <Accordion>
    <Accordion.Item bind:open={detailsOpen}>
      <Accordion.Trigger>Controlled item</Accordion.Trigger>
      <Accordion.Panel>
        This panel is synced with external state via <code>bind:open</code>.
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item disabled>
      <Accordion.Trigger>Disabled item</Accordion.Trigger>
      <Accordion.Panel>This content cannot be expanded while disabled.</Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</Vstack>
