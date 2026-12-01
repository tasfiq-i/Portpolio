import { m, useReducedMotion } from 'motion/react';
import { PROFILE } from '../../../data/profile';
import { EASE_OUT } from '../../../lib/motion';

const HERO_PORTRAIT_SRC = '/images/profile-hero-original.png';

export function HeroPortrait() {
  const reduce = useReducedMotion();

  return (
    <m.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT }}
      className="relative mx-auto w-full max-w-[340px] select-none sm:max-w-[390px] lg:max-w-[420px]"
    >
      <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[var(--r-lg)] border border-[var(--line-strong)] bg-[var(--surface)] shadow-[var(--shadow-md)]">
        {/* Subtle architectural grid & soft ambient top-light */}
        <div
          aria-hidden="true"
          className="grid-bg pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_40%,#000_25%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-glow), transparent 70%)',
          }}
        />

        {/* Portrait */}
        <img
          src={HERO_PORTRAIT_SRC}
          alt={`${PROFILE.name} — ${PROFILE.title}`}
          width={960}
          height={1280}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          draggable={false}
          className="relative z-10 h-full w-full object-contain object-bottom pt-4"
        />

        {/* Subtle bottom vignette for crisp edge integration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[var(--surface)] via-[var(--surface)]/50 to-transparent"
        />
      </div>
    </m.div>
  );
}
