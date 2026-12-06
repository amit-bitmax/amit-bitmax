"use client";

import { useState } from "react";
import { ExternalLink, Github, BarChart3 } from "lucide-react";
import { GITHUB_ANALYTICS } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

interface AnalyticsCardProps {
  title: string;
  src: string;
  alt: string;
  href: string;
}

function AnalyticsImageCard({ title, src, alt, href }: AnalyticsCardProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <GlassCard className="flex flex-col overflow-hidden p-5" accent="blue">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-xs font-medium text-slate-300">
          {title}
        </span>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${title} on GitHub`}
          className="inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300"
        >
          <span>GitHub</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      {hasError ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[168px] flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/50 p-6 text-center transition-colors hover:border-sky-400/50"
        >
          <BarChart3 className="mb-2 h-6 w-6 text-sky-400" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-200">{title}</p>
          <p className="mt-1 text-xs text-slate-400">
            Live metric temporarily unavailable — view directly on GitHub
          </p>
        </a>
      ) : (
        <div className="flex flex-1 items-center justify-center overflow-hidden rounded-xl bg-surface/90 p-2">
          {/* Standard img used intentionally for dynamic third-party SVG stats with clean error fallback */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setHasError(true)}
            className="h-auto max-h-56 w-full object-contain"
          />
        </div>
      )}
    </GlassCard>
  );
}

export function GitHubAnalyticsSection() {
  return (
    <section
      id="analytics"
      className="border-t border-slate-800/60 bg-surface/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="GitHub Analytics"
              title="Open-source activity &"
              highlight="coding consistency"
              description="Live metrics pulled from GitHub activity for @amit-bitmax with graceful fallback cards."
            />
            <a
              href={GITHUB_ANALYTICS.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
            >
              <Github className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>@amit-bitmax</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </MotionWrapper>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <MotionWrapper delay={0.04}>
            <AnalyticsImageCard
              title="GitHub Statistics"
              src={GITHUB_ANALYTICS.statsUrl}
              alt="GitHub Statistics for amit-bitmax"
              href={GITHUB_ANALYTICS.profileUrl}
            />
          </MotionWrapper>
          <MotionWrapper delay={0.08}>
            <AnalyticsImageCard
              title="Most Used Languages"
              src={GITHUB_ANALYTICS.topLangsUrl}
              alt="Most Used Languages for amit-bitmax"
              href={GITHUB_ANALYTICS.profileUrl}
            />
          </MotionWrapper>
          <MotionWrapper delay={0.12}>
            <AnalyticsImageCard
              title="GitHub Streak"
              src={GITHUB_ANALYTICS.streakUrl}
              alt="GitHub Streak for amit-bitmax"
              href={GITHUB_ANALYTICS.profileUrl}
            />
          </MotionWrapper>
          <MotionWrapper delay={0.16}>
            <AnalyticsImageCard
              title="GitHub Trophies"
              src={GITHUB_ANALYTICS.trophiesUrl}
              alt="GitHub Trophies for amit-bitmax"
              href={GITHUB_ANALYTICS.profileUrl}
            />
          </MotionWrapper>
        </div>

        <MotionWrapper delay={0.2} className="mt-6">
          <AnalyticsImageCard
            title="Contribution Activity Graph"
            src={GITHUB_ANALYTICS.graphUrl}
            alt="Contribution Activity Graph for amit-bitmax"
            href={GITHUB_ANALYTICS.profileUrl}
          />
        </MotionWrapper>
      </div>
    </section>
  );
}
