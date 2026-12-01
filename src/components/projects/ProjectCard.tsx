import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CATEGORY_META,
  STATUS_META,
  formatIndex,
} from '../../lib/projectMeta';
import type { Project } from '../../types';
import { Badge } from '../common/Badge';
import { TechBadge } from '../skills/TechBadge';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const statusMeta = STATUS_META[project.status];
  const categoryMeta = CATEGORY_META[project.category];
  const StatusIcon = statusMeta.icon;
  const numberLabel = formatIndex(index ?? project.displayOrder);
  const previewShot = project.screenshots[0];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--r-lg)] border border-[var(--line-strong)] bg-[var(--surface)] shadow-[var(--shadow-sm)] transition-[transform,box-shadow,border-color] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-[var(--accent)]/60 hover:shadow-[var(--shadow-md)]">
      {/* Consistent 16:10 preview slot (screenshot when available, clean architectural header otherwise) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--line)] bg-[var(--surface-2)]">
        {previewShot ? (
          <img
            src={previewShot.src}
            alt={previewShot.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="grid-bg pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,#000_30%,transparent_90%)]"
            />
            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                {numberLabel}
              </span>
              <Badge variant={statusMeta.variant}>
                <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{statusMeta.label}</span>
              </Badge>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{categoryMeta.label}</p>
                <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                  {project.roleOrContribution}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: categoryMeta.accent }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {previewShot && (
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant={statusMeta.variant}>
                <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{statusMeta.label}</span>
              </Badge>
              <span className="eyebrow">&middot; {categoryMeta.label}</span>
            </div>
          )}

          <h3 className="font-display text-h2 text-[var(--ink)]">
            <Link
              to={`/projects/${project.slug}`}
              className="transition-colors hover:text-[var(--accent)] focus-visible:outline-none"
            >
              <span className="absolute inset-0 z-10" aria-hidden="true" />
              {project.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[0.95rem]">
            {project.shortDescription}
          </p>

          {project.technologies.length > 0 && (
            <div className="relative z-20 mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 5).map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </div>
          )}
        </div>

        <div className="relative z-20 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
          <Link
            to={`/projects/${project.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="nudge inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-[var(--r-sm)] border border-[var(--line-strong)] bg-[var(--surface-2)] px-3 py-1 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Code</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-[var(--r-sm)] border border-[var(--line-strong)] bg-[var(--surface-2)] px-3 py-1 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
