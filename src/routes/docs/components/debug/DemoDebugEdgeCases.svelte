<script lang="ts">
  import { Debug } from 'switchback-ui/dev';

  const node: Record<string, unknown> = {
    bigCount: 9007199254740993n,
    callback: function onSubmit() {},
    tag: Symbol('draft'),
    empty: undefined
  };
  node.parent = node;
</script>

<Debug
  data={node}
  title="Safe Serialization"
  maxHeight="200px"
  alwaysShow
  class="mb-0"
/>
