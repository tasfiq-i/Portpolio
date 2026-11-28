import {
  AppWindow,
  Atom,
  Bot,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Monitor,
  Network,
  Palette,
  Send,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE_OUT } from '../../lib/motion';
import { formatIndex } from '../../lib/projectMeta';
import type { LearningStatus, Skill } from '../../types';
import { Badge, type BadgeVariant } from '../common/Badge';

const STATUS_VARIANT: Record<LearningStatus, BadgeVariant> = {
  Completed: 'success',
  Proficient: 'success',
  'Applying in Projects': 'accent',
  Practicing: 'neutral',
  Learning: 'warning',
  'Just Started': 'warning',
};

function getSkillIcon(skillId: string): ReactNode {
  const cls = 'h-4 w-4 text-[var(--accent)]';
  switch (skillId) {
    case 'csharp':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'aspnet-mvc-webapi':
    case 'aspnet-core-webapi':
      return <Server className={cls} aria-hidden="true" />;
    case 'ef-core':
      return <Layers className={cls} aria-hidden="true" />;
    case 'nodejs':
    case 'expressjs':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'windows-forms':
      return <AppWindow className={cls} aria-hidden="true" />;
    case 'wpf':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'react-typescript':
      return <Atom className={cls} aria-hidden="true" />;
    case 'angular':
      return <Globe className={cls} aria-hidden="true" />;
    case 'html':
      return <FileCode2 className={cls} aria-hidden="true" />;
    case 'css':
      return <Palette className={cls} aria-hidden="true" />;
    case 'sql-server':
    case 'mongodb':
      return <Database className={cls} aria-hidden="true" />;
    case 'git-github':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'swagger':
      return <Braces className={cls} aria-hidden="true" />;
    case 'postman':
      return <Send className={cls} aria-hidden="true" />;
    case 'visual-studio':
    case 'vs-code':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'ai-assisted-dev':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'prompt-engineering':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'ai-agents':
      return <Bot className={cls} aria-hidden="true" />;
    case 'agentic-ai-dev':
      return <Workflow className={cls} aria-hidden="true" />;
    case 'mcp':
      return <Network className={cls} aria-hidden="true" />;
    default:
      return <Code2 className={cls} aria-hidden="true" />;
  }
}

interface SkillCategoryProps {
  title: string;
  skills: Skill[];
  index?: number;
}

export function SkillCategory({ title, skills, index }: SkillCategoryProps) {
  const reduce = useReducedMotion();

  if (skills.length === 0) return null;

  return (
    <section className="flex h-full flex-col rounded-[var(--r-lg)] border border-[var(--line-strong)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--accent)]/40 sm:p-7">
      <div className="flex items-baseline justify-between gap-3 border-b border-[var(--line)] pb-4">
        <div className="flex items-baseline gap-3">
          {index !== undefined && (
            <span className="eyebrow text-[var(--accent)]">
              {formatIndex(index)}
            </span>
          )}
          <h2 className="font-display text-lg font-bold text-[var(--ink)]">
            {title}
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--ink-faint)]">
          {skills.length} {skills.length === 1 ? 'skill' : 'skills'}
        </span>
      </div>

      <ul className="mt-5 space-y-5">
        {skills.map((skill) => {
          const isAssessed = skill.learningProgress !== null;
          const progress = skill.learningProgress ?? 0;
          const remaining = 100 - progress;

          return (
            <li key={skill.id} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-2)]">
                    {getSkillIcon(skill.id)}
                  </span>
                  <span className="truncate text-sm font-semibold text-[var(--ink)]">
                    {skill.name}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant={STATUS_VARIANT[skill.status]}>
                    {skill.status}
                  </Badge>
                  {isAssessed ? (
                    <span className="min-w-[3rem] text-right font-mono text-sm font-bold text-[var(--ink)]">
                      {progress}%
                    </span>
                  ) : (
                    <span className="font-mono text-xs font-medium text-[var(--ink-faint)]">
                      Not assessed
                    </span>
                  )}
                </div>
              </div>

              {isAssessed ? (
                <>
                  <div
                    role="progressbar"
                    aria-label={`${skill.name} learning progress`}
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-2)]"
                  >
                    <m.div
                      initial={reduce ? false : { width: 0 }}
                      whileInView={{ width: `${progress}%` }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.75, ease: EASE_OUT }}
                      className="h-full rounded-full"
                      style={{
                        background:
                          progress === 100
                            ? 'var(--accent-2)'
                            : 'linear-gradient(90deg, var(--accent), var(--accent-2))',
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[0.7rem] text-[var(--ink-faint)]">
                    <span>Learning Progress: {progress}%</span>
                    <span>Remaining: {remaining}%</span>
                  </div>
                </>
              ) : (
                <p className="font-mono text-[0.7rem] text-[var(--ink-faint)]">
                  Learning progress: Not assessed
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
