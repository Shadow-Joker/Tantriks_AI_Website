// Writes real HTML for every page after the build, so search engines and AI
// assistants that do not run JavaScript can read the site. Also writes the sitemap.
import { readFile, writeFile } from 'node:fs/promises';
import { render, structuredData } from '../node_modules/.prerender/entry-server.js';

const SITE = 'https://www.tantriks.co.in';
const PUBLIC = ['/', '/contact-us', '/support', '/privacy-policy', '/terms-and-conditions', '/refund-cancellation', '/cookie-preferences'];
const HIDDEN = ['/verify-email', '/reset-password', '/access-denied', '/maintenance', '/payment-failed', '/404'];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = await readFile('dist/index.html', 'utf8');
// The stylesheet is small, so it goes inside each page and saves the browser a trip before it can draw.
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error('No stylesheet found in dist/index.html');
const css = await readFile(`dist${cssLink[1]}`, 'utf8');

for (const path of [...PUBLIC, ...HIDDEN]) {
  const { html, head } = await render(path);
  const url = SITE + path;
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).length;
  if (!head.title || words < 40 || html.includes('Loading page')) throw new Error(`${path} rendered without its content`);

  const tags = [
    ...(HIDDEN.includes(path) ? ['<meta name="robots" content="noindex" />'] : [`<link rel="canonical" href="${url}" />`]),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Tantriks AI Solutions" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(head.title)}" />`,
    `<meta property="og:description" content="${esc(head.description)}" />`,
    `<meta property="og:image" content="${SITE}/nischitham-voice-tantriks-ai.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Nischitham Voice by Tantriks AI Solutions" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(path === '/' ? [`<script type="application/ld+json">${JSON.stringify(structuredData(SITE)).replace(/</g, '\\u003c')}</script>`] : []),
  ];
  const page = template
    .replace(cssLink[0], () => `<style>${css}</style>`)
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(head.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + esc(head.description))
    .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  await writeFile(`dist${path === '/' ? '/index' : path}.html`, page);
  console.log(`prerendered ${path} (${words} words)`);
}

await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PUBLIC.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`
);
