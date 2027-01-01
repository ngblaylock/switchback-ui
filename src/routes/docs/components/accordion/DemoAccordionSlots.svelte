<script lang="ts">
  import { Accordion, Badge, Icon } from 'switchback-ui';
</script>

<Accordion>
  <Accordion.Item open>
    <Accordion.Trigger>
      {#snippet leading()}
        <Icon name="check" />
      {/snippet}
      Deployment Checklist
      {#snippet trailing()}
        <Badge
          color="success"
          size="sm"
        >
          Ready
        </Badge>
      {/snippet}
    </Accordion.Trigger>
    <Accordion.Panel>
      All required checks have passed and the release is ready to publish.
    </Accordion.Panel>
  </Accordion.Item>

  <Accordion.Item>
    <Accordion.Trigger>
      {#snippet leading()}
        <Icon name="warning" />
      {/snippet}
      Security Advisories
      {#snippet trailing()}
        <Badge
          color="warning"
          size="sm"
        >
          2 open
        </Badge>
      {/snippet}
    </Accordion.Trigger>
    <Accordion.Panel>
      Review the two pending dependency alerts before tagging the next release.
    </Accordion.Panel>
  </Accordion.Item>

  <Accordion.Item>
    <Accordion.Trigger>
      {#snippet leading()}
        <Icon name="clock" />
      {/snippet}
      Scheduled Maintenance
      {#snippet trailing()}
        <span class="text-xs text-muted">Sun 02:00 UTC</span>
      {/snippet}
    </Accordion.Trigger>
    <Accordion.Panel>
      Database backups run automatically during the weekly maintenance window.
    </Accordion.Panel>
  </Accordion.Item>
</Accordion>
