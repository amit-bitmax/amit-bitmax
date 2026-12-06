interface TechBadgeProps {
  label: string;
  variant?: "default" | "subtle";
}

export function TechBadge({ label, variant = "default" }: TechBadgeProps) {
  const styles =
    variant === "default"
      ? "border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-sky-400/50 hover:text-sky-300"
      : "border-slate-800 bg-slate-900/50 text-slate-300";

  return (
    <span
      className={`inline-flex items-center rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${styles}`}
    >
      {label}
    </span>
  );
}
