import type { APIRoute } from 'astro';
import projects from '@data/projects.json';

const paths = ['/', ...projects.flatMap(({ caseStudyUrl }) => caseStudyUrl ?? [])];

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://abdulsamad.dev');
  const lastmod = new Date().toISOString().split('T')[0];
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, origin).href}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
