import { ArrowRight, Download } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { Button } from '../../../components/common/Button';
import { Container } from '../../../components/common/Container';
import { SocialLinks } from '../../../components/shared/SocialLinks';
import { TechBadge } from '../../../components/skills/TechBadge';
import { PROFILE } from '../../../data/profile';
import { PROJECTS } from '../../../data/projects';
import { SKILLS } from '../../../data/skills';
import { EASE_OUT } from '../../../lib/motion';
import { formatIndex } from '../../../lib/projectMeta';
import { HeroName3D } from './HeroName3D';
import { HeroPortrait } from './HeroPortrait';

const CORE_STACK = ['React', 'TypeScript', 'C#', 'ASP.NET Core', 'SQL Server'];

export function HeroSection() {
  const reduce = useReducedMotion();

  const displayName = PROFILE.isPlaceholder ? 'Portfolio' : PROFILE.name;
  const [firstName, ...restName] = displayName.split(' ');
  const lastName = restName.join(' ') || 'Islam';
  const activeCount = PROJECTS.filter((p) => p.status === 'in-progress').length;

  const proofMetrics = [
    { value: formatIndex(PROJECTS.length), label: 'Documented projects' },
    { value: formatIndex(activeCount), label: 'Active builds' },
    { value: formatIndex(SKILLS.length), label: 'Cataloged skills' },
  ];

  return (
    <section
      aria-label="Introduction"
      className="relative isolate overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Subtle masked architectural grid */}
      <div
        aria-hidden="true"
        className="grid-bg pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,#000_20%,transparent_75%)]"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left editorial column */}
          <div className="relative z-10 min-w-0">
            {/* Status + availability row */}
            <m.div
              initial={reduce ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-3"
            >
              {PROFILE.availability.openToJobs && (
                <span className="inline-flex items-center gap-2 rounded-[var(--r-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1 font-mono text-xs tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                  <span className="pulse-dot" aria-hidden="true" />
                  <span>Open to work</span>
                </span>
              )}

              {PROFILE.availability.openToFreelance && (
                <span className="eyebrow">
                  &middot; Freelance available
                </span>
              )}
            </m.div>

            {/* Role + location eyebrow */}
            <p className="eyebrow mt-6 text-[var(--accent)]">
              {PROFILE.title} &middot; {PROFILE.location}
            </p>

            {/* Editorial full-name lockup */}
            <HeroName3D
              firstName={firstName}
              lastName={lastName}
              roleTitle={PROFILE.title}
            />

            {/* Value proposition */}
            <m.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
              className="mt-5 max-w-[56ch] text-lede text-[var(--ink-muted)]"
            >
              {PROFILE.tagline}
            </m.p>

            {/* Core stack chips */}
            <m.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE_OUT }}
              className="mt-6 flex flex-wrap gap-2"
              aria-label="Core technologies"
            >
              {CORE_STACK.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </m.div>

            {/* Primary CTAs */}
            <m.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EASE_OUT }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button to="/projects" variant="primary">
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              {PROFILE.resumeUrl && (
                <Button
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  variant="secondary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </Button>
              )}

              <Button to="/contact" variant="secondary">
                Contact
              </Button>
            </m.div>

            {/* Verified data metrics + social links strip */}
            <m.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35, ease: EASE_OUT }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--line)] pt-6"
            >
              {proofMetrics.map((metric) => (
                <div key={metric.label} className="flex items-baseline gap-2">
                  <span className="font-mono text-base font-bold text-[var(--ink)]">
                    {metric.value}
                  </span>
                  <span className="text-xs text-[var(--ink-faint)]">
                    {metric.label}
                  </span>
                </div>
              ))}

              <SocialLinks />
            </m.div>
          </div>

          {/* Right visual column */}
          <div className="relative min-w-0">
            <HeroPortrait />
          </div>
        </div>
      </Container>
    </section>
  );
}
