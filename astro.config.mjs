import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Last-changed date for each blog post (its `updated` date, else `date`), so the
// sitemap tells Google when a post is new or has changed.
const postDates = Object.fromEntries(
  readdirSync('./src/content/blog')
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const fm = readFileSync(`./src/content/blog/${f}`, 'utf8').split('---')[1] ?? '';
      const d = fm.match(/^updated:\s*(\S+)/m)?.[1] ?? fm.match(/^date:\s*(\S+)/m)?.[1];
      return [`/blog/${f.replace(/\.md$/, '')}/`, d];
    })
    .filter(([, d]) => d),
);
const newest = Object.values(postDates).sort().at(-1);

// Your site's address. Change it if you move to a custom domain (e.g. https://nimitsharma.dev).
// It is used for the sitemap, RSS feed and social-share links.
export default defineConfig({
  site: 'https://nimit708.github.io',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const d = postDates[path] ?? (path === '/blog/' || path === '/' ? newest : undefined);
        if (d) item.lastmod = new Date(d).toISOString();
        return item;
      },
    }),
  ],
});
