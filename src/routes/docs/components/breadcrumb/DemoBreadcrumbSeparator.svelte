<script lang="ts">
  import { Breadcrumb, Icon, Vstack } from 'switchback-ui';
</script>

<Vstack gap={3}>
  <Breadcrumb separator="›">
    <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
    <Breadcrumb.Item href="#library">Library</Breadcrumb.Item>
    <Breadcrumb.Item current>Data</Breadcrumb.Item>
  </Breadcrumb>

  <Breadcrumb>
    {#snippet separator()}
      <Icon name="chevron-right" />
    {/snippet}
    <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
    <Breadcrumb.Item href="#library">Library</Breadcrumb.Item>
    <Breadcrumb.Item current>Data</Breadcrumb.Item>
  </Breadcrumb>
</Vstack>
