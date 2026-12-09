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

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? link.label}
      className={className}
    >
      {children}
    </a>
  );
}
