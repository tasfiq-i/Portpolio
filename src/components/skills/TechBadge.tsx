interface TechBadgeProps {
  name: string;
  className?: string;
}

export function TechBadge({ name, className = '' }: TechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[var(--r-sm)] border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--ink-muted)] ${className}`}
    >
      {name}
    </span>
  );
}
