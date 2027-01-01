<script lang="ts">
  import { Accordion, Vstack } from 'switchback-ui';
</script>

<Vstack gap={4}>
  <Accordion color="brand">
    <Accordion.Item open>
      <Accordion.Trigger>Subtle brand accordion (default variant)</Accordion.Trigger>
      <Accordion.Panel>
        Colors only the trigger header using <code>--s-brand-subtle</code> and{' '}
        <code>--s-brand-text</code>. The content area stays neutral.
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item>
      <Accordion.Trigger>Second brand item</Accordion.Trigger>
      <Accordion.Panel>
        All semantic colors work orthogonally with any size or icon mode.
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>

  <Accordion
    color="brand"
    variant="solid"
  >
    <Accordion.Item open>
      <Accordion.Trigger>Solid brand accordion</Accordion.Trigger>
      <Accordion.Panel>
        Uses <code>--s-brand</code> and <code>--s-brand-on</code> on the trigger while keeping the panel
        content clean and uncolored.
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item>
      <Accordion.Trigger>Second solid item</Accordion.Trigger>
      <Accordion.Panel>Adapts automatically across light, dark, and custom themes.</Accordion.Panel>
    </Accordion.Item>
  </Accordion>

  <Accordion
    color="danger"
    variant="solid"
  >
    <Accordion.Item>
      <Accordion.Trigger>Solid danger accordion</Accordion.Trigger>
      <Accordion.Panel>Ideal for destructive settings or high-priority warnings.</Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</Vstack>
