<script lang="ts">
  import { Button, Chip, Hstack, Vstack } from 'switchback-ui';

  const initialTags = ['Svelte 5', 'TypeScript', 'Sass', 'WCAG 2.2'];
  let tags = $state([...initialTags]);

  function removeTag(tag: string) {
    tags = tags.filter((item) => item !== tag);
  }

  function resetTags() {
    tags = [...initialTags];
  }
</script>

<Vstack gap={3}>
  <Hstack>
    {#each tags as tag (tag)}
      <Chip
        color="accent"
        variant="subtle"
        dismissible
        dismissLabel={`Remove ${tag}`}
        ondismiss={() => removeTag(tag)}
      >
        {tag}
      </Chip>
    {:else}
      <span class="text-sm text-muted">All tags removed.</span>
    {/each}
  </Hstack>

  {#if tags.length < initialTags.length}
    <div>
      <Button
        size="sm"
        variant="outline"
        onclick={resetTags}
      >
        Reset tags
      </Button>
    </div>
  {/if}
</Vstack>
