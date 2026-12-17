import { usePageMetadata } from '../hooks/usePageMetadata';
import { Home, Cpu, Mail } from 'lucide-react';
import { Link } from '../router/Link';

export function MaintenancePage() {
  usePageMetadata(
    'Maintenance',
    "Tantriks AI is temporarily unavailable while we improve the platform. We'll be back shortly."
  );

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen flex flex-col justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] flex items-center justify-center mx-auto mb-6">
          <Cpu className="w-8 h-8 text-[var(--accent)]" aria-hidden="true" />
        </div>

        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-4">
          System maintenance in progress
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-[var(--ink)] mb-4">
          We&apos;re making things better.
        </h1>

        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-lg mx-auto mb-10">
          Tantriks AI is temporarily unavailable while we upgrade the platform. We&apos;ll be back shortly with updated workflows and system improvements.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <a
            href="mailto:info@tantriks.co.in"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[2px] text-sm font-semibold text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)] border border-[var(--border-strong)] transition-colors"
          >
            <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Contact Support</span>
          </a>
        </div>
      </div>
    </div>
  );
}
