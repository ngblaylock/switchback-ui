<script lang="ts">
  import { Navbar, Vstack } from 'switchback-ui';
</script>

<Vstack gap={3}>
  <Navbar
    color="brand"
    expand="md"
    label="Brand navigation"
  >
    <Navbar.Brand href="#brand">Brand Solid</Navbar.Brand>
    <Navbar.Toggler />
    <Navbar.Collapse>
      <Navbar.Nav>
        <Navbar.Link
          href="#brand-home"
          active
        >
          Home
        </Navbar.Link>
        <Navbar.Link href="#brand-docs">Docs</Navbar.Link>
      </Navbar.Nav>
    </Navbar.Collapse>
  </Navbar>

  <Navbar
    color="brand"
    variant="subtle"
    expand="md"
    label="Subtle brand navigation"
  >
    <Navbar.Brand href="#brand-subtle">Brand Subtle</Navbar.Brand>
    <Navbar.Toggler />
    <Navbar.Collapse>
      <Navbar.Nav>
        <Navbar.Link
          href="#subtle-home"
          active
        >
          Home
        </Navbar.Link>
        <Navbar.Link href="#subtle-docs">Docs</Navbar.Link>
      </Navbar.Nav>
    </Navbar.Collapse>
  </Navbar>

  <Navbar
    color="inverse"
    expand="md"
    label="Inverse navigation"
  >
    <Navbar.Brand href="#inverse">Inverse</Navbar.Brand>
    <Navbar.Toggler />
    <Navbar.Collapse>
      <Navbar.Nav>
        <Navbar.Link
          href="#inv-home"
          active
        >
          Home
        </Navbar.Link>
        <Navbar.Link href="#inv-docs">Docs</Navbar.Link>
      </Navbar.Nav>
    </Navbar.Collapse>
  </Navbar>
</Vstack>
