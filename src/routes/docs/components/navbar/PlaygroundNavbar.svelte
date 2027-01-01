<script lang="ts">
  import { Button, Card, Hstack, Navbar, Spacer, Vstack } from 'switchback-ui';
  import type {
    NavbarColor,
    NavbarElevation,
    NavbarExpand,
    NavbarSize,
    NavbarVariant
  } from 'switchback-ui';
  import CodeBlock from '../../CodeBlock.svelte';

  let bordered = $state(true);
  let color = $state<NavbarColor>('surface');
  let elevation = $state<NavbarElevation>(0);
  let expand = $state<NavbarExpand>('md');
  let open = $state(false);
  let size = $state<NavbarSize>('md');
  let variant = $state<NavbarVariant>('solid');

  const codePreview = $derived.by(() => {
    const attrs: string[] = [];
    if (!bordered) attrs.push('bordered={false}');
    if (color !== 'surface') attrs.push(`color="${color}"`);
    if (elevation > 0) attrs.push(`elevation={${elevation}}`);
    if (expand === true) attrs.push('expand');
    else if (expand === false) attrs.push('expand={false}');
    else if (expand !== 'lg') attrs.push(`expand="${expand}"`);
    if (size !== 'md') attrs.push(`size="${size}"`);
    if (variant !== 'solid') attrs.push(`variant="${variant}"`);

    const openTag =
      attrs.length > 1
        ? `<Navbar\n  ${attrs.join('\n  ')}\n>`
        : attrs.length === 1
          ? `<Navbar ${attrs[0]}>`
          : '<Navbar>';

    return `${openTag}
  <Navbar.Brand href="/">Switchback</Navbar.Brand>
  <Navbar.Toggler />
  <Navbar.Collapse>
    <Navbar.Nav>
      <Navbar.Link
        href="#home"
        active
      >
        Home
      </Navbar.Link>
      <Navbar.Link href="#docs">Docs</Navbar.Link>
      <Navbar.Link href="#pricing">Pricing</Navbar.Link>
    </Navbar.Nav>
    <Spacer />
    <Button
      color={variant === 'solid' && color !== 'surface' ? 'inverse' : 'brand'}
      size="sm"
    >
      Sign in
    </Button>
  </Navbar.Collapse>
</Navbar>`;
  });
</script>

<Card
  variant="subtle"
  class="playground-card mb-5"
>
  <Card.Header class="bg-surface-200">
    <Hstack
      gap={4}
      class="playground-controls"
      role="group"
      aria-label="Navbar playground controls"
    >
      <Vstack gap={1}>
        <label
          for="navbar-color"
          class="text-sm fw-semibold"
        >
          color
        </label>
        <select
          id="navbar-color"
          class="control-select"
          bind:value={color}
        >
          <option value="surface">surface (default)</option>
          <option value="inverse">inverse</option>
          <option value="brand">brand</option>
          <option value="accent">accent</option>
          <option value="success">success</option>
          <option value="info">info</option>
          <option value="warning">warning</option>
          <option value="danger">danger</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="navbar-variant"
          class="text-sm fw-semibold"
        >
          variant
        </label>
        <select
          id="navbar-variant"
          class="control-select"
          bind:value={variant}
        >
          <option value="solid">solid (default)</option>
          <option value="subtle">subtle</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="navbar-size"
          class="text-sm fw-semibold"
        >
          size
        </label>
        <select
          id="navbar-size"
          class="control-select"
          bind:value={size}
        >
          <option value="sm">sm</option>
          <option value="md">md (default)</option>
          <option value="lg">lg</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="navbar-expand"
          class="text-sm fw-semibold"
        >
          expand
        </label>
        <select
          id="navbar-expand"
          class="control-select"
          value={String(expand)}
          onchange={(e) => {
            const val = e.currentTarget.value;
            expand = val === 'true' ? true : val === 'false' ? false : (val as NavbarExpand);
          }}
        >
          <option value="false">false (always collapsed)</option>
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg (default)</option>
          <option value="xl">xl</option>
          <option value="true">true (always expanded)</option>
        </select>
      </Vstack>

      <Vstack gap={1}>
        <label
          for="navbar-elevation"
          class="text-sm fw-semibold"
        >
          elevation
        </label>
        <select
          id="navbar-elevation"
          class="control-select"
          bind:value={elevation}
        >
          <option value={0}>0 (default)</option>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
          <option value={4}>4</option>
        </select>
      </Vstack>

      <label class="d-flex items-center gap-2 text-sm fw-semibold">
        <input
          type="checkbox"
          bind:checked={bordered}
        />
        bordered
      </label>
    </Hstack>
  </Card.Header>

  <Card.Body class="p-0">
    <div class="p-4">
      <Navbar
        {bordered}
        {color}
        {elevation}
        {expand}
        label="Playground navigation"
        bind:open
        {size}
        {variant}
      >
        <Navbar.Brand href="#playground">Switchback</Navbar.Brand>
        <Navbar.Toggler />
        <Navbar.Collapse>
          <Navbar.Nav>
            <Navbar.Link
              href="#home"
              active
            >
              Home
            </Navbar.Link>
            <Navbar.Link href="#docs">Docs</Navbar.Link>
            <Navbar.Link href="#pricing">Pricing</Navbar.Link>
          </Navbar.Nav>
          <Spacer />
          <Button
            color={variant === 'solid' && color !== 'surface' ? 'inverse' : 'brand'}
            size="sm"
          >
            Sign in
          </Button>
        </Navbar.Collapse>
      </Navbar>
    </div>
  </Card.Body>

  <Card.Footer class="p-0">
    <CodeBlock
      code={codePreview}
      lang="svelte"
      class="w-100"
    />
  </Card.Footer>
</Card>
