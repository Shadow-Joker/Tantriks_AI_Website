import { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../../lib/constants';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { useRouter } from '../../router/Router';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 12 : false
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('About');
  const { pathname, navigate } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;

    const sectionEntries = NAV_ITEMS.map((item) => ({
      label: item.label,
      id: item.href.replace('#', ''),
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matched = sectionEntries.find((s) => s.id === entry.target.id);
            if (matched) {
              setActiveTab(matched.label);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sectionEntries.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string, label?: string) => {
    if (label) setActiveTab(label);
    setMobileMenuOpen(false);

    if (href.startsWith('#')) {
      if (pathname !== '/') {
        navigate('/' + href);
      } else {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-150 ${
        scrolled || pathname !== '/'
          ? 'bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)]'
          : 'bg-[var(--bg)]/90 backdrop-blur-sm'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className="h-[72px] flex items-center justify-between gap-4"
          aria-label="Main Navigation"
        >
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('About');
              if (pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                navigate('/');
              }
            }}
            className="flex items-center gap-2.5 py-1.5 text-left cursor-pointer shrink-0 rounded-lg"
          >
            <BrandLogo size={34} />
          </button>

          {/* Centered Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.label && pathname === '/';
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href, item.label)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[var(--ink)] font-semibold'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent)] rounded-[2px]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => handleNavClick('#contact', 'Contact')}
              className="inline-flex items-center justify-center h-10 px-5 text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-[2px] transition-colors duration-150 cursor-pointer"
            >
              Start a conversation
            </button>
          </div>

          {/* Tablet & Mobile Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[var(--border)] bg-[var(--bg)] px-4 sm:px-6 py-4 space-y-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.label && pathname === '/';
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.href, item.label)}
                className={`w-full text-left px-4 min-h-[44px] text-sm font-medium rounded-lg transition-colors cursor-pointer flex items-center justify-between ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--ink)] font-semibold'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[var(--border)]">
            <button
              type="button"
              onClick={() => handleNavClick('#contact', 'Contact')}
              className="w-full h-11 px-5 text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-[2px] flex items-center justify-center transition-colors cursor-pointer"
            >
              Start a conversation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
