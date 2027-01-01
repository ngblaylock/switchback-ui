<script lang="ts">
  import { Container, Navbar } from 'switchback-ui';
</script>

<Navbar
  expand="md"
  variant="subtle"
  label="Container demo navigation"
>
  <Container cap="lg">
    <Navbar.Brand href="#container">Switchback</Navbar.Brand>
    <Navbar.Toggler />
    <Navbar.Collapse>
      <Navbar.Nav>
        <Navbar.Link
          href="#guide"
          active
        >
          Guide
        </Navbar.Link>
        <Navbar.Link href="#components">Components</Navbar.Link>
        <Navbar.Link href="#changelog">Changelog</Navbar.Link>
      </Navbar.Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>
