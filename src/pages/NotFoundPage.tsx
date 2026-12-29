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
        <div className="text-title font-bold font-mono tracking-tighter text-[var(--accent)] mb-4 select-none">
          404
        </div>

        <h1 className="text-heading text-[var(--ink)] mb-4">
          This page doesn&apos;t exist
        </h1>

        <p className="text-body text-[var(--ink-secondary)] leading-relaxed max-w-lg mx-auto mb-10">
          It may have moved or been removed.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="btn btn-gild w-full sm:w-auto"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to the homepage</span>
          </Link>

          <button
            type="button"
            onClick={handleGoBack}
            className="btn btn-line w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  );
}
