import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { RouterProvider } from './router/Router.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { Analytics } from '@vercel/analytics/react';
import { analyticsAllowed, trackContactLinks } from './lib/track.ts';

// Synchronize initial theme class before React mounts to prevent theme flash
try {
  const saved = localStorage.getItem('tantriks_theme');
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const initialTheme = saved === 'light' || saved === 'dark' ? saved : prefersDark ? 'dark' : 'light';
  const root = document.documentElement;
  if (initialTheme === 'dark') {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  }
} catch {
  // Ignore storage/matchMedia errors in restricted contexts
}

trackContactLinks();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider>
        <App />
        {/* Vercel Web Analytics: anonymous, cookie-free page views (enable it in the Vercel dashboard). */}
        <Analytics beforeSend={(event) => (analyticsAllowed() ? event : null)} />
      </RouterProvider>
    </ThemeProvider>
  </StrictMode>,
);
