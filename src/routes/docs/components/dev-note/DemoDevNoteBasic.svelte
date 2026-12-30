<script lang="ts">
  import { DevNote } from 'switchback-ui/dev';
</script>

<DevNote alwaysShow>
  <p>Default dev note using the built-in <code>tools</code> icon slot.</p>
</DevNote>

<DevNote
  title="Mock Data"
  icon="warning"
  alwaysShow
>
  <p>Remember to replace sample fixture records with live API data before launch.</p>
</DevNote>

<DevNote
  title="Plain Header"
  icon={false}
  alwaysShow
  class="mb-0"
>
  <p>Pass <code>icon=&#123;false&#125;</code> to omit the leading icon.</p>
</DevNote>
