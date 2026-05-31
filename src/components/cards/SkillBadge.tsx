/**
 * A single skill chip. Reuses the global `.pill` style and layers on a subtle
 * hover (accent border + brightened text). Server Component — hover is pure CSS,
 * so no client JS is needed.
 */
export default function SkillBadge({ label }: { label: string }) {
  return (
    <span className="pill text-sm text-muted transition-colors duration-200 hover:border-accent/40 hover:text-text">
      {label}
    </span>
  );
}
