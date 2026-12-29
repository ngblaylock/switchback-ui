<script lang="ts">
  import { Container } from 'switchback-ui';
</script>

<div class="demo-stack">
  <Container class="bg-brand-subtle fg-brand rounded-sm py-2 text-sm">
    <code>&lt;Container&gt;</code> — stepped across all breakpoints
  </Container>

  <Container
    cap="sm"
    class="bg-brand-subtle fg-brand rounded-sm py-2 text-sm"
  >
    <code>&lt;Container cap="sm"&gt;</code> — capped at 540px
  </Container>

  <Container
    fluid="md"
    cap="lg"
    class="bg-brand-subtle fg-brand rounded-sm py-2 text-sm"
  >
    <code>&lt;Container fluid="md" cap="lg"&gt;</code> — fluid until <code>md</code>, capped at
    <code>lg</code> (960px)
  </Container>

  <Container
    fluid
    class="bg-brand-subtle fg-brand rounded-sm py-2 text-sm"
  >
    <code>&lt;Container fluid&gt;</code> — 100% width at every viewport
  </Container>
</div>

<style>
  .demo-stack {
    display: flex;
    flex-direction: column;
    gap: var(--s-spacer-3);
  }
</style>
