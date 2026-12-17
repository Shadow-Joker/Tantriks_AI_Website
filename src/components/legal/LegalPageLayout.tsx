import { useState, useEffect, type ReactNode } from 'react';
import { Mail, ChevronDown, ListFilter, ArrowLeft } from 'lucide-react';
import { Link } from '../../router/Link';

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalPageLayout({
  title,
  lastUpdated,
  intro,
  sections,
}: LegalPageLayoutProps) {
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id || '');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -60% 0px' }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileTocOpen(false);
    }
  };

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb / Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] hover:underline underline-offset-4 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-3">
            Legal &amp; Compliance
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-display tracking-tight text-[var(--ink)] mb-4">
            {title}
          </h1>
          <p className="text-xs font-mono text-[var(--ink-muted)] mb-6">
            Last Updated: {lastUpdated}
          </p>
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed bg-[var(--surface)] p-5 sm:p-6 rounded-xl border border-[var(--border-strong)]">
            {intro}
          </p>
        </div>

        {/* Mobile Collapsible Table of Contents */}
        <div className="lg:hidden mb-8">
          <button
            type="button"
            onClick={() => setMobileTocOpen(!mobileTocOpen)}
            className="w-full flex items-center justify-between p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-strong)] text-xs font-mono font-semibold text-[var(--ink)] cursor-pointer min-h-[48px]"
            aria-expanded={mobileTocOpen}
          >
            <span className="flex items-center gap-2">
              <ListFilter className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              Table of Contents ({sections.length} sections)
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[var(--accent)] transition-transform duration-200 ${
                mobileTocOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          {mobileTocOpen && (
            <div className="mt-2 p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-strong)] space-y-1 max-h-72 overflow-y-auto">
              {sections.map((sec, idx) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`block w-full text-left text-sm py-2 px-3 rounded-lg transition-colors cursor-pointer ${
                    activeSection === sec.id
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-alt)]'
                  }`}
                >
                  <span className="font-mono text-xs mr-2 opacity-75">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  {sec.title}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Grid: Sticky Left TOC (Desktop) + Right Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Desktop Sticky Table of Contents */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24">
            <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)]">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)] mb-4 flex items-center gap-2">
                <ListFilter className="w-4 h-4" aria-hidden="true" />
                <span>Table of Contents</span>
              </div>
              <nav className="space-y-1 max-h-[calc(100vh-260px)] overflow-y-auto pr-1" aria-label="Legal Sections Navigation">
                {sections.map((sec, idx) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`w-full text-left text-sm py-2 px-3 rounded-lg transition-colors duration-150 flex items-start gap-2 cursor-pointer ${
                        isActive
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--bg)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="font-mono text-xs shrink-0 opacity-75 mt-0.5">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="line-clamp-2">{sec.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* RIGHT: Document Content */}
          <div className="lg:col-span-8 space-y-6">
            {sections.map((sec, idx) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[var(--accent-ink)] bg-[var(--accent)] px-2.5 py-1 rounded-md">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold font-display text-[var(--ink)]">
                    {sec.title}
                  </h2>
                </div>
                <div className="text-[15px] sm:text-base text-[var(--ink-secondary)] leading-relaxed space-y-4">
                  {sec.content}
                </div>
              </section>
            ))}

            {/* Bottom Contact Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-alt)] border border-[var(--border-strong)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold font-display text-[var(--ink)] mb-1">
                  Questions regarding this document?
                </h3>
                <p className="text-sm text-[var(--ink-muted)]">
                  Reach out to the Tantriks AI governance and legal support team directly.
                </p>
              </div>
              <a
                href="mailto:info@tantriks.co.in"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>info@tantriks.co.in</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
