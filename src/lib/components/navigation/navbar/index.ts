import NavbarRoot from './Navbar.svelte';
import NavbarBrand from './NavbarBrand.svelte';
import NavbarCollapse from './NavbarCollapse.svelte';
import NavbarLink from './NavbarLink.svelte';
import NavbarNav from './NavbarNav.svelte';
import NavbarText from './NavbarText.svelte';
import NavbarToggler from './NavbarToggler.svelte';

export const Navbar = Object.assign(NavbarRoot, {
  Brand: NavbarBrand,
  Collapse: NavbarCollapse,
  Link: NavbarLink,
  Nav: NavbarNav,
  Text: NavbarText,
  Toggler: NavbarToggler
});
