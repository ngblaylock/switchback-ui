<script lang="ts">
  import { Accordion, Vstack } from 'switchback-ui';
</script>

<Vstack gap={5}>
  <div>
    <p class="text-sm fw-semibold mb-2">Swap icons (plus / minus)</p>
    <Accordion
      icon="plus"
      expandedIcon="minus"
    >
      <Accordion.Item open>
        <Accordion.Trigger>Swaps cleanly without rotating</Accordion.Trigger>
        <Accordion.Panel>
          Passing a different <code>expandedIcon</code> swaps the indicator instead of rotating it.
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item>
        <Accordion.Trigger>Another item</Accordion.Trigger>
        <Accordion.Panel>
          Each item inherits the icon settings from the parent <code>Accordion</code>.
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  </div>

  <div>
    <p class="text-sm fw-semibold mb-2">Static icon, per-item override &amp; hidden icon</p>
    <Accordion
      icon="chevron-right"
      expandedIcon="chevron-right"
    >
      <Accordion.Item>
        <Accordion.Trigger>Static chevron (same expandedIcon)</Accordion.Trigger>
        <Accordion.Panel>
          Passing the same value for both <code>icon</code> and <code>expandedIcon</code> keeps the icon
          static.
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item>
        <Accordion.Trigger icon="chevron-down">Per-item rotating chevron</Accordion.Trigger>
        <Accordion.Panel>
          Any <code>Accordion.Trigger</code> can override <code>icon</code> (and optionally{' '}
          <code>expandedIcon</code>).
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item>
        <Accordion.Trigger icon={null}>No indicator icon</Accordion.Trigger>
        <Accordion.Panel>
          Pass <code>icon={'{null}'}</code> to hide the indicator entirely.
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  </div>
</Vstack>
