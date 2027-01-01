<script lang="ts">
  import { Button, Hstack, Navbar, Spacer, ThemeSwitcher } from 'switchback-ui';
</script>

<Navbar
  expand="md"
  label="Actions demo navigation"
>
  <Navbar.Brand href="#actions">Switchback</Navbar.Brand>
  <Navbar.Toggler />
  <Navbar.Collapse>
    <Navbar.Nav>
      <Navbar.Link
        href="#dashboard"
        active
      >
        Dashboard
      </Navbar.Link>
      <Navbar.Link href="#projects">Projects</Navbar.Link>
      <Navbar.Link href="#team">Team</Navbar.Link>
    </Navbar.Nav>

    <Spacer />

    <Hstack gap={2}>
      <Navbar.Text>Signed in as Alex Rivera</Navbar.Text>
      <ThemeSwitcher />
      <Button
        color="brand"
        size="sm"
      >
        New project
      </Button>
    </Hstack>
  </Navbar.Collapse>
</Navbar>
