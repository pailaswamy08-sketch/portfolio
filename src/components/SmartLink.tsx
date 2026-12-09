import type { ReactNode } from 'react';
import type { PlaceholderLink } from '../data/portfolio';

interface SmartLinkProps {
  link: PlaceholderLink;
  onPlaceholderClick: (link: PlaceholderLink) => void;
  onEmailClick?: (emailAddress: string) => void;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function SmartLink({
  link,
  onPlaceholderClick,
  onEmailClick,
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

  if (isMailto && onEmailClick) {
    const emailAddress = link.url.replace(/^mailto:/i, '').split('?')[0];
    return (
      <button
        type="button"
        onClick={() => onEmailClick(emailAddress)}
        aria-label={ariaLabel ?? `Email ${emailAddress}`}
        className={className}
      >
        {children}
      </button>
    );
  }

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
