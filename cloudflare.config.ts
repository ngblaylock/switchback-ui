import { defineConfig } from '@cloudflare/config';

export default defineConfig({
  worker: {
    name: 'switchback-ui',
    compatibilityDate: '2026-12-30',
    observability: {
      enabled: true
    }
  }
});
