import type { AnchorHTMLAttributes } from 'react';
import { useRouter } from './Router';

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

const UNSAFE_PROTOCOL_PATTERN = /^\s*(javascript|data|vbscript):/i;

export function Link({ href, children, onClick, className, target, rel, ...props }: LinkProps) {
  const { navigate } = useRouter();
  const safeHref = UNSAFE_PROTOCOL_PATTERN.test(href) ? '/' : href;
  const computedRel = target === '_blank' ? (rel ? `${rel} noopener noreferrer` : 'noopener noreferrer') : rel;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      safeHref.startsWith('http://') ||
      safeHref.startsWith('https://') ||
      safeHref.startsWith('mailto:') ||
      safeHref.startsWith('tel:') ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey
    ) {
      if (onClick) onClick(e);
      return;
    }

    e.preventDefault();
    if (onClick) onClick(e);
    navigate(safeHref);
  };

  return (
    <a href={safeHref} onClick={handleClick} className={className} target={target} rel={computedRel} {...props}>
      {children}
    </a>
  );
}
