<script lang="ts">
  import { Breadcrumb, Vstack } from 'switchback-ui';
</script>

<Vstack gap={3}>
  <Breadcrumb size="sm">
    <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
    <Breadcrumb.Item href="#projects">Projects</Breadcrumb.Item>
    <Breadcrumb.Item current>Switchback UI</Breadcrumb.Item>
  </Breadcrumb>

  <Breadcrumb size="md">
    <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
    <Breadcrumb.Item href="#projects">Projects</Breadcrumb.Item>
    <Breadcrumb.Item current>Switchback UI</Breadcrumb.Item>
  </Breadcrumb>

  <Breadcrumb size="lg">
    <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
    <Breadcrumb.Item href="#projects">Projects</Breadcrumb.Item>
    <Breadcrumb.Item current>Switchback UI</Breadcrumb.Item>
  </Breadcrumb>
</Vstack>
