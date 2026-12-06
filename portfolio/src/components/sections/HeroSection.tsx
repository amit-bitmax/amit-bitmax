"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Globe,
  Code2,
  Server,
  Cloud,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { StatusPill } from "@/components/ui/StatusPill";
import { GlassCard } from "@/components/ui/GlassCard";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const socialLinks = [
    {
      label: "GitHub",
      href: PROFILE.links.github,
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: PROFILE.links.linkedin,
      icon: Linkedin,
    },
    {
      label: "Email",
      href: `mailto:${PROFILE.links.email}`,
      icon: Mail,
    },
    {
      label: "Portfolio",
      href: PROFILE.links.portfolio,
      icon: Globe,
    },
  ];

  const containerProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-slate-800/60 pb-20 pt-14 sm:pb-28 sm:pt-20"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-radial from-sky-500/15 via-violet-500/10 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-grid-slate bg-grid-pattern pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div {...containerProps} className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <StatusPill text={PROFILE.availability.status} />
              <span className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1.5 font-mono text-xs text-slate-300">
                {PROFILE.role} | {PROFILE.experience}
              </span>
              <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-3.5 py-1.5 font-mono text-xs text-sky-300">
                {PROFILE.deploymentsBadge}
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="text-gradient-brand animate-gradient-shift">
                {PROFILE.name}
              </span>
            </h1>

            <p className="mt-4 text-xl font-semibold text-slate-200 sm:text-2xl">
              {PROFILE.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {PROFILE.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition-all hover:brightness-110"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                <span>Contact Me</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                const isExternal = item.href.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={item.label}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-surface/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-sky-400/40 hover:text-sky-300"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Architectural Summary Card */}
          <motion.div
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.6,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1] as const,
                  },
                })}
            className="lg:col-span-5"
          >
            <GlassCard className="p-6 sm:p-7" accent="cyan">
              <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
                    Engineering Profile
                  </p>
                  <p className="mt-1 text-base font-semibold text-slate-100">
                    Full-Stack Architecture Snapshot
                  </p>
                </div>
                <span className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-medium text-sky-300">
                  3+ Yrs
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/70 bg-slate-900/50 p-3.5">
                  <div className="rounded-lg bg-sky-500/10 p-2 text-sky-400">
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-100">
                      Frontend Systems
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-400">
                      React · Next.js · TypeScript · TanStack Query · Zustand · RTK Query · Zod
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/70 bg-slate-900/50 p-3.5">
                  <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                    <Server className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-100">
                      Backend, Real-Time &amp; Data
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-400">
                      Node.js · NestJS · PostgreSQL · Neon · MongoDB · Socket.io · Webhooks
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/70 bg-slate-900/50 p-3.5">
                  <div className="rounded-lg bg-violet-500/10 p-2 text-violet-400">
                    <Cloud className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-100">
                      VPS, Cloud &amp; CI/CD (15+ Live)
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-400">
                      Linux VPS · Nginx · GitHub Actions · AWS · Firebase
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
