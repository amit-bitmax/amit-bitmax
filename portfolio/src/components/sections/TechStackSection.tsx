"use client";

import { useState } from "react";
import {
  Layout,
  Server,
  Database,
  Zap,
  Cloud,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { TECHNICAL_EXPERTISE, type TechCategory } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBadge } from "@/components/ui/TechBadge";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

const ICON_MAP: Record<TechCategory["iconName"], LucideIcon> = {
  layout: Layout,
  server: Server,
  database: Database,
  zap: Zap,
  cloud: Cloud,
  wrench: Wrench,
};

const ACCENT_ICON_STYLE: Record<TechCategory["accent"], string> = {
  cyan: "border-sky-400/25 bg-sky-500/10 text-sky-400",
  blue: "border-blue-400/25 bg-blue-500/10 text-blue-400",
  violet: "border-violet-400/25 bg-violet-500/10 text-violet-400",
};

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const visibleCategories =
    activeCategory === "all"
      ? TECHNICAL_EXPERTISE
      : TECHNICAL_EXPERTISE.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      className="border-t border-slate-800/60 bg-surface/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <SectionHeading
            eyebrow="Technical Expertise"
            title="Production stack across"
            highlight="every application layer"
            description="Curated technologies used in day-to-day full-stack engineering, grouped by architectural responsibility."
          />
        </MotionWrapper>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter technical expertise by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
              activeCategory === "all"
                ? "border-sky-400/50 bg-sky-500/15 text-sky-300"
                : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
            }`}
          >
            All Categories
          </button>
          {TECHNICAL_EXPERTISE.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                activeCategory === cat.id
                  ? "border-sky-400/50 bg-sky-500/15 text-sky-300"
                  : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <MotionWrapper key={category.id} delay={idx * 0.05}>
                <GlassCard className="h-full p-6" accent={category.accent}>
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        ACCENT_ICON_STYLE[category.accent]
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-100">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <TechBadge key={skill} label={skill} />
                    ))}
                  </div>
                </GlassCard>
              </MotionWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
