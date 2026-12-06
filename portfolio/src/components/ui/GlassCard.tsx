import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  accent?: "cyan" | "blue" | "violet";
  interactive?: boolean;
}

const accentBorderHover: Record<NonNullable<GlassCardProps["accent"]>, string> = {
  cyan: "hover:border-sky-400/40 hover:shadow-[0_0_32px_-12px_rgba(56,189,248,0.35)]",
  blue: "hover:border-blue-400/40 hover:shadow-[0_0_32px_-12px_rgba(59,130,246,0.35)]",
  violet:
    "hover:border-violet-400/40 hover:shadow-[0_0_32px_-12px_rgba(139,92,246,0.35)]",
};

export function GlassCard({
  children,
  className = "",
  accent = "cyan",
  interactive = true,
}: GlassCardProps) {
  return (
    <div
      className={`glass-surface relative rounded-2xl border border-slate-800/80 transition-all duration-300 ${
        interactive ? `${accentBorderHover[accent]} hover:-translate-y-0.5` : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
