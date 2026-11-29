"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, Code2, Layers3, Terminal } from "lucide-react";
import { ModeToggle } from "@/components/layout/ModeToggle";
import { ButtonLink } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { profile } from "@/data/profile";
import { useMode } from "@/hooks/useMode";

const codeLines = [
  { indent: 0, content: <><span className="text-[#c792ea]">const</span> <span className="text-[#82aaff]">engineer</span> <span className="text-white/50">=</span> <span className="text-white/50">{"{"}</span></> },
  { indent: 1, content: <><span className="text-[#7fdbca]">name</span><span className="text-white/50">:</span> <span className="text-[#c3e88d]">&quot;Eddie Mich&quot;</span><span className="text-white/50">,</span></> },
  { indent: 1, content: <><span className="text-[#7fdbca]">role</span><span className="text-white/50">:</span> <span className="text-[#c3e88d]">&quot;Full-stack developer&quot;</span><span className="text-white/50">,</span></> },
  { indent: 1, content: <><span className="text-[#7fdbca]">stack</span><span className="text-white/50">:</span> <span className="text-white/50">[</span><span className="text-[#c3e88d]">&quot;React&quot;</span><span className="text-white/50">,</span> <span className="text-[#c3e88d]">&quot;TypeScript&quot;</span><span className="text-white/50">,</span> <span className="text-[#c3e88d]">&quot;Django&quot;</span><span className="text-white/50">,</span> <span className="text-[#c3e88d]">&quot;Python&quot;</span><span className="text-white/50">],</span></> },
  { indent: 1, content: <><span className="text-[#7fdbca]">interface</span><span className="text-white/50">:</span> <span className="text-[#c3e88d]">&quot;Tailwind CSS&quot;</span><span className="text-white/50">,</span></> },
  { indent: 1, content: <><span className="text-[#7fdbca]">mobile</span><span className="text-white/50">:</span> <span className="text-[#c3e88d]">&quot;React Native / Expo&quot;</span><span className="text-white/50">,</span></> },
  { indent: 1, content: <><span className="text-[#7fdbca]">status</span><span className="text-white/50">:</span> <span className="text-[#c3e88d]">&quot;available&quot;</span><span className="text-white/50">,</span></> },
  { indent: 0, content: <><span className="text-white/50">{"}"};</span></> },
];

export function Hero() {
  const { mode } = useMode();
  const isRecruiter = mode === "recruiter";

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-surface absolute inset-0 opacity-70" />
        <div className="glow absolute -right-32 top-16 h-[32rem] w-[32rem] rounded-full opacity-60 blur-3xl" />
        <div className="absolute -left-40 top-1/3 h-[24rem] w-[24rem] rounded-full bg-accent-2/10 blur-3xl" />
      </div>

      <div className="page-shell relative z-10">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pb-24">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill label={profile.availability} />
              <span className="eyebrow">
                {isRecruiter ? "For recruiters / Engineering" : "For clients / Product"}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-7 font-display text-[clamp(4.2rem,12vw,9rem)] font-semibold leading-[0.82] tracking-[-0.075em] text-white"
            >
              <span className="block">Eddie</span>
              <span className="text-gradient block">Mich.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/62 sm:text-lg sm:leading-8">
              {isRecruiter
                ? "Full-stack developer building modern web and mobile applications with React, Next.js, TypeScript, Django, and Python. Explore the stack, the work, and the engineering decisions behind it."
                : "I design and build modern web applications that turn complex workflows into clear, usable products. Start with the work, then tell me what you are building."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={isRecruiter ? "/work" : "/contact"}
                size="lg"
              >
                {isRecruiter ? "Review selected work" : "Start a project"}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={isRecruiter ? "/experience" : "/work"}
                variant="secondary"
                size="lg"
              >
                {isRecruiter ? "See experience" : "Explore the work"}
              </ButtonLink>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line/60 pt-6">
              <div>
                <p className="font-display text-2xl font-semibold text-white">06</p>
                <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                  Selected projects
                </p>
              </div>
              <div className="h-9 w-px bg-line/80" aria-hidden="true" />
              <div>
                <p className="font-display text-2xl font-semibold text-white">Full-stack</p>
                <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                  Product engineering
                </p>
              </div>
              <div className="h-9 w-px bg-line/80" aria-hidden="true" />
              <div>
                <p className="font-display text-2xl font-semibold text-white">Remote</p>
                <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                  Based anywhere
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem] lg:mx-0">
            <div
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent/20 via-transparent to-accent-2/15 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0b0d13]/90 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                  <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                  <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                </div>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-white/35">
                  eddie@portfolio ~ %
                </span>
                <Terminal className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />
              </div>

              <div className="p-5 sm:p-6">
                <div className="space-y-1.5 font-mono text-[0.72rem] leading-6 sm:text-[0.78rem]">
                  {codeLines.map((line, index) => (
                    <div key={index} className="flex gap-4">
                      <span className="w-4 select-none text-right text-white/18">
                        {index + 1}
                      </span>
                      <span style={{ paddingLeft: `${line.indent * 1.1}rem` }}>
                        {line.content}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
                    <Code2 className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                    <p className="mt-2 text-xs font-medium text-white/75">Interface craft</p>
                    <p className="mt-1 text-[0.68rem] leading-5 text-white/38">
                      Responsive, accessible surfaces.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
                    <Layers3 className="h-4 w-4 text-accent-2" aria-hidden="true" />
                    <p className="mt-2 text-xs font-medium text-white/75">System thinking</p>
                    <p className="mt-1 text-[0.68rem] leading-5 text-white/38">
                      Application logic with a point of view.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-white/8 px-4 py-3">
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-white/35">
                  Viewing as
                </span>
                <ModeToggle compact />
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white/10 bg-panel/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:block">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                Current focus
              </p>
              <p className="mt-1 text-xs font-medium text-white/80">
                Django + React systems
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line/60 py-5 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="#about"
            className="group inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted transition hover:text-white"
          >
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5 transition group-hover:translate-y-0.5" aria-hidden="true" />
          </Link>
          <p className="max-w-md text-xs leading-5 text-muted/65">
            {isRecruiter
              ? "Recruiter view prioritizes stack, experience, and case-study evidence."
              : "Client view prioritizes scope, product thinking, and the inquiry path."}
          </p>
        </div>
      </div>
    </section>
  );
}
