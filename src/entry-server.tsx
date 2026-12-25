import { prerender } from 'react-dom/static';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { renderedMeta } from './hooks/usePageMetadata';
import { RouterProvider } from './router/Router';

/** Renders one page to HTML at build time (see scripts/prerender.mjs). */
export async function render(path: string) {
  const { prelude } = await prerender(
    <ThemeProvider>
      <RouterProvider initialPath={path}>
        <App />
      </RouterProvider>
    </ThemeProvider>,
    // One pass with the content in place; by default React moves large sections into a
    // hidden block that needs a script to reveal it.
    { progressiveChunkSize: Number.POSITIVE_INFINITY, onError: (error) => { throw error; } }
  );
  return { html: await new Response(prelude).text(), ...renderedMeta };
}
