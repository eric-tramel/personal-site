import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { publicationAliases } from '../../publicationAliases.js';

export const getStaticPaths: GetStaticPaths = async () => {
  const pubs = await getCollection("publications");
  const paths = pubs.map((pub) => ({
    params: { slug: pub.id },
    props: { pub },
  }));
  for (const [slug, id] of Object.entries(publicationAliases)) {
    const pub = pubs.find(entry => entry.id === id);
    if (!pub) throw new Error(`Missing publication for ${slug}: ${id}`);
    paths.push({ params: { slug }, props: { pub } });
  }
  return paths;
};

export const GET: APIRoute = ({ props }) => {
  const { pub } = props as { pub: any };
  const d = pub.data;

  // Indent a multi-line string for YAML block scalar output
  const yamlBlock = (key: string, value: string) => {
    const indented = value.split('\n').map((line) => `  ${line}`).join('\n');
    return `${key}: >-\n${indented}`;
  };

  // Reconstruct frontmatter from parsed data, including only non-empty optional fields
  const fmLines = [
    '---',
    `title: "${d.title}"`,
    `authors: "${d.authors}"`,
    `pubtype: ${d.pubtype}`,
    `year: ${d.year}`,
    `in: "${d.in}"`,
  ];

  if (d.topic) fmLines.push(`topic: ${d.topic}`);
  if (d.contribution) fmLines.push(`contribution: ${JSON.stringify(d.contribution)}`);
  if (d.star) fmLines.push(`star: ${d.star}`);
  if (d.image) fmLines.push(`image: ${d.image}`);
  if (d.imageCaption) fmLines.push(`imageCaption: ${JSON.stringify(d.imageCaption)}`);
  if (d.imagePage) fmLines.push(`imagePage: ${d.imagePage}`);
  if (d.videoPoster) fmLines.push(`videoPoster: ${d.videoPoster}`);
  if (d.abstract) fmLines.push(yamlBlock('abstract', d.abstract));
  if (d.bibtex) fmLines.push(yamlBlock('bibtex', d.bibtex));
  if (d.link) fmLines.push(`link: ${d.link}`);
  if (d.linkpdf) fmLines.push(`linkpdf: ${d.linkpdf}`);
  if (d.linkcode) fmLines.push(`linkcode: ${d.linkcode}`);
  if (d.linktalk) fmLines.push(`linktalk: ${d.linktalk}`);
  if (d.linkslides) fmLines.push(`linkslides: ${d.linkslides}`);
  if (d.linkposter) fmLines.push(`linkposter: ${d.linkposter}`);
  if (d.jemoji) fmLines.push(`jemoji: "${d.jemoji}"`);

  fmLines.push('---');

  const body = pub.body ? `\n\n${pub.body}` : '';
  const content = `${fmLines.join('\n')}${body}`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
