import type { ReactNode } from 'react';
import type { PlaceholderLink } from '../data/portfolio';

interface SmartLinkProps {
  link: PlaceholderLink;
  onPlaceholderClick: (link: PlaceholderLink) => void;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function SmartLink({
  link,
  onPlaceholderClick,
  className = '',
  children,
  ariaLabel,
}: SmartLinkProps) {
  if (link.isPlaceholder || !link.url) {
    return (
      <button
        type="button"
        onClick={() => onPlaceholderClick(link)}
        aria-label={ariaLabel ?? `${link.label} (Editable Placeholder)`}
        title={`${link.placeholderDisplay}`}
        className={className}
      >
        {children}
      </button>
    );
  }

  const isMailto = link.url.startsWith('mailto:');

  return (
    <a
      href={link.url}
      target={isMailto ? undefined : '_blank'}
      rel={isMailto ? undefined : 'noopener noreferrer'}
      aria-label={ariaLabel ?? link.label}
      className={className}
    >
      {children}
    </a>
  );
}
