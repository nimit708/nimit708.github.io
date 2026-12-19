import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import { SITE } from '../config';
export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${SITE.name} · Blog`,
    description: 'Project notes and industry trends: DevOps, AWS, CI/CD, GenAI and quantum-safe engineering.',
    site: context.site,
    customData: '<language>en-gb</language>',
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description,
      link: `/blog/${p.id}/`,
      categories: [p.data.kind, ...p.data.tags],
      author: `${SITE.email} (${SITE.name})`,
      // Full post in the feed, so readers and RSS-to-email tools show the whole thing.
      content: p.rendered?.html,
    })),
  });
}
