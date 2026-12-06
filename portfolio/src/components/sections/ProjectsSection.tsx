import Image from "next/image";
import { ExternalLink, Github, Sparkles, Check } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBadge } from "@/components/ui/TechBadge";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-slate-800/60 bg-surface/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected architecture &"
            highlight="full-stack case studies"
            description="Structured project slots designed to showcase real production problems solved, technical trade-offs, and live deployments. Update src/data/portfolio.ts with your live URLs and screenshots."
          />
        </MotionWrapper>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, idx) => (
            <MotionWrapper key={project.id} delay={idx * 0.08}>
              <GlassCard
                className="flex h-full flex-col overflow-hidden"
                accent={idx === 0 ? "cyan" : idx === 1 ? "blue" : "violet"}
              >
                {/* Project Thumbnail */}
                <div className="relative border-b border-slate-800/80 bg-slate-950/60 p-3">
                  <div className="overflow-hidden rounded-xl border border-slate-800/80">
                    <Image
                      src={project.thumbnail}
                      alt={`${project.title} preview`}
                      width={640}
                      height={340}
                      className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                  {project.isTemplate ? (
                    <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] font-medium text-amber-300">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Template Slot
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-sky-400">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-slate-100">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {project.shortDescription}
                  </p>

                  {/* Problem Solved */}
                  <div className="mt-4 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                      Problem Solved
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {project.problemSolved}
                    </p>
                  </div>

                  {/* Key Features */}
                  <ul className="mt-4 space-y-1.5">
                    {project.keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <TechBadge key={tech} label={tech} variant="subtle" />
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-800/80 pt-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-500/15 px-3.5 py-2 text-xs font-semibold text-sky-300 ring-1 ring-inset ring-sky-400/30 transition-colors hover:bg-sky-500/25 hover:text-white"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                  </div>
                </div>
              </GlassCard>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
