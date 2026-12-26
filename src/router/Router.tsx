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

/**
 * Scroll to an in-page anchor. A tab (e.g. an industry in Solutions) scrolls to its
 * section instead, and every jump is announced with a 'tantriks:anchor' event so
 * sections can react (open the matching tab).
 */
export function scrollToAnchor(hash: string, behavior: ScrollBehavior = 'smooth') {
  if (!SAFE_HASH_PATTERN.test(hash)) return;
  const element = document.getElementById(hash.slice(1));
  const target = element?.getAttribute('role') === 'tab' ? element.closest('section') : element;
  target?.scrollIntoView({ behavior });
  window.dispatchEvent(new CustomEvent('tantriks:anchor', { detail: hash }));
}

const scrollToSafeHash = (hash: string) => scrollToAnchor(hash);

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

    // Path + hash (e.g. /#product)
    if (to.startsWith('/#')) {
      const hash = to.slice(1);
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
        setPathname('/');
        requestAnimationFrame(() => {
          setTimeout(() => scrollToSafeHash(hash), 80);
        });
      } else {
        scrollToSafeHash(hash);
      }
      return;
    }

    // Internal route change
    const normalized = to.startsWith('/') ? to : `/${to}`;
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
      setPathname(normalized);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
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
