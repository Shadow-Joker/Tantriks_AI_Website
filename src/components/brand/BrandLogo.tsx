import markUrl from '../../assets/tantriks-ai-mark.svg';
import wordmarkUrl from '../../assets/tantriks-ai-wordmark.svg';

interface BrandLogoProps {
  /** Height of the mark in pixels. */
  size?: number;
  /** Wordmark height relative to the mark. */
  wordmarkScale?: number;
  className?: string;
}

/**
 * Tantriks AI logo: gold/silver mark plus the calligraphic wordmark.
 * The wordmark is drawn as a CSS mask so it follows the theme ink color.
 */
export function BrandLogo({ size = 32, wordmarkScale = 1.5, className = '' }: BrandLogoProps) {
  return (
    <span
      role="img"
      aria-label="Tantriks AI Solutions"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <img src={markUrl} alt="" aria-hidden="true" className="dark:brightness-[1.3] dark:saturate-[1.15]" style={{ height: size, width: 'auto' }} />
      <span
        aria-hidden="true"
        className="bg-[var(--ink)]"
        style={{
          height: Math.round(size * wordmarkScale),
          aspectRatio: '793 / 333',
          WebkitMask: `url(${wordmarkUrl}) center / contain no-repeat`,
          mask: `url(${wordmarkUrl}) center / contain no-repeat`,
        }}
      />
    </span>
  );
}
