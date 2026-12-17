import { usePageMetadata } from '../hooks/usePageMetadata';
import { ShieldAlert, Home, LayoutDashboard, LogIn } from 'lucide-react';
import { Link } from '../router/Link';

export function AccessDeniedPage() {
  usePageMetadata(
    'Access Denied',
    "You don't have permission to access this page."
  );

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen flex flex-col justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] flex items-center justify-center mx-auto mb-6">
          <ShieldAlert className="w-8 h-8 text-[var(--accent)]" aria-hidden="true" />
        </div>

        <div className="text-7xl sm:text-9xl font-bold font-mono tracking-tighter text-[var(--accent)] mb-4 select-none">
          403
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[var(--ink)] mb-4">
          Access denied.
        </h1>

        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-md mx-auto mb-10">
          You don&apos;t have permission to access this page. Your current credentials or organization tier do not grant access to this workspace.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[2px] text-sm font-semibold text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)] border border-[var(--border-strong)] transition-colors"
          >
            <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
            <span>Go to Dashboard</span>
          </Link>

          <Link
            href="/reset-password"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[2px] text-sm font-medium text-[var(--ink)] bg-transparent hover:bg-[var(--accent-soft)] border border-[var(--border-strong)] transition-colors"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
