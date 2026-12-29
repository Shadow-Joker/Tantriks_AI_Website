import { StrictMode } from 'react';
import { prerender } from 'react-dom/static.edge';
import App from './App.tsx';
import { RouterProvider } from './router/Router.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { renderedHead } from './hooks/usePageMetadata.ts';
import { PRODUCT_FAQS, CALL_VIDEO_URL, COMPANY, META, PRICE, PRODUCT_NAME, SOCIAL, TEAM } from './lib/site.ts';

/** Renders one route to HTML at build time. Used by scripts/prerender.mjs. */
export async function render(path: string) {
  const { prelude } = await prerender(
    <StrictMode>
      <ThemeProvider>
        <RouterProvider initialPath={path}>
          <App />
        </RouterProvider>
      </ThemeProvider>
    </StrictMode>,
    // Keep the text in its place instead of streaming long parts in after the footer.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER }
  );
  const html = await new Response(prelude).text();
  return { html, head: { ...renderedHead } };
}

export { LEGAL_UPDATED, PRIVACY_UPDATED } from './lib/site.ts';

/** Facts for search engines. Everything here also appears on the page. */
export function structuredData(site: string) {
  const org = `${site}/#company`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: COMPANY.shortName,
        legalName: COMPANY.legalName,
        url: `${site}/`,
        logo: `${site}/favicon-192.png`,
        email: COMPANY.email,
        telephone: COMPANY.phone,
        sameAs: SOCIAL.map((account) => account.href),
        foundingDate: '2026-10-29',
        founder: { '@type': 'Person', name: TEAM[0].name },
        address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressCountry: 'IN' },
      },
      { '@type': 'WebSite', url: `${site}/`, name: COMPANY.shortName, inLanguage: 'en-IN', publisher: { '@id': org } },
      {
        '@type': 'SoftwareApplication',
        name: PRODUCT_NAME,
        description: META.home.description,
        url: `${site}/`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        publisher: { '@id': org },
        offers: {
          '@type': 'Offer',
          description: PRICE.text,
          priceCurrency: 'INR',
          price: '5',
          priceSpecification: { '@type': 'UnitPriceSpecification', price: '5', priceCurrency: 'INR', unitText: 'minute' },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: PRODUCT_FAQS.filter((f) => !f.needsVideo || CALL_VIDEO_URL).map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}
