import {
  Layers,
  Cpu,
  Database,
  Radio,
  Cloud,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import {
  ENGINEERING_STRENGTHS,
  type EngineeringStrength,
} from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

const STRENGTH_ICONS: Record<EngineeringStrength["iconName"], LucideIcon> = {
  layers: Layers,
  cpu: Cpu,
  database: Database,
  radio: Radio,
  cloud: Cloud,
  gauge: Gauge,
};

const STRENGTH_ACCENTS: Record<EngineeringStrength["accent"], string> = {
  cyan: "text-sky-400 bg-sky-500/10 border-sky-400/25",
  blue: "text-blue-400 bg-blue-500/10 border-blue-400/25",
  violet: "text-violet-400 bg-violet-500/10 border-violet-400/25",
};

export function StrengthsSection() {
  return (
    <section id="strengths" className="border-t border-slate-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <SectionHeading
            eyebrow="Engineering Strengths"
            title="Core capabilities built over"
            highlight="3+ years in production"
            description="Practical architectural judgment across frontend systems, backend services, real-time messaging, and cloud operations."
          />
        </MotionWrapper>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_STRENGTHS.map((strength, idx) => {
            const Icon = STRENGTH_ICONS[strength.iconName];
            return (
              <MotionWrapper key={strength.title} delay={idx * 0.05}>
                <GlassCard className="flex h-full flex-col p-6" accent={strength.accent}>
                  <div
                    className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                      STRENGTH_ACCENTS[strength.accent]
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-semibold text-slate-100">
                    {strength.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {strength.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                    {strength.practices.map((practice) => (
                      <span
                        key={practice}
                        className="rounded-md bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {practice}
                      </span>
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
