import type { APIRoute } from 'astro';
import { academicBio, introduction, positions } from '../data/bio';

function paragraph(parts: typeof academicBio) {
  return parts.map(part => typeof part === 'string' ? part : `[${part.label}](${part.href})`).join('');
}

export const GET: APIRoute = () => {
  const roles = positions.map(({ company, title, location, years, description }) =>
    `### ${company}\n\n**${title}** · ${years} · ${location}\n\n${paragraph(description)}`
  );

  const content = `---
title: "Bio"
---

# Bio

${introduction}

## Professional experience

${roles.join('\n\n')}

## Academic background

${paragraph(academicBio)}
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
