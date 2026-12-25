/**
 * Writes one HTML file per page into dist/, with the page's text, title and
 * description already in it, so the content is readable without JavaScript.
 * Runs after the client and server builds (npm run build).
 */
import { readFile, rm, writeFile } from 'node:fs/promises';

const SITE = 'https://www.tantriks.co.in';
const PUBLIC_PAGES = [
  '/',
  '/nischitham-voice',
  '/about',
  '/contact-us',
  '/support',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cookie-preferences',
  '/refund-cancellation',
];
/** Reachable, but kept out of search results. /404 is what Vercel serves for unknown paths. */
const UTILITY_PAGES = ['/404', '/verify-email', '/reset-password', '/access-denied', '/maintenance', '/payment-failed'];

const root = new URL('../', import.meta.url);
const { render } = await import(new URL('dist-ssr/entry-server.js', root));
const template = await readFile(new URL('dist/index.html', root), 'utf8');

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const setAttr = (html, selector, value) => {
  const pattern = new RegExp(`(<(?:meta|link) ${selector} (?:content|href)=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`index.html has no tag matching ${selector}`);
  return html.replace(pattern, (_, before, after) => before + escape(value) + after);
};

for (const path of [...PUBLIC_PAGES, ...UTILITY_PAGES]) {
  const { html, title, description } = await render(path);
  if (!html.includes('<h1')) throw new Error(`${path} rendered without a heading`);
  if (html.includes('<div hidden id="S:')) throw new Error(`${path} rendered its content hidden`);
  let page = template
    .replace('<!--app-->', () => html)
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`);
  page = setAttr(page, 'property="og:title"', title);
  page = setAttr(page, 'name="description"', description);
  page = setAttr(page, 'property="og:description"', description);
  page = setAttr(page, 'property="og:url"', SITE + path);
  page = setAttr(page, 'rel="canonical"', SITE + path);
  if (UTILITY_PAGES.includes(path)) page = page.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />');
  await writeFile(new URL(`dist${path === '/' ? '/index' : path}.html`, root), page);
  console.log(`prerendered ${path}  "${title}"`);
}

await writeFile(
  new URL('dist/sitemap.xml', root),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PUBLIC_PAGES.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`
);
await rm(new URL('dist-ssr', root), { recursive: true });
