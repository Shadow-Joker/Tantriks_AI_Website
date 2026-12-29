import { useEffect } from 'react';

/** Filled while a page renders at build time; read by entry-server.tsx. */
export const renderedHead = { title: '', description: '' };

export function usePageMetadata(title: string, description = '') {
  const fullTitle = /Tantriks AI|Nischitham Voice/.test(title) ? title : `${title} | Tantriks AI`;

  if (import.meta.env.SSR) {
    renderedHead.title = fullTitle;
    renderedHead.description = description;
  }

  useEffect(() => {
    document.title = fullTitle;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://www.tantriks.co.in${window.location.pathname}`);
  }, [fullTitle, description]);
}
