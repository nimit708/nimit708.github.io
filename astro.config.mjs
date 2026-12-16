import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Your site's address. Change it if you move to a custom domain (e.g. https://nimitsharma.dev).
// It is used for the sitemap, RSS feed and social-share links.
export default defineConfig({
  site: 'https://nimit708.github.io',
  integrations: [sitemap()],
});
