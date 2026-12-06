"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Linkedin,
  Github,
  Globe,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback not needed beyond native mailto link
    }
  };

  const handleComposeMailto = (e: FormEvent) => {
    e.preventDefault();
    const resolvedSubject = encodeURIComponent(
      subject.trim() || `Opportunity for ${PROFILE.name}`
    );
    const bodyText = [
      senderName.trim() ? `From: ${senderName.trim()}` : "",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");
    const resolvedBody = encodeURIComponent(bodyText);
    window.location.href = `mailto:${PROFILE.links.email}?subject=${resolvedSubject}&body=${resolvedBody}`;
  };

  const channels = [
    {
      label: "Email",
      value: PROFILE.links.email,
      href: `mailto:${PROFILE.links.email}`,
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: PROFILE.links.linkedin,
      icon: Linkedin,
    },
    {
      label: "GitHub",
      value: `@${PROFILE.githubUsername}`,
      href: PROFILE.links.github,
      icon: Github,
    },
    {
      label: "Portfolio",
      value: "Live Portfolio URL",
      href: PROFILE.links.portfolio,
      icon: Globe,
    },
  ];

  return (
    <section id="contact" className="border-t border-slate-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <div className="mb-6">
            <StatusPill text={PROFILE.availability.detail} />
          </div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect &"
            highlight="Build Together"
            description="Looking for a Full Stack Developer with 3+ years of production experience? Reach out directly via email or connect across platforms."
          />
        </MotionWrapper>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {channels.map((channel, idx) => {
              const Icon = channel.icon;
              const isExternal = channel.href.startsWith("http");
              return (
                <MotionWrapper key={channel.label} delay={idx * 0.05}>
                  <GlassCard className="p-4" accent="cyan">
                    <div className="flex items-center justify-between gap-3">
                      <a
                        href={channel.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="flex min-w-0 flex-1 items-center gap-3.5"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-400">
                            {channel.label}
                          </p>
                          <p className="truncate text-sm font-semibold text-slate-100">
                            {channel.value}
                          </p>
                        </div>
                      </a>

                      {channel.label === "Email" ? (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
                        >
                          {copied ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-emerald-400"
                                aria-hidden="true"
                              />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <a
                          href={channel.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          aria-label={`Open ${channel.label}`}
                          className="rounded-lg p-2 text-slate-400 transition-colors hover:text-sky-300"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </GlassCard>
                </MotionWrapper>
              );
            })}
          </div>

          {/* Quick Message Composer */}
          <MotionWrapper delay={0.12} className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-7" accent="violet" interactive={false}>
              <h3 className="text-lg font-semibold text-slate-100">
                Send a Quick Note
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Opens your default email client pre-filled with your message to{" "}
                <span className="font-mono text-sky-300">
                  {PROFILE.links.email}
                </span>
                .
              </p>

              <form onSubmit={handleComposeMailto} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Full Stack Role / Collaboration"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about your team, project, or opportunity..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition-all hover:brightness-110"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
              </form>
            </GlassCard>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
