import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronDown, Menu, X, Search } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { useRouter } from '../../router/Router';
import { ThemeToggle } from './ThemeToggle';
import { SearchDialog } from './SearchDialog';
import { NAV_CATEGORIES, type NavCategory } from '../../lib/navigation';

const EASE = [0.2, 0.8, 0.2, 1] as const;

export function Navbar() {
  const { pathname, navigate } = useRouter();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the category whose section is in view.
  useEffect(() => {
    if (pathname !== '/') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    NAV_CATEGORIES.forEach(({ sectionId }) => {
      const el = document.getElementById(sectionId);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  // Close menus on route change.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Escape closes, click outside closes, Cmd/Ctrl+K opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, []);

  const go = useCallback(
    (href: string) => {
      setOpenMenu(null);
      setMobileOpen(false);
      setSearchOpen(false);
      if (href.startsWith('#')) {
        if (pathname !== '/') {
          navigate('/' + href);
          return;
        }
        document.querySelector(href)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      } else {
        navigate(href);
      }
    },
    [pathname, navigate, prefersReduced]
  );

  const openWithDelay = (label: string) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenMenu(label), openMenu ? 0 : 120);
  };
  const closeWithDelay = () => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  const current = NAV_CATEGORIES.find((c) => c.label === openMenu) ?? null;
  const solid = scrolled || pathname !== '/' || openMenu !== null || mobileOpen;

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={closeWithDelay}
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          solid
            ? 'bg-[var(--surface)]/95 backdrop-blur-md border-b border-[var(--border)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="h-[68px] flex items-center gap-6" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => (pathname === '/' ? window.scrollTo({ top: 0, behavior: 'smooth' }) : navigate('/'))}
              className="shrink-0 py-1.5 cursor-pointer"
              aria-label="Tantriks AI Solutions home"
            >
              <BrandLogo size={32} />
            </button>

            {/* Category triggers */}
            <ul className="hidden lg:flex items-center gap-0.5" role="menubar">
              {NAV_CATEGORIES.map((cat) => {
                const isOpen = openMenu === cat.label;
                const isActive = activeSection === cat.sectionId && pathname === '/';
                return (
                  <li key={cat.label} role="none" className="relative">
                    <button
                      type="button"
                      role="menuitem"
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      aria-controls="mega-menu"
                      onMouseEnter={() => openWithDelay(cat.label)}
                      onClick={() => setOpenMenu(isOpen ? null : cat.label)}
                      className={`group relative inline-flex items-center gap-1 h-10 px-3 text-[15px] cursor-pointer transition-colors ${
                        isOpen || isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {cat.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                      {(isActive || isOpen) && (
                        <motion.span
                          layoutId="nav-underline"
                          transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 40 }}
                          className="absolute left-3 right-3 -bottom-[14px] h-[2px] bg-[var(--ink)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Utility links */}
            <div className="hidden lg:flex items-center gap-1 ml-auto shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-2 h-10 px-3 text-[15px] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                aria-label="Search the site"
              >
                <span className="hidden xl:inline">Search</span>
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go('#pathway')}
                className="hidden xl:inline-flex h-10 px-3 items-center text-[15px] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
              >
                Learn
              </button>
              <button
                type="button"
                onClick={() => go('/support')}
                className="hidden xl:inline-flex h-10 px-3 items-center text-[15px] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
              >
                Support
              </button>
              <button
                type="button"
                onClick={() => go('#contact')}
                className="h-10 px-3 inline-flex items-center text-[15px] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
              >
                Contact sales
              </button>
              <ThemeToggle className="mx-1" />
              <button
                type="button"
                onClick={() => go('#demo')}
                className="inline-flex items-center h-10 px-4 text-[15px] font-medium text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-[2px] cursor-pointer transition-colors"
              >
                Get started
              </button>
            </div>

            {/* Mobile controls */}
            <div className="lg:hidden flex items-center gap-1.5 ml-auto">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search the site"
                className="inline-flex items-center justify-center w-10 h-10 text-[var(--ink-secondary)] cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[var(--border-strong)] text-[var(--ink)] cursor-pointer"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>

        {/* Desktop mega menu */}
        <AnimatePresence>
          {current && (
            <motion.div
              id="mega-menu"
              key="mega"
              onMouseEnter={() => window.clearTimeout(hoverTimer.current)}
              initial={prefersReduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="hidden lg:block absolute inset-x-0 top-full bg-[var(--surface)] border-b border-[var(--border)] shadow-[var(--shadow)]"
            >
              <MegaPanel category={current} onNavigate={go} reduced={!!prefersReduced} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              initial={prefersReduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="lg:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="max-h-[calc(100dvh-68px)] overflow-y-auto px-4 sm:px-6 py-3">
                {NAV_CATEGORIES.map((cat) => {
                  const expanded = mobileExpanded === cat.label;
                  return (
                    <div key={cat.label} className="border-b border-[var(--border)]">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setMobileExpanded(expanded ? null : cat.label)}
                        className="w-full flex items-center justify-between min-h-[52px] text-base text-[var(--ink)] cursor-pointer"
                      >
                        {cat.label}
                        <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: EASE }}
                            className="overflow-hidden pb-3"
                          >
                            {cat.groups.flatMap((g) => g.links).map((link) => (
                              <li key={link.label}>
                                <button
                                  type="button"
                                  onClick={() => go(link.href)}
                                  className="w-full flex items-start gap-3 py-2.5 text-left cursor-pointer"
                                >
                                  <link.icon className="w-4 h-4 mt-0.5 text-[var(--ink-muted)] shrink-0" />
                                  <span>
                                    <span className="block text-sm text-[var(--ink)]">{link.label}</span>
                                    <span className="block text-xs text-[var(--ink-muted)]">{link.description}</span>
                                  </span>
                                </button>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
                <div className="grid grid-cols-2 gap-2 pt-4">
                  <button type="button" onClick={() => go('#pathway')} className="h-11 text-sm border border-[var(--border-strong)] rounded-[2px] cursor-pointer">
                    Learn
                  </button>
                  <button type="button" onClick={() => go('/support')} className="h-11 text-sm border border-[var(--border-strong)] rounded-[2px] cursor-pointer">
                    Support
                  </button>
                  <button type="button" onClick={() => go('#contact')} className="h-11 text-sm border border-[var(--border-strong)] rounded-[2px] cursor-pointer">
                    Contact sales
                  </button>
                  <button type="button" onClick={() => go('#demo')} className="h-11 text-sm font-medium text-[var(--accent-ink)] bg-[var(--accent)] rounded-[2px] cursor-pointer">
                    Get started
                  </button>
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

function MegaPanel({
  category,
  onNavigate,
  reduced,
}: {
  category: NavCategory;
  onNavigate: (href: string) => void;
  reduced: boolean;
}) {
  return (
    <div className="max-w-[1320px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
      <div className="col-span-3 pr-6 border-r border-[var(--border)]">
        <motion.p
          key={category.label}
          initial={reduced ? false : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="font-display text-2xl text-[var(--ink)] mb-2"
        >
          {category.label}
        </motion.p>
        <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-5">{category.summary}</p>
        <button
          type="button"
          onClick={() => onNavigate('#' + category.sectionId)}
          className="text-sm text-[var(--ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--ink)] cursor-pointer"
        >
          Go to {category.label.toLowerCase()}
        </button>
      </div>

      <div className="col-span-9 grid grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-1">
        {category.groups.map((group, gi) => (
          <div key={gi} className={category.groups.length === 1 ? 'col-span-2 xl:col-span-3 grid grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-1 content-start' : ''}>
            {group.heading && (
              <p className="text-xs text-[var(--ink-muted)] mb-2 col-span-full">{group.heading}</p>
            )}
            {!group.heading && category.groups.length > 1 && <p className="text-xs mb-2 select-none" aria-hidden="true">&nbsp;</p>}
            {group.links.map((link, li) => (
              <motion.button
                key={link.label}
                type="button"
                onClick={() => onNavigate(link.href)}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: reduced ? 0 : 0.03 * (gi * 3 + li), ease: EASE }}
                className="group w-full flex items-start gap-3 p-3 -mx-3 text-left rounded-[2px] hover:bg-[var(--accent-soft)] cursor-pointer"
              >
                <span className="grid place-items-center w-9 h-9 shrink-0 border border-[var(--border)] bg-[var(--surface-elevated)] rounded-[2px] text-[var(--ink-secondary)] group-hover:text-[var(--ink)] group-hover:border-[var(--border-strong)] transition-colors">
                  <link.icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[15px] text-[var(--ink)]">{link.label}</span>
                  <span className="block text-[13px] text-[var(--ink-muted)] leading-snug">{link.description}</span>
                </span>
              </motion.button>
            ))}
          </div>
        ))}
        {category.groups.length === 2 && (
          <motion.button
            type="button"
            onClick={() => onNavigate('#demo')}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: reduced ? 0 : 0.18, ease: EASE }}
            className="hidden xl:flex flex-col justify-between text-left p-5 bg-[var(--inv)] text-[var(--inv-ink)] rounded-[2px] cursor-pointer group"
          >
            <span className="flex items-end gap-[3px] h-8" aria-hidden="true">
              {[0.35, 0.7, 1, 0.55, 0.85, 0.45, 0.75, 0.3].map((h, i) => (
                <span
                  key={i}
                  className="w-[3px] bg-current opacity-80 origin-bottom animate-[nav-wave_1.2s_ease-in-out_infinite]"
                  style={{ height: `${h * 100}%`, animationDelay: `${i * 0.09}s` }}
                />
              ))}
            </span>
            <span>
              <span className="block font-display text-xl mb-1">Hear it for yourself</span>
              <span className="block text-sm opacity-70">Run a sample call in the live demo, right in your browser.</span>
            </span>
          </motion.button>
        )}
      </div>
    </div>
  );
}
