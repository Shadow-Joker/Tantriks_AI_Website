import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

interface RouterContextType {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextType>({
  pathname: '/',
  navigate: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}

const SAFE_HASH_PATTERN = /^#[A-Za-z_][\w-]*$/;

/** Scroll to an in-page anchor. */
export function scrollToAnchor(hash: string, behavior: ScrollBehavior = 'smooth') {
  if (!SAFE_HASH_PATTERN.test(hash)) return;
  document.getElementById(hash.slice(1))?.scrollIntoView({ behavior });
}

const scrollToSafeHash = (hash: string) => scrollToAnchor(hash);

/** Scroll to an anchor on a page that may still be loading (sub-pages are code-split). */
function scrollWhenReady(hash: string, framesLeft = 180) {
  if (!SAFE_HASH_PATTERN.test(hash)) return;
  // Ignore a same-named section of the previous page, kept hidden while the next one loads.
  if (document.getElementById(hash.slice(1))?.getClientRects().length) scrollToAnchor(hash, 'instant');
  else if (framesLeft > 0) requestAnimationFrame(() => scrollWhenReady(hash, framesLeft - 1));
}

/** `initialPath` is only passed when rendering to HTML at build time. */
export function RouterProvider({ children, initialPath }: { children: ReactNode; initialPath?: string }) {
  const [pathname, setPathname] = useState<string>(() => {
    return initialPath ?? (window.location.pathname || '/');
  });

  const navigate = useCallback((to: string) => {
    // Anchor on current page
    if (to.startsWith('#')) {
      scrollToSafeHash(to);
      return;
    }

    // Page, optionally with an anchor on it (e.g. /nischitham-voice#pricing)
    const [path, anchor] = (to.startsWith('/') ? to : `/${to}`).split('#');
    const hash = anchor ? `#${anchor}` : '';
    if (path !== window.location.pathname) {
      window.history.pushState({}, '', path + hash);
      setPathname(path);
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (hash) requestAnimationFrame(() => scrollWhenReady(hash));
    } else if (hash) {
      window.history.replaceState({}, '', path + hash);
      scrollToSafeHash(hash);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
