import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { workUrl } from '../components/archive/catalog';
import { currentRole } from '../data/bio';

const SITE = 'https://eric-tramel.github.io';

export const GET: APIRoute = async () => {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const pubs = await getCollection("publications");
  pubs.sort((a, b) => b.data.year - a.data.year);

  const blogLines = posts.map((post) =>
    `- [${post.data.title}](${SITE}/blog/${post.id}.md): ${post.data.description}`
  );

  const pubLines = pubs.map((pub) =>
    `- [${pub.data.title}](${SITE}${workUrl(pub.id)}): ${pub.data.authors}, *${pub.data.in}*, ${pub.data.year}.`
  );

  const content = `# Eric W. Tramel

> Personal site of Eric W. Tramel, Ph.D. — ${currentRole.title} at ${currentRole.company}. Research in synthetic data generation, federated learning, and the intersection of statistical physics and machine learning.

Eric's site includes a blog on ML engineering and agent tooling, a research archive of publications, talks, and patents, and a professional bio.

## Blog

${blogLines.join('\n')}

## Research

- [Research Archive](${SITE}/research/) covers talks, preprints, books, chapters, articles, patents, and conference papers by year, topic, and format.

## Open Projects

- [Open Projects](${SITE}/projects/) lists GitHub repositories for agent tools, research software, machine learning, and experiments.

## Bio

- [Bio](${SITE}/about.md) covers professional experience and academic background.

## Optional

- [Blog Index](${SITE}/blog/index.md): Full listing of all blog posts with dates
${pubLines.join('\n')}
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
