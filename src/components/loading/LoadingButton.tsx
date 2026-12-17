import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

export interface LoadingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
}

export function LoadingButton({
  isLoading = false,
  loadingText,
  children,
  variant = 'primary',
  disabled,
  className = '',
  ...props
}: LoadingButtonProps) {
  const baseStyles =
    'relative inline-flex items-center justify-center font-semibold text-sm rounded-[2px] min-h-[44px] px-6 transition-colors duration-150 select-none cursor-pointer';

  const variantStyles =
    variant === 'primary'
      ? 'text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-60'
      : variant === 'secondary'
      ? 'text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)] border border-[var(--border-strong)] disabled:opacity-60'
      : 'text-[var(--ink)] bg-transparent hover:bg-[var(--accent-soft)] border border-[var(--border-strong)] disabled:opacity-60';

  const isDisabled = disabled || isLoading;

  return (
    <button
      disabled={isDisabled}
      aria-busy={isLoading}
      className={`${baseStyles} ${variantStyles} ${
        isDisabled ? 'cursor-not-allowed' : ''
      } ${className}`}
      {...props}
    >
      <span
        className={`inline-flex items-center justify-center gap-2 transition-opacity duration-150 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {children}
      </span>

      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center gap-2 text-current">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>{loadingText || children}</span>
        </span>
      )}
    </button>
  );
}
