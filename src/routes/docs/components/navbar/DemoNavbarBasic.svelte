<script lang="ts">
  import { Navbar } from 'switchback-ui';
</script>

<Navbar
  expand="md"
  label="Basic demo navigation"
>
  <Navbar.Brand href="#basic">Trailhead</Navbar.Brand>
  <Navbar.Toggler />
  <Navbar.Collapse>
    <Navbar.Nav>
      <Navbar.Link
        href="#overview"
        active
      >
        Overview
      </Navbar.Link>
      <Navbar.Link href="#routes">Routes</Navbar.Link>
      <Navbar.Link href="#gear">Gear</Navbar.Link>
      <Navbar.Link
        href="#reports"
        disabled
      >
        Reports
      </Navbar.Link>
    </Navbar.Nav>
  </Navbar.Collapse>
</Navbar>
