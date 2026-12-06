import { Briefcase, Compass, ArrowRight } from "lucide-react";
import { EXPERIENCE_HIGHLIGHTS } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-slate-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <SectionHeading
            eyebrow="Experience & Highlights"
            title="Production mindset shaped by"
            highlight="3+ years of shipping code"
            description="Practical experience building full-stack products, solving cross-layer engineering problems, and continuously refining system design."
          />
        </MotionWrapper>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {EXPERIENCE_HIGHLIGHTS.map((item, idx) => {
            const Icon = idx === 0 ? Briefcase : Compass;
            return (
              <MotionWrapper key={item.role} delay={idx * 0.08}>
                <GlassCard
                  className="h-full p-6 sm:p-7"
                  accent={idx === 0 ? "cyan" : "violet"}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-100">
                          {item.role}
                        </h3>
                        <p className="text-sm text-slate-400">
                          {item.organization}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs text-sky-300">
                      {item.duration}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                      >
                        <ArrowRight
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </MotionWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
