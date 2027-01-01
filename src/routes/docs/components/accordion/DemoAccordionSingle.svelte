<script lang="ts">
  import { Accordion } from 'switchback-ui';
</script>

<Accordion single>
  <Accordion.Item open>
    <Accordion.Trigger>Step 1: Connect repository</Accordion.Trigger>
    <Accordion.Panel>
      Authorize access to your Git provider and select the repository you want to deploy.
    </Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item>
    <Accordion.Trigger>Step 2: Configure build</Accordion.Trigger>
    <Accordion.Panel>
      Confirm the framework preset, build command, and output directory for your project.
    </Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item>
    <Accordion.Trigger>Step 3: Launch</Accordion.Trigger>
    <Accordion.Panel>
      Review your environment variables and publish your first production deployment.
    </Accordion.Panel>
  </Accordion.Item>
</Accordion>
