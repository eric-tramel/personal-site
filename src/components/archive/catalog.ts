import type { CollectionEntry } from 'astro:content';

export const topics = {
  'ai-llms': 'AI & LLMs',
  'ai-healthcare': 'AI for Healthcare',
  'ai-privacy': 'Privacy & Federated Learning',
  'compressed-sensing': 'Compressed Sensing',
  'stat-phys': 'Statistical Physics',
  'signal-processing': 'Signal Processing',
  other: 'Other',
};

export const formats = {
  preprint: 'Preprint',
  article: 'Journal article',
  conf: 'Conference paper',
  talk: 'Talk',
  book: 'Book',
  chapter: 'Book chapter',
  patent: 'Patent',
  thesis: 'Dissertation',
};

const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export const workUrl = (id: string) => '/research/?work=' + encodeURIComponent(id);

export function work({ id, data, rendered }: CollectionEntry<'publications'>) {
  const rawMonth = data.bibtex?.match(/\bmonth\s*=\s*[{"]?([a-z]+)/i)?.[1];
  const month = rawMonth ? months.find(m => m.toLowerCase().startsWith(rawMonth.toLowerCase())) ?? '' : '';
  const topic = data.topic ?? 'other';
  const format = id === 'tra2012' ? 'thesis' : data.pubtype;
  const byline = data.authors.replace('E. W. Tramel', 'Eric W. Tramel');
  const people = byline.split(', ');
  const youtube = data.linktalk?.match(/^https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})$/)?.[1];
  return {
    ...data, id, topic, format, byline, youtube,
    month, order: months.indexOf(month),
    shortByline: people.length > 5 ? people.slice(0, 4).join(', ') + ', et al.' : byline,
    url: workUrl(id),
    // Astro renders each Markdown document independently. Scope its heading IDs
    // so repeated headings like "Summary" can share the same archive page.
    body: rendered?.html.replace(/(<h[1-6] id="|href="#)/g, '$1work-' + id + '-'),
  };
}

export type Work = ReturnType<typeof work>;
