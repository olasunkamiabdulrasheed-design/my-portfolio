import {
  ArrowUpRight,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  serviceGroups,
  skillGroups,
  stackApproach,
} from "@/data/skills";
import { cn } from "@/lib/utils";
import type { IconKey, SkillGroup } from "@/types";

const icons: Record<IconKey, typeof Code2> = {
  code: Code2,
  server: Server,
  database: Database,
  git: GitBranch,
  layers: Layers3,
  sparkles: Sparkles,
  smartphone: Smartphone,
};

export function Skills({
  full = false,
  standalone = false,
  groups = skillGroups,
}: {
  full?: boolean;
  standalone?: boolean;
  groups?: SkillGroup[];
}) {
  return (
    <section
      id="skills"
      aria-label="Skills and services"
      className={cn(
        "section-pad border-t border-line/60",
        full && "mode-static",
      )}
    >
      <div className="page-shell recruiter-only">
        {standalone ? null : (
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                id="skills-heading"
                eyebrow="02 / Technical skills"
                title={
                  <>
                    Tools I use to{" "}
                    <span className="text-gradient">make it real.</span>
                  </>
                }
                description="A focused working stack, presented without arbitrary proficiency scores."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-xs text-sm leading-6 text-muted lg:text-right">
                The through-line is simple: structure the problem, build the core
                flow, then refine the interface until it feels inevitable.
              </p>
            </Reveal>
          </div>
        )}

        <div className={cn("grid gap-3 md:grid-cols-2", !standalone && "mt-12")}>
          {groups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <Reveal key={group.id} delay={0.04 * index}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-line/80 bg-panel/55 p-5 transition-all duration-300 hover:border-white/20 hover:bg-panel sm:p-6">
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-accent/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-0" />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                        0{index + 1} / {group.label}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-white">
                        {group.label}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                        {group.description}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-white/[0.035] text-accent-soft">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge key={item} variant="default">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 grid gap-5 rounded-2xl border border-accent/20 bg-accent/[0.055] p-5 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow text-accent-soft">How I choose the stack</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">
                {stackApproach}
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-white transition hover:text-accent-soft"
            >
              See the stacks in context
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="page-shell client-only">
        {standalone ? null : (
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                id="services-heading"
                eyebrow="02 / Services"
                title={
                  <>
                    What I can help you{" "}
                    <span className="text-gradient">build.</span>
                  </>
                }
                description="Four product shapes represented in the project archive. Each one is documented as a case study with its reported stack and open items."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-xs text-sm leading-6 text-muted lg:text-right">
                If your product fits one of these shapes, the fastest next step is
                a short conversation about the problem and its constraints.
              </p>
            </Reveal>
          </div>
        )}

        <div className={cn("grid gap-3 md:grid-cols-2", !standalone && "mt-12")}>
          {serviceGroups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <Reveal key={group.id} delay={0.04 * index}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-line/80 bg-panel/55 p-5 transition-all duration-300 hover:border-white/20 hover:bg-panel sm:p-6">
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                        0{index + 1} / Service
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-white">
                        {group.label}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                        {group.description}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-white/[0.035] text-accent-soft">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge key={item} variant="default">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-accent/20 bg-accent/[0.055] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="eyebrow text-accent-soft">Not sure where it fits?</p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/60">
                Describe the problem, the users, and what success looks like.
                I&apos;ll reply with questions and a useful next step — no
                obligation.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-accent-soft"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
