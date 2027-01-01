<script lang="ts">
  import { Breadcrumb, Vstack } from 'switchback-ui';
</script>

<Vstack
  gap={4}
  nowrap
  style="inline-size: 100%; max-inline-size: 24rem;"
>
  <div style="min-inline-size: 0; max-inline-size: 100%;">
    <p class="text-sm fw-semibold mb-1">Default (single-line scroll with edge fade)</p>
    <Breadcrumb label="Scrollable breadcrumb example">
      <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="#electronics">Electronics</Breadcrumb.Item>
      <Breadcrumb.Item href="#audio">Audio &amp; Headphones</Breadcrumb.Item>
      <Breadcrumb.Item href="#wireless">Wireless Over-Ear</Breadcrumb.Item>
      <Breadcrumb.Item current>Studio Reference Model X</Breadcrumb.Item>
    </Breadcrumb>
  </div>

  <div style="min-inline-size: 0; max-inline-size: 100%;">
    <p class="text-sm fw-semibold mb-1">Opt-in wrapping (<code>wrap</code>)</p>
    <Breadcrumb
      label="Wrapped breadcrumb example"
      wrap
    >
      <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="#electronics">Electronics</Breadcrumb.Item>
      <Breadcrumb.Item href="#audio">Audio &amp; Headphones</Breadcrumb.Item>
      <Breadcrumb.Item href="#wireless">Wireless Over-Ear</Breadcrumb.Item>
      <Breadcrumb.Item current>Studio Reference Model X</Breadcrumb.Item>
    </Breadcrumb>
  </div>
</Vstack>
