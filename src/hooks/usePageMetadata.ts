import { useEffect } from 'react';

/** Filled while a page renders to HTML at build time; read by src/entry-server.tsx. */
export const renderedMeta = { title: '', description: '' };

const withBrand = (title: string) =>
  /Tantriks AI|Nischitham/.test(title) ? title : `${title} | Tantriks AI Solutions`;

export function usePageMetadata(title: string, description = '') {
  const fullTitle = withBrand(title);
  if (import.meta.env.SSR) Object.assign(renderedMeta, { title: fullTitle, description });

  useEffect(() => {
    document.title = fullTitle;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    const url = `https://www.tantriks.co.in${window.location.pathname}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }, [fullTitle, description]);
}
