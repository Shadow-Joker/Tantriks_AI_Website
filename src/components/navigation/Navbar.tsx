import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronDown, Menu, X, Search } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { useRouter, scrollToAnchor } from '../../router/Router';
import { ThemeToggle } from './ThemeToggle';
import { SearchDialog } from './SearchDialog';
import { NAV_CATEGORIES } from '../../lib/navigation';

const EASE = [0.2, 0.8, 0.2, 1] as const;

const QUICK_LINKS = [
  { label: 'How it is built', href: '#how-it-is-built' },
  { label: 'Support', href: '/support' },
  { label: 'Contact us', href: '/contact-us' },
];

/**
 * Compact header on every screen size: logo, search, theme switch and a menu button.
 * The menu opens a panel: an accordion on small screens, all categories as columns on large ones.
 */
export function Navbar() {
  const { pathname, navigate } = useRouter();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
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
                className={`${iconBtn} border border-[var(--gold)] text-[var(--ink)] hover:text-[var(--gold-bright)] hover:bg-[var(--accent-soft)]`}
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
              className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]"
            >
              <div className="max-h-[calc(100dvh-76px)] overflow-y-auto">
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3 lg:py-10">
                  {/* Small screens: accordion */}
                  <div className="lg:hidden">
                    {NAV_CATEGORIES.map((cat) => {
                      const open = expanded === cat.label;
                      return (
                        <div key={cat.label} className="border-b border-[var(--border)]">
                          <button
                            type="button"
                            aria-expanded={open}
                            onClick={() => setExpanded(open ? null : cat.label)}
                            className="w-full flex items-center justify-between min-h-[54px] text-base text-[var(--ink)] cursor-pointer"
                          >
                            {cat.label}
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                          </button>
                          <AnimatePresence initial={false}>
                            {open && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: EASE }}
                                className="overflow-hidden pb-3"
                              >
                                {cat.groups.flatMap((g) => g.links).map((link) => (
                                  <li key={link.label}>
                                    <MenuLinkButton link={link} onNavigate={go} />
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                  {/* Large screens: every category as a column */}
                  <div className="hidden lg:grid grid-cols-4 gap-x-8 gap-y-10">
                    {NAV_CATEGORIES.map((cat, ci) => (
                      <motion.div
                        key={cat.label}
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: prefersReduced ? 0 : 0.04 * ci, ease: EASE }}
                      >
                        <button
                          type="button"
                          onClick={() => go('#' + cat.sectionId)}
                          className="font-display text-xl text-[var(--ink)] mb-4 hover:underline underline-offset-4 decoration-[var(--border-strong)] cursor-pointer"
                        >
                          {cat.label}
                        </button>
                        <ul className="space-y-0.5">
                          {cat.groups.flatMap((g) => g.links).map((link) => (
                            <li key={link.label}>
                              <MenuLinkButton link={link} onNavigate={go} compact />
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>

                  {/* Quick links and primary action */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-5 pb-3 lg:pt-8 lg:pb-0 lg:mt-10 lg:border-t border-[var(--border)]">
                    <div className="grid grid-cols-3 sm:flex gap-2 sm:gap-1 sm:mr-auto">
                      {QUICK_LINKS.map((q) => (
                        <button
                          key={q.label}
                          type="button"
                          onClick={() => go(q.href)}
                          className="h-11 px-4 text-sm text-[var(--ink-secondary)] hover:text-[var(--ink)] border border-[var(--border)] sm:border-transparent hover:bg-[var(--accent-soft)] rounded-[2px] cursor-pointer"
                        >
                          {q.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => go('#products')}
                      className="btn-gild h-11 px-6 text-sm font-medium text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-[2px] cursor-pointer"
                    >
                      See the product
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={go} />
    </>
  );
}

function MenuLinkButton({
  link,
  onNavigate,
  compact = false,
}: {
  link: (typeof NAV_CATEGORIES)[number]['groups'][number]['links'][number];
  onNavigate: (href: string) => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onNavigate(link.href)}
      className={`group w-full flex items-start gap-3 text-left rounded-[2px] cursor-pointer ${
        compact ? 'py-1.5 px-2 -mx-2 hover:bg-[var(--accent-soft)]' : 'py-2.5'
      }`}
    >
      <link.icon className="w-4 h-4 mt-0.5 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block text-sm text-[var(--ink)]">{link.label}</span>
        <span className={`block text-xs text-[var(--ink-muted)] ${compact ? 'leading-snug' : ''}`}>{link.description}</span>
      </span>
    </button>
  );
}
