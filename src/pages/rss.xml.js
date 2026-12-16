import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../config';
export async function GET(context) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return rss({
    title: `${SITE.name} · Blog`,
    description: SITE.description,
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, description: p.data.description, link: `/blog/${p.id}/` })),
  });
}
