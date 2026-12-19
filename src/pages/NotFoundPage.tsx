import { usePageMetadata } from '../hooks/usePageMetadata';
import { ArrowLeft, Home } from 'lucide-react';
import { Link } from '../router/Link';
import { useRouter } from '../router/Router';

export function NotFoundPage() {
  const { navigate } = useRouter();

  usePageMetadata(
    'Page Not Found',
    "The page you're looking for doesn't exist, has moved, or is no longer available."
  );

  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigate('/');
    }
  };

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen flex flex-col justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="text-7xl sm:text-9xl font-bold font-mono tracking-tighter text-[var(--accent)] mb-4 select-none">
          404
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[var(--ink)] mb-4">
          Looks like you&apos;ve wandered into the unknown.
        </h1>

        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-lg mx-auto mb-10">
          The page you&apos;re looking for doesn&apos;t exist, has moved, or is no longer available.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-gild w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <button
            type="button"
            onClick={handleGoBack}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[2px] text-sm font-semibold text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)] border border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  );
}
