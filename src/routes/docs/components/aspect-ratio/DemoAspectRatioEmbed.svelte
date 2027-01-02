<script lang="ts">
  import { AspectRatio } from 'switchback-ui';

  const embedDoc = `<!doctype html>
<html lang="en">
  <body style="margin:0;height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;background:#1e1629;color:#f5f3f7;">
    <div style="text-align:center;">
      <div style="font-size:1.125rem;font-weight:600;">Embedded 16:9 Frame</div>
      <div style="font-size:0.875rem;opacity:0.75;margin-top:0.25rem;">Resizes proportionally without layout shift</div>
    </div>
  </body>
</html>`;
</script>

<AspectRatio
  ratio="16x9"
  class="rounded border"
>
  <iframe
    title="Sample responsive embedded preview"
    srcdoc={embedDoc}
    sandbox=""
  ></iframe>
</AspectRatio>
