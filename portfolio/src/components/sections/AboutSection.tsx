import { ABOUT_HIGHLIGHTS } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckCircle2 } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <MotionWrapper className="lg:col-span-5">
            <SectionHeading
              eyebrow="About Me"
              title="Building reliable software from"
              highlight="interface to infrastructure"
              description="Over 3+ years of full-stack development, I have focused on turning complex business requirements into fast, maintainable web applications."
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              <p>
                My work spans modern frontend engineering with{" "}
                <span className="text-slate-200">
                  React.js, Next.js, TypeScript, TanStack Query, Zustand, RTK
                  Query, and Zod
                </span>
                , modular backend services powered by{" "}
                <span className="text-slate-200">
                  Node.js, NestJS, and Express.js
                </span>
                , and real-time event pipelines built on{" "}
                <span className="text-slate-200">Socket.io and Webhooks</span>.
              </p>
              <p>
                On the data and infrastructure side, I model and optimize{" "}
                <span className="text-slate-200">
                  PostgreSQL, Neon, MongoDB, and MySQL
                </span>{" "}
                databases and have deployed{" "}
                <span className="text-slate-200">
                  15+ production projects on VPS
                </span>{" "}
                with Nginx, AWS, and automated GitHub Actions CI/CD.
              </p>
            </div>
          </MotionWrapper>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <MotionWrapper key={item.title} delay={idx * 0.06}>
                <GlassCard
                  className="h-full p-6"
                  accent={idx % 2 === 0 ? "cyan" : "violet"}
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </GlassCard>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
