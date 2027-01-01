<script lang="ts">
  import { Accordion, Card } from 'switchback-ui';
</script>

<Card>
  <Accordion single>
    <Accordion.Item open>
      <Accordion.Trigger>Shipping &amp; Returns</Accordion.Trigger>
      <Accordion.Panel>
        Standard orders ship within 2 business days. Returns are accepted within 30 days of
        delivery.
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item>
      <Accordion.Trigger>Warranty Coverage</Accordion.Trigger>
      <Accordion.Panel>
        All hardware includes a 2-year limited warranty covering manufacturing defects.
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item>
      <Accordion.Trigger>Contact Support</Accordion.Trigger>
      <Accordion.Panel>
        Reach our support team at alex@example.com for order questions or replacement requests.
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</Card>
