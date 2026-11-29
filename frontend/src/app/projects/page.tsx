import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected full-stack and frontend projects by Eddie Mich, with reported scope, stack, and case-study notes.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-32 sm:pb-16 sm:pt-36">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="grid-surface absolute inset-0 opacity-60" />
          <div className="glow absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl" />
        </div>

        <div className="page-shell relative z-10">
          <Reveal>
            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-0.5" aria-hidden="true" />
              Back to portfolio
            </Link>

            <p className="eyebrow mt-10">Work archive / 06 projects</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[0.92] text-white sm:text-6xl lg:text-7xl">
              Work that shows{" "}
              <span className="text-gradient">how I think.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              A complete index of the projects carried over from the source
              portfolio. Each entry keeps the reported scope separate from the
              details that still need documentation.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line/60 pt-6">
              <div>
                <p className="font-display text-2xl font-semibold text-white">06</p>
                <p className="mt-0.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
                  Projects
                </p>
              </div>
              <div className="h-9 w-px bg-line/80" aria-hidden="true" />
              <div>
                <p className="font-display text-2xl font-semibold text-white">05</p>
                <p className="mt-0.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
                  Categories
                </p>
              </div>
              <div className="h-9 w-px bg-line/80" aria-hidden="true" />
              <div>
                <p className="font-display text-2xl font-semibold text-white">Source</p>
                <p className="mt-0.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
                  Archive content
                </p>
              </div>
              <ButtonLink href="/#contact" variant="secondary" size="sm" className="sm:ml-auto">
                Discuss a project
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 sm:pb-32" aria-label="Project index">
        <div className="page-shell">
          <ProjectsExplorer />
        </div>
      </section>
    </>
  );
}
