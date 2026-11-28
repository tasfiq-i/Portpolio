import { Bot, Cpu, Sparkles } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '../../components/motion/Reveal';
import { SEO } from '../../components/shared/SEO';
import { SkillCategory } from '../../components/skills/SkillCategory';
import { AI_TOOLS, SKILL_CATEGORIES, SKILLS } from '../../data/skills';
import { formatIndex } from '../../lib/projectMeta';

function getAiToolIcon(id: string) {
  switch (id) {
    case 'chatgpt':
      return <Bot className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
    case 'claude':
      return <Sparkles className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
    default:
      return <Cpu className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
  }
}

export function SkillsPage() {
  return (
    <>
      <SEO
        title="Skills & Learning Progress — Portfolio"
        description="Explore my technology learning journey and track my progress across .NET, JavaScript, Frontend, Database, Tools, and AI Engineering."
      />
      <Container className="py-16 sm:py-24">
        <SectionHeading
          as="h1"
          index="01"
          eyebrow="Learning Journey"
          title="Skills &"
          accent="progress."
          subtitle="Explore my technology learning journey and track my progress as I continuously develop my skills."
        />

        <Stagger className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => (
            <StaggerItem key={category}>
              <SkillCategory
                index={index + 1}
                title={category}
                skills={SKILLS.filter((skill) => skill.category === category)}
              />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1} className="mt-12">
          <section
            aria-labelledby="ai-tools-heading"
            className="rounded-[var(--r-lg)] border border-[var(--line-strong)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] sm:p-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--line)] pb-4">
              <div className="flex items-baseline gap-3">
                <span className="eyebrow text-[var(--accent)]">
                  {formatIndex(SKILL_CATEGORIES.length + 1)}
                </span>
                <h2
                  id="ai-tools-heading"
                  className="font-display text-lg font-bold text-[var(--ink)]"
                >
                  AI Tools
                </h2>
              </div>
              <span className="font-mono text-xs text-[var(--ink-faint)]">
                {AI_TOOLS.length} tools
              </span>
            </div>

            <p className="mt-4 text-sm text-[var(--ink-muted)]">
              AI assistants and agentic development environments used in daily
              workflows alongside manual verification.
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {AI_TOOLS.map((tool) => (
                <li
                  key={tool.id}
                  className="flex items-center gap-3 rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--surface-2)]/60 px-4 py-3"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)]">
                    {getAiToolIcon(tool.id)}
                  </span>
                  <span className="text-sm font-semibold text-[var(--ink)]">
                    {tool.name}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </Container>
    </>
  );
}
