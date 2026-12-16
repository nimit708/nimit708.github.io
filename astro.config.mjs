import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` to your real domain once you have one (e.g. https://nimitsharma.dev).
// It is used for the sitemap, RSS feed and social-share links.
export default defineConfig({
  site: 'https://nimitsharma.dev',
  integrations: [sitemap()],
});
