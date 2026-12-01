import {
  ArrowUpRight,
  ExternalLink,
  Facebook,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../../data/socialLinks';

interface SocialLinksProps {
  className?: string;
  showEmptyNote?: boolean;
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function SocialPlatformIcon({
  platform,
  className = 'h-4 w-4',
}: {
  platform: string;
  className?: string;
}) {
  const normalized = platform.toLowerCase();
  if (normalized === 'github') {
    return <Github className={className} aria-hidden="true" />;
  }
  if (normalized === 'linkedin') {
    return <Linkedin className={className} aria-hidden="true" />;
  }
  if (normalized === 'facebook') {
    return <Facebook className={className} aria-hidden="true" />;
  }
  if (normalized === 'x' || normalized === 'twitter') {
    return <XIcon />;
  }
  if (normalized === 'whatsapp') {
    return <WhatsAppIcon />;
  }
  if (normalized === 'email' || normalized === 'mail') {
    return <Mail className={className} aria-hidden="true" />;
  }
  return <ExternalLink className={className} aria-hidden="true" />;
}

export function SocialLinks({
  className = '',
  showEmptyNote = false,
}: SocialLinksProps) {
  if (SOCIAL_LINKS.length === 0) {
    if (!showEmptyNote) return null;
    return (
      <p className="font-mono text-xs text-[var(--ink-faint)]">
        Verified social and contact links will appear here once confirmed.
      </p>
    );
  }

  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIAL_LINKS.map((link) => {
        const isExternal = !link.url.startsWith('mailto:');
        return (
          <li key={link.platform}>
            <a
              href={link.url}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={link.ariaLabel ?? link.label}
              className="nudge inline-flex min-h-11 items-center gap-2 rounded-[var(--r-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--ink-muted)] transition-[transform,color,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] sm:min-h-9 sm:py-1.5"
            >
              <SocialPlatformIcon platform={link.platform} />
              <span>{link.label}</span>
              {isExternal && (
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
