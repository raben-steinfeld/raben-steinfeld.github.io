// @ts-check
import { defineConfig } from 'astro/config';

// Einsprachig (DE). build.format 'directory' → saubere URLs (/, /impressum/, /aktuelles/…).
export default defineConfig({
  site: 'https://www.raben-steinfeld.de',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
