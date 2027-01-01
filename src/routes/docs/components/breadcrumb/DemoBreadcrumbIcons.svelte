<script lang="ts">
  import { Breadcrumb, Icon } from 'switchback-ui';
</script>

<Breadcrumb>
  <Breadcrumb.Item href="#home">
    <Icon name="home" />
    Home
  </Breadcrumb.Item>
  <Breadcrumb.Item href="#settings">
    <Icon name="settings" />
    Settings
  </Breadcrumb.Item>
  <Breadcrumb.Item current>
    <Icon name="user" />
    Profile
  </Breadcrumb.Item>
</Breadcrumb>
