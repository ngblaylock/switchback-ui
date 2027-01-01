<script lang="ts">
  import { Accordion } from 'switchback-ui';
</script>

<Accordion>
  <Accordion.Item open>
    <Accordion.Trigger>Account Setup</Accordion.Trigger>
    <Accordion.Panel>
      Invite team members, configure single sign-on, and set default workspace permissions.
    </Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item>
    <Accordion.Trigger>Billing & Plans</Accordion.Trigger>
    <Accordion.Panel>
      Manage payment methods, download past invoices, or switch billing cycles at any time.
    </Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item>
    <Accordion.Trigger>API Access</Accordion.Trigger>
    <Accordion.Panel>
      Generate scoped API keys and review webhook delivery logs for your integrations.
    </Accordion.Panel>
  </Accordion.Item>
</Accordion>
