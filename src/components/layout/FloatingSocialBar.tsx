import { m, useReducedMotion } from 'motion/react';
import { SOCIAL_LINKS } from '../../data/socialLinks';
import { EASE_OUT } from '../../lib/motion';
import { SocialPlatformIcon } from '../shared/SocialLinks';

const PLATFORM_HOVER_STYLES: Record<string, string> = {
  whatsapp:
    'hover:bg-[#25D366]/14 hover:text-[#128C7E] dark:hover:text-[#25D366]',
  email: 'hover:bg-[var(--accent)]/14 hover:text-[var(--accent)]',
  github:
    'hover:bg-slate-900/10 hover:text-slate-900 dark:hover:bg-white/12 dark:hover:text-white',
  linkedin:
    'hover:bg-[#0A66C2]/14 hover:text-[#0A66C2] dark:hover:text-[#3898FF]',
  facebook:
    'hover:bg-[#1877F2]/14 hover:text-[#1877F2] dark:hover:text-[#4599FF]',
  x: 'hover:bg-slate-900/10 hover:text-slate-900 dark:hover:bg-white/12 dark:hover:text-white',
};

export function FloatingSocialBar() {
  const reduce = useReducedMotion();

  if (SOCIAL_LINKS.length === 0) return null;

  return (
    <m.aside
      aria-label="Floating social links"
      initial={reduce ? false : { opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: 0.2, ease: EASE_OUT }}
      className="fixed top-1/2 right-2 z-30 -translate-y-1/2 sm:right-4 lg:right-6"
    >
      <ul className="flex flex-col items-center gap-1 rounded-full border border-[var(--line-strong)] bg-white/95 p-1 shadow-[var(--shadow-sm)] backdrop-blur-md sm:gap-1.5 sm:p-1.5 dark:bg-[var(--surface)]/95">
        {SOCIAL_LINKS.map((link) => {
          const isExternal = !link.url.startsWith('mailto:');
          const hoverStyle =
            PLATFORM_HOVER_STYLES[link.platform.toLowerCase()] ??
            'hover:bg-[var(--accent)]/14 hover:text-[var(--accent)]';

          return (
            <li key={link.platform}>
              <a
                href={link.url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={link.ariaLabel ?? link.label}
                title={link.label}
                className={`group relative inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-muted)] transition-[transform,color,background-color] duration-200 hover:scale-105 focus-visible:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100 sm:h-9 sm:w-9 lg:h-10 lg:w-10 ${hoverStyle}`}
              >
                <SocialPlatformIcon
                  platform={link.platform}
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                />
                <span
                  role="tooltip"
                  className="pointer-events-none absolute right-full mr-2.5 hidden rounded-md border border-[var(--line-strong)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[0.7rem] font-medium whitespace-nowrap text-[var(--ink)] opacity-0 shadow-[var(--shadow-sm)] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
                >
                  {link.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </m.aside>
  );
}
