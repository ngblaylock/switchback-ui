<script lang="ts">
  import { Hstack, ThemeSwitcher } from 'switchback-ui';
</script>

<Hstack gap={4}>
  <!-- Swap any icon by theme name -->
  <ThemeSwitcher
    icons={{ dark: 'eye-off', light: 'eye', system: 'tools' }}
    labels={{ system: 'Match device' }}
  />

  <!-- Or render anything with the children snippet -->
  <ThemeSwitcher mode="segmented">
    {#snippet children({ label, theme })}
      {theme === 'light' ? '☀️' : theme === 'dark' ? '🌙' : '💻'}
      {label}
    {/snippet}
  </ThemeSwitcher>
</Hstack>
