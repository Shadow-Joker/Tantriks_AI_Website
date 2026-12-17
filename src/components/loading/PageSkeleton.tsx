import { useRouter } from '../../router/Router';
import {
  Skeleton,
  SkeletonTitle,
  SkeletonText,
  SkeletonCard,
  SkeletonButton,
} from './Skeleton';

export function PageSkeleton() {
  const { pathname } = useRouter();

  if (
    pathname === '/privacy-policy' ||
    pathname === '/terms-and-conditions' ||
    pathname === '/refund-cancellation'
  ) {
    return (
      <div
        className="pt-32 pb-24 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen"
        aria-busy="true"
        role="status"
      >
        <span className="sr-only">Loading legal document...</span>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-4 w-28 rounded mb-6" />
          <div className="max-w-3xl mb-12 space-y-4">
            <Skeleton className="h-5 w-36 rounded-md" />
            <SkeletonTitle size="lg" className="mb-2" />
            <Skeleton className="h-4 w-44 rounded" />
            <Skeleton className="h-20 w-full rounded-xl" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="hidden lg:block lg:col-span-4 p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] space-y-3">
              <Skeleton className="h-4 w-32 rounded mb-4" />
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-full rounded-lg" />
              ))}
            </div>

            <div className="lg:col-span-8 space-y-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pathname === '/support') {
    return (
      <div
        className="pt-32 pb-24 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen"
        aria-busy="true"
        role="status"
      >
        <span className="sr-only">Loading support portal...</span>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-4 w-28 rounded mb-8" />
          <div className="max-w-2xl mb-12 space-y-4">
            <Skeleton className="h-5 w-32 rounded-md" />
            <Skeleton className="h-12 w-3/4 rounded-xl" />
            <Skeleton className="h-5 w-1/2 rounded" />
            <Skeleton className="h-12 w-full rounded-lg mt-6" />
          </div>

          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] flex justify-between items-center"
              >
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-5 w-3/5" />
                </div>
                <Skeleton className="w-8 h-8 rounded-lg shrink-0 ml-4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="pt-32 pb-24 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen flex flex-col justify-center"
      aria-busy="true"
      role="status"
    >
      <span className="sr-only">Loading page...</span>
      <div className="max-w-md mx-auto px-4 sm:px-6 w-full">
        <Skeleton className="h-4 w-24 rounded mb-6" />
        <div className="p-8 sm:p-10 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] text-center space-y-6">
          <Skeleton className="w-14 h-14 rounded-xl mx-auto" />
          <div className="space-y-2">
            <Skeleton className="h-7 w-3/4 rounded-lg mx-auto" />
            <SkeletonText lines={2} className="max-w-xs mx-auto" />
          </div>
          <Skeleton className="h-11 w-full rounded-lg" />
          <SkeletonButton width="w-full" />
        </div>
      </div>
    </div>
  );
}
