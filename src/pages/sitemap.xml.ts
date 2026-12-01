import type { APIRoute } from 'astro';
import { url } from '../site.config';

const paginas = ['/', '/psicomotricidad/', '/jugar-y-crear/', '/sabados/', '/cumpleanos/'];

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((p) => `  <url><loc>${new URL(url(p), site).href}</loc></url>`).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
