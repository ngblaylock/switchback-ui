<script lang="ts">
  import { Accordion, Vstack } from 'switchback-ui';
</script>

<Vstack gap={4}>
  <Accordion size="sm">
    <Accordion.Item>
      <Accordion.Trigger>Small accordion trigger</Accordion.Trigger>
      <Accordion.Panel>
        Compact padding and typography for dense sidebars or panels.
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>

  <Accordion size="md">
    <Accordion.Item>
      <Accordion.Trigger>Medium accordion trigger (default)</Accordion.Trigger>
      <Accordion.Panel>
        Balanced spacing for general-purpose FAQ and settings sections.
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>

  <Accordion size="lg">
    <Accordion.Item>
      <Accordion.Trigger>Large accordion trigger</Accordion.Trigger>
      <Accordion.Panel>
        Generous hit area and larger type for marketing or landing pages.
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</Vstack>
