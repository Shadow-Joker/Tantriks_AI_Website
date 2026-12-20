import type { Ref } from 'react';

interface BrandMarkProps {
  className?: string;
  style?: React.CSSProperties;
  ref?: Ref<SVGSVGElement>;
}

/**
 * The Tantriks AI mark (gold T wings and star, silver A), drawn inline so its colours
 * follow the theme. Light mode uses a deep pewter and a darker gold so the mark reads
 * clearly on parchment; dark mode keeps the original silver and gold.
 * Colours: --mark-gold / --mark-silver in src/index.css.
 */
export function BrandMark({ className, style, ref }: BrandMarkProps) {
  const gold = 'var(--mark-gold)';
  const silver = 'var(--mark-silver)';
  const wing =
    'M432 184 Q432 169 448 169 L722 169 C640 182 562 222 508 280 C474 316 448 340 436 368 L432 368 Z';
  const foot = 'M586 532 C598 592 640 630 664 648 L470 650 C524 632 574 592 586 532 Z';
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="420 60 760 600"
      aria-hidden="true"
      className={className}
      style={{ aspectRatio: '760 / 600', ...style }}
    >
      <path d={wing} fill="none" stroke={gold} strokeWidth={13} strokeLinejoin="round" />
      <path d={wing} transform="translate(1600,0) scale(-1,1)" fill="none" stroke={gold} strokeWidth={13} strokeLinejoin="round" />
      <path d="M800 72 L1022 502 L1004 502 L800 112 L596 502 L578 502 Z" fill={silver} />
      <path d="M800 148 L990 500 L972 500 L800 184 L628 500 L610 500 Z" fill={silver} />
      <path d={foot} fill="none" stroke={silver} strokeWidth={12} strokeLinejoin="round" />
      <path d={foot} transform="translate(1600,0) scale(-1,1)" fill="none" stroke={silver} strokeWidth={12} strokeLinejoin="round" />
      <path
        fillRule="evenodd"
        fill={gold}
        d="M800 250 C802 322 836 370 886 394 C842 414 812 452 804 520 L800 640 L796 520 C788 452 758 414 714 394 C764 370 798 322 800 250 Z M800 304 C803 346 822 374 852 394 C824 410 806 436 800 474 C794 436 776 410 748 394 C778 374 797 346 800 304 Z"
      />
    </svg>
  );
}
