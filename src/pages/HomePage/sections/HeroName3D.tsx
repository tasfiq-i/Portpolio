import { m, useReducedMotion } from 'motion/react';
import { EASE_OUT } from '../../../lib/motion';

interface HeroName3DProps {
  firstName: string;
  lastName: string;
  roleTitle: string;
}

export function HeroName3D({
  firstName,
  lastName,
  roleTitle,
}: HeroName3DProps) {
  const reduce = useReducedMotion();

  return (
    <m.h1
      aria-label={`${firstName} ${lastName} — ${roleTitle}`}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
      className="mt-4 font-display text-mega tracking-[-0.04em] text-[var(--ink)]"
    >
      <span className="block">{firstName}</span>
      <span className="block text-[var(--ink-muted)]">
        {lastName}
        <span className="text-[var(--accent)]" aria-hidden="true">
          .
        </span>
      </span>
    </m.h1>
  );
}
