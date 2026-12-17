import type { HTMLAttributes } from 'react';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  animate?: boolean;
}

export function Skeleton({ className = '', animate = true, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-lg bg-[var(--surface-subtle)] border border-[var(--border)] ${
        animate ? 'skeleton-shimmer-effect' : ''
      } ${className}`}
      {...props}
    />
  );
}

export function SkeletonText({
  lines = 3,
  className = '',
}: {
  lines?: number;
  className?: string;
}) {
  const widths = ['w-full', 'w-11/12', 'w-4/5', 'w-3/4', 'w-2/3'];

  return (
    <div className={`space-y-2.5 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={`h-3.5 ${widths[i % widths.length]} rounded-md`}
        />
      ))}
    </div>
  );
}

export function SkeletonTitle({
  className = '',
  size = 'md',
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const heightClass =
    size === 'lg'
      ? 'h-10 sm:h-12 w-3/4'
      : size === 'sm'
      ? 'h-6 sm:h-7 w-1/2'
      : 'h-8 sm:h-9 w-2/3';

  return (
    <div className={`space-y-2 mb-4 ${className}`} aria-hidden="true">
      <Skeleton className={`${heightClass} rounded-lg`} />
    </div>
  );
}

export function SkeletonImage({
  className = '',
  aspectRatio = 'video',
}: {
  className?: string;
  aspectRatio?: 'video' | 'square' | 'wide' | 'tall';
}) {
  const aspectClass =
    aspectRatio === 'square'
      ? 'aspect-square'
      : aspectRatio === 'wide'
      ? 'aspect-[21/9]'
      : aspectRatio === 'tall'
      ? 'aspect-[3/4]'
      : 'aspect-video';

  return (
    <div
      className={`w-full rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center p-6 ${aspectClass} ${className}`}
      aria-hidden="true"
    >
      <Skeleton className="w-16 h-16 rounded-xl" />
    </div>
  );
}

export function SkeletonCard({
  className = '',
  hasHeader = true,
}: {
  className?: string;
  hasHeader?: boolean;
}) {
  return (
    <div
      className={`p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] space-y-4 ${className}`}
      aria-hidden="true"
    >
      {hasHeader && (
        <div className="flex items-center justify-between gap-4 mb-2">
          <Skeleton className="h-6 w-1/3 rounded-lg" />
          <Skeleton className="h-4 w-16 rounded-md" />
        </div>
      )}
      <Skeleton className="h-4 w-full rounded-md" />
      <Skeleton className="h-4 w-5/6 rounded-md" />
      <Skeleton className="h-4 w-2/3 rounded-md" />
      <div className="pt-4 flex items-center justify-between">
        <Skeleton className="h-8 w-24 rounded-lg" />
        <Skeleton className="h-4 w-12 rounded-md" />
      </div>
    </div>
  );
}

export function SkeletonButton({
  className = '',
  width = 'w-36',
}: {
  className?: string;
  width?: string;
}) {
  return (
    <Skeleton className={`h-11 ${width} rounded-lg ${className}`} aria-hidden="true" />
  );
}

export function SkeletonAvatar({
  size = 'md',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClass =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-16 h-16' : 'w-10 h-10';

  return (
    <Skeleton className={`${sizeClass} rounded-full shrink-0 ${className}`} aria-hidden="true" />
  );
}
