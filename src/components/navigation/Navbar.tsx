import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Menu, X, Search } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { useRouter, scrollToAnchor } from '../../router/Router';
import { Link } from '../../router/Link';
import { ThemeToggle } from './ThemeToggle';
import { SearchDialog } from './SearchDialog';
import { MAIN_MENU } from '../../lib/navigation';

const EASE = [0.2, 0.8, 0.2, 1] as const;

/**
 * Header: logo, the four main links on large screens, search, theme switch.
 * Below lg the links move into a panel opened by the menu button.
 */
export function Navbar() {
  const { pathname, navigate } = useRouter();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  // Escape closes, click outside closes, Cmd/Ctrl+K opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, []);

  // Navigation that should run once the menu has finished closing. The menu's
  // height animation measures the page and restores the scroll position, which
  // would cancel a scroll started while it is still collapsing.
  const pendingNav = useRef<(() => void) | null>(null);

  const go = useCallback(
    (href: string) => {
      const run = () => {
        if (href.startsWith('#')) {
          if (pathname !== '/') {
            navigate('/' + href);
            return;
          }
          scrollToAnchor(href, prefersReduced ? 'auto' : 'smooth');
        } else {
          navigate(href);
        }
      };
      setSearchOpen(false);
      if (menuOpen) {
        pendingNav.current = run;
        setMenuOpen(false);
      } else {
        run();
      }
    },
    [pathname, navigate, prefersReduced, menuOpen]
  );

  const flushPendingNav = useCallback(() => {
    const run = pendingNav.current;
    pendingNav.current = null;
    run?.();
  }, []);

  const solid = scrolled || pathname !== '/' || menuOpen;
  const iconBtn =
    'inline-flex items-center justify-center w-11 h-11 rounded-[2px] text-[var(--ink)] cursor-pointer transition-colors';

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-[70] transition-colors duration-200 ${
          solid
            ? 'bg-[var(--surface)]/95 backdrop-blur-md border-b border-[var(--border)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="h-[76px] flex items-center justify-between" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => (pathname === '/' ? window.scrollTo({ top: 0, behavior: 'smooth' }) : navigate('/'))}
              className="shrink-0 py-1.5 cursor-pointer"
              aria-label="Tantriks AI Solutions home"
            >
              <BrandLogo size={36} />
            </button>

            <div className="flex items-center gap-2">
              <ul className="hidden lg:flex items-center gap-1 mr-3">
                {MAIN_MENU.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      aria-current={pathname === l.href ? 'page' : undefined}
                      className="inline-flex items-center h-11 px-4 text-[15px] text-[var(--ink)] underline-offset-8 decoration-[var(--gold)] hover:text-[var(--gold-bright)] aria-[current=page]:underline transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search the site"
                title="Search (Ctrl K)"
                className={`${iconBtn} text-[var(--ink)] hover:text-[var(--gold-bright)]`}
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
              <ThemeToggle className="!w-11 !h-11" />
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                className={`${iconBtn} lg:hidden border border-[var(--gold)] text-[var(--ink)] hover:text-[var(--gold-bright)] hover:bg-[var(--accent-soft)]`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={menuOpen ? 'x' : 'menu'}
                    initial={prefersReduced ? false : { opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.15 }}
                    className="grid place-items-center"
                  >
                    {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </nav>
        </div>

        <AnimatePresence onExitComplete={flushPendingNav}>
          {menuOpen && (
            <motion.div
              id="site-menu"
              initial={prefersReduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="lg:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]"
            >
              <ul className="max-w-[1320px] mx-auto px-4 sm:px-6 py-3">
                {MAIN_MENU.map((l) => (
                  <li key={l.label} className="border-b border-[var(--border)] last:border-b-0">
                    <a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        go(l.href);
                      }}
                      className="flex items-center min-h-[58px] font-display text-2xl text-[var(--ink)]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={go} />
    </>
  );
}
