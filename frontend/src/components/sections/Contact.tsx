"use client";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { StatusPill } from "@/components/ui/StatusPill";
import { profile } from "@/data/profile";
import { useMode } from "@/hooks/useMode";

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const { mode } = useMode();
  const isRecruiter = mode === "recruiter";

  return (
    <section
      id="contact"
      aria-labelledby={standalone ? undefined : "contact-heading"}
      aria-label={standalone ? "Contact and project inquiry" : undefined}
      className="section-pad scroll-mt-24 border-t border-line/60"
    >
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            {standalone ? null : (
              <Reveal>
                <p className="eyebrow">06 / Contact</p>
                <h2
                  id="contact-heading"
                  className="mt-4 max-w-xl text-4xl font-semibold leading-[0.98] text-white sm:text-5xl lg:text-6xl"
                >
                  Let&apos;s build something{" "}
                  <span className="text-gradient">that earns its place.</span>
                </h2>
                <p className="mt-5 max-w-lg text-base leading-7 text-muted">
                  {isRecruiter
                    ? "Hiring for a full-stack role or a focused product team? Share the context, the stack, and what success looks like."
                    : "Have a product, workflow, or interface that needs to become real? Share the problem, the constraints, and where you want to go."}
                </p>
              </Reveal>
            )}

            <Reveal delay={standalone ? 0 : 0.08}>
              <div
                className={`flex flex-wrap items-center gap-3 ${
                  standalone ? "" : "mt-7"
                }`}
              >
                <StatusPill label={profile.availability} />
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 space-y-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-line/80 bg-white/[0.02] px-4 py-3.5 transition hover:border-white/20 hover:bg-white/[0.04]"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent-soft">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                        Email
                      </span>
                      <span className="mt-0.5 block text-sm text-white/75">
                        {profile.email}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="group flex items-center gap-3 rounded-2xl border border-line/80 bg-white/[0.02] px-4 py-3.5 transition hover:border-white/20 hover:bg-white/[0.04]"
                  >
                    <Phone className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                    <span>
                      <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                        Phone
                      </span>
                      <span className="mt-0.5 block text-sm text-white/75">
                        {profile.phoneDisplay}
                      </span>
                    </span>
                  </a>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-line/80 bg-white/[0.02] px-4 py-3.5 transition hover:border-white/20 hover:bg-white/[0.04]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-emerald-300"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                        WhatsApp
                      </span>
                      <span className="mt-0.5 block text-sm text-white/75">
                        Message directly
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 rounded-2xl border border-line/70 bg-white/[0.015] p-5">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                  How I like to start
                </p>
                <ol className="mt-4 space-y-3">
                  {[
                    "You share the problem and the constraints.",
                    "I reply with questions and a useful next step.",
                    "We scope the smallest coherent version first.",
                  ].map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-sm leading-6 text-white/55">
                      <span className="mt-0.5 font-mono text-[0.6rem] text-accent-soft">
                        0{index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-[1.6rem] border border-line/80 bg-panel/65 p-5 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.9)] sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                    Project inquiry
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    Tell me what you are building.
                  </h3>
                </div>
                <span className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted">
                  Phase 1
                </span>
              </div>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                This frontend build prepares a complete email draft. The Django
                API submission lands in Phase 2.
              </p>
              <div className="mt-6">
                <InquiryForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
